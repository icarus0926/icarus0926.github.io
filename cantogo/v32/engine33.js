'use strict'
// Whole-utterance Cantonese synthesis in one worker. No text is sent off device.
importScripts('ort.wasm.min.js','data32.js','tokenizer32.js','prompts32.js','mix-tokens.js')
importScripts(...CGTokenizer.parts)
ort.env.wasm.numThreads=1
ort.env.wasm.proxy=false
ort.env.wasm.wasmPaths=new URL('./',self.location).href
const root='https://huggingface.co/quacklater/canto-tts-nano-int8/resolve/56bd03818ab74bf6fc5728c9229c5d85d47dd38c/'
let loading,sequence=0,net,total=0
const ping=()=>self.postMessage({progress:Math.round(100*total/CGModel.total)})
const hash=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),v=>v.toString(16).padStart(2,'0')).join('')
async function bytes(name){
 const [len,hex,path]=CGModel.files[name]
 const id=new URL('./blob-'+hex,self.location).href
 let store,hit,a
 try{store=await caches.open('cantogo-canto-32');hit=await store.match(id)}catch{}
 if(hit){
  a=await hit.arrayBuffer()
  if(a.byteLength!==len||await hash(a)!==hex){a=null;await store.delete(id).catch(()=>{})}
 }
 if(!a){
  const url=CGModel.local?'assets/'+name:root+path+'?download=true'
  const rsp=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(200000)})
  if(!rsp.ok)throw Error('download '+rsp.status+' '+name)
  a=await rsp.arrayBuffer()
  if(a.byteLength!==len||await hash(a)!==hex)throw Error('integrity '+name)
  try{if(store)await store.put(id,new Response(a))}catch{}
 }
 total+=len;ping()
 return new Uint8Array(a)
}
async function init(){
 total=0
 if(CGModel.chunks){
  const streams=await Promise.all(CGModel.chunks.map(async n=>{
   const rsp=await fetch(n)
   if(!rsp.ok)throw Error('wasm runtime')
   return rsp.arrayBuffer()
  }))
  const wasm=await new Response(new Blob(streams).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if(await hash(wasm)!==CGModel.wasmHash)throw Error('wasm integrity')
  ort.env.wasm.wasmBinary=wasm
 }
 const session=async (n,p,data)=>ort.InferenceSession.create(await bytes(n+'.onnx'),{
   executionProviders:['wasm'],externalData:[{path:p,data}],enableCpuMemArena:false,enableMemPattern:false,graphOptimizationLevel:'basic'
 })
 const g='moss_tts_decode_step.onnx.data',l='moss_tts_local_fixed_sampled_frame.onnx.data',d='moss_audio_tokenizer_decode_shared.data'
 let data=await bytes(g)
 const pre=await session('moss_tts_prefill',g,data),step=await session('moss_tts_decode_step',g,data)
 data=null
 const frame=await session('moss_tts_local_fixed_sampled_frame',l,await bytes(l))
 const decode=await session('moss_audio_tokenizer_decode_full',d,await bytes(d))
 net={pre,step,frame,decode}
}
function verify(id){if(id!==sequence)throw Error('stopped')}
const tensor=(v,dim=[1])=>new ort.Tensor('int32',Int32Array.from(v),dim)
async function generate({text,jp,voice,id},attempt=0){
 const norm=s=>s.trim().replace(/\s+/gu,' ')
 const key=norm(text)+(jp?'\t'+norm(jp):'')
 const mixed=Object.hasOwn(CGMixTokens,key)
 const tokens=mixed?CGMixTokens[key]:CGTokenizer.encode(text,jp)
 if(!tokens.length||tokens.length>384||!CGPrompts[voice])throw Error('input')
 if(!net)await(loading??=init().catch(e=>{loading=null;throw e}))
 verify(id)
 const tmp=CGModel.templates,row=n=>[n,...Array(16).fill(1024)]
 const rows=[...[...tmp.user_prompt_prefix_token_ids,6].map(row),...CGPrompts[voice].map(v=>[8,...v]),...[7,...tmp.user_prompt_after_reference_token_ids,...tokens,...tmp.assistant_prompt_prefix_token_ids,6].map(row)]
 let len=rows.length
 let hidden=await net.pre.run({input_ids:tensor(rows.flat(),[1,len,17]),attention_mask:tensor(Array(len).fill(1),[1,len])})
 const codes=[],mask=new Int32Array(16*1024)
 let seed=tokens.reduce((x,v)=>Math.imul(x^v,16777619)>>>0,32194+voice+7919*attempt)
 const sample=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216
 const rnd=n=>new ort.Tensor('float32',Float32Array.from({length:n},sample),n===1?[1]:[1,n])
 const limit=Math.min(320,Math.ceil(25+tokens.length*2.6))
 for(let i=0;i<limit;i++){
  verify(id)
  let h=hidden.global_hidden.data
  const out=await net.frame.run({global_hidden:new ort.Tensor('float32',h.slice(-768),[1,768]),repetition_seen_mask:new ort.Tensor('int32',mask,[1,16,1024]),assistant_random_u:rnd(1),audio_random_u:rnd(16)})
  if(!Number(out.should_continue.data[0]))break
  const f=Array.from(out.frame_token_ids.data,Number)
  if(f.length!==16||f.some(x=>x<0||x>=1024))throw Error('invalid code')
  f.forEach((x,j)=>{mask[j*1024+x]=1})
  codes.push(...f)
  const args={input_ids:tensor([9,...f],[1,1,17]),past_valid_lengths:tensor([len++])}
  for(let key of net.step.inputNames.slice(2))args[key]=hidden[key.replace(/^past_/,'present_')]
  hidden=await net.step.run(args)
  if(i%3===0)await new Promise(r=>setTimeout(r,0))
 }
 verify(id)
 const n=codes.length/16
 const syllables=jp&&!mixed?jp.trim().split(/\s+/).length:0
 const longWord=syllables>0&&syllables<=4&&n>Math.ceil(12.5*(.51+.56*syllables))
 if(n<3||n===limit||longWord){
  if(attempt<2)return generate({text,jp,voice,id},attempt+1)
  throw Error('duration')
 }
 const res=await net.decode.run({audio_codes:tensor(codes,[1,n,16]),audio_code_lengths:tensor([n])})
 const a=res.audio.data,frames=Number(res.audio_lengths.data[0]),stride=res.audio.dims[2]
 const samples=new Int16Array(frames)
 let peak=0
 for(let i=0;i<frames;i++){
  const v=(a[i]+a[i+stride])*.5
  if(!Number.isFinite(v))throw Error('nonfinite')
  peak=Math.max(peak,Math.abs(v))
  samples[i]=Math.round(Math.max(-1,Math.min(1,v))*32767)
 }
 if(peak<.001)throw Error('silent')
 return samples
}
let queue=Promise.resolve()
self.onmessage=e=>{
 const msg=e.data,id=sequence=msg.id
 if(msg.cancel)return
 queue=queue.then(async()=>{
  if(id!==sequence)return
  try{
   const samples=await generate(msg)
   if(id===sequence)self.postMessage({id,samples},[samples.buffer])
  }catch(e){if(id===sequence)self.postMessage({id,failed:true,reason:CGModel.local?String(e).slice(0,320):'unavailable'})}
 })
}
