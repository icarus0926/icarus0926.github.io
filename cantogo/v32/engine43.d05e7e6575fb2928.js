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
const size42=7500000,host42="https://cantogo.netlify.app/voice42/",shards42={"moss_audio_tokenizer_decode_full.onnx":["0fbbafe3fd4afa2a019af5c5ced204af6e2d1db044fa40f021525d2aee95b4ac"],"moss_audio_tokenizer_decode_shared.data":["07715487d9405869049a10a0bf2e9ccbae85731e08acba4e295799572a67d95a","427ef3829bbde83ff1107026c2d7cd00f717cf361c86a41f74fe1779178f03de","394cd4c87b337fab8618f83e00ccf813c5e9ef6a195acf6edd6fad5c25767c95","01d0c02d38910319234c548d60acf794450bac5f496e9d300a1e1df33f5a1d95","7c207bbbcbe2a54ed444f67ffc5e9093662c348f6fcbfde1aaae9fda317390bf","c59ac320f55f5379ee2ad86912dbf6173974b6f88a7991da3647482f53c3abbd"],"moss_tts_decode_step.onnx":["0441833cff38ea475bfb77718a916b34288a2a1a7edd98f758e008b129f1d4a0"],"moss_tts_decode_step.onnx.data":["71b60470d35dc36e591a163e6fabaa2087cb0c30c876a82a5688b7718eb66b15","fbc7a7ff820535cb6907593eba7a18651df76de652a01f3a91b97c9a7e6d8618","c3be8dafc49b1025a25b14fae5bda14d049bb79db45df8f089e93a784b3ffad1","3b6023aa0f8891c26422453ff9047022d016598cbd2ea3e6e0b8ca4efe74ba3d","d803628bdd1320ced3d991ef1a5768bf70119fb18ba5e1968b9c46cd570c7ed2","ff79074dc62bd45b2b15234796034154858d14550089dee8c6e87120c435056d","a12aa105b484d80a8ed7304252328866365db1e592505566a2d5d9861caec012","ce049a82bb57ae637edc4441fd75ee0e68cccba0a1ea39883b7565ce85583440","14d04d829058dda8777bb11f8e0a33b35979693f024ccc5ea6767ba107af1ddf","e5e9ce52d14c7e3ff7a3119f46136075fa3f8dc5e33ddb195d30bec39dde04d7","3031c5b6121a79938b82d1eea6258e4e979c9f2d2fa47ab08b88886cb05fc17b","2ed6e03ca7fd22cdebb3dc4be38ae35406d0a015472f085c0b407ea941ca3f74","9a118eeca8e1bbff9dcebf65db16a06fce8147d0c4b7e6c7ba986bf8ba38c903","abd08a8340e400ba13f3353d385f88da727d216f3456a3f948d72512328ba4d3","8b2253e3e70933c9db48a73700bcf17960169932a3e2bd28e6caa6431ea990ce"],"moss_tts_local_fixed_sampled_frame.onnx":["6da65278218a66507d958ac6e8cf5c3507d0845cf9471e19af8674b2ad77117e"],"moss_tts_local_fixed_sampled_frame.onnx.data":["c2b06c605323fba590647407697ba343a3419a602e354967bf9e898d26798a0f","3a9b33d12c04fc68e73c679d4e79e17f38a134f423729e4fd243ae7d716328d8","2538ef32905d04610b2f7d79e32079dc89c9f53cb21276ff2a5295a4ca42f04a","cce763686eb02009c38884ca91007c3d84014af80ca7f25a3440532687e2fe52","08a9e1c04b11594b30730f4f34f7b76c213de7b61df07abedee82dd845067971","b37c612c00b580c0a0bc0e5d2c68fd5f40f6192af3aa4593d04c25a59ff6a0ba","f9ad59d70010749c2edcd680a4b67d88bec3f478dde50b14d98dbd82f8bac8d2","77bfcb39a2d790d7dfa28d38bf6d55f9df7d262d2e1b90a59892c91151526240","a57ef8316326a8857198fe82aeb44ba4bfc03c8ac25aded6cd33a877c18f31d1","4dfbcadc1d52714bfd8a054be698c6987e80592e5681dd1d5e707645df7efdf9","70ec45967373d35b6607cbb9a325f579f6af79d3142a9a961a213de313f0801d","70c3963dd18fccc80252ab6ae1a1696812a0294693e4cd94678c44bf12361ccd"],"moss_tts_prefill.onnx":["add74f6d16a83c72f3fa2d83a33780bcb03f3fb514f6f1650bcbca60881a307e"]}
async function checked42(res,len,hex){
 if(!res?.ok)throw Error('unavailable')
 const raw=await res.arrayBuffer()
 if(raw.byteLength!==len||await hash(raw)!==hex)throw Error('integrity')
 return new Uint8Array(raw)
}
async function read42(store,url,len,hex){
 if(!store)return null
 try{
  const hit=await store.match(url)
  if(hit)return await checked42(hit,len,hex)
 }catch{try{await store.delete(url)}catch{}}
 return null
}
async function fetch42(url,len,hex,ms,reload=false){
 // At 2 Mbps just one healthy 7.5 MB shard takes 30 seconds.
 // Reset only on positive progress, and never accept unverified samples.
 const ctrl=new AbortController()
 let timer,reader,beat=0
 const arm=()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>ctrl.abort(),ms)
 }
 try{
  arm()
  const res=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',
                             cache:reload?'reload':'default',signal:ctrl.signal})
  if(!res?.ok)throw Error('unavailable')
  if(!res.body?.getReader){
    const b=await res.arrayBuffer()
    if(b.byteLength!==len||await hash(b)!==hex)throw Error('integrity')
    return new Uint8Array(b)
  }
  reader=res.body.getReader()
  const raw=new Uint8Array(len)
  let used=0
  while(true){
   const {value,done}=await reader.read()
   if(ctrl.signal.aborted)throw Error('timeout')
   if(done)break
   if(!value.byteLength)continue
   if(value.byteLength>len-used)throw Error('integrity')
   raw.set(value,used)
   used+=value.byteLength
   arm()
   // Only the outer assembler counts verified bytes. Do not fake a percent.
   const now=Date.now()
   if(now>=beat){beat=now+1000;ping()}
  }
  clearTimeout(timer)
  if(used!==len||await hash(raw)!==hex)throw Error('integrity')
  return raw
 }catch(err){
  ctrl.abort()
  if(reader)try{await reader.cancel()}catch{}
  throw err
 }finally{clearTimeout(timer);reader?.releaseLock()}
}
async function store42(store,id,data){
 if(store)try{await store.put(id,new Response(data))}catch{}
}
async function part42(store,hex,len){
 const url=host42+hex+'.bin',id=new URL('./part42-'+hex,self.location).href
 const cached=await read42(store,id,len,hex)
 if(cached)return cached
 let data
 try{data=await fetch42(url,len,hex,18000)}
 catch{data=await fetch42(url,len,hex,18000,true)}
 await store42(store,id,data)
 return data
}
async function bytes(name){
 const [len,hex,path]=CGModel.files[name],before=total
 const id=new URL('./blob-'+hex,self.location).href
 let store
 try{store=await caches.open('cantogo-canto-32')}catch{}
 let data=await read42(store,id,len,hex)
 if(!data&&CGModel.local)data=await fetch42('assets/'+name,len,hex,45000)
 if(!data){
  const hashes=shards42[name]
  let index=0,failed=false
  const assemble=async()=>{
   while(!failed&&index<hashes.length){
    const n=index++,start=n*size42
    try{
     const a=await part42(store,hashes[n],Math.min(size42,len-start))
     data.set(a,start)
     total+=a.byteLength;ping()
    }catch{failed=true}
   }
  }
  data=new Uint8Array(len)
  await Promise.all([assemble(),assemble()])
  if(failed||await hash(data)!==hex){
   // Compatibility fallback to the original pinned revision. Never pass
   // unverified bytes to ONNX, even if a proxy returned HTTP 200.
   data=null
   data=await fetch42(root+path+'?download=true',len,hex,45000,true)
   await store42(store,id,data)
  }
 }
 total=before+len;ping()
 return data
}

/*! fflate 0.8.3 gunzipSync
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var CGZip43=(()=>{var V=Object.defineProperty;var yr=Object.getOwnPropertyDescriptor;var wr=Object.getOwnPropertyNames;var mr=Object.prototype.hasOwnProperty;var xr=(r,n)=>{for(var t in n)V(r,t,{get:n[t],enumerable:!0})},zr=(r,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let e of wr(n))!mr.call(r,e)&&e!==t&&V(r,e,{get:()=>n[e],enumerable:!(a=yr(n,e))||a.enumerable});return r};var Ar=r=>zr(V({},"__esModule",{value:!0}),r);var $r={};xr($r,{default:()=>Pr});var f=Uint8Array,S=Uint16Array,Mr=Int32Array,er=new f([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ir=new f([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sr=new f([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ar=function(r,n){for(var t=new S(31),a=0;a<31;++a)t[a]=n+=1<<r[a-1];for(var e=new Mr(t[30]),a=1;a<30;++a)for(var c=t[a];c<t[a+1];++c)e[c]=c-t[a]<<5|a;return{b:t,r:e}},or=ar(er,2),sr=or.b,Ur=or.r;sr[28]=258,Ur[258]=28;var fr=ar(ir,0),Fr=fr.b,Nr=fr.r,j=new S(32768);for(o=0;o<32768;++o)g=(o&43690)>>1|(o&21845)<<1,g=(g&52428)>>2|(g&13107)<<2,g=(g&61680)>>4|(g&3855)<<4,j[o]=((g&65280)>>8|(g&255)<<8)>>1;var g,o,I=(function(r,n,t){for(var a=r.length,e=0,c=new S(n);e<a;++e)r[e]&&++c[r[e]-1];var y=new S(n);for(e=1;e<n;++e)y[e]=y[e-1]+c[e-1]<<1;var p;if(t){p=new S(1<<n);var z=15-n;for(e=0;e<a;++e)if(r[e])for(var U=e<<4|r[e],w=n-r[e],i=y[r[e]-1]++<<w,s=i|(1<<w)-1;i<=s;++i)p[j[i]>>z]=U}else for(p=new S(a),e=0;e<a;++e)r[e]&&(p[e]=j[y[r[e]-1]++]>>15-r[e]);return p}),B=new f(288);for(o=0;o<144;++o)B[o]=8;var o;for(o=144;o<256;++o)B[o]=9;var o;for(o=256;o<280;++o)B[o]=7;var o;for(o=280;o<288;++o)B[o]=8;var o,hr=new f(32);for(o=0;o<32;++o)hr[o]=5;var o;var Dr=I(B,9,1);var Tr=I(hr,5,1),W=function(r){for(var n=r[0],t=1;t<r.length;++t)r[t]>n&&(n=r[t]);return n},u=function(r,n,t){var a=n/8|0;return(r[a]|r[a+1]<<8)>>(n&7)&t},Y=function(r,n){var t=n/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(n&7)},Cr=function(r){return(r+7)/8|0},Ir=function(r,n,t){return(n==null||n<0)&&(n=0),(t==null||t>r.length)&&(t=r.length),new f(r.subarray(n,t))};var Br=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],l=function(r,n,t){var a=new Error(n||Br[r]);if(a.code=r,Error.captureStackTrace&&Error.captureStackTrace(a,l),!t)throw a;return a},Zr=function(r,n,t,a){var e=r.length,c=a?a.length:0;if(!e||n.f&&!n.l)return t||new f(0);var y=!t,p=y||n.i!=2,z=n.i;y&&(t=new f(e*3));var U=function(rr){var nr=t.length;if(rr>nr){var tr=new f(Math.max(nr*2,rr));tr.set(t),t=tr}},w=n.f||0,i=n.p||0,s=n.b||0,x=n.l,Z=n.d,F=n.m,D=n.n,G=e*8;do{if(!x){w=u(r,i,1);var O=u(r,i+1,3);if(i+=3,O)if(O==1)x=Dr,Z=Tr,F=9,D=5;else if(O==2){var P=u(r,i,31)+257,J=u(r,i+10,15)+4,K=P+u(r,i+5,31)+1;i+=14;for(var T=new f(K),$=new f(19),h=0;h<J;++h)$[Sr[h]]=u(r,i+h*3,7);i+=J*3;for(var Q=W($),lr=(1<<Q)-1,vr=I($,Q,1),h=0;h<K;){var X=vr[u(r,i,lr)];i+=X&15;var v=X>>4;if(v<16)T[h++]=v;else{var A=0,E=0;for(v==16?(E=3+u(r,i,3),i+=2,A=T[h-1]):v==17?(E=3+u(r,i,7),i+=3):v==18&&(E=11+u(r,i,127),i+=7);E--;)T[h++]=A}}var k=T.subarray(0,P),m=T.subarray(P);F=W(k),D=W(m),x=I(k,F,1),Z=I(m,D,1)}else l(1);else{var v=Cr(i)+4,q=r[v-4]|r[v-3]<<8,L=v+q;if(L>e){z&&l(0);break}p&&U(s+q),t.set(r.subarray(v,L),s),n.b=s+=q,n.p=i=L*8,n.f=w;continue}if(i>G){z&&l(0);break}}p&&U(s+131072);for(var cr=(1<<F)-1,pr=(1<<D)-1,H=i;;H=i){var A=x[Y(r,i)&cr],M=A>>4;if(i+=A&15,i>G){z&&l(0);break}if(A||l(2),M<256)t[s++]=M;else if(M==256){H=i,x=null;break}else{var d=M-254;if(M>264){var h=M-257,C=er[h];d=u(r,i,(1<<C)-1)+sr[h],i+=C}var N=Z[Y(r,i)&pr],R=N>>4;N||l(3),i+=N&15;var m=Fr[R];if(R>3){var C=ir[R];m+=Y(r,i)&(1<<C)-1,i+=C}if(i>G){z&&l(0);break}p&&U(s+131072);var b=s+d;if(s<m){var _=c-m,gr=Math.min(m,b);for(_+s<0&&l(3);s<gr;++s)t[s]=a[_+s]}for(;s<b;++s)t[s]=t[s-m]}}n.l=x,n.p=H,n.b=s,n.f=w,x&&(w=1,n.m=F,n.d=Z,n.n=D)}while(!w);return s!=t.length&&y?Ir(t,0,s):t.subarray(0,s)};var Er=new f(0);var Gr=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&l(6,"invalid gzip data");var n=r[3],t=10;n&4&&(t+=(r[10]|r[11]<<8)+2);for(var a=(n>>3&1)+(n>>4&1);a>0;a-=!r[t++]);return t+(n&2)},Or=function(r){var n=r.length;return(r[n-4]|r[n-3]<<8|r[n-2]<<16|r[n-1]<<24)>>>0};function ur(r,n){var t=Gr(r);return t+8>r.length&&l(6,"invalid gzip data"),Zr(r.subarray(t,-8),{i:2},n&&n.out||new f(Or(r)),n&&n.dictionary)}var qr=typeof TextDecoder!="undefined"&&new TextDecoder,Lr=0;try{qr.decode(Er,{stream:!0}),Lr=1}catch(r){}var Pr=ur;return Ar($r);})();

// Never expand an unverified archive. Both accepted inputs are immutable.
async function decodeGzip43(streams,expected,outputSize){
 const compressed=new Blob(streams)
 const raw=await compressed.arrayBuffer()
 if(await hash(raw)!==expected)throw Error('compressed integrity')
 if(typeof DecompressionStream==='function'&&typeof compressed.stream==='function'){
  try{
   const decoded=await new Response(compressed.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   if(decoded.byteLength===outputSize)return decoded
  }catch{} // Some WebViews expose the API but reject gzip.
 }
 const bytes=CGZip43.default(new Uint8Array(raw),{out:new Uint8Array(outputSize)})
 if(bytes.byteLength!==outputSize)throw Error('decompression length')
 return bytes.buffer
}

async function init(){
 total=0
 if(CGModel.chunks){
  const streams=await Promise.all(CGModel.chunks.map(async n=>{
   const rsp=await fetch(n)
   if(!rsp.ok)throw Error('wasm runtime')
   return rsp.arrayBuffer()
  }))
  const wasm=await decodeGzip43(streams,'e9f4f8254212d57703afe26f3ba5e687269b754340913aeb645421098787d180',11210254)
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
 if(!Object.hasOwn(CGMixTokens,key)&&/[A-Za-z]/.test(text)){
  await (self.bundle37??=load37().catch(e=>{self.bundle37=null;throw e}))
  verify(id)
 }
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

;Object.assign(self.CGMixTokens,{"我喺呢度等你。":[16397,16442,16468,16390,16413,16465,16396,16432,16464,16386,16454,16469,16386,16417,16465,16396,16422,16468,10356,10382],"份文件保存咗未呀？":[16387,16416,16469,16395,16416,16467,16388,16435,16465,16384,16454,16465,16385,16462,16467,16402,16442,16465,16395,16422,16469,16404,16466,10356,10402],"麻煩你幫我處理呢份文件。":[16395,16404,16467,16387,16408,16467,16396,16422,16468,16384,16451,16464,16397,16442,16468,16385,16461,16465,16394,16422,16468,16396,16432,16464,16387,16416,16469,16395,16416,16467,16388,16435,16465,10356,10382],"張梳化坐得好舒服。":[16402,16445,16464,16399,16442,16464,16387,16404,16465,16385,16442,16468,16386,16414,16464,16390,16454,16465,16399,16461,16464,16387,16457,16469,10356,10382],"我哋一齊分析吓啲數據。":[16397,16442,16468,16386,16422,16469,16391,16419,16464,16385,16413,16467,16387,16416,16464,16399,16433,16464,16390,16404,16468,16386,16432,16464,16399,16454,16466,16388,16426,16466,10356,10382],"寄出之前，記得檢查吓個地址。":[16388,16422,16466,16385,16428,16464,16402,16432,16464,16385,16435,16467,5448,16388,16422,16466,16386,16414,16464,16388,16434,16465,16385,16404,16467,16390,16404,16468,16388,16442,16466,16386,16422,16469,16402,16432,16465,10356,10382],"你對份新工有咩期望？":[16396,16422,16468,16386,16426,16466,16387,16416,16469,16399,16416,16464,16388,16459,16464,16391,16420,16468,16395,16421,16464,16392,16422,16467,16395,16451,16469,10356,10402],"不如我哋互相介紹吓。":[16384,16419,16464,16391,16461,16467,16397,16442,16468,16386,16422,16469,16401,16455,16469,16399,16445,16464,16388,16405,16466,16399,16439,16469,16390,16404,16468,10356,10382],"佢哋下年結婚。":[16392,16426,16468,16386,16422,16469,16390,16404,16469,16396,16435,16467,16388,16438,16466,16387,16416,16464,10356,10382],"我想安慰吓佢。":[16397,16442,16468,16399,16445,16465,16450,16464,16401,16413,16466,16390,16404,16468,16392,16426,16468,10356,10382],"我想坐一陣。":[16397,16442,16468,16399,16445,16465,16385,16442,16468,16391,16419,16464,16402,16416,16469,10356,10382],"唔該幫我影印兩份。":[16440,16467,16388,16447,16464,16384,16451,16464,16397,16442,16468,16391,16436,16465,16391,16416,16466,16394,16445,16468,16387,16416,16469,10356,10382],"張卡上面畫咗隻白鴿。":[16402,16445,16464,16392,16411,16464,16399,16445,16469,16395,16435,16469,16401,16406,16469,16402,16442,16465,16402,16423,16466,16384,16406,16469,16388,16410,16465,10356,10382],"廣場有一群鴿。":[16389,16451,16465,16385,16445,16467,16391,16420,16468,16391,16419,16464,16393,16416,16467,16388,16410,16466,10356,10382],"佢心情唔好，你開解吓佢啦。":[16392,16426,16468,16399,16415,16464,16385,16436,16467,16440,16467,16390,16454,16465,5448,16396,16422,16468,16390,16447,16464,16388,16405,16465,16390,16404,16468,16392,16426,16468,16394,16404,16464,10356,10382],"我承認我有啲嫉妒佢。":[16397,16442,16468,16399,16436,16467,16391,16436,16469,16397,16442,16468,16391,16420,16468,16386,16438,16464,16402,16419,16469,16386,16454,16466,16392,16426,16468,10356,10382],"我哋坐船嗰陣見到海豚。":[16397,16442,16468,16386,16422,16469,16385,16442,16468,16399,16462,16467,16388,16442,16465,16402,16416,16469,16388,16435,16466,16386,16454,16465,16390,16447,16465,16400,16462,16467,10356,10382],"出面落雨，帶遮呀。":[16385,16428,16464,16395,16435,16469,16394,16448,16469,16391,16461,16468,5448,16386,16405,16466,16402,16421,16464,16404,16466,10356,10382],"唔該，我想睇吓地圖。":[16440,16467,16388,16447,16464,5448,16397,16442,16468,16399,16445,16465,16400,16413,16465,16390,16404,16468,16386,16422,16469,16400,16454,16467,10356,10382],"醫生話要檢查吓腎臟。":[16391,16432,16464,16399,16417,16464,16401,16404,16469,16391,16439,16466,16388,16434,16465,16385,16404,16467,16390,16404,16468,16399,16416,16469,16402,16451,16469,10356,10382],"幅圖入面邊度係條腸呀？":[16387,16457,16464,16400,16454,16467,16391,16418,16469,16395,16435,16469,16384,16435,16464,16386,16454,16469,16390,16413,16469,16400,16439,16467,16385,16445,16465,16404,16466,10356,10402],"醫生話要檢查吓闌尾。":[16391,16432,16464,16399,16417,16464,16401,16404,16469,16391,16439,16466,16388,16434,16465,16385,16404,16467,16390,16404,16468,16394,16408,16467,16395,16422,16468,10356,10382],"攤開手掌畀我睇吓。":[16400,16408,16464,16390,16447,16464,16399,16420,16465,16402,16445,16465,16384,16422,16465,16397,16442,16468,16400,16413,16465,16390,16404,16468,10356,10382],"我明白你嗰份憂慮。":[16397,16442,16468,16395,16436,16467,16384,16406,16469,16396,16422,16468,16388,16442,16465,16387,16416,16469,16391,16420,16464,16394,16426,16469,10356,10382],"我睇吓時間表先。":[16397,16442,16468,16400,16413,16465,16390,16404,16468,16399,16432,16467,16388,16408,16466,16384,16439,16465,16399,16435,16464,10356,10382],"份合約幾時到期呀？":[16387,16416,16469,16390,16418,16469,16391,16444,16466,16388,16422,16465,16399,16432,16467,16386,16454,16466,16392,16422,16467,16404,16466,10356,10402],"份報告仲有冇嘢要修改？":[16387,16416,16469,16384,16454,16466,16388,16454,16466,16402,16459,16469,16391,16420,16468,16395,16454,16468,16391,16421,16468,16391,16439,16466,16399,16420,16464,16388,16447,16465,10356,10402],"可唔可以講解吓個流程？":[16390,16442,16465,16440,16467,16390,16442,16465,16391,16432,16468,16388,16451,16465,16388,16405,16465,16390,16404,16468,16388,16442,16466,16394,16420,16467,16385,16436,16467,10356,10402],"祝你旅途愉快！":[16402,16457,16464,16396,16422,16468,16394,16426,16468,16400,16454,16467,16391,16461,16467,16387,16405,16466,10356,11449],"聽到呢個消息，我覺得好驚訝。":[16400,16425,16464,16386,16454,16465,16396,16432,16464,16388,16442,16466,16399,16439,16464,16399,16433,16464,5448,16397,16442,16468,16388,16448,16466,16386,16414,16464,16390,16454,16465,16388,16436,16464,16397,16404,16469,10356,10382],"我明白你嗰份恐懼。":[16397,16442,16468,16395,16436,16467,16384,16406,16469,16396,16422,16468,16388,16442,16465,16387,16416,16469,16390,16459,16465,16388,16426,16469,10356,10382],"呢排朱古力幾多錢呀？":[16396,16432,16464,16398,16405,16467,16402,16461,16464,16388,16455,16464,16394,16433,16464,16388,16422,16465,16386,16442,16464,16385,16435,16465,16404,16466,10356,10402],"份薯條走鹽，唔該。":[16387,16416,16469,16399,16461,16467,16400,16439,16465,16402,16420,16465,16391,16434,16467,5448,16440,16467,16388,16447,16464,10356,10382],"我想要一份奶油多，唔該。":[16397,16442,16468,16399,16445,16465,16391,16439,16466,16391,16419,16464,16387,16416,16469,16396,16405,16468,16391,16420,16467,16386,16442,16464,5448,16440,16467,16388,16447,16464,10356,10382],"不如坐喺草地度食嘢啦。":[16384,16419,16464,16391,16461,16467,16385,16442,16468,16390,16413,16465,16385,16454,16465,16386,16422,16469,16386,16454,16469,16399,16433,16469,16391,16421,16468,16394,16404,16464,10356,10382],"右邊嗰架先係我哋架車。":[16391,16420,16469,16384,16435,16464,16388,16442,16465,16388,16404,16466,16399,16435,16464,16390,16413,16469,16397,16442,16468,16386,16422,16469,16388,16404,16466,16385,16421,16464,10356,10382],"你望吓左邊。":[16396,16422,16468,16395,16451,16469,16390,16404,16468,16402,16442,16465,16384,16435,16464,10356,10382],"去呢個島要坐船。":[16390,16426,16466,16396,16432,16464,16388,16442,16466,16386,16454,16465,16391,16439,16466,16385,16442,16468,16399,16462,16467,10356,10382],"食完飯去海旁行吓啦。":[16399,16433,16469,16391,16462,16467,16387,16408,16469,16390,16426,16466,16390,16447,16465,16398,16451,16467,16390,16409,16467,16390,16404,16468,16394,16404,16464,10356,10382],"我想問吓專家點睇呢份報告。":[16397,16442,16468,16399,16445,16465,16395,16416,16469,16390,16404,16468,16402,16462,16464,16388,16404,16464,16386,16434,16465,16400,16413,16465,16396,16432,16464,16387,16416,16469,16384,16454,16466,16388,16454,16466,10356,10382],"唔該，我想同經理傾吓。":[16440,16467,16388,16447,16464,5448,16397,16442,16468,16399,16445,16465,16400,16459,16467,16388,16436,16464,16394,16422,16468,16392,16436,16464,16390,16404,16468,10356,10382],"我想搵律師睇吓份合約。":[16397,16442,16468,16399,16445,16465,16401,16416,16465,16394,16428,16469,16399,16432,16464,16400,16413,16465,16390,16404,16468,16387,16416,16469,16390,16418,16469,16391,16444,16466,10356,10382],"阿伯，呢個位畀你坐吖。":[16404,16466,16384,16406,16466,5448,16396,16432,16464,16388,16442,16466,16401,16413,16465,16384,16422,16465,16396,16422,16468,16385,16442,16468,16404,16464,10356,10382],"我舅父係阿媽個細佬。":[16397,16442,16468,16392,16420,16468,16387,16455,16465,16390,16413,16469,16404,16466,16395,16404,16464,16388,16442,16466,16399,16413,16466,16394,16454,16465,10356,10382],"唔該幫我度吓血壓。":[16440,16467,16388,16447,16464,16384,16451,16464,16397,16442,16468,16386,16454,16469,16390,16404,16468,16390,16463,16466,16411,16466,10356,10382],"呢度收唔收信用卡？":[16396,16432,16464,16386,16454,16469,16399,16420,16464,16440,16467,16399,16420,16464,16399,16427,16466,16391,16459,16469,16392,16411,16464,10356,10402],"我有啲頭痛。":[16397,16442,16468,16391,16420,16468,16386,16432,16464,16400,16420,16467,16400,16459,16466,10356,10382],"呢度望到大海。":[16396,16432,16464,16386,16454,16469,16395,16451,16469,16386,16454,16465,16386,16405,16469,16390,16447,16465,10356,10382],"唔好意思，呢度有冇人坐呀？":[16440,16467,16390,16454,16465,16391,16432,16466,16399,16432,16464,5448,16396,16422,16464,16386,16454,16469,16391,16420,16468,16395,16454,16468,16391,16416,16467,16385,16442,16468,16404,16466,10356,10402],"出門口轉左就見到。":[16385,16428,16464,16395,16458,16467,16390,16420,16465,16402,16462,16466,16402,16442,16465,16402,16420,16469,16388,16435,16466,16386,16454,16465,10356,10382],"份報告嘅死線係星期五。":[16387,16416,16469,16384,16454,16466,16388,16454,16466,16388,16421,16466,16399,16422,16465,16399,16435,16466,16390,16413,16469,16399,16436,16464,16392,16422,16467,16441,16468,10356,10382],"我坐你隔籬位得唔得呀？":[16397,16442,16468,16385,16442,16468,16396,16422,16468,16388,16406,16466,16394,16422,16467,16401,16413,16465,16386,16414,16464,16440,16467,16386,16414,16464,16404,16466,10356,10402],"放假都要保持聯絡呀！":[16387,16451,16466,16388,16404,16466,16386,16454,16464,16391,16439,16466,16384,16454,16465,16385,16432,16467,16394,16462,16467,16394,16448,16466,16404,16466,10356,11449],"我同舍友一齊煮飯。":[16397,16442,16468,16400,16459,16467,16399,16421,16466,16391,16420,16468,16391,16419,16464,16385,16413,16467,16402,16461,16465,16387,16408,16469,10356,10382],"我今年住宿舍。":[16397,16442,16468,16388,16415,16464,16396,16435,16465,16402,16461,16469,16399,16457,16464,16399,16421,16466,10356,10382],"我唔記得帶房卡。":[16397,16442,16468,16440,16467,16388,16422,16466,16386,16414,16464,16386,16405,16466,16387,16451,16465,16392,16411,16464,10356,10382],"洗衫房喺一樓。":[16399,16413,16465,16399,16407,16464,16387,16451,16465,16390,16413,16465,16391,16419,16464,16394,16420,16465,10356,10382],"我哋輪流倒垃圾啦。":[16397,16442,16468,16386,16422,16469,16394,16427,16467,16394,16420,16467,16386,16454,16465,16394,16410,16469,16399,16410,16466,16394,16404,16464,10356,10382],"自修室仲有冇位呀？":[16402,16432,16469,16399,16420,16464,16399,16419,16464,16402,16459,16469,16391,16420,16468,16395,16454,16468,16401,16413,16465,16404,16466,10356,10402],"幾時要交會費呀？":[16388,16422,16465,16399,16432,16467,16391,16439,16466,16388,16412,16464,16401,16456,16465,16387,16413,16466,16404,16466,10356,10402],"名額有限，想去就早啲報名啦。":[16395,16436,16467,16397,16406,16469,16391,16420,16468,16390,16408,16469,5448,16399,16445,16465,16390,16426,16466,16402,16420,16469,16402,16454,16465,16386,16432,16464,16384,16454,16466,16395,16425,16465,16394,16404,16464,10356,10382],"我帶咗份履歷表嚟。":[16397,16442,16468,16386,16405,16466,16402,16442,16465,16387,16416,16469,16394,16422,16468,16394,16433,16469,16384,16439,16465,16394,16413,16467,10356,10382],"唔該，喺邊度排隊登記呀？":[16440,16467,16388,16447,16464,5448,16390,16413,16465,16384,16435,16464,16386,16454,16469,16398,16405,16467,16386,16426,16469,16386,16417,16464,16388,16422,16466,16404,16466,10356,10402],"姑娘啱啱幫我探熱。":[16388,16455,16464,16396,16445,16465,16397,16407,16464,16397,16407,16464,16384,16451,16464,16397,16442,16468,16400,16407,16466,16391,16438,16469,10356,10382]});

async function load37(){
 const file='56595b5df668e5dff5f1551b7d2a7898d09abed94414315ac0e49862b3ab1164.bin'
 const res=await fetch(new URL(file,self.location.href))
 if(!res.ok)throw Error('pack')
 const a=await res.arrayBuffer()
 if(await hash(a)!==file.slice(0,64))throw Error('integrity')
 const data=JSON.parse(new TextDecoder().decode(await decodeGzip43([a],file.slice(0,64),1830160)))
 Object.assign(CGMixTokens,data)
}

;Object.assign(self.CGMixTokens,{"可以接受嘅\tho2 ji5 zip3 sau6 ge3":[16390,16442,16465,16391,16432,16468,16402,16437,16466,16399,16420,16469,16388,16421,16466,10356,10382],"可以勝任嘅\tho2 ji5 sing1 jam6 ge3":[16390,16442,16465,16391,16432,16468,16399,16436,16464,16391,16415,16469,16388,16421,16466,10356,10382],"比較好\tbei2 gaau3 hou2":[16384,16422,16465,16388,16412,16466,16390,16454,16465,10356,10382],"錯誤嘅\tco3 ng6 ge3":[16385,16442,16466,16441,16469,16388,16421,16466,10356,10382],"唔合適嘅\tm4 hap6 sik1 ge3":[16440,16467,16390,16418,16469,16399,16433,16464,16388,16421,16466,10356,10382],"自己一個\tzi6 gei2 jat1 go3":[16402,16432,16469,16388,16422,16465,16391,16419,16464,16388,16442,16466,10356,10382],"目光短淺\tmuk6 gwong1 dyun2 cin2":[16395,16457,16469,16389,16451,16464,16386,16462,16465,16385,16435,16465,10356,10382],"短見\tdyun2 gin3":[16386,16462,16465,16388,16435,16466,10356,10382],"加番滿\tgaa1 faan1 mun5":[16388,16404,16464,16387,16408,16464,16395,16458,16468,10356,10382],"亂嘅\tlyun6 ge3":[16394,16462,16469,16388,16421,16466,10356,10382],"混亂嘅\twan6 lyun6 ge3":[16401,16416,16469,16394,16462,16469,16388,16421,16466,10356,10382],"大力噉\tdaai6 lik6 gam2":[16386,16405,16469,16394,16433,16469,16388,16415,16465,10356,10382],"人口調查\tjan4 hau2 diu6 caa4":[16391,16416,16467,16390,16420,16465,16386,16439,16469,16385,16404,16467,10356,10382],"有氣冇力\tjau5 hei3 mou5 lik6":[16391,16420,16468,16390,16422,16466,16395,16454,16468,16394,16433,16469,10356,10382],"容易嘅\tjung4 ji6 ge3":[16391,16459,16467,16391,16432,16469,16388,16421,16466,10356,10382],"攞命\tlo2 meng6":[16394,16442,16465,16395,16425,16469,10356,10382],"攞命嘅\tlo2 meng6 ge3":[16394,16442,16465,16395,16425,16469,16388,16421,16466,10356,10382],"全職嘅\tcyun4 zik1 ge3":[16385,16462,16467,16402,16433,16464,16388,16421,16466,10356,10382],"酒精含量高\tzau2 zing1 ham4 loeng6 gou1":[16402,16420,16465,16402,16436,16464,16390,16415,16467,16394,16445,16469,16388,16454,16464,10356,10382],"酒精含量高嘅\tzau2 zing1 ham4 loeng6 gou1 ge3":[16402,16420,16465,16402,16436,16464,16390,16415,16467,16394,16445,16469,16388,16454,16464,16388,16421,16466,10356,10382],"大吃大喝\tdaai6 hek3 daai6 hot3":[16386,16405,16469,16390,16423,16466,16386,16405,16469,16390,16453,16466,10356,10382],"外便\tngoi6 bin6":[16397,16447,16469,16384,16435,16469,10356,10382],"大細超嘅\tdaai6 sai3 ciu1 ge3":[16386,16405,16469,16399,16413,16466,16385,16439,16464,16388,16421,16466,10356,10382],"大細超\tdaai6 sai3 ciu1":[16386,16405,16469,16399,16413,16466,16385,16439,16464,10356,10382],"老笠\tlou5 lap1":[16394,16454,16468,16394,16418,16464,10356,10382],"唔耐煩\tm4 noi6 faan4":[16440,16467,16396,16447,16469,16387,16408,16467,10356,10382],"唔耐煩嘅\tm4 noi6 faan4 ge3":[16440,16467,16396,16447,16469,16387,16408,16467,16388,16421,16466,10356,10382],"太陽系嘅\ttaai3 joeng4 hai6 ge3":[16400,16405,16466,16391,16445,16467,16390,16413,16469,16388,16421,16466,10356,10382],"航海圖\thong4 hoi2 tou4":[16390,16451,16467,16390,16447,16465,16400,16454,16467,10356,10382],"航空圖\thong4 hung1 tou4":[16390,16451,16467,16390,16459,16464,16400,16454,16467,10356,10382],"天線碟\ttin1 sin3 dip2":[16400,16435,16464,16399,16435,16466,16386,16437,16465,10356,10382],"電風扇\tdin6 fung1 sin3":[16386,16435,16469,16387,16459,16464,16399,16435,16466,10356,10382],"輪齒\tleon4 ci2":[16394,16427,16467,16385,16432,16465,10356,10382],"團隊精神\ttyun4 deoi2 zing1 san4":[16400,16462,16467,16386,16426,16465,16402,16436,16464,16399,16416,16467,10356,10382],"自我價值\tzi6 ngo5 gaa3 zik6":[16402,16432,16469,16397,16442,16468,16388,16404,16466,16402,16433,16469,10356,10382],"色度\tsik1 dou6":[16399,16433,16464,16386,16454,16469,10356,10382],"使用權\tsi2 jung6 kyun4":[16399,16432,16465,16391,16459,16469,16392,16462,16467,10356,10382],"使用權\tsai2 jung6 kyun4":[16399,16413,16465,16391,16459,16469,16392,16462,16467,10356,10382],"屎窟\tsi2 fat1":[16399,16432,16465,16387,16419,16464,10356,10382],"調查表\tdiu6 caa4 biu2":[16386,16439,16469,16385,16404,16467,16384,16439,16465,10356,10382],"電腦蠕蟲\tdin6 lou5 jyu4 cung4":[16386,16435,16469,16394,16454,16468,16391,16461,16467,16385,16459,16467,10356,10382],"電腦蠕蟲\tdin6 nou5 jyu4 cung4":[16386,16435,16469,16396,16454,16468,16391,16461,16467,16385,16459,16467,10356,10382],"求愛\tkau4 oi3":[16392,16420,16467,16447,16466,10356,10382],"年青人\tnin4 cing1 jan4":[16396,16435,16467,16385,16436,16464,16391,16416,16467,10356,10382],"年青人\tlin4 cing1 jan4":[16394,16435,16467,16385,16436,16464,16391,16416,16467,10356,10382],"堂大佬\ttong4 daai6 lou2":[16400,16451,16467,16386,16405,16469,16394,16454,16465,10356,10382],"心肝椗\tsam1 gon1 ding3":[16399,16415,16464,16388,16450,16464,16386,16436,16466,10356,10382],"大學一年級生\tdaai6 hok6 jat1 nin4 kap1 sang1":[16386,16405,16469,16390,16448,16469,16391,16419,16464,16396,16435,16467,16392,16418,16464,16399,16417,16464,10356,10382],"大學一年級生\tdaai6 hok6 jat1 lin4 kap1 sang1":[16386,16405,16469,16390,16448,16469,16391,16419,16464,16394,16435,16467,16392,16418,16464,16399,16417,16464,10356,10382],"母親大人\tmou5 can1 daai6 jan4":[16395,16454,16468,16385,16416,16464,16386,16405,16469,16391,16416,16467,10356,10382],"收支平衡\tsau1 zi1 ping4 hang4":[16399,16420,16464,16402,16432,16464,16398,16436,16467,16390,16417,16467,10356,10382],"覺覺\tgaau4 gaau3":[16388,16412,16467,16388,16412,16466,10356,10382],"愈嚟愈\tjyut6 lai4 jyut6":[16391,16463,16469,16394,16413,16467,16391,16463,16469,10356,10382],"鯁嚫\tgang2 can3":[16388,16417,16465,16385,16416,16466,10356,10382],"堕入\tdo6 jap6":[16386,16442,16469,16391,16418,16469,10356,10382],"上漲\tsoeng6 zoeng3":[16399,16445,16469,16402,16445,16466,10356,10382],"偷偷地塞\ttau1 tau1 dei2 sak1":[16400,16420,16464,16400,16420,16464,16386,16422,16465,16399,16414,16464,10356,10382],"精確噉\tzing1 kok3 gam2":[16402,16436,16464,16392,16448,16466,16388,16415,16465,10356,10382],"爛嘅\tlaan6 ge3":[16394,16408,16469,16388,16421,16466,10356,10382],"浸死\tzam3 sei2":[16402,16415,16466,16399,16422,16465,10356,10382],"再而三嘅\tzoi3 ji4 saam1 ge3":[16402,16447,16466,16391,16432,16467,16399,16407,16464,16388,16421,16466,10356,10382],"聲討\tsing1 tou2":[16399,16436,16464,16400,16454,16465,10356,10382],"意味著\tji3 mei6 zoek6":[16391,16432,16466,16395,16422,16469,16402,16444,16469,10356,10382],"行劫\thang4 gip3":[16390,16417,16467,16388,16437,16466,10356,10382],"嘰嘰咕咕\tgei1 gei1 gu1 gu1":[16388,16422,16464,16388,16422,16464,16388,16455,16464,16388,16455,16464,10356,10382],"社會福利\tse5 wui2 fuk1 lei6":[16399,16421,16468,16401,16456,16465,16387,16457,16464,16394,16422,16469,10356,10382],"稱心\tcing3 sam1":[16385,16436,16466,16399,16415,16464,10356,10382],"坐喺度嘅\tco5 hai2 dou6 ge3":[16385,16442,16468,16390,16413,16465,16386,16454,16469,16388,16421,16466,10356,10382],"坐住喺度嘅\tco5 zyu6 hai2 dou6 ge3":[16385,16442,16468,16402,16461,16469,16390,16413,16465,16386,16454,16469,16388,16421,16466,10356,10382],"馳名\tci4 ming4":[16385,16432,16467,16395,16436,16467,10356,10382],"的咁大\tdik1 gam3 daai1":[16386,16433,16464,16388,16415,16466,16386,16405,16464,10356,10382],"榨爛\tzaa3 laan6":[16402,16404,16466,16394,16408,16469,10356,10382],"糊裏糊塗\twu4 lei1 wu4 tou4":[16401,16455,16467,16394,16422,16464,16401,16455,16467,16400,16454,16467,10356,10382],"刻畫\thak1 waak6":[16390,16414,16464,16401,16406,16469,10356,10382],"有簷嘅\tjau5 jim4 ge3":[16391,16420,16468,16391,16434,16467,16388,16421,16466,10356,10382],"痛嘅\ttung3 ge3":[16400,16459,16466,16388,16421,16466,10356,10382],"懶得戚\tlaan2 dak1 cik1":[16394,16408,16465,16386,16414,16464,16385,16433,16464,10356,10382],"𥄫住\tgap6 zyu6":[16388,16418,16469,16402,16461,16469,10356,10382],"颯颯聲響\tsaap3 saap3 seng1 hoeng2":[16399,16410,16466,16399,16410,16466,16399,16425,16464,16390,16445,16465,10356,10382],"冥頑不靈\tming5 waan4 bat1 ling4":[16395,16436,16468,16401,16408,16467,16384,16419,16464,16394,16436,16467,10356,10382],"略低\tloek6 dai1":[16394,16444,16469,16386,16413,16464,10356,10382],"濕立立\tsap1 laap6 laap6":[16399,16418,16464,16394,16410,16469,16394,16410,16469,10356,10382],"奀支支\tngan1 zi1 zi1":[16397,16416,16464,16402,16432,16464,16402,16432,16464,10356,10382],"咁啱\tgam2 ngaam1":[16388,16415,16465,16397,16407,16464,10356,10382],"羅曼蒂克嘅\tlo4 maan6 dai3 hak1 ge3":[16394,16442,16467,16395,16408,16469,16386,16413,16466,16390,16414,16464,16388,16421,16466,10356,10382],"羅曼蒂克\tlo4 maan6 dai3 hak1":[16394,16442,16467,16395,16408,16469,16386,16413,16466,16390,16414,16464,10356,10382],"釀酒廠\tjoeng6 zau2 cong2":[16391,16445,16469,16402,16420,16465,16385,16451,16465,10356,10382],"咕順\tgu1 seon2":[16388,16455,16464,16399,16427,16465,10356,10382],"圓屋頂\tjyun4 uk1 deng2":[16391,16462,16467,16457,16464,16386,16425,16465,10356,10382],"傢俱\tgaa1 geoi6":[16388,16404,16464,16388,16426,16469,10356,10382],"嬰兒圍欄\tjing1 ji4 wai4 laan4":[16391,16436,16464,16391,16432,16467,16401,16413,16467,16394,16408,16467,10356,10382],"食坊\tsik6 fong1":[16399,16433,16469,16387,16451,16464,10356,10382],"捷運\tzit3 wan6":[16402,16438,16466,16401,16416,16469,10356,10382],"洗面盆\tsai2 min6 pun4":[16399,16413,16465,16395,16435,16469,16398,16458,16467,10356,10382],"怒吼\tnou6 hau3":[16396,16454,16469,16390,16420,16466,10356,10382],"嘭一聲\tbaang4 jat1 seng1":[16384,16409,16467,16391,16419,16464,16399,16425,16464,10356,10382],"地面部隊\tdei6 min6 bou6 deoi2":[16386,16422,16469,16395,16435,16469,16384,16454,16469,16386,16426,16465,10356,10382],"杰出人士\tgit6 ceot1 jan4 si6":[16388,16438,16469,16385,16428,16464,16391,16416,16467,16399,16432,16469,10356,10382],"賓夕凡尼亞\tban1 zik6 faan4 nei4 aa3":[16384,16416,16464,16402,16433,16469,16387,16408,16467,16396,16422,16467,16404,16466,10356,10382],"妖魔鬼怪\tjiu2 mo1 gwai2 gwaai3":[16391,16439,16465,16395,16442,16464,16389,16413,16465,16389,16405,16466,10356,10382],"X-光\tik1 si4 gwong1":[16433,16464,16399,16432,16467,16389,16451,16464,10356,10382],"泛泛之交\tfaan6 faan6 zi1 gaau1":[16387,16408,16469,16387,16408,16469,16402,16432,16464,16388,16412,16464,10356,10382],"完璧\tjyun4 bik1":[16391,16462,16467,16384,16433,16464,10356,10382],"心花怒放\tsam1 faa1 nou6 fong3":[16399,16415,16464,16387,16404,16464,16396,16454,16469,16387,16451,16466,10356,10382],"厄難\taak1 naan6":[16406,16464,16396,16408,16469,10356,10382],"赤貧\tcek3 pan4":[16385,16423,16466,16398,16416,16467,10356,10382],"坺嘢\tpet6 je5":[16398,16430,16469,16391,16421,16468,10356,10382],"呢家\tli1 gaa1":[16394,16432,16464,16388,16404,16464,10356,10382],"黑暗時代\thak1 am3 si4 doi6":[16390,16414,16464,16415,16466,16399,16432,16467,16386,16447,16469,10356,10382],"嗰陣\tgo2 zan2":[16388,16442,16465,16402,16416,16465,10356,10382]});
