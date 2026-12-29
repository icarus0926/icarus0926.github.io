'use strict'
// Wordbook reader. Browsing is unscored. Explicit study uses shared cards, flags and quiz events.
;(() => {
 const storageKey='cantogo.extraBooks.v1',pageSize=15
 const langs=['cn','tw','en','kk','fil','ko','ru']
 const copy={
  shelf:['香港粤语词选','香港粵語詞選','HK Cantonese','Кантон сөздері','Mga salitang Cantonese','홍콩 광둥어 단어장','Кантонские слова'],
  notice:[],
  close:['关闭','關閉','Close','Жабу','Isara','닫기','Закрыть'],
  back:['返回','返回','Back','Артқа','Bumalik','뒤로','Назад'],
  search:['搜索粤语字、简体字、粤拼或英文释义','搜尋粵語字、簡體字、粵拼或英文釋義','Search Cantonese, simplified forms, Jyutping or English','Кантонша, жеңілдетілген жазылым, Jyutping не ағылшынша іздеу','Maghanap sa Cantonese, pinasimpleng karakter, Jyutping o English','광둥어, 간체자, 월병 또는 영어 뜻 검색','Поиск по иероглифам, упрощённой записи, ютпхину или английскому значению'],
  clear:['清空搜索','清空搜尋','Clear search','Іздеуді тазалау','Burahin ang paghahanap','검색 지우기','Очистить поиск'],
  empty:['没有找到匹配的词。','沒有找到符合的詞。','No matching entries.','Сәйкес сөз табылмады.','Walang katugmang salita.','일치하는 단어가 없습니다.','Совпадений нет.'],
  missing:['暂时无法打开香港粤语词选。','暫時無法開啟香港粵語詞選。','These dictionaries are unavailable.','Сөздіктер қазір қолжетімсіз.','Hindi mabuksan ang mga diksyunaryo.','지금은 단어장을 열 수 없습니다.','Словари пока недоступны.'],
  count:['词条数','詞條數','Entries','Сөз саны','Mga salita','단어 수','Словарных статей'],
  resume:['接着看','接著看','Resume','Жалғастыру','Ituloy','이어서 보기','Продолжить'],
  form:['简体字形','簡體字形','Simplified form','Жеңілдетілген жазылым','Pinasimpleng anyo','간체자 표기','Упрощённое написание'],
  meaning:['英文释义','英文釋義','English meaning','Ағылшынша мағынасы','Kahulugan sa English','영어 뜻','Значение на английском'],
  source:['来源','來源','Source','Дереккөз','Sanggunian','출처','Источник'],
  prev:['上一页','上一頁','Previous page','Алдыңғы бет','Nakaraang pahina','이전 페이지','Назад'],
  next:['下一页','下一頁','Next page','Келесі бет','Susunod na pahina','다음 페이지','Далее'],
  earlier:['上一词','上一詞','Previous word','Алдыңғы сөз','Nakaraang salita','이전 단어','Предыдущее слово'],
  later:['下一词','下一詞','Next word','Келесі сөз','Susunod na salita','다음 단어','Следующее слово'],
  normal:['正常语速','正常語速','Normal speed','Қалыпты','Karaniwan','보통 속도','Обычная скорость'],
  slow:['慢速','慢速','Slow','Баяу','Mabagal','느리게','Медленно'],
  speaking:['正在播放','正在播放','Speaking','Оқылып жатыр','Binibigkas','재생 중','Воспроизведение'],
  noAudio:['没有可用的香港粤语语音。','沒有可用的香港粵語語音。','No Hong Kong Cantonese voice is available.','Гонконг кантон тілінде дыбыстау қолжетімсіз.','Walang magagamit na boses sa Hong Kong Cantonese.','사용할 수 있는 홍콩 광둥어 음성이 없습니다.','Озвучка на гонконгском кантонском недоступна.'],
  noSave:['本次阅读位置未能保存。','本次閱讀位置未能儲存。','Could not save your place.','Оқу орнын сақтау мүмкін болмады.','Hindi na-save ang huling binasa mo.','읽던 위치를 저장하지 못했습니다.','Не удалось сохранить место чтения.']
 }
 const icons={
  voice:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
  back:'M19 12H5m6-6-6 6 6 6',close:'m6 6 12 12M18 6 6 18',ahead:'m9 6 6 6-6 6',
  search:'M18 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 5 6',
  book:'M5 18V6a3 3 0 0 1 3-3h11v14H8a3 3 0 0 0 0 6h11v-6M9 8h6',
  play:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14'
 }
 const escape=value=>String(value??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const svg=id=>'<svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+icons[id]+'"/></svg>'
 const clean=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[\s’'·-]+/gu,'')
 const label=(key)=>copy[key][langs.indexOf(language)]
 const count=n=>n.toLocaleString(({cn:'zh-Hans',tw:'zh-Hant',en:'en',kk:'kk',fil:'fil',ko:'ko',ru:'ru'})[language])
 const sourceLabel=source=>source===0?'CC-Canto · Pleco · CC BY-SA 3.0':'CC-CEDICT · CC BY-SA 4.0 / Pleco · CC BY-SA 3.0'
 const memoryKey=w=>w[0]+'\t'+w[1]
 const indexes=new WeakMap()
 let language='cn',dialog,returnTo,books=[],bookNumber=-1,query='',result=[],current=-1,listPage=0
 let clipSource,clips,timer=0,spoken,voiceListener,usingOriginal=false,version=0
 const getBook=()=>books[bookNumber]
 const $=selector=>dialog.querySelector(selector)
 const localized={
  talk:['Қарым-қатынас және сөз','Pakikipag-usap','소통과 표현','Общение и речь'],
  food:['Тағам және ас әзірлеу','Pagkain at pagluluto','음식과 요리','Еда и приготовление'],
  motion:['Көлік және қозғалыс','Transportasyon at paggalaw','교통과 이동','Транспорт и движение'],
  trade:['Сауда және экономика','Pamimili at ekonomiya','소비와 경제','Покупки и экономика'],
  action:['Күнделікті әрекеттер','Pang-araw-araw na kilos','일상 행동','Повседневные действия'],
  people:['Адамдар мен мамандықтар','Mga tao at propesyon','신분과 직업','Люди и профессии'],
  society:['Қоғам және қарым-қатынас','Lipunan at mga relasyon','사회와 관계','Общество и отношения'],
  body:['Дене және денсаулық','Katawan at kalusugan','신체와 건강','Тело и здоровье'],
  mood:['Көңіл күй мен мінез','Damdamin at ugali','감정과 성격','Настроение и характер'],
  nature:['Аспан, жер және табиғат','Langit, lupa at kalikasan','하늘과 땅, 자연','Земля, небо и природа'],
  life:['Жануарлар мен өсімдіктер','Mga hayop at halaman','동식물','Животные и растения'],
  place:['География және кеңістік','Heograpiya at espasyo','지리와 공간','География и пространство'],
  tools:['Тұрмыстық заттар мен құралдар','Mga gamit at kasangkapan','생활용품과 도구','Предметы быта и инструменты'],
  mind:['Оқу мен ойлау','Pag-aaral at pag-iisip','학습과 사고','Учёба и мышление'],
  built:['Сәулет және технология','Arkitektura at teknolohiya','건축과 기술','Архитектура и технологии'],
  culture:['Мәдениет пен өнер','Kultura at sining','문화와 예술','Культура и искусство'],
  public:['Қоғамдық істер','Mga usaping pampubliko','공공 업무','Общественные дела'],
  time:['Уақыт пен сан','Oras at bilang','시간과 수량','Время и количество'],
  state:['Жағдай және өзгеріс','Kalagayan at pagbabago','상태와 변화','Состояния и изменения'],
  quality:['Сыртқы түр мен сипаттар','Anyo at katangian','외형과 특성','Облик и признаки']
 }
 const title=b=>b[language==='cn'?'zh':language]||localized[b.id]?.[langs.indexOf(language)-3]||b.en||b.zh
 const hint=()=>label('glossHint')
 copy.glossHint=['简体仅展示字形，释义为英文。','簡體僅顯示字形，釋義為英文。','Simplified characters show spelling only. Definitions are in English.','Жеңілдетілген нұсқа тек жазылуын көрсетеді. Мағынасы ағылшынша берілген.','Baybay lang ang pinasimpleng anyo. Nasa English ang kahulugan.','간체자는 표기만 보여 줍니다. 뜻은 영어로 제공됩니다.','Упрощённая запись показывает только написание. Значения даны на английском.']
 copy.credits=['来源与许可','來源與授權','Sources and licences','Дереккөздер мен лицензиялар','Mga sanggunian at lisensya','출처 및 라이선스','Источники и лицензии']
 const wordAt=i=>getBook().words[result[i]]
 function readPositions(){
  const raw=localStorage.getItem(storageKey)
  if(!raw)return []
  const doc=JSON.parse(raw)
  if(doc?.schemaVersion!==1||!Array.isArray(doc.positions))throw Error('version')
  return doc.positions.filter(p=>typeof p?.book==='string'&&typeof p?.word==='string')
 }
 function position(b){
  try{
   const row=readPositions().find(p=>p.book===String(b.id))
   if(row)return b.words.findIndex(w=>memoryKey(w)===row.word)
  }catch{}
  return -1
 }
 function save(){
  try{
   const id=String(getBook().id)
   const positions=readPositions().filter(p=>p.book!==id)
   positions.push({book:id,word:memoryKey(wordAt(current))})
   localStorage.setItem(storageKey,JSON.stringify({schemaVersion:1,positions}))
  }catch{$('.eb-alert').textContent=label('noSave')}
 }
 function search(){
  const rows=getBook().words
  const term=clean(query)
  result=[]
  if(!term){for(let i=0;i<rows.length;i++)result.push(i);return}
  if(!indexes.has(rows)){
   indexes.set(rows,rows.map(([yue,jp,form,en])=>[yue,jp,jp.replace(/[1-6]/g,''),form,en].map(clean)))
  }
  indexes.get(rows).forEach((fields,i)=>{if(fields.some(f=>f.includes(term)))result.push(i)})
 }
 function original(w){
  const pack=window.POLYU_OFFLINE
  if(typeof play!=='function'||!pack)return null
  const bank=pack.catalog?.by||(typeof by==='object'&&by)
  if(!bank)return null
  if(bank!==clipSource){
   clipSource=bank
   clips=new Map()
   for(const entry of Object.values(bank)){
    if(!entry?.id||!entry.yue||!entry.jp)continue
    const key=entry.yue+'\t'+entry.jp
    if(!clips.has(key)&&(pack.hasClip?pack.hasClip(entry):pack.clip?.(entry)))clips.set(key,entry)
   }
  }
  return clips.get(memoryKey(w))
 }
 function silence(){
  if(dialog?.open)window.CGVoice?.cancel?.()
  version++
  clearTimeout(timer)
  if(voiceListener){
   try{window.speechSynthesis.removeEventListener('voiceschanged',voiceListener)}catch{}
   voiceListener=null
  }
  if(spoken){
   spoken.onstart=spoken.onend=spoken.onerror=null
   spoken=null
   try{window.speechSynthesis.cancel()}catch{}
  }
  if(usingOriginal){
   usingOriginal=false
   try{if(typeof stop==='function')stop()}catch{}
  }
  if(dialog?.open)for(const msg of dialog.querySelectorAll('.eb-speech'))msg.textContent=''
 }
 function listen(slow,control){
  const w=wordAt(Number(control.dataset.index)),status=control.closest('.eb-card,.eb-entry').querySelector('.eb-speech')
  if(window.CGVoice){
   try {
    const pending=window.CGVoice.playLine({cantonese:w[0],jyutping:w[1]},slow,control,status)
    pending?.catch?.(()=>{if(status.isConnected)status.textContent=label('noAudio')})
   }catch{status.textContent=label('noAudio')}
   return
  }
  silence()
  const token=version
  function failed(){
   if(token!==version||!dialog?.open)return
   silence()
   status.textContent=label('noAudio')
  }
  function speak(){
   if(token!==version||!dialog?.open)return
   try{
    const synth=window.speechSynthesis
    if(!synth||typeof window.SpeechSynthesisUtterance!=='function')return failed()
    const voices=synth.getVoices()
    const voice=voices.find(v=>v.localService===true&&/^(?:zh|yue)-(?:Hant-)?HK$/i.test(v.lang.replaceAll('_','-'))&&
     !/mandarin|putonghua|普通话|普通話|國語|国语|english/i.test(v.name))
    if(!voice){
     if(voices.length||!synth.addEventListener)return failed()
     if(!voiceListener){
      voiceListener=speak
      synth.addEventListener('voiceschanged',voiceListener)
      timer=setTimeout(failed,1400)
     }
     return
    }
    if(voiceListener)synth.removeEventListener('voiceschanged',voiceListener)
    voiceListener=null
    clearTimeout(timer)
    const u=spoken=new window.SpeechSynthesisUtterance(w[0])
    u.voice=voice
    u.lang=voice.lang.replaceAll('_','-')
    u.rate=slow?.72:1
    u.pitch=1
    let heard=false
    u.onstart=()=>{
     if(token!==version)return
     heard=true
     clearTimeout(timer)
     timer=setTimeout(failed,30000)
     status.textContent=label('speaking')
    }
    u.onerror=failed
    u.onend=()=>{
     if(token!==version)return
     if(!heard)return failed()
     clearTimeout(timer)
     spoken=null
     status.textContent=''
    }
    timer=setTimeout(failed,3500)
    synth.speak(u)
   }catch{failed()}
  }
  let entry
  try{entry=original(w)}catch{}
  if(!entry)return speak()
  usingOriginal=true
  try{
   // The main reader already owns its HK-only fallback and completion.
   const active=play(entry,slow,false,{failed})
   active?.catch?.(failed)
  }catch{failed()}
 }
 const button=(action,content,attrs='')=>'<button type="button" data-eb="'+action+'" '+attrs+'>'+content+'</button>'
 function iconButton(action,icon,key){
  return button(action,svg(icon),'class="eb-icon" aria-label="'+escape(label(key))+'" title="'+escape(label(key))+'"')
 }
 function focus(el){
  if(!el)return
  el.focus({preventScroll:true})
  el.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 // A reading nook by the harbour. All paths and patterns are drawn here.
 const libraryArt=`<svg class="mix-art eb-scenery" viewBox="0 0 530 182" fill="none" aria-hidden="true" focusable="false">
 <defs>
 <pattern id="eb-window" width="13" height="15" patternUnits="userSpaceOnUse"><rect width="6" height="9" rx="1" fill="#65B495"/></pattern>
 <pattern id="eb-shelf" width="168" height="80" patternUnits="userSpaceOnUse">
 <rect width="168" height="80" fill="#216653"/>
 <g stroke="#164E40" stroke-width="3" stroke-linejoin="round">
 <path d="M1 74V22h16v52" fill="#A7E1AB"/><path d="M17 74V6h21v68" fill="#FF9056"/>
 <path d="M38 74V15h15v59" fill="#FFE893"/><path d="M53 74V7h16v67" fill="#44AE85"/>
 <path d="M69 74V23h21v51" fill="#F9F1BF"/>
 <path d="m90 74 17-67 19 5-17 62" fill="#74D4AC"/>
 <path d="M127 74V19h18v55" fill="#F77450"/><path d="M145 74V8h22v66" fill="#C6E991"/>
 <path d="M22 15h11m-11 5h11m-11 44h11m24-47h8m-8 40h8m-8 6h8m34-9 10 3m29-29h8m-8 6h8m-8 28h8" stroke="#FFF3C8"/>
 <path d="M5 29h8m29 28h8m-8 5h8m25-30h10m66-12h10m-10 41h10" stroke="#29775C"/>
 <path d="M0 74h168" stroke-width="6"/><path d="M0 78h168" stroke="#78BD8C" stroke-width="4"/>
 </g></pattern></defs>
 <circle cx="150" cy="86" r="58" fill="#FFE588"/>
 <path d="M66 68q3-14 17-12 8-24 28-18 12 2 16 14 14-2 19 16zM188 53q2-12 12-10 8-20 25-6 12-3 17 16z" fill="#FFFFE9"/>
 <path d="M7 181v-57h26v-20h19V84h26v42h19V95h21v21h20V83h14V72h9v10h12v41h19V88l18-28 18 28v36h24V91h51v92" fill="#9AD4B6"/>
 <path fill="url(#eb-window)" d="M53 95h24v61H53zm43 10h22v54H96zm47-15h24v65h-24zm53 6h29v73h-29z"/>
 <path d="M0 158q80-38 159-10 28 7 99-16v50H0" fill="#62B998"/>
 <path d="M0 171h155m-86-8h29" stroke="#BFEBCA" stroke-width="4" stroke-linecap="round"/>
 <path d="M69 22q9 0 13 7 4-8 14-10m82 7q7 0 10 5 3-6 10-8" stroke="#338462" stroke-width="3" stroke-linecap="round"/>
 <g stroke="#144F40" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path d="M329-9h212v196H329z" fill="#78C99E"/>
 <path d="M342-8h200v192H342z" fill="url(#eb-shelf)"/>
 <path d="M332 10v41m0 21v20" stroke="#B1E8B5" stroke-width="3"/>
 <path d="M38 181q30-22 98-22h409v32H38z" fill="#FFEFBE"/>
 <path d="M394 158h92v8h-92z" stroke="none" fill="#EBC782"/>
 <g transform="translate(418 112) rotate(4)">
 <path d="M21 6Q-16 1-15-32 14-31 21 6M30 10Q42-19 72-10 68 15 30 10" fill="#70D88C"/>
 <path d="M19-3Q8-41 35-51 56-27 27-1" fill="#BBEA8D"/>
 <path d="M27 16 32-32M25 15 2-13M28 15 52 0" stroke-width="3"/>
 <path d="M-2 7h58l-7 38H5z" fill="#FF8856"/><rect x="-6" y="3" width="66" height="12" rx="5" fill="#FFAC62"/>
 <path d="M11 24h8m7 0h16" stroke="#FFEDAC"/>
 </g>
 <path d="M251 154h148m-42-6 31-1" stroke-width="10"/>
 <path d="M251 154h148" stroke="#5FC49A" stroke-width="5"/>
 <path d="m360 150 29-62-91-54" stroke-width="12"/>
 <path d="m360 150 29-62-91-54" stroke="#ABDC9D" stroke-width="5"/>
 <circle cx="388" cy="88" r="8.5" fill="#FBE57D"/>
 <g transform="rotate(-28 280 45)">
 <rect x="266" y="0" width="29" height="29" rx="9" fill="#FF9352"/>
 <circle cx="280" cy="56" r="17" fill="#FFE67F"/>
 <path d="M236 55q8-44 45-44t44 44z" fill="#3FB18A"/>
 <path d="M254 40q5-12 17-16" stroke="#BAEEAE" stroke-width="5"/>
 <rect x="232" y="51" width="98" height="10" rx="5" fill="#B8EAA6"/>
 </g>
 <path d="m252 82-3 12m-19-24-11 4m17 8-6 9" stroke="#FFA047"/>
 <g transform="rotate(-6 170 150)">
 <path d="M83 136q-15 16 3 28h154v-28z" fill="#FFF7D7"/>
 <path d="M238 149H105" stroke="#E6C985" stroke-width="2.5"/>
 <path d="M247 136H91q-11 0-11 14t11 14h156" stroke-width="11"/>
 <path d="M247 136H91q-11 0-11 14t11 14h156" stroke="#FB8755" stroke-width="5"/>
 <path d="M128 148v30l12-9 12 9v-30z" fill="#4EC696"/>
 </g>
 <path d="M133 102h124q22 13 0 27H133z" fill="#FFF4CD"/>
 <path d="M145 116h88" stroke="#E9D295" stroke-width="3"/>
 <path d="M124 102h129q14 0 14 14t-14 14H124" stroke-width="11"/>
 <path d="M124 102h129q14 0 14 14t-14 14H124" stroke="#53BF91" stroke-width="5"/>
 <path d="M108 75h137v22H108q-13-10 0-22z" fill="#FFDC67"/>
 <path d="M122 78v16m7-16v16m98-16v16" stroke-width="3"/>
 <path d="M148 86h58" stroke="#FFFCE2"/>
 <g transform="translate(238 117)">
 <path d="m-3 44 33-36q41-4 70 13 24-16 67-10l25 36-96 13Z" fill="#50BC93"/>
 <path d="M3 42 26 8q42-3 73 16 35-19 65-12l22 33-92 9z" fill="#FFEAC5"/>
 <path d="M9 34 36 0q41-3 63 23 21-23 61-21l19 34q-49-1-84 17Q55 33 9 34Z" fill="#FFFDE0"/>
 <path d="m99 24-4 27" stroke="#ABCE99" stroke-width="3"/>
 <path d="M40 12q23 0 38 10m-46 1q24-1 44 9m45-7q10-8 31-11m-31 20q15-7 40-9" stroke="#80BDA3" stroke-width="3"/>
 </g></g>
 <path d="m81 71 4 11 10 4-10 3-4 11-4-11-10-3 10-4zm117 71 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM306 75l4 10 10 4-10 3-4 11-4-11-11-3 11-4Z" fill="#FFFFEB"/>
 </svg>`
 // Distinct covers in the same miniature hardback series.
 const motifs={
  talk:'M4 5h21v16H14l-7 6v-6H4zM9 11h11M9 16h6M27 13h2v13h-4v3l-5-3h-4',
  food:'M5 12h19v7a9 9 0 0 1-9 9h-1a9 9 0 0 1-9-9zM24 14h2a4 4 0 0 1 0 8h-2M11 3q-2 2 0 5m7-5q-2 2 0 5',
  motion:'M7 25V6q0-3 9-3t9 3v19H7zM7 14h18M12 8h8M10 25l-3 4m15-4 3 4M11 20h1m8 0h1',
  trade:'M5 11h22l2 18H3zM11 14V8a5 5 0 0 1 10 0v6m-9 4q4 5 8 0',
  action:'M7 23 4 16q0-4 3-2l4 4V6a2 2 0 0 1 4 0v8-10a2 2 0 0 1 4 0v10-8a2 2 0 0 1 4 0v9-5a2 2 0 0 1 4 0v10q0 9-10 9-6 0-10-6Z',
  people:'M15 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM4 27q0-9 11-9t11 9H4ZM23 6q7 5 0 9m3 4q4 2 4 7',
  society:'M4 16h6m12 0h6M16 7v18M5 10h22M6 10l-4 9q4 5 8 0zm20 0-4 9q4 5 8 0zM10 28h12',
  body:'M16 28 5 17Q-2 3 10 4q4 0 6 4 3-5 8-4 10 3 3 13Z M3 15h7l3-4 4 9 3-5h9',
  mood:'M3 16a13 13 0 1 0 26 0 13 13 0 1 0-26 0M11 12v2m10-2v2M10 19q6 8 12 0',
  nature:'M2 26 12 9l6 11 4-6 8 12zm7-11 4 2 2-2M20 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  life:'M6 26C0 7 16 6 28 4q2 24-22 22ZM4 29 21 12M12 20v-7m3 5h7',
  place:'M16 29Q-4 8 12 4q15-4 14 10-1 6-10 15Zm-4-16a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
  tools:'M18 14Q13 3 24 3l-4 5 4 4 5-4q1 11-11 9L8 28q-6 2-5-4Z',
  mind:'M12 23q0-3-4-7a9 9 0 1 1 16 0q-4 4-4 7h-8zm1 5h6m-3-5v-8l-4-4m4 4 4-4',
  built:'M5 28V5h13v23M18 14h9v14M10 11h3m-3 5h3m-3 5h3m10 0v2M3 28h26',
  culture:'M12 24V7l15-4v17M12 11l15-4M12 24a5 4 0 1 1-10 0 5 4 0 1 1 10 0M27 20a5 4 0 1 1-10 0 5 4 0 1 1 10 0',
  public:'M3 11 16 3l13 8H3Zm4 5v8m6-8v8m6-8v8m6-8v8M3 28h26',
  time:'M3 16a13 13 0 1 0 26 0 13 13 0 1 0-26 0M16 8v9l5 3',
  state:'M4 14a12 12 0 0 1 22-5l2 4m0-8v8h-8M28 18A12 12 0 0 1 6 23l-2-4m0 8v-8h8',
  quality:'M4 12 10 5h12l6 7-12 16zM4 12h24M16 5l-5 7 5 16 5-16z',
  spoken32:'M3 12v8m6-12v16m7-21v26m7-21v16m6-12v8'
 }
 function cover(b,index){
  const palette=['#93DFB0','#FFC17E','#8DDADE','#FFDE79','#FFA282','#BFB5F1','#F6ADBA','#88E0C7','#FEB8A2','#B6E38B','#89CC99','#A3D5E8','#FBC784','#B4E4DB','#A7C5E9','#EFADBC','#CDCC94','#B3CEFE','#BCDFA7','#F9C7AA','#84DAB5']
  const color=palette[index%palette.length]
  const path=Object.hasOwn(motifs,b.id)?motifs[b.id]:motifs.spoken32
  return '<svg class="eb-cover" viewBox="0 0 74 90" aria-hidden="true" fill="none" stroke="#174F40" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M5 13q0-7 8-7h51q3 0 3 3v73q0 3-3 3H13q-8 0-8-8Z" fill="#4C9878"/>'+
   '<path d="M66 69v12H13q-6 0-6-6t6-6z" fill="#FFF9D8"/><path d="M17 76h46" stroke="#D4D9AD" stroke-width="1.4"/>'+
   '<path d="M5 75V13q0-8 8-8h52q3 0 3 4v58q0 3-3 3H13q-8 0-8 5Z" fill="'+color+'"/>'+
   '<path d="M14 5v64H9l-4 5V13q0-8 9-8" fill="#194D3B" opacity=".16" stroke="none"/>'+
   '<path d="M15 6v63m-8-51h5m-5 39h5" stroke-width="1.6"/>'+
   '<path d="M19 9h45v56H19z" stroke="#FFFFEF" stroke-width="1" opacity=".8"/>'+
   '<g transform="translate(26 17)"><path d="'+path+'" stroke-width="2.45"/></g><path d="M31 54h21m-16 5h11" opacity=".7"/>'+
   '<path d="M48 76h10v12l-5-4-5 4z" fill="#FF875C" stroke-width="1.5"/></svg>'
 }
 let slowRate=false,shelfFilter='',shelfTop=0
 copy.shelf=['香港粤语词选','香港粵語詞選','Wordbooks','Сөздіктер','Mga diksyunaryo','단어장','Словари']
 copy.category=['按主题阅读','按主題閱讀','Browse by theme','Тақырыппен қарау','Pumili ng tema','주제별 보기','По темам']
 copy.bookSearch=['搜索词书名称','搜尋詞書名稱','Search by title','Атауы бойынша іздеу','Hanapin sa pamagat','제목 검색','Поиск по названию']
 copy.emptyBooks=['没有匹配的词书','沒有符合的詞書','No matching titles','Сәйкес сөздік табылмады','Walang ganitong pamagat','일치하는 단어장이 없어요','Словари не найдены']
 copy.wordSearch=['搜粤语字、粤拼或英文','搜尋粵語字、粵拼或英文','Search words or meanings','Сөз не мағына','Maghanap ng salita','단어나 뜻 검색','Слово или значение']
 copy.speed=['播放语速','播放速度','Playback speed','Оқу жылдамдығы','Bilis','재생 속도','Скорость']
 copy.rate=['正常','正常','Normal','Қалыпты','Normal','보통','Обычно']
 copy.listen=['听发音','聽發音','Listen','Тыңдау','Pakinggan','발음 듣기','Слушать']
 copy.stats=['# 本词书 · @ 个词条','# 本詞書 · @ 個詞條','# wordbooks · @ entries','# сөздік · @ сөз','# diksyunaryo · @ salita','단어장 #권 · 단어 @개','Словарей: # · Слов: @']
 const tally=n=>'<span class="eb-tally">'+label('count')+' · '+count(n)+'</span>'
 function speed(){
  const item=(id,text,on)=>button(id,label(text),'class="mix-rate" aria-pressed="'+String(on)+'"')
  const prefix=current<0?'rate-':''
  return '<div role="group" class="mix-speed" aria-label="'+label('speed')+'">'+item(prefix+'normal','rate',!slowRate)+item(prefix+'slow','slow',slowRate)+'</div>'
 }
 function setRate(slow){
  if(slow!==slowRate)silence()
  slowRate=slow
  for(const b of dialog.querySelectorAll('.mix-rate'))b.setAttribute('aria-pressed',String(b.dataset.eb.endsWith('slow')===slow))
 }
 function syncVoice(){
  const el=dialog?.querySelector('.cg-voice-select')
  if(el?.selectedOptions[0])el.parentElement.dataset.short=el.selectedOptions[0].textContent.split(' · ')[0]
 }
 function brand(back){
  return button(back?'back':'close',svg('back')+'<span>CantoGo</span>',
   'class="mix-close" aria-label="'+label(back?'back':'close')+'" title="'+label(back?'back':'close')+'"')
 }
 function shell(name,content,back=true){
  silence()
  dialog.classList.toggle('eb-reading',current>=0)
  dialog.innerHTML='<div class="mix-top eb-head"><div class="mix-bar">'+brand(back)+
    '<div class="mix-voice">'+svg('voice')+'</div>'+speed()+'</div></div>'+
    '<div class="mix-inner eb-scroll">'+(back?'<div class="eb-bookhead">'+cover(getBook(),bookNumber)+'<div><div class="mix-kicker">'+label('shelf')+
    '</div><h2 id="eb-heading" tabindex="-1">'+escape(name)+'</h2></div>'+iconButton('close','close','close')+'</div>':'')+
    content+'</div><div class="eb-alert" role="status"></div><div class="eb-live mix-live" role="status"></div>'
  const voice=$('.mix-voice')
  if(window.CGVoicePicker?.mount){window.CGVoicePicker.mount(voice,language,true);syncVoice()}
  else if(window.CGVoice?.place)window.CGVoice.place(voice,language,true)
  else voice.hidden=true
  dialog.scrollTop=0
 }
 function creditsButton(){
  return typeof window.CantoBooks29?.credits==='string'&&window.CantoBooks29.credits.trim()?
   button('credits',svg('book')+escape(label('credits')),'class="eb-link" aria-haspopup="dialog"'):''
 }
 function note(){
  return '<div class="eb-notice"><p>'+Book39.t(12)+'</p>'+creditsButton()+'</div>'
 }
 function showCredits(trigger){
  silence()
  const panel=document.createElement('dialog')
  panel.className='eb-reader eb-sources cg-mix'
  panel.setAttribute('aria-labelledby','eb-credit-heading')
  panel.innerHTML='<div class="mix-top eb-head"><div class="mix-bar">'+brand(false)+'</div></div>'+
    '<div class="mix-inner eb-scroll" tabindex="0"><div class="mix-kicker">CANTO LIBRARY</div>'+
    '<h2 id="eb-credit-heading">'+label('credits')+'</h2><div class="eb-legal"></div></div>'
  const text=panel.querySelector('.eb-legal')
  for(const block of window.CantoBooks29.credits.split(/(\r?\n\r?\n)/)){
   const node=document.createElement(/^[一二三四五六七八九十]、/.test(block)?'h3':'span')
   node.textContent=block;text.append(node)
  }
  document.body.append(panel)
  panel.addEventListener('close',()=>{panel.remove();if(trigger.isConnected)focus(trigger)},{once:true})
  panel.addEventListener('keydown',ev=>trap(ev,panel))
  panel.addEventListener('click',ev=>{if(ev.target.closest('[data-eb="close"]')||outside(ev,panel))panel.close()})
  panel.showModal()
  focus(panel.querySelector('button'))
 }
 function findField(onShelf){
  return '<div class="eb-search mix-find">'+svg('search')+'<input type="search" autocomplete="off" class="mix-search" spellcheck="false" value="'+escape(onShelf?shelfFilter:query)+
    '" aria-label="'+escape(label(onShelf?'bookSearch':'search'))+'" placeholder="'+escape(label(onShelf?'bookSearch':'wordSearch'))+'">'+iconButton('clear','close','clear')+'</div>'
 }
 function renderBooks(){
  const term=clean(shelfFilter)
  let found=0
  $('[data-eb="clear"]').hidden=!shelfFilter
  $('.eb-grid').innerHTML=books.map((b,i)=>{
   if(term&&![title(b),b.zh,b.tw,b.en].some(s=>clean(s).includes(term)))return ''
   found++
   const place=position(b)
   return button('book',cover(b,i)+'<span class="eb-meta"><strong>'+escape(title(b))+'</strong>'+tally(b.words.length)+
    (place>=0?'<small class="eb-bookmark">'+label('resume')+' · <span lang="yue-HK">'+escape(b.words[place][0])+'</span></small>':'')+
    '</span>'+svg('ahead'),'data-book="'+i+'"')
  }).join('')
  $('.eb-matches').textContent=String(found)
  $('.eb-empty').textContent=found?'':label(books.length?'emptyBooks':'missing')
 }
 function shelf(previous=-1){
  bookNumber=current=-1
  const stats=label('stats').replace('#',count(books.length)).replace('@',count(books.reduce((n,b)=>n+b.words.length,0)))
  shell(label('shelf'),'<div class="mix-banner"><div class="mix-intro"><div class="mix-kicker">CANTO LIBRARY</div>'+
    '<h2 id="eb-heading" tabindex="-1">'+label('shelf')+'</h2><p>'+stats+'</p></div>'+libraryArt+'</div>'+
    '<div class="eb-tools"><div class="eb-category">'+label('category')+'<span class="eb-matches" role="status"></span></div>'+findField(true)+'</div>'+
    '<div class="eb-grid"></div><p class="eb-empty" role="status"></p>'+note(),false)
  renderBooks()
  if(previous>=0)dialog.scrollTop=shelfTop
  focus($('[data-book="'+previous+'"]')||$('#eb-heading'))
 }
 function bookList(index,again=false){
  if(!books[index])return
  if(bookNumber<0)shelfTop=dialog.scrollTop
  bookNumber=index
  const old=current
  current=-1
  if(!again){query='';listPage=0;search()}
  const b=getBook(),last=position(b)
  const resume=last>=0?button('resume',label('resume')+' · <span lang="yue-HK">'+escape(b.words[last][0])+'</span>'+svg('ahead'),
   'data-index="'+last+'" class="eb-link"'):''
  shell(title(b),Book39.render(b)+'<div class="eb-intro"><p>'+hint()+'</p>'+resume+'</div>'+
   '<div class="eb-tools"><div class="eb-count" role="status"></div>'+findField(false)+'</div>'+
   '<div class="eb-rows"></div><div class="eb-paging"></div>'+note())
  window.CGMix?.append($('.eb-intro'),'book:'+b.id,language)
  renderRows()
  focus(again?$('[data-row="'+old+'"]')||$('#eb-heading'):$('#eb-heading'))
 }
 function pager(n,total,previous,next){
  return button(previous,svg('back')+label(previous),n?'':'disabled')+
   '<span>'+count(n+1)+' / '+count(total)+'</span>'+button(next,label(next)+svg('ahead'),n+1<total?'class="eb-primary"':'disabled')
 }
 function speaker(head,i){
  const desc=escape(label('listen')+' · '+head)
  return button('listen',svg('play'),'class="mix-sound eb-speaker" data-index="'+i+'" aria-label="'+desc+'" title="'+desc+'"')
 }
 function renderRows(){
  silence()
  const start=listPage*pageSize
  const total=Math.ceil(result.length/pageSize)
  $('[data-eb="clear"]').hidden=!query
  $('.eb-count').textContent=result.length?label('count')+' · '+count(result.length):label('empty')
  $('.eb-rows').innerHTML=result.slice(start,start+pageSize).map((sourceIndex,i)=>{
   const [head,jp,form,en]=getBook().words[sourceIndex]
   return '<article class="eb-entry">'+button('row','<span class="eb-meta"><strong lang="yue-HK">'+escape(head)+'</strong> <span class="eb-jp">'+escape(jp)+'</span>'+
    (form&&form!==head?'<small>'+label('form')+' · <span lang="zh-Hans">'+escape(form)+'</span></small>':'')+
    '<span lang="en" class="eb-gloss">'+escape(en)+'</span></span>'+svg('ahead'),'data-row="'+(start+i)+'"')+
    speaker(head,start+i)+'<span class="eb-speech" role="status"></span></article>'
  }).join('')
  $('.eb-paging').innerHTML=total>1?pager(listPage,total,'prev','next'):''
 }
 function showCard(i,move=''){
  if(!Number.isInteger(i)||i<0||i>=result.length)return
  current=i
  listPage=Math.floor(i/pageSize)
  const [head,jp,form,en,origin]=wordAt(i)
  shell(title(getBook()),'<div class="eb-card"><div class="eb-audio"><h3 tabindex="-1" lang="yue-HK">'+escape(head)+'</h3>'+speaker(head,i)+'</div>'+
   '<p class="eb-jp">'+escape(jp)+'</p><div class="eb-speech" role="status"></div>'+
   '<dl><dt>'+label('form')+'</dt><dd lang="zh-Hans">'+escape(form||head)+'</dd>'+
   '<dt>'+label('meaning')+'</dt><dd lang="en">'+escape(en)+'</dd></dl>'+
   Book39.render(getBook(),wordAt(i))+'<div class="eb-paging">'+pager(i,result.length,'earlier','later')+'</div>'+
   '<p class="eb-credit">'+label('source')+' · '+escape(sourceLabel(origin))+'</p></div>'+note())
  save()
  const ctrl=move&&$('[data-eb="'+move+'"]')
  if(ctrl&&!ctrl.disabled){
   focus(ctrl)
   $('.eb-live').textContent=[head,jp,form,en].join(' · ')
  }else focus($('h3'))
 }
 function goBack(){
  if(current>=0)return bookList(bookNumber,true)
  if(bookNumber>=0)return shelf(bookNumber)
  close()
 }
 function turn(direction){
  if(current>=0)return showCard(current+direction,direction===1?'later':'earlier')
  if(bookNumber<0)return
  const n=listPage+direction
  if(n<0||n*pageSize>=result.length)return
  listPage=n
  renderRows()
  focus($('[data-row]'))
 }
 function outside(ev,box){
  if(ev.target!==box||!ev.detail)return false
  const rect=box.getBoundingClientRect()
  return ev.clientX<rect.left||ev.clientX>rect.right||ev.clientY<rect.top||ev.clientY>rect.bottom
 }
 function handle(ev){
  ev.stopPropagation()
  if(outside(ev,dialog))return close()
  const b=ev.target.closest('button[data-eb]')
  if(!b||!b.isConnected||b.disabled)return
  switch(b.dataset.eb){
   case 'close':return close()
   case 'credits':return showCredits(b)
   case 'back':return goBack()
   case 'learn':case 'drill':case 'beginHere':case 'favorite':case 'restore':case 'manage':
    return Book39.launch(getBook(),b.dataset.eb,current>=0?wordAt(current):null,close,b)
   case 'book':return bookList(Number(b.dataset.book))
   case 'row':return showCard(Number(b.dataset.row))
   case 'resume':
    query='';search();return showCard(Number(b.dataset.index))
   case 'prev':case 'earlier':return turn(-1)
   case 'next':case 'later':return turn(1)
   case 'clear':{
    const field=$('input')
    field.value=''
    if(bookNumber<0){shelfFilter='';renderBooks();focus(field);return}
    query=''
    listPage=0
    search();renderRows();focus(field);return
   }
   case 'rate-normal':case 'rate-slow':return setRate(b.dataset.eb==='rate-slow')
   case 'listen':return listen(slowRate,b)
   case 'normal':case 'slow':
    setRate(b.dataset.eb==='slow')
    return listen(slowRate,$('.eb-card .eb-speaker'))
  }
 }
 function trap(ev,box){
  ev.stopPropagation()
  if(ev.key!=='Tab')return
  const stops=[...box.querySelectorAll('button:not(:disabled):not([hidden]),input,select,[tabindex="0"]')]
  if(!stops.length)return
  const i=stops.indexOf(document.activeElement)
  if(i===-1||(ev.shiftKey?i===0:i===stops.length-1)){
   ev.preventDefault()
   focus(ev.shiftKey?stops.at(-1):stops[0])
  }
 }
 function keyboard(ev){
  trap(ev,dialog)
  if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.isComposing)return
  if(ev.target.matches('select'))return
  if(ev.target.matches('input')){
   if(ev.key==='Enter'){ev.preventDefault();focus($(bookNumber<0?'[data-book]':'[data-row]'))}
   return
  }
  if(ev.repeat&&['Enter',' ','ArrowRight','ArrowLeft'].includes(ev.key))return ev.preventDefault()
  if(bookNumber>=0&&['ArrowLeft','ArrowRight'].includes(ev.key)){
   ev.preventDefault()
   turn(ev.key==='ArrowLeft'?-1:1)
  }
 }
 function visibility(){if(document.hidden)silence()}
 function close(){
  if(!dialog)return
  const nested=document.querySelector('dialog.eb-sources[open]')
  if(nested)nested.close()
  silence()
  const box=dialog
  dialog=null
  if(box.open)box.close()
  box.remove()
  document.removeEventListener('visibilitychange',visibility)
  window.removeEventListener('pagehide',close)
  window.removeEventListener('cg-voice-change',syncVoice)
  shelfFilter='';shelfTop=0;slowRate=false
  if(returnTo?.isConnected)returnTo.focus({preventScroll:true})
  returnTo=null
  books=[];result=[];current=bookNumber=-1
 }
 function open(id){
  if(dialog?.open)return
  const data=window.CantoBooks29?.books
  books=Array.isArray(data)?data.filter(b=>b&&Array.isArray(b.words)&&b.words.length):[]
  const pref=typeof uiLocale==='string'?uiLocale:''
  language=langs.includes(pref)?pref:({en:'en','zh-Hant':'tw',kk:'kk',fil:'fil',ko:'ko',ru:'ru'}[document.documentElement.lang]||'cn')
  returnTo=document.activeElement
  dialog=document.createElement('dialog')
  const box=dialog
  dialog.className='eb-reader cg-mix'
  window.addEventListener('cg-voice-change',syncVoice)
  dialog.setAttribute('aria-labelledby','eb-heading')
  dialog.addEventListener('keydown',keyboard)
  dialog.addEventListener('click',handle)
  dialog.addEventListener('input',e=>{
   if(!e.target.matches('input'))return
   if(bookNumber<0){shelfFilter=e.target.value;renderBooks();return}
   query=e.target.value
   listPage=0
   search();renderRows()
  })
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  dialog.addEventListener('close',()=>{if(box===dialog)close()})
  document.addEventListener('visibilitychange',visibility)
  window.addEventListener('pagehide',close)
  document.body.append(dialog)
  dialog.showModal()
  const index=books.findIndex(b=>b.id===id)
  if(index<0)shelf()
  else bookList(index)
 }
 window.ExtraBooks=Object.freeze({open,close,titleFor:book=>title(book)})
})()


;
'use strict'
;(() => {
 const installed=Symbol.for('CantoGo.supplementaryBooks29')
 if(window[installed])return
 window[installed]=true
 function entry(){
  if(!window.ExtraBooks?.open||!window.CantoBooks29?.books?.length)return ''
  const texts={cn:'香港粤语词选',tw:'香港粵語詞選',en:'Wordbooks',kk:'Сөздіктер',fil:'Diksyunaryo',ko:'단어장',ru:'Словари'}
  const locale=typeof uiLocale==='string'?uiLocale:'cn'
  const text=Object.hasOwn(texts,locale)?texts[locale]:texts.cn
  return '<button type="button" data-books29 aria-haspopup="dialog">'+
   '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M5 19V6a3 3 0 0 1 3-3h11v14H8a2 2 0 0 0 0 4h11v-4M9 8h6"/></svg>'+text+'</button>'
 }
 function integrate(){
  const original=window.libraryTabs
  if(typeof original!=='function'||original[installed])return
  function extendedTabs(...args){
   const html=original.apply(this,args)
   return html.includes('data-books29')?html:html.replace(/<\/div>\s*$/,end=>entry()+end)
  }
  extendedTabs[installed]=true
  window.libraryTabs=extendedTabs
  for(const tabs of document.querySelectorAll('.lex-tabs')){
   if(!tabs.querySelector('[data-books29]'))tabs.insertAdjacentHTML('beforeend',entry())
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',integrate,{once:true})
 else integrate()
 if(document.readyState!=='complete')window.addEventListener('load',integrate,{once:true})
 document.addEventListener('click',event=>{
  const trigger=event.target.closest?.('.lex-tabs [data-books29],.home-discover [data-books29]')
  if(!trigger||trigger.disabled||document.querySelector('dialog[open]'))return
  trigger.focus({preventScroll:true})
  window.ExtraBooks.open()
 })
})()


;
'use strict'
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),esc=x=>String(x??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';')
// Keep the three catalog languages for eligibility, shuffling and scoring.
// Extra locales project the English question in place; the saved IDs stay unchanged.
const interfaceLanguages={cn:'普通话',tw:'繁體中文',en:'English',kk:'Қазақша',fil:'Filipino',ko:'한국어',ru:'Русский'}
const languageTags={cn:'zh-Hans',tw:'zh-Hant',en:'en',kk:'kk-KZ',fil:'fil-PH',ko:'ko-KR',ru:'ru-RU'}
const catalogLang=key=>['cn','tw','en'].includes(key)?key:'en'
function preference(key){try{return localStorage.getItem(key)}catch{return null}}
const savedLocale=preference('lang')
let uiLocale=Object.hasOwn(interfaceLanguages,savedLocale)?savedLocale:'cn'
let lang=catalogLang(uiLocale),dark=preference('theme')==='dark',db,words,by,topics,syll,page='home',pool=[],idx=0,route='',seen=new Set(),quiz,ans,round=[],pos=0,score=0,mode='meaning',num=0,query='',timer,current,epoch=0,move='',pending=false,backPage='home'
const translated=(key,table='text')=>{
 const data=globalThis.CantoMessages,col=data?.columns[uiLocale]
 return col===undefined?key:data[table][key]?.[col]??key
}
const L=(s,t,e)=>lang==='en'?translated(e):lang==='tw'?t:s
const uiFormat=(key,...parts)=>translated(key).replace(/\{(\d+)\}/g,(_,i)=>String(parts[i]))
function countNoun(unit,n){
 if(uiLocale==='ru'){
  const forms={new:['новое слово','новых слова','новых слов'],word:['слово','слова','слов'],task:['задание','задания','заданий'],
   daySuffix:['день','дня','дней'],question:[' вопрос',' вопроса',' вопросов'],group:['группа','группы','групп'],entry:['запись','записи','записей']}
  return forms[unit][({one:0,few:1})[new Intl.PluralRules('ru').select(n)]??2]
 }
 if(unit==='daySuffix')return uiLocale==='en'&&n!==1?'s':''
 if(unit==='new'||unit==='word'||unit==='task'){
  if(uiLocale==='ko')return '개'
  if(uiLocale==='kk')return {new:'жаңа сөз',word:'сөз',task:'тапсырма'}[unit]
  if(uiLocale==='fil')return {new:'bagong salita',word:'salita',task:'gawain'}[unit]
  return (unit==='new'?'new word':unit)+(n===1?'':'s')
 }
 return translated(unit==='entry'?(n===1?'entry':'entries'):(unit==='question'?' question':'group')+(n===1?'':'s'))
}
const paths={home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',greet:'M3 4H21V17H11L5 21V17H3ZM7 9H17M7 13H13',food:'M3 7H17V14Q17 20 10 20T3 14ZM17 9Q25 9 20 14H17M7 2V4M12 2V4',travel:'M5 17V6Q5 3 12 3T19 6V17ZM5 11H19M8 17L4 22M16 17L20 22M9 14H10M14 14H15',shop:'M4 8H20L21 21H3ZM8 10V6A4 4 0 0 1 16 6V10',daily:'M12 2V5M12 19V22M2 12H5M19 12H22M7 12A5 5 0 1 0 17 12A5 5 0 1 0 7 12M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5',work:'M2 7H22V20H2ZM8 7V4H16V7M2 11Q12 16 22 11M12 12V15',family:'M9 3A4 4 0 1 0 9 11A4 4 0 1 0 9 3M2 21Q2 14 9 14T16 21M16 4Q22 8 16 11M18 15Q22 16 22 21',health:'M8 3H16V8H21V16H16V21H8V16H3V8H8Z',feelings:'M12 21Q-2 11 4 5Q8 1 12 7Q16 1 20 5Q26 11 12 21Z',nature:'M4 20L16 8M6 17Q0 5 21 3Q20 24 6 17Z',freq:'M4 6H21M4 12H16M4 18H10',review:'M4 11A8 8 0 1 1 5 17M4 5V11H10M12 8V13L15 15',play:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]||paths.star}"/></svg>`
const btn=(a,t,id='',cls='')=>`<button type="button" class="${cls}" data-a="${a}" data-id="${esc(id)}">${t}</button>`
const bar=n=>`<div class="bar"><b style="width:${n}%"></b></div>`
const select=(id,opts,v)=>`<select id="${id}" aria-label="${id}">${Object.entries(opts).map(([k,t])=>`<option value="${esc(k)}" ${v===k?'selected':''}>${esc(t)}</option>`).join('')}</select>`
const title=k=>Book39.isBook(k)?Book39.title(k):({personal:Personal39.label(uiLocale),home:L('首页','首頁','Home'),freq:L('口语高频','口語高頻','Spoken Cantonese'),themes:L('词库','詞庫','Library'),quiz:L('小测','小測','Quiz'),progress:L('进度','進度','Progress'),settings:L('设置','設定','Settings'),saved:L('收藏夹','收藏夾','Saved')})[k]||translated(topics?.[k]?.[lang])||k
const empty=()=>`<p class="box">${L('暂无记录','暫無記錄','No records yet')}</p>`
const pager=n=>`<section class="center row">${num?btn('prev',L('上页','上頁','Prev')):''} ${num+1} ${n>20?btn('more',L('下页','下頁','Next')):''}</section>`
const stat=(a,b)=>`<div class="box"><strong>${a}</strong><small>${b}</small></div>`
function say(s){let el=dlg.open?$('#message'):$('aside');if(!el)el=$('aside');el.hidden=false;el.textContent=s;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,4000)}
async function catalog(){
 db=window.POLYU_OFFLINE.catalog;if(window.POLYU_LOCAL)globalThis.CGReview36?.apply(window.POLYU_OFFLINE.catalog.by);words=db.word.sort((a,b)=>b.freq-a.freq||Number(!!b.topic)-Number(!!a.topic))
 by=Book39.attach(db.by??Object.fromEntries(words.map(w=>[w.id,w])));amend44(by);amend45(by);topics=Object.fromEntries(db.topic.map(t=>[t.id,t]));syll=new Set(db.syll)
}
function modal(html){dlg.innerHTML=`<div class="spread"><b>CantoGo</b>${btn('close','×')}</div><p id="message" role="status"></p>${html}`;if(!dlg.open)dlg.showModal()}
function sessionValue(key,otherwise){
 try{return JSON.parse(sessionStorage.getItem(key)||sessionStorage[key]||'null')??otherwise}catch{return otherwise}
}
let guestMark=sessionValue('guestMark',{})
async function checkpoint(){
 const ok=await saveSet()
 if(window.POLYU_LOCAL&&!ok)return false
 const w=pool[idx]
 if(!w||!['freq',w.topic].includes(route))return
 const point={w:w.id,path:route}
 guestMark=point;try{sessionStorage.guestMark=JSON.stringify(point)}catch{}
}
function guestHistory(){const legacy=sessionValue('historyYue',[]);return [...(Array.isArray(legacy)?legacy:[]),...localAttempts()]}

// Browser-local snapshots. One atomic write commits both completion and the cleared active slot.
const sessionKey=()=>'learning_session_v1'
const learningId=()=>window.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
const emptyLearning=()=>({schemaVersion:1,active:null,completed:null,covered:[]})
let liveSet=null,leaveIntent=null,resetPending=false
function validSnapshot(x){
 const ids=x?.entryIds
 return x?.kind==='cards'&&typeof x.sessionId==='string'&&x.sessionId.length>0&&
  Number.isFinite(x.startedAt)&&Number.isFinite(x.updatedAt)&&x.updatedAt>=x.startedAt&&
  Array.isArray(ids)&&ids.length>0&&ids.length<=words.length+Book39.total()&&ids.every(id=>typeof id==='string'&&Object.hasOwn(by,id))&&new Set(ids).size===ids.length&&
  [x.packStart,x.currentIndex,x.packEnd].every(Number.isInteger)&&x.packStart>=0&&x.packStart<=x.currentIndex&&x.currentIndex<x.packEnd&&
  x.packEnd===Math.min(x.packStart+5,ids.length)&&Array.isArray(x.seenIds)&&x.seenIds.includes(ids[x.currentIndex])&&
  x.seenIds.every(id=>ids.slice(x.packStart,x.packEnd).includes(id))&&
  (Object.hasOwn(topics,x.route)||Book39.isBook(x.route)||['freq','saved','review'].includes(x.route))&&
  ['home','themes','freq','saved','review','personal',...(window.POLYU_LOCAL?['progress']:[])].includes(x.backPage)
}
function savedLearning(){
 const key=sessionKey()
 let raw
 try{raw=localStorage.getItem?.(key)}catch{return {...emptyLearning(),blocked:true}}
 if(raw==null)return emptyLearning()
 let data
 try{data=JSON.parse(raw)}catch{}
 if(data?.schemaVersion>1)return {...emptyLearning(),blocked:true}
 if(data?.schemaVersion===1&&Array.isArray(data.covered)&&(!data.active||validSnapshot(data.active))&&
    (!data.completed||typeof data.completed.sessionId==='string'&&Number.isFinite(data.completed.completedAt)))return data
 const fixed=emptyLearning()
 if(Array.isArray(data?.covered))fixed.covered=data.covered.filter(id=>typeof id==='string'&&Object.hasOwn(by,id))
 if(typeof data?.completed?.sessionId==='string'&&Number.isFinite(data.completed.completedAt))fixed.completed=data.completed
 if(validSnapshot(data?.active))fixed.active=data.active
 try{
  if(fixed.active||fixed.completed||fixed.covered.length)localStorage.setItem(key,JSON.stringify(fixed))
  else localStorage.removeItem(key)
 }catch{fixed.blocked=true}
 say(L('未能读取部分存档，已保留可用进度和答题记录。','未能讀取部分存檔，已保留可用進度和答題記錄。','Part of this save was unreadable. Your available progress and answers are intact.'))
 return fixed
}
function learningHomeState(data){
 const saved=savedLearning(),a=saved.active
 const covered=new Set(data.learned)
 for(const id of [...saved.covered,...readViews().ids])if(Object.hasOwn(by,id))covered.add(by[id].yue)
 const mark=guestMark
 const state={started:!!(a||saved.completed||data.events.length||covered.size||by[mark?.w]),resumeWord:a?by[a.entryIds[a.currentIndex]].yue:'',count:covered.size}
 return window.POLYU_LOCAL?LocalLesson.homeState(state,a,covered):state
}
function nextLearningSet(saved,data=studyData()){
 const omit=CGStudy38.excluded()
 const visited=new Set(data.learned)
 for(const id of [...saved.covered,...readViews().ids])if(by[id])visited.add(by[id].yue)
 const mark=(guestMark)||{}
 const anchor=saved.completed?.lastId||mark.w
 const path=saved.completed?.route||mark.path
 const themed=by[anchor]?.topic===path&&Object.hasOwn(topics,path)
 function pick(source,skip,after){
  let start=source.findIndex(w=>w.id===anchor)
  if(start<0)start=0
  else if(after)start++
  const distinct=new Set(),all=[]
  for(let n=0;n<source.length&&all.length<5;n++){
   const w=source[(start+n)%source.length]
   if(omit.has(w.id)||skip.has(w.yue)||distinct.has(w.yue))continue
   all.push(w);distinct.add(w.yue)
  }
  return all
 }
 if(themed){
  const all=pick(group(path),visited,!!saved.completed)
  if(all.length)return {path,all}
 }
 const fresh=pick(words,visited,!!saved.completed)
 if(fresh.length)return {path:'freq',all:fresh}
 const latest=new Map()
 for(const e of data.events)if(!latest.has(e.w)||latest.get(e.w).t<=e.t)latest.set(e.w,e)
 const weak=words.filter(w=>[false,0].includes(latest.get(w.id)?.ok))
 return {path:'freq',all:pick(weak.length?weak:words,new Set(),true)}
}
function openSet(saved,active){
 liveSet={sessionId:active?.sessionId||learningId(),startedAt:active?.startedAt||Date.now(),key:sessionKey(),base:saved.revision,done:false}
}
function saveProblem(){
 return L('进度未能保存，请检查浏览器存储空间后重试。','進度未能儲存，請檢查瀏覽器儲存空間後重試。','Couldn’t save your place. Check browser storage and try again.')
}
async function saveSet(complete=false){
 const set=liveSet
 if(!set||set.done)return true
 try{
  const saved=savedLearning()
  if(saved.blocked)throw Error()
  if(set.key!==sessionKey()||set.base!==saved.revision){
   say(L('另一页已更新进度。请刷新后继续，以免覆盖新存档。','另一頁已更新進度。請重新整理後繼續，以免覆蓋新存檔。','Progress changed in another tab. Reload to protect that save.'))
   return false
  }
  const now=Math.max(set.startedAt,Date.now())
  const active={kind:'cards',sessionId:set.sessionId,startedAt:set.startedAt,updatedAt:now,entryIds:pool.map(w=>w.id),
   currentIndex:idx,packStart,packEnd,seenIds:[...seen],route,backPage}
  if(!validSnapshot(active))throw Error()
  const next={...saved,active:complete?null:active,revision:learningId(),covered:[...new Set([...saved.covered,...seen])]}
  if(complete)next.completed={sessionId:set.sessionId,completedAt:now,lastId:pool[idx].id,route}
  localStorage.setItem(set.key,JSON.stringify(next))
  set.base=next.revision
  set.done=complete
  return true
 }catch{say(saveProblem());return false}
}
function startLearning(){
 const saved=savedLearning(),a=saved.active
 if(!a){
  const {path,all}=nextLearningSet(saved)
  return begin(all,0,path)
 }
 openSet(saved,a)
 pool=a.entryIds.map(id=>by[id]);idx=a.currentIndex;packStart=a.packStart;packEnd=a.packEnd
 route=a.route;backPage=a.backPage;seen=new Set(a.seenIds);page='card';move='flip'
 if(route!=='saved'){
  const skip=CGStudy38.excluded()
  if(skip.has(pool[idx].id)){
   while(idx<packEnd-1&&skip.has(pool[idx].id))seen.add(pool[++idx].id)
   const finished=skip.has(pool[idx].id)
   draw();scrollTo(0,0)
   return saveSet(finished).then(ok=>{if(ok&&finished){page='wrapup';draw()}})
  }
 }
 draw();scrollTo(0,0)
}
function exitKind(){
 if(page==='lesson'&&LocalLesson.current()?.phase==='task')return 'lesson'
 if(page==='card'&&liveSet&&!liveSet.done)return 'cards'
 if((page==='test'&&pos<round.length)||(page==='practice'&&prCurrent()))return 'quiz'
 return ''
}
function guardAction(a){
 return ['nav','quizMenu','pexit','lessonHome'].includes(a)||page==='test'&&a==='complete'
}
function closePrompt(){
 leaveIntent=null;resetPending=false
 dlg.classList.remove('learning-prompt')
 dlg.removeAttribute('aria-labelledby');dlg.removeAttribute('aria-describedby')
}
function promptLearning(title,body,stay,leave,reset=false){
 dlg.classList.add('learning-prompt')
 dlg.setAttribute('aria-labelledby','leave-title')
 dlg.setAttribute('aria-describedby','leave-info')
 dlg.innerHTML=`<h2 id="leave-title">${title}</h2><p id="leave-info">${body}</p><p role="alert" id="message" hidden></p>
  <div class="leave-actions">${btn('keepLearning',stay,'','stay')}${btn(reset?'confirmReset':'saveLeave',leave,'','exit-secondary')}</div>`
 dlg.showModal()
 dlg.querySelector('[data-a=keepLearning]').focus()
}
function askLeave(a,id,kind){
 leaveIntent={a,id,kind}
 promptLearning(L('确定要退出吗？','確定要退出嗎？','Leave for now?'),
  kind!=='quiz'?L('这次还没学完。退出会替你保存进度，下次可以从这里接着学。','這次還沒學完。退出會替你儲存進度，下次可以從這裡接著學。','We’ll save your place so you can pick up here next time.'):
  L('已作答的记录会保留。退出后，这轮小测将结束，未答的题不计分。','已作答的記錄會保留。退出後，這輪小測將結束，未答的題不計分。','Your answers will stay in your history. This quiz will end and unanswered questions won’t count.'),
  L('继续学习','繼續學習','Keep going'),kind!=='quiz'?L('保存并退出','儲存並退出','Save & exit'):L('结束小测并退出','結束小測並退出','End quiz & exit'))
}
function dismissPrompt(){
 if(!dlg.open||(!leaveIntent&&!resetPending))return
 dlg.close();closePrompt()
}
dlg.addEventListener('cancel',e=>{
 if(!leaveIntent&&!resetPending)return
 e.preventDefault()
 if(!pending)dismissPrompt()
})
dlg.addEventListener('click',e=>{
 if(e.target!==dlg||pending||!dlg.open||(!leaveIntent&&!resetPending))return
 const r=dlg.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismissPrompt()
})
async function leaveSaved(){
 const intent=leaveIntent
 if(!intent||!dlg.open||intent.kind!==exitKind())return
 if(intent.kind==='cards'&&!await saveSet())return
 if(intent.kind==='lesson'&&!await LocalLesson.save())return
 dismissPrompt()
 if(intent.a==='quizMenu')await go('home')
 await action(intent.a,intent.id,true)
 if(intent.kind!=='quiz')say(L('进度已保存','進度已儲存','Progress saved'))
}
function askReset(){
 resetPending=true
 if(window.POLYU_LOCAL)return promptLearning(settingsCopy('confirm'),settingsCopy('warning')+(globalThis.SiteRank?' '+rankCopy('boardReset'):''),L('取消','取消','Cancel'),settingsCopy('reset'),true)
 promptLearning(L('重置学习进度？','重設學習進度？','Reset learning progress?'),

  L('将清除此浏览器中的答题记录、打卡和词卡进度，保留语言和外观设置。此操作无法撤销。','將清除此瀏覽器中的答題記錄、打卡和詞卡進度，保留語言和外觀設定。此操作無法復原。','This will erase your answers, check-ins and card progress in this browser. Language and appearance settings will stay. This can’t be undone.')+(window.POLYU_LOCAL?' '+checkinCopy('reset')+(globalThis.SiteRank?' '+rankCopy('boardReset'):''):''),
  L('取消','取消','Cancel'),L('确认重置','確認重設','Reset progress'),true)
}
async function resetLearning(){
 if(!resetPending||!dlg.open||page!=='settings')return
 const tail=''
 const keys=[sessionKey(),prKey(),'theme_seen_v4'+tail,'tts_history_v4'+tail,...(window.POLYU_LOCAL?[...LessonStorage.keys,LocalLesson.goalKey,...Checkins.keys,...(globalThis.SiteRank?.pendingKeys||[])]:[])]
 let backup=[]
 try{
  if(window.POLYU_LOCAL)LocalLesson.assertResettable()
  backup=keys.map(k=>[localStorage,k,localStorage.getItem(k)])
  for(const k of ['guestMark','historyYue'])backup.push([sessionStorage,k,sessionStorage.getItem(k)])
  for(const [store,k] of backup)store.removeItem(k)
  if(window.POLYU_LOCAL)LocalLesson.resetFlags()
 }catch{
  for(const [store,k,old] of backup)try{if(old!==null&&store.getItem(k)===null)store.setItem(k,old)}catch{}
  return say(L('未能完成重置，请检查浏览器存储后重试。','未能完成重設，請檢查瀏覽器儲存後重試。','Reset failed. Check your browser storage, then try again.'))
 }
 guestMark={}
 if(window.POLYU_LOCAL)LocalLesson.clear()
 liveSet=null;pool=[];seen.clear();round=[];practice=null
 sceneMemory.delete('theme_seen_v4'+tail);prUnstored.delete(prKey())
 dismissPrompt()
 page='home';calendarOpen=false;monthOffset=0;draw();scrollTo(0,0)
 say(L('学习进度已重置','學習進度已重設','Progress reset'))
}
// One same-URL guard while a round is open. Do not trap a tab close or reload.
let learningBack=false
function guardBack(){
 const h=window.history
 if(!h?.pushState)return
 try{
  if(exitKind()&&!learningBack){
   if(!h.state?.polyuLearning)h.pushState({polyuLearning:true},'')
   learningBack=true
  }else if(!exitKind()&&learningBack){
   learningBack=false
   if(h.state?.polyuLearning)h.back()
  }
 }catch{}
}
window.addEventListener('popstate',()=>{
 if(!learningBack||!exitKind())return
 learningBack=false;guardBack()
 if(dlg.open){if(!pending)dismissPrompt();return}
 if(!pending)run(()=>action(page==='lesson'?'lessonHome':page==='card'?'nav':page==='practice'?'pexit':'complete',backPage))
})
// Read-only views of the existing records. A bookmark is a position, not an answer.
const hkDay=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10)
function studyData(){
 const events=guestHistory().filter(e=>typeof e?.w==='string'&&Object.hasOwn(by,e.w))
 const learned=new Set(),days=new Map()
 for(const e of events){
  learned.add(by[e.w].yue)
  if(/^\d{4}-\d\d-\d\d$/.test(e.day))days.set(e.day,(days.get(e.day)||0)+1)
 }
 return {events,learned,days,today:hkDay(),total:wordIndex().total,...(window.POLYU_LOCAL?LocalLesson.calendar():{})}
}
function journey({learned}=studyData()){
 const omit=CGStudy38.excluded()
 const mark=(guestMark)||{}
 const saved=by[mark.w]
 let path=saved&&saved.topic===mark.path&&topics[mark.path]?mark.path:'freq'
 let source=(path==='freq'?words:group(path)).filter(w=>!omit.has(w.id))
 // Keep the bookmarked reading even for a word with multiple readings.
 const startIn=items=>{
  const savedIndex=items.findIndex(w=>w.id===mark.w)
  let i=items.findIndex((w,j)=>j>=savedIndex&&!learned.has(w.yue))
  if(i<0)i=items.findIndex(w=>!learned.has(w.yue))
  return i
 }
 let index=startIn(source)
 if(index<0&&path!=='freq'){
  path='freq';source=words.filter(w=>!omit.has(w.id));index=startIn(source)
 }
 if(index<0)index=Math.max(0,source.findIndex(w=>w.id===mark.w))
 const all=[],taken=new Set()
 for(let i=index;i<source.length;i++){
  const w=source[i]
  if(taken.has(w.yue))continue
  taken.add(w.yue);all.push(w)
  if(all.length===5)break
 }
 return {path,all,index:0}
}
const menuIcon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${{
 personal:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2',
 quiz:'M8 5H5q-1 0-1 1v14q0 1 1 1h14q1 0 1-1V6q0-1-1-1h-3M8 3h8v4H8ZM8 14l3 3 5-6',
 info:'M12 3a9 9 0 1 0 .01 0M12 8.2v.1M12 11.6v4.6',
 search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M15 15l6 6',
 heat:'M5 18v-4m7 4V9m7 9V4',
 home:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
 themes:'M4 3h4q1 0 1 1v4q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM16 3h4q1 0 1 1v4q0 1-1 1h-4q-1 0-1-1V4q0-1 1-1ZM4 15h4q1 0 1 1v4q0 1-1 1H4q-1 0-1-1v-4q0-1 1-1ZM18 15a3 3 0 1 1-.01 0Z',
 progress:'M3 20h18M5 16v-4m7 4V8m7 8V4',
 settings:'M9.6 4 10 2h4l.5 2 2 1.2 2.2-.6 2 3.5L19 10v4l1.7 1.9-2 3.5-2.2-.6-2 1.2-.5 2h-4l-.4-2-2-1.2-2.3.6-2-3.5L5 14v-4L3.3 8l2-3.4 2.3.6L9.6 4ZM12 8.5a3.5 3.5 0 1 1-.01 0Z',
 calendar:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM8 3v4m8-4v4M3 10h18m-12 5 2 2 4-4',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',down:'m6 9 6 6 6-6',
 arrow:'M4 12h16m-6-6 6 6-6 6',check:'m5 12 4 4 10-10',
 globe:'M12 2a10 10 0 1 0 .01 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
 moon:'M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z',
 starburst:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 smile:'M12 2a10 10 0 1 0 .01 0M9 9v1m6-1v1m-7 4q4 5 8 0'
 }[k]}"/></svg>`
const displayNumber=n=>n.toLocaleString(languageTags[uiLocale])
function studyMeter({learned,total}){
 const n=learned.size
 if(window.POLYU_LOCAL)return `<h2>${L('累计答过的词','累計答過的詞','Distinct words answered')} · ${displayNumber(n)}</h2>`
 return `<div class="home-meter"><span>${n?L('已学','已學','Covered')+' <b>'+displayNumber(n)+'</b> / '+displayNumber(total)+' '+L('词','詞','words'):L('还没有答题记录','還沒有答題記錄','No answers yet')}</span>
 ${total?`<progress value="${n}" max="${total}" aria-label="${L('已学不同词数','已學不同詞數','Distinct words covered')}"></progress>`:''}</div>`
}
let calendarOpen=false,monthOffset=0
function calendarView({days,today,goal,todayWords}){
 const stamps=window.POLYU_LOCAL?Checkins.view({days,today}):null
 const [year,month]=today.split('-').map(Number)
 const first=new Date(Date.UTC(year,month-1+monthOffset,1)),prefix=first.toISOString().slice(0,7)
 const start=(first.getUTCDay()+6)%7
 const last=new Date(Date.UTC(year,month+monthOffset,0)).getUTCDate()
 const cells=Math.ceil((last+start)/7)*7
 const title=first.toLocaleDateString(languageTags[uiLocale],{month:'long',year:'numeric',timeZone:'UTC'})
 const patched=stamps?[...stamps.repaired].filter(k=>k.startsWith(prefix)).length:0
 const checked=[...days.keys()].filter(k=>k.startsWith(prefix)).length+patched
 const checkedIn=days.has(today)?L('今天已打卡','今天已打卡','Checked in today'):''
 const amount=window.POLYU_LOCAL?L(`已练 ${todayWords} / ${goal} 词`,`已練 ${todayWords} / ${goal} 詞`,uiFormat('Today · {0} / {1} words',todayWords,goal)):''
 const state=[checkedIn,amount].filter(Boolean).join(' · ')||L('今天还未打卡','今天還未打卡','Not checked in today')
 const dayCount=L(`本月已打卡 ${checked} 天`,`本月已打卡 ${checked} 天`,uiFormat('{0} day{1} this month',checked,countNoun('daySuffix',checked)))
 const summary=monthOffset?L(`已打卡 ${checked} 天`,`已打卡 ${checked} 天`,uiFormat('{0} day{1}',checked,countNoun('daySuffix',checked))):dayCount
 const toggle=L(calendarOpen?'收起月历':'展开月历',calendarOpen?'收起月曆':'展開月曆',calendarOpen?'Show this week':'Show month')
 const currentWeek=Math.floor((Number(today.slice(-2))-1+start)/7)
 const grid=Array.from({length:cells},(_,i)=>{
  const d=new Date(+first+(i-start)*86400000),key=d.toISOString().slice(0,10)
  const other=!key.startsWith(prefix),active=!other&&key===today,n=days.get(key)||0
  const label=key+(n?' · '+(window.POLYU_LOCAL?L(`已打卡，已答 ${n} 个词条`,`已打卡，已答 ${n} 個詞條`,uiFormat('Checked in, {0} entries',n)):L(`已打卡，已答 ${n} 题`,`已打卡，已答 ${n} 題`,uiFormat('Checked in, {0} answered',n))):'')
  if(stamps?.repaired.has(key))return Checkins.stamp(key,d.getUTCDate(),other,Math.floor(i/7)===currentWeek)
  return `<time datetime="${key}" title="${label}" aria-label="${label}" ${active?'aria-current="date"':''}
   class="${n?'done ':''}${other?'outside ':''}${Math.floor(i/7)===currentWeek?'this-week':''}">${d.getUTCDate()}${n?menuIcon('check'):''}</time>`
 }).join('')
 return `<section class="study-calendar${calendarOpen?' expanded':''}" aria-labelledby="calendar-title">
  <div class="calendar-heading"><h2 id="calendar-title">${menuIcon('calendar')}${L('打卡日历','打卡日曆','Check-ins')}</h2>
   <div class="month-nav"><button type="button" data-a="calendarMove" data-id="-1" aria-label="${L('上个月','上個月','Previous month')}" ${first.getUTCFullYear()<=1900?'disabled':''}>${menuIcon('left')}</button>
   <strong aria-live="polite">${title}</strong>
   <button type="button" data-a="calendarMove" data-id="1" aria-label="${L('下个月','下個月','Next month')}" ${monthOffset===0?'disabled':''}>${menuIcon('right')}</button></div>
   <button type="button" class="calendar-toggle" data-a="calendarToggle" aria-controls="study-days" aria-expanded="${calendarOpen}" aria-label="${toggle}">${calendarOpen?L('本周','本週','Week'):title}${menuIcon('down')}</button>
  </div>
  <div class="calendar-grid" id="study-days">
    ${L('一 二 三 四 五 六 日','一 二 三 四 五 六 日','Mo Tu We Th Fr Sa Su').split(' ').map(d=>`<span>${d}</span>`).join('')}${grid}
  </div>
  <div class="calendar-meta"><b class="${days.has(today)&&!monthOffset?'checked':''}">${monthOffset?title:state}</b><span>${summary}${patched?Checkins.patchedCount(patched):''}</span></div>
  ${stamps?Checkins.footer(stamps):''}
 </section>`
}


function shortcutArt(kind){
 const art={
  cards:'<g transform="rotate(-13 19 20)"><rect x="7" y="6" width="21" height="28" rx="4" fill="#9ad28d"/></g><g transform="rotate(10 25 21)"><rect x="14" y="7" width="21" height="28" rx="4" fill="#fff"/><path d="M19 24l5-11 5 11m-8-4h6M20 29h9"/></g>',
  quiz:'<path fill="#fff" d="M10 6h20a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4h-9l-8 6v-6h-3a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z"/><path d="M15.5 15a4.6 4.6 0 1 1 7 3.8Q20 20 20 21.3m0 3.5v.1" stroke-width="2.8"/><path stroke-width="1.8" fill="#fcb673" d="m33 22 2 4 4 2-4 2-2 5-2-5-4-2 4-2Z"/>',
  progress:'<rect x="6" y="23" width="6" height="10" rx="2" fill="#fff"/><rect x="17" y="18" width="6" height="15" rx="2" fill="#b9e8d2"/><rect x="28" y="12" width="6" height="21" rx="2" fill="#6ec49d"/><path d="m5 17 9-8 6 3L31 4m-6 0h6v5"/>'
 }
 return `<span class="shortcut-art ${kind}"><svg viewBox="0 0 40 40" aria-hidden="true">${art[kind]}</svg></span>`
}
// World literature, with localized excerpts and source credits. Sources and notes are in SPEC.md.
const homeReadings=[{"cn":["我可否把你","比作夏日？","莎士比亚《十四行诗》第十八首"],"tw":["我可否把你","比作夏日？","莎士比亞《十四行詩》第十八首"],"en":["Shall I compare thee","to a summer’s day?","Shakespeare · Sonnet 18"],"kk":["Сені жаздың бір күніне","теңесем бе?","Шекспир · 18-сонет"],"fil":["Maihahambing ba kita","sa isang araw ng tag-araw?","Shakespeare · Soneto 18"],"ko":["그대를 여름날에","비겨 볼까요?","셰익스피어 · 소네트 18"],"ru":["Сравнить ли мне тебя","с летним днём?","Шекспир · Сонет 18"]},{"cn":["长风破浪会有时，","直挂云帆济沧海。","李白《行路难·其一》"],"tw":["長風破浪會有時，","直掛雲帆濟滄海。","李白《行路難·其一》"],"en":["My day will come to ride the waves,","sails high across the sea.","Li Bai · The Hard Road I"],"kk":["Толқын жарар күн туар,","желкен керіп, теңіз кешем.","Ли Бай · «Қиын жол» I"],"fil":["Darating ang araw na hahawiin ko","ang alon, layag sa laot.","Li Bai · Ang Mahirap na Daan I"],"ko":["거센 물결을 가를 날이 오리니,","돛을 높이 달고 바다를 건너리.","이백 · 〈행로난〉 제1수"],"ru":["Придёт пора рассечь волну","и под парусом пересечь море.","Ли Бо · «Труден путь» I"]},{"cn":["那是最好的时代，","也是最坏的时代。","狄更斯《双城记》"],"tw":["那是最好的時代，","也是最壞的時代。","狄更斯《雙城記》"],"en":["It was the best of times,","it was the worst of times…","Dickens · A Tale of Two Cities"],"kk":["Ол ең жақсы заман еді,","ең жаман заман да сол еді.","Диккенс · «Екі қала туралы хикая»"],"fil":["Iyon ang pinakamainam na panahon,","iyon din ang pinakamasama.","Dickens · Kuwento ng Dalawang Lungsod"],"ko":["가장 좋은 시절이었다.","가장 나쁜 시절이기도 했다.","디킨스 · 《두 도시 이야기》"],"ru":["Это были лучшие времена,","это были худшие времена.","Диккенс · «Повесть о двух городах»"]},{"cn":["最动人的，","莫过于一颗温柔的心。","简·奥斯汀《爱玛》"],"tw":["最動人的，","莫過於一顆溫柔的心。","珍·奧斯汀《愛瑪》"],"en":["There is no charm equal","to tenderness of heart.","Jane Austen · Emma"],"kk":["Жүрек жылуынан асқан","тартымдылық жоқ.","Джейн Остин · «Эмма»"],"fil":["Walang kasinghalina","ang pusong mahinahon.","Jane Austen · Emma"],"ko":["다정한 마음만큼","매력적인 것은 없다.","제인 오스틴 · 《에마》"],"ru":["Нет ничего пленительнее","нежного сердца.","Джейн Остин · «Эмма»"]},{"cn":["但愿人长久，","千里共婵娟。","苏轼《水调歌头》"],"tw":["但願人長久，","千里共嬋娟。","蘇軾《水調歌頭》"],"en":["May we live long and share this moon,","a thousand miles apart.","Su Shi · Water Melody"],"kk":["Ғұмырымыз ұзақ болсын,","алыста жүрсек те, айымыз бір.","Су Ши · «Су әуені»"],"fil":["Mabuhay sana tayong matagal,","iisang buwan kahit magkalayo.","Su Shi · Himig ng Tubig"],"ko":["오래도록 살아,","천 리 밖에서도 함께 달을 보기를.","소식 · 〈수조가두〉"],"ru":["Жить бы нам долго и любоваться","одной луной за тысячу вёрст.","Су Ши · «Напев воды»"]},{"cn":["我们走了出来，","又见满天星辰。","但丁《神曲·地狱篇》"],"tw":["我們走了出來，","又見滿天星辰。","但丁《神曲·地獄篇》"],"en":["And so we came out","to see the stars again.","Dante · Inferno"],"kk":["Сөйтіп, сыртқа шықтық та,","жұлдыздарды қайта көрдік.","Данте · «Тозақ»"],"fil":["At lumabas kami upang","muling makita ang mga bituin.","Dante · Impiyerno"],"ko":["그렇게 밖으로 나와","다시 별들을 보았다.","단테 · 《신곡》 지옥편"],"ru":["И вот мы вышли,","чтобы снова увидеть звёзды.","Данте · «Ад»"]},{"cn":["爱凭心看，","不凭眼看。","莎士比亚《仲夏夜之梦》"],"tw":["愛憑心看，","不憑眼看。","莎士比亞《仲夏夜之夢》"],"en":["Love looks not with the eyes","but with the mind.","Shakespeare · A Midsummer Night’s Dream"],"kk":["Махаббат көзбен емес,","көңілмен көреді.","Шекспир · «Жазғы түнгі түс»"],"fil":["Sa puso tumitingin ang pag-ibig,","hindi sa mga mata.","Shakespeare · Panaginip sa Gabi ng Tag-araw"],"ko":["사랑은 눈이 아니라","마음으로 본다.","셰익스피어 · 《한여름 밤의 꿈》"],"ru":["Любовь глядит не глазами,","а сердцем.","Шекспир · «Сон в летнюю ночь»"]},{"cn":["行到水穷处，","坐看云起时。","王维《终南别业》"],"tw":["行到水窮處，","坐看雲起時。","王維《終南別業》"],"en":["I walk to where the stream ends,","sit and watch the clouds rise.","Wang Wei · My Zhongnan Retreat"],"kk":["Бұлақ біткен жерге жетіп,","отырып бұлттың көтерілуін көрем.","Ван Вэй · «Чжуннаньдағы үйім»"],"fil":["Sa dulo ng batis, uupo ako","at tatanawin ang pag-angat ng ulap.","Wang Wei · Tahanan sa Zhongnan"],"ko":["물이 다한 곳까지 걸어가","앉아서 구름이 이는 걸 본다.","왕유 · 〈종남별업〉"],"ru":["Дойду до истока ручья,","сяду смотреть, как встают облака.","Ван Вэй · «Дом в горах Чжуннань»"]},{"cn":["爱着，或是爱过，","便已足够。","雨果《悲惨世界》"],"tw":["愛著，或是愛過，","便已足夠。","雨果《悲慘世界》"],"en":["To love, or to have loved,","is enough.","Victor Hugo · Les Misérables"],"kk":["Сүю немесе бір кездері сүйген болу —","осының өзі жетеді.","Виктор Гюго · «Аласталғандар»"],"fil":["Ang umibig o minsang umibig,","sapat na iyon.","Victor Hugo · Les Misérables"],"ko":["사랑하거나 사랑해 보았다면,","그것으로 충분하다.","빅토르 위고 · 《레 미제라블》"],"ru":["Любить или когда-то любить —","этого довольно.","Виктор Гюго · «Отверженные»"]},{"cn":["若为错过太阳而流泪，","你也会错过星辰。","泰戈尔《飞鸟集》"],"tw":["若為錯過太陽而流淚，","你也會錯過星辰。","泰戈爾《飛鳥集》"],"en":["If you shed tears when you miss the sun,","you also miss the stars.","Tagore · Stray Birds"],"kk":["Күнді көрмедім деп жыласаң,","жұлдыздарды да көрмейсің.","Тагор · «Кезбе құстар»"],"fil":["Kung iiyak ka sa paglubog ng araw,","di mo rin makikita ang mga bituin.","Tagore · Mga Ibong Gala"],"ko":["해를 놓쳐 눈물 흘리면","별들도 놓치게 된다.","타고르 · 《떠도는 새들》"],"ru":["Плачешь, что упустил солнце, —","упустишь и звёзды.","Тагор · «Залётные птицы»"]},{"cn":["山重水复疑无路，","柳暗花明又一村。","陆游《游山西村》"],"tw":["山重水複疑無路，","柳暗花明又一村。","陸游《遊山西村》"],"en":["Hills and streams bar the way, then","willows, flowers, another village.","Lu You · A Visit to Shanxi Village"],"kk":["Тау мен судан жол жоқтай.","Тал мен гүл арасынан ауыл көрінді.","Лу Ю · «Шаньси ауылында»"],"fil":["Akala ko’y wala nang daan.","Sa likod ng mga bulaklak, isang nayon.","Lu You · Pagdalaw sa Nayon ng Shanxi"],"ko":["산과 물에 길이 끊긴 듯하더니","버들과 꽃 사이 또 한 마을.","육유 · 〈유산서촌〉"],"ru":["За горами и реками нет пути?","А за ивами в цвету — деревня.","Лу Ю · «В деревне Шаньси»"]},{"cn":["希望是只小鸟，","栖在灵魂深处。","狄金森《希望是有羽毛的东西》"],"tw":["希望是隻小鳥，","棲在靈魂深處。","狄金森《希望是有羽毛的東西》"],"en":["“Hope” is the thing with feathers","That perches in the soul…","Emily Dickinson · Poem 314"],"kk":["Үміт деген — жанға қонған","қанатты бір тіршілік.","Эмили Дикинсон · 314-өлең"],"fil":["Ang pag-asa’y nilalang na may pakpak","na dumadapo sa kaluluwa.","Emily Dickinson · Tula 314"],"ko":["희망은 영혼에 깃드는","깃털 달린 것.","에밀리 디킨슨 · 시 314번"],"ru":["Надежда — крылатое создание,","что живёт в душе.","Эмили Дикинсон · Стихотворение 314"]},{"cn":["海内存知己，","天涯若比邻。","王勃《送杜少府之任蜀州》"],"tw":["海內存知己，","天涯若比鄰。","王勃《送杜少府之任蜀州》"],"en":["With a kindred spirit in the world,","even its far edge feels next door.","Wang Bo · Farewell to Du"],"kk":["Дүниеде сырласың болса,","жердің шеті де іргеңде.","Ван Бо · «Думен қоштасу»"],"fil":["Kung may kaibigang tapat,","kahit dulo ng mundo’y malapit.","Wang Bo · Paalam kay Du"],"ko":["세상에 마음이 통하는 벗이 있다면","땅끝도 이웃과 같네.","왕발 · 〈두소부를 촉주로 보내며〉"],"ru":["Если есть на свете близкий друг,","и край земли — по соседству.","Ван Бо · «Провожая Ду»"]},{"cn":["明日黎明，田野初白，","我就动身。","雨果《明日黎明》"],"tw":["明日黎明，田野初白，","我就動身。","雨果《明日黎明》"],"en":["Tomorrow at dawn, as the fields","turn pale, I’ll set out.","Victor Hugo · Tomorrow at Dawn"],"kk":["Ертең таң сәріде, дала ағарғанда,","жолға шығамын.","Виктор Гюго · «Ертең таң сәріде»"],"fil":["Bukas, sa pagbukang-liwayway,","pagliwanag ng bukid, aalis ako.","Victor Hugo · Bukas ng Madaling Araw"],"ko":["내일 새벽, 들녘이 희어질 때","나는 길을 떠나리.","빅토르 위고 · 〈내일 새벽〉"],"ru":["Завтра на заре, когда светлеют поля,","я отправлюсь в путь.","Виктор Гюго · «Завтра на заре»"]},{"cn":["织成我们的，","也是织梦的丝缕。","莎士比亚《暴风雨》"],"tw":["織成我們的，","也是織夢的絲縷。","莎士比亞《暴風雨》"],"en":["We are such stuff","as dreams are made on…","Shakespeare · The Tempest"],"kk":["Біз де түс тоқылған","жіптен тоқылғанбыз.","Шекспир · «Дауыл»"],"fil":["Yari tayo sa mismong","pinaghahabian ng mga panaginip.","Shakespeare · Ang Bagyo"],"ko":["우리는 꿈을 짓는 것과","같은 재료로 빚어졌다.","셰익스피어 · 《폭풍우》"],"ru":["Мы сотканы из той же ткани,","что и сны.","Шекспир · «Буря»"]},{"cn":["冬天来了，","春天还会远吗？","雪莱《西风颂》"],"tw":["冬天來了，","春天還會遠嗎？","雪萊《西風頌》"],"en":["If Winter comes,","can Spring be far behind?","Shelley · Ode to the West Wind"],"kk":["Қыс келсе,","көктем де алыс па?","Шелли · «Батыс желіне ода»"],"fil":["Kapag dumating ang taglamig,","malayo pa ba ang tagsibol?","Shelley · Oda sa Hanging Kanluran"],"ko":["겨울이 오면,","봄이 멀 수 있으랴?","셸리 · 〈서풍에 부치는 노래〉"],"ru":["Если пришла зима,","далеко ли до весны?","Шелли · «Ода западному ветру»"]},{"cn":["两岸猿声啼不住，","轻舟已过万重山。","李白《早发白帝城》"],"tw":["兩岸猿聲啼不住，","輕舟已過萬重山。","李白《早發白帝城》"],"en":["Gibbons still call from either bank.","My boat has passed ten thousand peaks.","Li Bai · Leaving Baidi at Dawn"],"kk":["Жағадан маймыл үні тынбай жатып,","қайығым сан таудан асты.","Ли Бай · «Байдиден таң ата»"],"fil":["Di pa tapos ang huni ng mga unggoy,","nalampasan na ng bangka ang libong bundok.","Li Bai · Pag-alis sa Baidi"],"ko":["양쪽 언덕 원숭이 울음 그치기 전,","가벼운 배는 벌써 만 겹 산을 지났네.","이백 · 〈조발백제성〉"],"ru":["Ещё кричат гиббоны у реки,","а лодка миновала тысячи гор.","Ли Бо · «На заре из Байди»"]}]
function readingDay42(now){
 const d=new Date(now)
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
const classics42=(()=>{
 const key='cantogo.home.excerpt.v1',n=homeReadings.length
 // The former second reading is still the first click. Seven visits all
 // seventeen slots. Fall back to one if a future table is divisible by seven.
 const step=n%7?7:1
 let day,offset
 function current(now){
  const today=readingDay42(now)
  if(today!==day){
   day=today
   offset=0
   try{
    const saved=JSON.parse(sessionStorage.getItem(key))
    if(saved?.day===day&&Number.isInteger(saved.offset)&&saved.offset>=0&&saved.offset<n)
     offset=saved.offset
   }catch{} // Restricted storage or damaged JSON: keep using this page's cursor.
  }
  return offset
 }
 function pair(now,locale,advance=false){
  current(now)
  if(advance){
   offset=(offset+step)%n
   try{sessionStorage.setItem(key,JSON.stringify({day,offset}))}catch{}
  }
  return [dailyExcerpt(now,locale,offset),dailyExcerpt(now,locale,offset+step)]
 }
 function attach(main){
  const original=main.querySelector('.home-boost .h35-next')
  const line=main.querySelector('.home-boost .h35-lines p')
  const cite=line?.querySelector('cite')
  if(!original||!cite)return
  // Keep the existing icon, native button and translations without the old
  // two-node toggle. CGStudy38 attaches its title/credit renderer immediately after.
  const next=original.cloneNode(true),label=document.createElement('small')
  label.textContent=next.title
  next.style.gridAutoFlow='column'
  next.style.columnGap='4px'
  next.style.flexShrink='0'
  next.append(label)
  next.addEventListener('click',()=>{
   const [[a,b,credit]]=pair(Date.now(),uiLocale,true)
   line.firstChild.textContent=a+(['cn','tw'].includes(uiLocale)?'':' ')+b
   cite.textContent=credit
  })
  original.replaceWith(next)
 }
 return {pair,attach}
})()
function dailyExcerpt(now=Date.now(),locale=uiLocale,offset=0){
 // Use local calendar components, not elapsed hours: DST never skips a verse.
 const day=readingDay42(now)
 const n=homeReadings.length
 const work=homeReadings[(((day+offset)%n)+n)%n]
 return work[locale]||work.en
}
function welcome({started,resumeWord,count}){
 if(resumeWord)return {
  greeting:L('欢迎回来！','歡迎回來！','Welcome back!'),
  context:L(`上次停在「${esc(resumeWord)}」`,`上次停在「${esc(resumeWord)}」`,uiFormat('Last word · {0}',esc(resumeWord)))
 }
 if(started){
  const n=displayNumber(count)
  return {
   greeting:L('又见面了！','又見面了！','Good to see you again!'),
   context:count?L(`累计已学 ${n} 词`,`累計已學 ${n} 詞`,uiFormat('{0} {1} so far',n,countNoun('word',count))):''
  }
 }
 return {greeting:L('你好，新朋友！','你好，新朋友！','Nice to meet you!'),context:''}
}
function homeDiscover(){
 const film=window.CantoFilm
 const books=window.ExtraBooks?.open&&window.CantoBooks29?.books
 if(!film&&!books?.length)return ''
 const titles={
  cn:['香港粤语词选','本','句','种声音','词头'],tw:['香港粵語詞選','本','句','種聲音','詞頭'],
  en:['Wordbooks','books','lines','voices','words'],kk:['Сөздіктер','кітап','сөйлем','дауыс','сөз'],
  fil:['Mga talasalitaan','aklat','linya','boses','salita'],ko:['단어장','권','문장','가지 목소리','단어'],
  ru:['Словари','книг','фразы','голосов','слов']
 }
 const [bookTitle,bookUnit,lineUnit,voiceUnit,wordUnit]=titles[uiLocale]||titles.en
 const count=(n,u)=>n.toLocaleString('en-US')+' '+u
 const svg=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
 const tile=(attrs,title,meta,path)=>`<button type="button" ${attrs} aria-haspopup="dialog">${svg(path)}<span><strong>${esc(title)}</strong><small>${esc(meta)}</small></span></button>`
 const links=[]
 if(film){
  const voices=window.CGVoice&&window.CGVoicePicker?5:Number(document.getElementById?.('cg-film-demo')?.dataset.voices)||0
  const meta=film.summary(uiLocale)
  links.push(tile('class="film-link" data-a="film"',film.title(uiLocale),meta,'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z"/>'))
 }
 if(books?.length){
  const total=books.reduce((n,b)=>n+b.words.length,0)
  const meta=['cn','tw'].includes(uiLocale)?books.length+bookUnit+' · '+total.toLocaleString('en-US')+wordUnit:count(books.length,bookUnit)+' · '+count(total,wordUnit)
  links.push(tile('data-books29',bookTitle,meta,'<path d="M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14"/>'))
 }
 return '<div class="home-discover">'+links.join('')+'</div>'
}
function home(){
 const data=studyData(),{path}=journey(data),state=learningHomeState(data)
 const {greeting,context}=welcome(state)
 const now=Date.now()
 const [[first,second,credit],[line1,line2,byline]]=classics42.pair(now,uiLocale)
 const reading=line1+(['cn','tw'].includes(uiLocale)?'':' ')+line2
 const start=state.started?L('继续学习','繼續學習','Continue learning'):L('开始学习','開始學習','Start learning')
 const tile=(type,name,sub,action,id='')=>btn(action,`${shortcutArt(type)}<span class="shortcut-copy"><strong>${name}</strong><small>${sub}</small></span>${menuIcon('right')}`,id,'shortcut')
 const discovery=homeDiscover()
 return `<div class="learning-home">
  <div class="home-top">
   ${discovery?'<div class="home-stage">':''}
   <div class="home-hero">
    <div class="home-greeting">${icon('daily')}<span>${greeting}</span></div>
    <h1 class="home-quote"><span>${esc(first)}</span> <span>${esc(second)}</span></h1>
    <p class="quote-credit"><cite>${esc(credit)}</cite></p>
    ${context?`<div class="home-context">${context}</div>`:''}
    ${words.length?btn('start',menuIcon('smile')+start+menuIcon('arrow'),path,'go-study'):empty()}
    <div class="home-tram" aria-hidden="true">${art()}</div>
   </div>
   ${discovery?discovery+'</div>':''}
   ${calendarView(data)}
  </div>
  ${window.POLYU_LOCAL?Checkins.welcome(data.goal):''}
  <section class="home-boost" aria-labelledby="boost-title">
   <h2 id="boost-title">${menuIcon('starburst')}${L('名著选读','名著選讀','From the classics')}</h2>
   <p>${esc(reading)}<cite>${esc(byline)}</cite></p>
   ${db?.topic?.some(t=>isCampus(t.id))?`<button type="button" class="campus-link" data-a="campus">${L('校园粤语','校園粵語','Campus Cantonese')}${menuIcon('arrow')}</button>`:''}
  </section>
  <div class="home-shortcuts">
   ${tile('cards',L('主题词卡','主題詞卡','Flashcards by theme'),L('从一个场景开始，把想说的话慢慢学会。','從一個場景開始，把想說的話慢慢學會。','Pick a situation and find the words you want to say.'),'nav','themes')}
   ${words.length?tile('quiz',L('小测闯关','小測闖關','Quick quiz'),L('错一题没关系，那正是记住它的开始。','錯一題沒關係，那正是記住它的開始。','It’s okay to miss one. That’s often how a word sticks.'),'quizMenu'):''}
   ${tile('progress',L('错题与进度','錯題與進度','Mistakes & progress'),L('回头看看，你已经比起点走远了多少。','回頭看看，你已經比起點走遠了多少。','Look back and see how far you’ve come.'),'nav','progress')}
  </div>
 </div>`
}
function progressView(){
 const data=studyData(),{learned,events}=data
 const attempts=events.filter(e=>e.ok===1||e.ok===0||typeof e.ok==='boolean')
 const misses=new Map()
 for(const e of attempts)if(!e.ok)misses.set(e.w,(misses.get(e.w)||0)+1)
 const sorted=[...misses].sort((a,b)=>b[1]-a[1])
 const correct=attempts.filter(e=>e.ok).length
 const rate=attempts.length?Math.round(100*correct/attempts.length)+'%':'—'
 if(window.POLYU_LOCAL)return lessonProgress(LocalLesson.progress(),data,sorted,{rate,correct,attempts:attempts.length})
 const weak=sorted.slice(0,10)
 return `<div class="nav-view"><h1>${title('progress')}</h1>
  <section class="box">${studyMeter(data)}
   <p>${window.POLYU_LOCAL?L('相同词头只计一次。打卡按本地日期和设置中的偏好计算。','相同詞頭只計一次。打卡按本地日期和設定中的偏好計算。','Identical headwords count once here. Check-ins follow your local date and settings.'):L('每个答过题的词只计一次，按香港日期打卡。','每個答過題的詞只計一次，按香港日期打卡。','Each distinct word answered counts once. Check-ins use Hong Kong dates.')}</p>
   ${`<small>${L('练习记录保存在此浏览器，旧记录没有正误信息时不计入正确率。','練習記錄儲存在此瀏覽器，舊記錄沒有正誤資料時不計入正確率。','Practice stays in this browser. Older answers without results are excluded from accuracy.')}</small>
`}
  </section>
  ${learned.size?`<section class="box"><h2>${L('最近练过','最近練過','Recently practised')}</h2><p>${([...new Set(events.slice().reverse().map(e=>by[e.w].yue))]).slice(0,12).map(esc).join(' · ')}</p></section>`:''}
  ${attempts.length?`<section class="box"><h2>${L('正确率','正確率','Accuracy')}　${rate}</h2><h3>${L('常错词','常錯詞','Frequently missed')}</h3>
   ${weak.map(([id,n])=>`<div class="line spread"><b>${esc(by[id].yue)}</b><small>${esc(by[id].jp)}</small><span>${L('答错','答錯','Missed')} × ${n}</span></div>`).join('')||empty()}</section>`:''}
 </div>`
}
let fromPersonal39=false
function personalData39(){
 const data=studyData(), stamps=Checkins.view(data)
 const attempts=data.events.filter(e=>e.ok===1||e.ok===0||typeof e.ok==='boolean')
 const correct=attempts.filter(e=>e.ok).length
 const days=new Set([...data.days.keys(),...stamps.repaired])
 let fav=0
 try{fav=Book39.allSaved(LocalLesson.flags()).length}catch(err){LocalLesson.failure(err)}
 return {lang:uiLocale,settings:title('settings'),days:days.size,n:data.todayWords,goal:data.goal,fav,
    known:CGStudy38.excluded().size,answers:attempts.length,correct,
    rate:attempts.length?Math.round(100*correct/attempts.length)+'%':'—',tested:new Set(attempts.map(e=>e.w)).size}
}
function settingsView(){
 if(window.POLYU_LOCAL)return (fromPersonal39?`<div class="me39-return"><button class="me39-back" data-a="nav" data-id="personal">${menuIcon('left')}${esc(title('personal'))}</button></div>`:'')+preferencesView()
 return `<div class="nav-view"><h1>${title('settings')}</h1>
  ${voiceSettings()}
  <section class="box spread">
   <h2 id="tap-title">${L('答题音效','答題音效','Answer sounds')}</h2>
   <button type="button" class="tap-switch" role="switch" aria-labelledby="tap-title" aria-checked="${answerTap.enabled}" data-a="toggleTap">
    <i aria-hidden="true"></i>${answerTap.enabled?L('已开启','已開啟','On'):L('已关闭','已關閉','Off')}
   </button>
  </section>
  ${window.POLYU_LOCAL&&typeof ProgressTransfer!=='undefined'?ProgressTransfer.view():''}
  <section class="box spread"><h2>${L('学习进度','學習進度','Learning progress')}</h2>${btn('resetLearning',L('重置进度','重設進度','Reset progress'))}</section>
  <section class="box spread"><h2>${L('外观','外觀','Appearance')}</h2>${btn('dark',(dark?icon('daily'):menuIcon('moon'))+(dark?L('切换浅色','切換淺色','Light mode'):L('切换深色','切換深色','Dark mode')))}</section>
  </div>`
}
function quizMenu(){openPracticeMenu(false)}
async function quickQuiz(id){
 if(window.POLYU_LOCAL)LocalLesson.clock()
 if(!Object.keys(modes()).slice(0,4).includes(id))return
 if(practiceMenu?.inGroup){
  mode=id;await startQuiz('',CGStudy38.studied())
  if(page==='test'){dlg.close();draw();scrollTo(0,0)}
  return
 }
 const {path,all}=journey()
 if(!all.length)return
 // Reuse the normal quiz and its return-to-cards state without writing a bookmark or an answer.
 mode=id;backPage='home';pool=all;packStart=idx=0;packEnd=pool.length;route=path;seen=new Set(pool.map(w=>w.id))
 await startQuiz()
 if(page==='test'){dlg.close();draw();scrollTo(0,0)}
}
function checkinMessage(){
 const data=studyData(),{today,days}=data
 if(!days.has(today))return ''
 return `<p role="status" class="checkin-note">${menuIcon('calendar')}${L('今天已打卡','今天已打卡','Checked in today')}${window.POLYU_LOCAL?Checkins.receipt(data):''}</p>`
}
function optionMenu(label,id,options,current){
 const language=id==='lang',listId=language?'language-list':'goal-list'
 const choices=Object.entries(options).map(([key,name])=>
  `<button role="menuitemradio" type="button" class="language-choice" tabindex="-1"
   ${language?`lang="${languageTags[key]}" data-language="${key}"`:`data-goal="${key}"`}
   aria-checked="${current===key}" data-value="${key}">${esc(name)}<span aria-hidden="true">${menuIcon('check')}</span></button>`).join('')
 return `<div class="language-field${language?'':' goal-field'}" data-picker="${id}">
  <button type="button" class="language-trigger" aria-label="${esc(label)} · ${esc(options[current])}" aria-expanded="false" aria-haspopup="menu" aria-controls="${listId}">
   ${language?menuIcon('globe'):''}<span>${esc(options[current])}</span>${menuIcon('down')}
  </button>
  <div id="${listId}" class="choice-list" role="menu" aria-label="${esc(label)}" hidden>${choices}</div>
  <span hidden>${select(id,options,current)}</span>
 </div>`
}
const languagePicker=label=>optionMenu(label,'lang',interfaceLanguages,uiLocale)
function closeMenus(except=null,restore=false){
 for(const field of document.querySelectorAll('.language-field:has(.choice-list:not([hidden]))')){
  if(field===except)continue
  field.querySelector('.choice-list').hidden=true
  const trigger=field.querySelector('.language-trigger')
  trigger.setAttribute('aria-expanded','false')
  if(restore)trigger.focus({preventScroll:true})
 }
}
function focusOption(item){
 item.focus({preventScroll:true})
 item.scrollIntoView?.({block:'nearest'})
}
function openMenu(field,first){
 closeMenus(field)
 const list=field.querySelector('.choice-list')
 list.hidden=false
 field.querySelector('.language-trigger').setAttribute('aria-expanded','true')
 const options=[...list.querySelectorAll('button')]
 if(field.classList.contains('goal-field'))list.scrollIntoView?.({block:'nearest',behavior:'instant'})
 focusOption(first==='first'?options[0]:first==='last'?options.at(-1):list.querySelector('[aria-checked=true]'))
}
function languageKeys(e){
 const field=e.target.closest?.('.language-field')
 if(!field)return
 const list=field.querySelector('.choice-list')
 if(e.key==='Escape'){closeMenus(null,true);return}
 if(e.key==='Tab'){closeMenus();return}
 const items=[...list.querySelectorAll('button')]
 const i=items.indexOf(e.target)
 const to={ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1}
 if(!Object.hasOwn(to,e.key))return
 e.preventDefault()
 if(list.hidden)return openMenu(field,e.key==='ArrowUp'||e.key==='End'?'last':'first')
 focusOption(items[to[e.key]])
}
function siteHeader(active){
 const language=L('界面语言','介面語言','Interface language')
 const theme=dark?L('切换浅色','切換淺色','Light mode'):L('切换深色','切換深色','Dark mode')
 return `<span class="brand"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="#146346" stroke="none"/><path d="M10 11h20v15H19l-7 5v-5h-2Z" stroke="#f5ffed" stroke-width="2.5"/><path d="M15 16h10m-10 5h6" stroke="#d7f997" stroke-width="2.5"/></svg>CantoGo</span>
 <nav aria-label="${L('主导航','主導覽','Main navigation')}">${['home','themes','quiz','personal','settings'].map(k=>`<button type="button" class="${k===active?'active':''}" ${k===active?'aria-current="page"':''} data-a="${k==='quiz'?'quizMenu':'nav'}" data-id="${k}" ${k==='quiz'?'aria-haspopup="dialog"':''}>${k==='home'?icon('home'):menuIcon(k==='themes'?'home':k)}${title(k)}</button>`).join('')}</nav>
 <div class="row app-tools"><button type="button" class="flat progress-switch" data-a="nav" data-id="progress" ${active==='progress'?'aria-current="page"':''} aria-label="${title('progress')}" title="${title('progress')}">${menuIcon('progress')}</button><button type="button" class="flat theme-switch" data-a="dark" aria-label="${theme}" title="${theme}">${dark?icon('daily'):menuIcon('moon')}</button>
 ${languagePicker(language)}
 </div>`
}
// Library is a projection. The original, filtered list remains the card/quiz pool.
function libraryTabs(){
 const tab=(key,label,glyph)=>`<button type="button" data-a="nav" data-id="${key}" ${key===page?'aria-current="page"':''}>${glyph}${label}</button>`
 return `<div class="lex-tabs" role="group" aria-label="${title('themes')}">
  ${tab('themes',L('按主题','按主題','By theme'),menuIcon('themes'))}
  ${tab('freq',L('按高频','按高頻','By frequency'),icon('freq'))}
 </div>`
}
// One number per single reading. Only entries sharing a reading need a list.
function readingOffsets(entries){
 const groups=new Map()
 entries.forEach((w,index)=>{
  const key=JSON.stringify([w.yue,w.jp])
  const first=groups.get(key)
  if(first===undefined)groups.set(key,index)
  else if(Array.isArray(first))first.push(index)
  else groups.set(key,[first,index])
 })
 return [...groups.values()]
}
function groupReadings(entries,start=0,end=undefined,groups=readingOffsets(entries)){
 return groups.slice(start,end).map(row=>(Array.isArray(row)?row:[row]).map(index=>({w:entries[index],index})))
}
const lexArrow=()=>`<span class="lex-arrow" aria-hidden="true">${menuIcon('right')}</span>`
const reviewText44={
 kk:['Тек жеке таңбалардың оқылуы расталды','Сөз бөліктерінің оқылуы тексерілді','Сөздіктерде басқа оқылуы бар','Тұтас сөзге дерек жеткіліксіз','Оқылуы сөздікте бар','Оқылуы сөздіктермен салыстырылды. Мағынасы анықтама ретінде берілген. Барлық синтезделген жазба жеке тыңдалған жоқ.','Жиілік дерегі жоқ'],
 fil:['Tunog ng mga karakter lang ang natiyak','Sinuri ang bigkas ng mga bahagi','May ibang bigkas sa diksyunaryo','Kulang ang batayan para sa buong salita','Nasa diksyunaryo ang bigkas','Itinugma ang bigkas sa mga talasalitaan. Gabay lang ang mga kahulugan. Hindi pa napakinggan ang lahat ng sintetikong audio.','Walang datos sa dalas'],
 ko:['글자별 발음만 확인됨','낱말 구성 요소의 발음 확인','사전에 다른 발음이 있어요','낱말 전체의 발음 근거가 부족해요','사전에 수록된 발음','단어 목록과 발음을 대조했습니다. 뜻은 참고용입니다. 합성 음성을 모두 듣고 검수한 것은 아닙니다.','빈도 자료 없음'],
 ru:['Подтверждено чтение отдельных знаков','Чтение частей слова сверено','В словарях есть другое чтение','Для слова целиком мало данных','Чтение есть в словаре','Чтения сверены со словарями. Значения даны для справки. Не все синтезированные записи прослушаны.','Нет данных о частоте']
}
function evidenceText44(i,fallback){return reviewText44[uiLocale]?.[i]||fallback}
function noFreq44(){return evidenceText44(6,L('无词频数据','無詞頻資料','No frequency data'))}
const evidence44=new Map()
for(const [status,ids] of Object.entries({"alternative":"y23 wn-89-0 wn-129-0 wn-361-1 wn-436-0 wn-497-1 wn-499-0 wn-552-0 wn-553-0 wn-567-1 wn-641-1 wn-693-0 wn-706-0 wn-727-0 wn-882-0 wn-883-1 wn-901-1 wn-1051-0 wn-1126-0 wn-1131-0 wn-1260-0 wn-1280-1 wn-1767-0 wn-1973-1 wn-2008-0 wn-2009-0 wn-2009-1 wn-2010-0 wn-2010-1 wn-2288-1 wn-2325-0 wn-2455-0 wn-2483-0 wn-2536-0 wn-2730-1 wn-2773-0 wn-2777-1 wn-2963-0 wn-3252-0 wn-3279-0 wn-3785-0 wn-3820-0 wn-3959-0 wn-4011-0 wn-4011-1 wn-4218-0 wn-4233-0 wn-4244-0 wn-4359-0 wn-4590-0 wn-4600-0 wn-4782-0 wn-4924-0 wn-5071-0 wn-5076-0 wn-5084-0 wn-5229-0 wn-5243-0 wn-5247-1 wn-5260-0 wn-5585-0 wn-5587-0 wn-5733-0 wn-5844-0 wn-5889-0 wn-6196-0 wn-6526-0 wn-6527-0 wn-6528-0 wn-6530-1 wn-6717-0 wn-6723-1 wn-6744-0 wn-7001-0 wn-7026-0 wn-7129-0 wn-7406-1 wn-7415-0 wn-7715-0 wn-7981-0 wn-8047-0 wn-8051-1 wn-8058-0 wn-8059-0 wn-8060-0 wn-8216-0 wn-8218-1 wn-8333-0 wn-8350-0 wn-8680-0 wn-8691-0 wn-9316-1 wn-9440-1 wn-9492-0 wn-9533-0 wn-9611-1 wn-9636-0 wn-9679-0 wn-10028-0 wn-10116-0 wn-10118-1 wn-10130-0 wn-10203-0 wn-10276-0 wn-10408-0 wn-10418-1 wn-10430-0 wn-10515-0 wn-10626-0 wn-10637-0 wn-10657-0 wn-10675-1 wn-10676-1 wn-10677-1 wn-10763-0 wn-10807-0 wn-10990-0 wn-11080-0 wn-11245-1 wn-11288-1 wn-11438-1 wn-11812-1 wn-12055-1 wn-12137-0 wn-12496-0 wn-12615-1 wn-12852-0 wn-12918-0 wn-13013-0 wn-13013-1 wn-13322-0 wn-13336-0 wn-13530-0 wn-13549-0 wn-13550-0 wn-13636-0 wn-13640-0 wn-13751-0 wn-13752-0 wn-13753-0 wn-13778-0 wn-13789-0 wn-13917-0 wn-13933-0 wn-14199-0 wn-14359-0 wn-14366-0 wn-14445-0 wn-14467-0 wn-14468-1 wn-14522-0 wn-14527-1 wn-14614-0 wn-14620-1 wn-14622-0 wn-14625-0 wn-14670-0 wn-14674-0 wn-14790-0 wn-14802-0 wn-15023-1 wn-15169-0 wn-15227-0 wn-15533-0 wn-15622-0 wn-15683-1 wn-15800-0 wn-15800-1 wn-15802-0 wn-15840-0 wn-15934-0 wn-16055-0 wn-16130-0 wn-16183-0 wn-16213-0 wn-16213-1 wn-16214-0 wn-16228-0 campus-directions-08 campus-dorm-01","letters_only":"y29 y32 wn-1-0 wn-1-1 wn-3-0 wn-5-0 wn-30-0 wn-49-0 wn-51-0 wn-64-0 wn-73-0 wn-74-0 wn-78-0 wn-79-0 wn-92-0 wn-93-0 wn-102-0 wn-103-0 wn-110-0 wn-130-0 wn-134-0 wn-137-0 wn-138-0 wn-153-0 wn-157-0 wn-158-0 wn-159-0 wn-198-0 wn-199-0 wn-209-0 wn-238-0 wn-247-0 wn-248-0 wn-249-0 wn-250-0 wn-254-0 wn-257-0 wn-269-0 wn-271-0 wn-276-0 wn-278-0 wn-309-0 wn-309-1 wn-333-0 wn-334-0 wn-338-0 wn-339-0 wn-346-0 wn-347-0 wn-352-0 wn-353-0 wn-358-0 wn-360-0 wn-360-1 wn-365-0 wn-440-0 wn-442-0 wn-446-0 wn-448-0 wn-454-0 wn-455-0 wn-456-0 wn-457-0 wn-463-0 wn-464-0 wn-465-0 wn-466-0 wn-467-0 wn-477-0 wn-478-0 wn-480-0 wn-493-0 wn-494-0 wn-495-0 wn-496-0 wn-498-0 wn-498-1 wn-500-0 wn-500-1 wn-513-0 wn-514-0 wn-519-0 wn-520-0 wn-521-0 wn-522-0 wn-523-0 wn-533-0 wn-535-0 wn-550-0 wn-592-0 wn-613-0 wn-614-0 wn-617-0 wn-628-0 wn-629-0 wn-630-0 wn-631-0 wn-633-0 wn-634-0 wn-672-0 wn-689-0 wn-695-0 wn-729-0 wn-738-0 wn-739-0 wn-742-0 wn-755-0 wn-756-0 wn-757-0 wn-759-0 wn-761-0 wn-763-0 wn-765-0 wn-767-0 wn-775-0 wn-776-0 wn-783-0 wn-796-0 wn-797-0 wn-798-0 wn-799-0 wn-801-0 wn-802-0 wn-804-0 wn-820-0 wn-850-0 wn-899-0 wn-899-1 wn-904-0 wn-904-1 wn-905-0 wn-905-1 wn-906-0 wn-906-1 wn-907-0 wn-908-0 wn-910-0 wn-910-1 wn-911-0 wn-912-0 wn-913-0 wn-915-0 wn-931-0 wn-942-0 wn-944-0 wn-945-0 wn-946-0 wn-949-0 wn-950-0 wn-950-1 wn-967-0 wn-968-0 wn-969-0 wn-970-0 wn-971-0 wn-984-0 wn-987-0 wn-988-0 wn-990-0 wn-990-1 wn-992-0 wn-993-0 wn-997-0 wn-998-0 wn-999-0 wn-1000-0 wn-1001-0 wn-1002-0 wn-1035-0 wn-1036-0 wn-1046-0 wn-1047-0 wn-1048-0 wn-1049-0 wn-1050-0 wn-1104-0 wn-1105-0 wn-1108-0 wn-1109-0 wn-1113-0 wn-1114-0 wn-1115-0 wn-1132-0 wn-1133-0 wn-1134-0 wn-1135-0 wn-1138-0 wn-1141-0 wn-1151-0 wn-1153-0 wn-1155-0 wn-1157-0 wn-1160-0 wn-1161-0 wn-1162-0 wn-1166-0 wn-1166-1 wn-1174-0 wn-1178-0 wn-1179-0 wn-1180-0 wn-1186-0 wn-1190-0 wn-1191-0 wn-1192-0 wn-1199-0 wn-1200-0 wn-1201-0 wn-1202-0 wn-1211-0 wn-1213-0 wn-1214-0 wn-1215-0 wn-1216-0 wn-1217-0 wn-1219-0 wn-1220-0 wn-1221-0 wn-1245-0 wn-1246-0 wn-1247-0 wn-1256-0 wn-1264-0 wn-1270-0 wn-1271-0 wn-1272-0 wn-1273-0 wn-1274-0 wn-1294-0 wn-1297-0 wn-1299-0 wn-1306-0 wn-1308-0 wn-1309-0 wn-1316-0 wn-1319-0 wn-1322-0 wn-1331-0 wn-1337-0 wn-1352-0 wn-1353-0 wn-1355-0 wn-1357-0 wn-1358-0 wn-1360-0 wn-1362-0 wn-1363-0 wn-1364-0 wn-1365-0 wn-1366-0 wn-1367-0 wn-1371-0 wn-1374-0 wn-1375-0 wn-1376-0 wn-1377-0 wn-1378-0 wn-1383-0 wn-1384-0 wn-1385-0 wn-1386-0 wn-1393-0 wn-1403-0 wn-1404-0 wn-1405-0 wn-1413-0 wn-1423-0 wn-1426-0 wn-1437-0 wn-1438-0 wn-1439-0 wn-1450-0 wn-1451-0 wn-1460-0 wn-1470-0 wn-1471-0 wn-1472-0 wn-1474-0 wn-1476-0 wn-1485-0 wn-1488-0 wn-1494-0 wn-1510-0 wn-1521-0 wn-1537-0 wn-1539-0 wn-1540-0 wn-1541-0 wn-1548-0 wn-1549-0 wn-1553-0 wn-1600-0 wn-1601-0 wn-1604-0 wn-1606-0 wn-1611-0 wn-1613-0 wn-1617-0 wn-1618-0 wn-1622-0 wn-1626-0 wn-1636-0 wn-1637-0 wn-1638-0 wn-1648-0 wn-1648-1 wn-1659-0 wn-1667-0 wn-1677-0 wn-1678-0 wn-1679-0 wn-1683-0 wn-1684-0 wn-1685-0 wn-1686-0 wn-1687-0 wn-1688-0 wn-1696-0 wn-1698-0 wn-1714-0 wn-1715-0 wn-1716-0 wn-1717-0 wn-1718-0 wn-1724-0 wn-1725-0 wn-1730-0 wn-1731-0 wn-1737-0 wn-1738-0 wn-1741-0 wn-1742-0 wn-1748-0 wn-1751-0 wn-1754-0 wn-1755-0 wn-1756-0 wn-1757-0 wn-1768-0 wn-1777-0 wn-1778-0 wn-1779-0 wn-1780-0 wn-1801-0 wn-1806-0 wn-1820-0 wn-1826-0 wn-1844-0 wn-1846-0 wn-1847-0 wn-1848-0 wn-1849-0 wn-1850-0 wn-1860-0 wn-1870-0 wn-1878-0 wn-1887-0 wn-1888-0 wn-1894-0 wn-1895-0 wn-1912-0 wn-1916-0 wn-1917-0 wn-1918-0 wn-1922-0 wn-1935-0 wn-1936-0 wn-1943-0 wn-1953-0 wn-1969-0 wn-1988-0 wn-1988-1 wn-1989-0 wn-1990-0 wn-2017-0 wn-2019-0 wn-2020-0 wn-2023-0 wn-2026-0 wn-2028-0 wn-2029-0 wn-2030-0 wn-2044-0 wn-2045-0 wn-2048-0 wn-2049-0 wn-2058-0 wn-2059-0 wn-2060-0 wn-2061-0 wn-2063-0 wn-2086-0 wn-2088-0 wn-2092-0 wn-2093-0 wn-2094-0 wn-2095-0 wn-2096-0 wn-2097-0 wn-2100-0 wn-2105-0 wn-2106-0 wn-2111-0 wn-2112-0 wn-2113-0 wn-2114-0 wn-2118-0 wn-2119-0 wn-2120-0 wn-2127-0 wn-2131-0 wn-2154-0 wn-2155-0 wn-2157-0 wn-2159-0 wn-2161-0 wn-2166-0 wn-2190-0 wn-2192-0 wn-2200-0 wn-2214-0 wn-2220-0 wn-2222-0 wn-2223-0 wn-2224-0 wn-2225-0 wn-2226-0 wn-2227-0 wn-2228-0 wn-2229-0 wn-2230-0 wn-2249-0 wn-2250-0 wn-2251-0 wn-2252-0 wn-2253-0 wn-2254-0 wn-2255-0 wn-2257-0 wn-2258-0 wn-2267-0 wn-2268-0 wn-2269-0 wn-2279-0 wn-2280-0 wn-2284-0 wn-2292-1 wn-2293-0 wn-2294-0 wn-2295-0 wn-2297-0 wn-2299-0 wn-2301-0 wn-2303-0 wn-2305-0 wn-2308-0 wn-2309-0 wn-2313-0 wn-2314-0 wn-2339-0 wn-2340-0 wn-2341-0 wn-2342-0 wn-2349-0 wn-2361-0 wn-2365-0 wn-2366-0 wn-2370-0 wn-2372-0 wn-2373-0 wn-2374-0 wn-2375-0 wn-2376-0 wn-2377-0 wn-2378-0 wn-2390-0 wn-2391-0 wn-2392-0 wn-2393-0 wn-2394-0 wn-2395-0 wn-2399-0 wn-2400-0 wn-2409-0 wn-2410-0 wn-2411-0 wn-2412-0 wn-2418-0 wn-2429-0 wn-2430-0 wn-2431-0 wn-2432-0 wn-2433-0 wn-2434-0 wn-2436-0 wn-2450-0 wn-2452-0 wn-2453-0 wn-2460-0 wn-2462-0 wn-2464-0 wn-2465-0 wn-2472-0 wn-2473-0 wn-2478-0 wn-2479-0 wn-2480-0 wn-2481-0 wn-2490-0 wn-2491-0 wn-2504-0 wn-2506-0 wn-2507-0 wn-2509-0 wn-2510-0 wn-2513-0 wn-2514-0 wn-2516-0 wn-2538-0 wn-2538-1 wn-2551-0 wn-2552-0 wn-2553-0 wn-2557-0 wn-2558-0 wn-2559-0 wn-2569-0 wn-2570-0 wn-2570-1 wn-2571-0 wn-2572-0 wn-2572-1 wn-2573-0 wn-2584-0 wn-2585-0 wn-2586-0 wn-2587-0 wn-2588-0 wn-2589-0 wn-2599-0 wn-2600-0 wn-2601-0 wn-2608-0 wn-2614-0 wn-2615-0 wn-2616-0 wn-2622-0 wn-2623-0 wn-2623-1 wn-2627-0 wn-2628-0 wn-2643-0 wn-2644-0 wn-2645-0 wn-2646-0 wn-2647-0 wn-2648-0 wn-2654-0 wn-2655-0 wn-2656-0 wn-2662-0 wn-2663-0 wn-2668-0 wn-2669-0 wn-2670-0 wn-2671-0 wn-2685-0 wn-2686-0 wn-2687-0 wn-2695-0 wn-2707-0 wn-2710-0 wn-2711-0 wn-2720-0 wn-2727-0 wn-2731-0 wn-2731-1 wn-2740-0 wn-2741-0 wn-2742-0 wn-2749-0 wn-2750-0 wn-2753-0 wn-2754-0 wn-2755-0 wn-2755-1 wn-2756-0 wn-2760-0 wn-2772-0 wn-2782-0 wn-2783-0 wn-2784-0 wn-2786-0 wn-2787-0 wn-2788-0 wn-2789-0 wn-2790-0 wn-2809-0 wn-2810-0 wn-2812-0 wn-2814-0 wn-2835-0 wn-2838-0 wn-2846-0 wn-2871-0 wn-2871-1 wn-2873-0 wn-2884-0 wn-2884-1 wn-2897-0 wn-2902-0 wn-2933-0 wn-2934-0 wn-2935-0 wn-2936-0 wn-2937-0 wn-2957-0 wn-2958-0 wn-2960-0 wn-2961-0 wn-2977-0 wn-2978-0 wn-2979-0 wn-2980-0 wn-2984-0 wn-3000-0 wn-3001-0 wn-3003-0 wn-3014-0 wn-3015-0 wn-3029-0 wn-3030-0 wn-3031-0 wn-3049-0 wn-3075-0 wn-3076-0 wn-3084-0 wn-3089-0 wn-3111-0 wn-3115-0 wn-3116-0 wn-3117-0 wn-3118-0 wn-3119-0 wn-3136-0 wn-3146-0 wn-3147-0 wn-3154-0 wn-3160-0 wn-3162-0 wn-3170-0 wn-3171-0 wn-3172-0 wn-3178-0 wn-3179-0 wn-3183-0 wn-3192-0 wn-3207-0 wn-3216-0 wn-3217-0 wn-3218-0 wn-3219-0 wn-3220-0 wn-3223-0 wn-3224-0 wn-3249-0 wn-3301-0 wn-3302-0 wn-3303-0 wn-3304-0 wn-3305-0 wn-3306-0 wn-3307-0 wn-3309-0 wn-3321-0 wn-3323-0 wn-3333-0 wn-3334-0 wn-3354-0 wn-3357-0 wn-3358-0 wn-3359-0 wn-3359-1 wn-3360-0 wn-3360-1 wn-3361-0 wn-3362-0 wn-3363-0 wn-3364-0 wn-3373-0 wn-3374-0 wn-3415-0 wn-3416-0 wn-3434-0 wn-3473-0 wn-3486-0 wn-3487-0 wn-3490-0 wn-3528-0 wn-3533-0 wn-3535-0 wn-3537-0 wn-3538-0 wn-3584-0 wn-3590-0 wn-3599-0 wn-3600-0 wn-3610-0 wn-3611-0 wn-3615-0 wn-3618-0 wn-3661-0 wn-3669-0 wn-3670-0 wn-3672-0 wn-3673-0 wn-3674-0 wn-3682-0 wn-3692-0 wn-3693-0 wn-3703-0 wn-3704-0 wn-3705-0 wn-3706-0 wn-3707-0 wn-3708-0 wn-3709-0 wn-3721-0 wn-3722-0 wn-3723-0 wn-3724-0 wn-3726-0 wn-3764-0 wn-3765-0 wn-3766-0 wn-3767-0 wn-3768-0 wn-3769-0 wn-3777-0 wn-3778-0 wn-3779-0 wn-3780-0 wn-3781-0 wn-3782-0 wn-3783-0 wn-3806-0 wn-3807-0 wn-3817-0 wn-3831-0 wn-3870-0 wn-3871-0 wn-3907-0 wn-3921-0 wn-3922-0 wn-3923-0 wn-3984-0 wn-3985-0 wn-3986-0 wn-3997-0 wn-3998-0 wn-4005-0 wn-4015-0 wn-4015-1 wn-4029-0 wn-4031-0 wn-4032-0 wn-4033-0 wn-4034-0 wn-4044-0 wn-4049-0 wn-4063-0 wn-4065-0 wn-4065-1 wn-4066-0 wn-4067-0 wn-4067-1 wn-4079-0 wn-4080-0 wn-4081-0 wn-4081-1 wn-4085-0 wn-4086-0 wn-4096-0 wn-4114-0 wn-4120-0 wn-4121-0 wn-4122-0 wn-4143-0 wn-4145-0 wn-4146-0 wn-4147-0 wn-4149-0 wn-4151-0 wn-4160-0 wn-4161-0 wn-4163-0 wn-4169-0 wn-4170-0 wn-4172-0 wn-4189-0 wn-4190-0 wn-4191-0 wn-4192-0 wn-4193-0 wn-4194-0 wn-4196-0 wn-4196-1 wn-4197-0 wn-4199-0 wn-4202-0 wn-4207-0 wn-4250-0 wn-4254-0 wn-4261-0 wn-4262-0 wn-4263-0 wn-4264-0 wn-4267-0 wn-4268-0 wn-4271-0 wn-4272-0 wn-4273-0 wn-4285-0 wn-4296-0 wn-4297-0 wn-4298-0 wn-4299-0 wn-4300-0 wn-4301-0 wn-4319-0 wn-4320-0 wn-4322-0 wn-4323-0 wn-4324-0 wn-4325-0 wn-4326-0 wn-4334-0 wn-4335-0 wn-4336-0 wn-4337-0 wn-4354-0 wn-4355-0 wn-4364-0 wn-4365-0 wn-4366-0 wn-4367-0 wn-4367-1 wn-4378-0 wn-4379-0 wn-4380-0 wn-4381-0 wn-4387-0 wn-4388-0 wn-4389-0 wn-4396-0 wn-4397-0 wn-4399-0 wn-4400-0 wn-4401-0 wn-4406-0 wn-4416-0 wn-4418-0 wn-4422-0 wn-4424-0 wn-4440-0 wn-4441-0 wn-4446-0 wn-4455-0 wn-4456-0 wn-4457-0 wn-4460-0 wn-4461-0 wn-4466-0 wn-4489-0 wn-4500-0 wn-4505-0 wn-4509-0 wn-4510-0 wn-4517-0 wn-4538-0 wn-4545-0 wn-4553-0 wn-4556-0 wn-4566-0 wn-4567-0 wn-4568-0 wn-4569-0 wn-4570-0 wn-4571-0 wn-4572-0 wn-4573-0 wn-4574-0 wn-4576-0 wn-4576-1 wn-4579-0 wn-4582-0 wn-4584-0 wn-4608-0 wn-4610-0 wn-4611-0 wn-4612-0 wn-4613-0 wn-4614-0 wn-4616-0 wn-4619-0 wn-4620-0 wn-4645-0 wn-4651-0 wn-4652-0 wn-4653-0 wn-4654-0 wn-4655-0 wn-4658-0 wn-4659-0 wn-4660-0 wn-4661-0 wn-4662-0 wn-4663-0 wn-4664-0 wn-4665-0 wn-4666-0 wn-4689-0 wn-4690-0 wn-4696-0 wn-4697-0 wn-4698-0 wn-4700-0 wn-4705-0 wn-4709-0 wn-4712-0 wn-4716-0 wn-4717-0 wn-4718-0 wn-4719-0 wn-4724-0 wn-4725-0 wn-4726-0 wn-4740-0 wn-4742-0 wn-4746-0 wn-4747-0 wn-4766-0 wn-4767-0 wn-4771-0 wn-4773-0 wn-4775-0 wn-4776-0 wn-4780-0 wn-4783-0 wn-4784-0 wn-4790-0 wn-4795-0 wn-4796-0 wn-4796-1 wn-4807-0 wn-4817-0 wn-4820-0 wn-4825-0 wn-4826-0 wn-4837-0 wn-4839-0 wn-4848-0 wn-4849-0 wn-4852-0 wn-4853-0 wn-4857-0 wn-4860-0 wn-4861-0 wn-4871-0 wn-4883-0 wn-4884-0 wn-4886-0 wn-4901-0 wn-4906-0 wn-4907-0 wn-4908-0 wn-4909-0 wn-4917-0 wn-4918-0 wn-4919-0 wn-4920-0 wn-4921-0 wn-4925-0 wn-4926-0 wn-4927-0 wn-4935-0 wn-4940-0 wn-4941-0 wn-4943-0 wn-4947-0 wn-4947-1 wn-4974-0 wn-4975-0 wn-4980-0 wn-4983-0 wn-4984-0 wn-4985-0 wn-4996-0 wn-5001-0 wn-5018-0 wn-5019-0 wn-5020-0 wn-5030-0 wn-5031-0 wn-5062-0 wn-5066-0 wn-5069-0 wn-5095-0 wn-5116-0 wn-5122-0 wn-5161-0 wn-5163-0 wn-5164-0 wn-5165-0 wn-5177-0 wn-5179-0 wn-5182-0 wn-5195-0 wn-5196-0 wn-5206-0 wn-5233-0 wn-5238-0 wn-5273-0 wn-5279-0 wn-5324-0 wn-5325-0 wn-5330-0 wn-5331-0 wn-5332-0 wn-5333-0 wn-5336-0 wn-5337-0 wn-5338-0 wn-5339-0 wn-5346-0 wn-5358-0 wn-5359-0 wn-5360-0 wn-5389-0 wn-5390-0 wn-5392-0 wn-5393-0 wn-5394-0 wn-5402-0 wn-5406-0 wn-5407-0 wn-5408-0 wn-5413-0 wn-5418-0 wn-5419-0 wn-5420-0 wn-5421-0 wn-5422-0 wn-5428-0 wn-5430-0 wn-5434-0 wn-5435-0 wn-5438-0 wn-5439-0 wn-5442-0 wn-5444-0 wn-5454-0 wn-5455-0 wn-5456-0 wn-5457-0 wn-5459-0 wn-5472-0 wn-5473-0 wn-5474-0 wn-5475-0 wn-5478-0 wn-5480-0 wn-5482-0 wn-5483-0 wn-5491-0 wn-5493-0 wn-5495-0 wn-5497-0 wn-5499-0 wn-5500-0 wn-5501-0 wn-5502-0 wn-5503-0 wn-5504-0 wn-5505-0 wn-5508-0 wn-5512-0 wn-5524-0 wn-5526-0 wn-5527-0 wn-5528-0 wn-5529-0 wn-5531-0 wn-5532-0 wn-5548-0 wn-5553-0 wn-5573-0 wn-5575-0 wn-5589-0 wn-5590-0 wn-5621-0 wn-5622-0 wn-5623-0 wn-5624-0 wn-5626-0 wn-5628-0 wn-5630-0 wn-5635-0 wn-5635-1 wn-5638-0 wn-5647-0 wn-5648-0 wn-5649-0 wn-5650-0 wn-5652-0 wn-5653-0 wn-5656-0 wn-5657-0 wn-5670-0 wn-5671-0 wn-5672-0 wn-5672-1 wn-5673-0 wn-5674-0 wn-5675-0 wn-5676-0 wn-5677-0 wn-5678-0 wn-5679-0 wn-5680-0 wn-5681-0 wn-5683-0 wn-5692-0 wn-5705-0 wn-5716-0 wn-5717-0 wn-5718-0 wn-5719-0 wn-5721-0 wn-5722-0 wn-5723-0 wn-5727-0 wn-5728-0 wn-5729-0 wn-5731-0 wn-5739-0 wn-5740-0 wn-5741-0 wn-5742-0 wn-5743-0 wn-5745-0 wn-5746-0 wn-5755-0 wn-5782-0 wn-5788-0 wn-5789-0 wn-5790-0 wn-5792-0 wn-5806-0 wn-5808-0 wn-5810-0 wn-5811-0 wn-5814-0 wn-5833-0 wn-5840-0 wn-5848-0 wn-5849-0 wn-5850-0 wn-5851-0 wn-5852-0 wn-5860-0 wn-5867-0 wn-5871-0 wn-5878-0 wn-5884-0 wn-5885-0 wn-5886-0 wn-5890-0 wn-5890-1 wn-5908-0 wn-5909-0 wn-5915-0 wn-5916-0 wn-5917-0 wn-5926-0 wn-5941-0 wn-5942-0 wn-5943-0 wn-5951-0 wn-5960-0 wn-5961-0 wn-5962-0 wn-5963-0 wn-5964-0 wn-5965-0 wn-5966-0 wn-5967-0 wn-5982-0 wn-5983-0 wn-5989-0 wn-5990-0 wn-5991-0 wn-5992-0 wn-5993-0 wn-5996-0 wn-5997-0 wn-6010-0 wn-6011-0 wn-6013-0 wn-6014-0 wn-6017-0 wn-6020-0 wn-6032-0 wn-6034-0 wn-6035-0 wn-6036-0 wn-6037-0 wn-6038-0 wn-6039-0 wn-6052-0 wn-6053-0 wn-6054-0 wn-6058-0 wn-6064-0 wn-6065-0 wn-6072-0 wn-6074-0 wn-6081-0 wn-6083-0 wn-6087-0 wn-6088-0 wn-6104-0 wn-6105-0 wn-6108-0 wn-6110-0 wn-6118-0 wn-6119-0 wn-6122-0 wn-6126-0 wn-6129-0 wn-6142-0 wn-6152-0 wn-6152-1 wn-6153-0 wn-6173-0 wn-6174-0 wn-6181-0 wn-6185-0 wn-6190-0 wn-6191-0 wn-6193-0 wn-6195-0 wn-6197-0 wn-6200-0 wn-6206-0 wn-6207-0 wn-6208-0 wn-6210-0 wn-6211-0 wn-6213-0 wn-6215-0 wn-6221-0 wn-6222-0 wn-6223-0 wn-6224-0 wn-6225-0 wn-6226-0 wn-6230-0 wn-6232-0 wn-6269-0 wn-6270-0 wn-6271-0 wn-6272-0 wn-6282-0 wn-6283-0 wn-6285-0 wn-6286-0 wn-6287-0 wn-6288-0 wn-6300-0 wn-6301-0 wn-6312-0 wn-6314-0 wn-6321-0 wn-6323-0 wn-6324-0 wn-6340-0 wn-6341-0 wn-6342-0 wn-6343-0 wn-6344-0 wn-6345-0 wn-6346-0 wn-6347-0 wn-6350-0 wn-6351-0 wn-6352-0 wn-6353-0 wn-6358-0 wn-6360-0 wn-6369-0 wn-6370-0 wn-6373-0 wn-6374-0 wn-6385-0 wn-6386-0 wn-6387-0 wn-6388-0 wn-6393-0 wn-6394-0 wn-6407-0 wn-6410-0 wn-6416-0 wn-6417-0 wn-6418-0 wn-6426-0 wn-6427-0 wn-6433-0 wn-6435-0 wn-6437-0 wn-6442-0 wn-6443-0 wn-6468-0 wn-6469-0 wn-6473-0 wn-6478-0 wn-6480-0 wn-6486-0 wn-6487-0 wn-6494-0 wn-6502-0 wn-6504-0 wn-6505-0 wn-6506-0 wn-6524-0 wn-6525-0 wn-6541-0 wn-6599-0 wn-6600-0 wn-6617-0 wn-6618-0 wn-6619-0 wn-6620-0 wn-6621-0 wn-6648-0 wn-6649-0 wn-6650-0 wn-6655-0 wn-6657-0 wn-6660-0 wn-6663-0 wn-6664-0 wn-6665-0 wn-6675-0 wn-6677-0 wn-6700-0 wn-6701-0 wn-6706-0 wn-6707-0 wn-6712-0 wn-6714-0 wn-6725-0 wn-6726-0 wn-6728-0 wn-6730-0 wn-6731-0 wn-6731-1 wn-6732-0 wn-6753-0 wn-6755-0 wn-6756-0 wn-6761-0 wn-6775-0 wn-6775-1 wn-6783-0 wn-6784-0 wn-6788-0 wn-6789-0 wn-6790-0 wn-6791-0 wn-6793-0 wn-6803-0 wn-6806-0 wn-6808-0 wn-6809-0 wn-6826-0 wn-6827-0 wn-6828-0 wn-6829-0 wn-6830-0 wn-6832-0 wn-6833-0 wn-6833-1 wn-6834-0 wn-6841-0 wn-6842-0 wn-6844-0 wn-6845-0 wn-6846-0 wn-6857-0 wn-6868-0 wn-6869-0 wn-6879-0 wn-6890-0 wn-6899-0 wn-6900-0 wn-6901-0 wn-6905-0 wn-6919-0 wn-6920-0 wn-6921-0 wn-6935-0 wn-6936-0 wn-6938-0 wn-6939-0 wn-6941-0 wn-6942-0 wn-6944-0 wn-6952-0 wn-7019-0 wn-7021-0 wn-7022-0 wn-7036-0 wn-7053-0 wn-7055-0 wn-7056-0 wn-7057-0 wn-7059-0 wn-7062-0 wn-7071-0 wn-7090-0 wn-7091-0 wn-7092-0 wn-7101-0 wn-7119-0 wn-7123-0 wn-7126-0 wn-7130-0 wn-7130-1 wn-7132-0 wn-7140-0 wn-7200-0 wn-7204-0 wn-7222-0 wn-7223-0 wn-7224-0 wn-7225-0 wn-7238-0 wn-7242-0 wn-7243-0 wn-7244-0 wn-7245-0 wn-7248-0 wn-7255-0 wn-7256-0 wn-7257-0 wn-7258-0 wn-7259-0 wn-7272-0 wn-7273-0 wn-7274-0 wn-7277-0 wn-7280-0 wn-7288-0 wn-7289-0 wn-7290-0 wn-7293-0 wn-7302-0 wn-7305-0 wn-7306-0 wn-7314-0 wn-7315-0 wn-7322-0 wn-7323-0 wn-7327-0 wn-7328-0 wn-7329-0 wn-7330-0 wn-7363-0 wn-7382-0 wn-7388-0 wn-7407-0 wn-7407-1 wn-7413-0 wn-7417-0 wn-7418-0 wn-7419-0 wn-7430-0 wn-7431-0 wn-7432-0 wn-7433-0 wn-7434-0 wn-7435-0 wn-7436-0 wn-7438-0 wn-7438-1 wn-7439-0 wn-7440-0 wn-7441-0 wn-7442-0 wn-7443-0 wn-7445-0 wn-7446-0 wn-7447-0 wn-7448-0 wn-7465-0 wn-7468-0 wn-7469-0 wn-7480-0 wn-7484-0 wn-7487-0 wn-7490-0 wn-7502-0 wn-7503-0 wn-7503-1 wn-7504-0 wn-7504-1 wn-7512-0 wn-7518-0 wn-7519-0 wn-7521-0 wn-7537-0 wn-7540-0 wn-7541-0 wn-7562-0 wn-7563-0 wn-7568-0 wn-7568-1 wn-7570-0 wn-7578-0 wn-7585-0 wn-7588-0 wn-7589-0 wn-7608-0 wn-7609-0 wn-7610-0 wn-7611-0 wn-7618-0 wn-7619-0 wn-7620-0 wn-7621-0 wn-7622-0 wn-7625-0 wn-7627-0 wn-7642-0 wn-7645-0 wn-7648-0 wn-7649-0 wn-7654-0 wn-7656-0 wn-7657-0 wn-7658-0 wn-7662-0 wn-7663-0 wn-7686-0 wn-7687-0 wn-7699-0 wn-7703-0 wn-7713-0 wn-7729-0 wn-7730-0 wn-7734-0 wn-7736-0 wn-7745-0 wn-7751-0 wn-7752-0 wn-7758-0 wn-7766-0 wn-7777-0 wn-7786-0 wn-7794-0 wn-7801-0 wn-7802-0 wn-7803-0 wn-7809-0 wn-7813-0 wn-7817-0 wn-7829-0 wn-7830-0 wn-7831-0 wn-7832-0 wn-7846-0 wn-7850-0 wn-7855-0 wn-7856-0 wn-7857-0 wn-7862-0 wn-7865-0 wn-7866-0 wn-7867-0 wn-7868-0 wn-7872-0 wn-7883-0 wn-7890-0 wn-7892-0 wn-7895-0 wn-7905-0 wn-7906-0 wn-7914-0 wn-7915-0 wn-7916-0 wn-7918-0 wn-7919-0 wn-7927-0 wn-7930-0 wn-7934-0 wn-7935-0 wn-7936-0 wn-7938-0 wn-7939-0 wn-7941-0 wn-7944-0 wn-7963-0 wn-7966-0 wn-7967-0 wn-7985-0 wn-7985-1 wn-7998-0 wn-7999-0 wn-8001-0 wn-8002-0 wn-8005-0 wn-8010-0 wn-8015-0 wn-8019-0 wn-8020-0 wn-8032-0 wn-8049-0 wn-8050-0 wn-8050-1 wn-8052-0 wn-8056-0 wn-8113-0 wn-8114-0 wn-8115-0 wn-8116-0 wn-8126-0 wn-8162-0 wn-8163-0 wn-8166-0 wn-8177-0 wn-8180-0 wn-8181-0 wn-8191-0 wn-8199-0 wn-8220-0 wn-8235-0 wn-8235-1 wn-8236-0 wn-8237-0 wn-8238-0 wn-8248-0 wn-8251-0 wn-8265-0 wn-8267-0 wn-8315-0 wn-8316-0 wn-8317-0 wn-8322-0 wn-8323-0 wn-8355-0 wn-8359-0 wn-8360-0 wn-8361-0 wn-8365-0 wn-8366-0 wn-8367-0 wn-8397-0 wn-8406-0 wn-8415-0 wn-8416-0 wn-8426-0 wn-8427-0 wn-8428-0 wn-8449-0 wn-8467-0 wn-8468-0 wn-8478-0 wn-8479-0 wn-8480-0 wn-8511-0 wn-8519-0 wn-8527-0 wn-8528-0 wn-8529-0 wn-8536-0 wn-8543-0 wn-8544-0 wn-8546-0 wn-8558-0 wn-8561-0 wn-8568-0 wn-8569-0 wn-8580-0 wn-8584-0 wn-8585-0 wn-8586-0 wn-8587-0 wn-8623-0 wn-8624-0 wn-8629-0 wn-8630-0 wn-8631-0 wn-8659-0 wn-8671-0 wn-8673-0 wn-8674-0 wn-8675-0 wn-8686-0 wn-8687-0 wn-8688-0 wn-8709-0 wn-8710-0 wn-8711-0 wn-8712-0 wn-8713-0 wn-8714-0 wn-8738-0 wn-8742-0 wn-8751-0 wn-8753-0 wn-8754-0 wn-8777-0 wn-8784-0 wn-8787-0 wn-8788-0 wn-8789-0 wn-8790-0 wn-8800-0 wn-8817-0 wn-8841-0 wn-8842-0 wn-8843-0 wn-8859-0 wn-8861-0 wn-8866-0 wn-8870-0 wn-8874-0 wn-8881-0 wn-8882-0 wn-8883-0 wn-8884-0 wn-8885-0 wn-8886-0 wn-8894-0 wn-8896-0 wn-8897-0 wn-8913-0 wn-8932-0 wn-8933-0 wn-8948-0 wn-8949-0 wn-8961-0 wn-8967-0 wn-8974-0 wn-8997-0 wn-9001-0 wn-9001-1 wn-9003-0 wn-9015-0 wn-9019-0 wn-9025-0 wn-9026-0 wn-9027-0 wn-9028-0 wn-9064-0 wn-9065-0 wn-9066-0 wn-9067-0 wn-9068-0 wn-9069-0 wn-9069-1 wn-9101-0 wn-9113-0 wn-9114-0 wn-9186-0 wn-9187-0 wn-9192-0 wn-9195-0 wn-9216-0 wn-9223-0 wn-9235-0 wn-9238-0 wn-9239-0 wn-9291-0 wn-9292-0 wn-9293-0 wn-9294-0 wn-9295-0 wn-9296-0 wn-9297-0 wn-9299-0 wn-9300-0 wn-9323-0 wn-9324-0 wn-9326-0 wn-9327-0 wn-9328-0 wn-9328-1 wn-9330-0 wn-9331-0 wn-9333-0 wn-9334-0 wn-9353-0 wn-9364-0 wn-9365-0 wn-9366-0 wn-9367-0 wn-9373-0 wn-9392-0 wn-9397-0 wn-9410-0 wn-9411-0 wn-9411-1 wn-9412-0 wn-9420-0 wn-9433-0 wn-9441-0 wn-9459-0 wn-9466-0 wn-9477-0 wn-9494-0 wn-9495-0 wn-9518-0 wn-9519-0 wn-9520-0 wn-9524-0 wn-9525-0 wn-9526-0 wn-9539-0 wn-9540-0 wn-9541-0 wn-9548-0 wn-9549-0 wn-9562-0 wn-9563-0 wn-9563-1 wn-9564-0 wn-9565-0 wn-9566-0 wn-9567-0 wn-9568-0 wn-9595-0 wn-9598-0 wn-9599-0 wn-9603-0 wn-9606-0 wn-9618-0 wn-9619-0 wn-9619-1 wn-9635-0 wn-9650-0 wn-9651-0 wn-9660-0 wn-9661-0 wn-9662-0 wn-9664-0 wn-9666-0 wn-9701-0 wn-9710-0 wn-9767-0 wn-9772-0 wn-9773-0 wn-9792-0 wn-9806-0 wn-9808-0 wn-9832-0 wn-9834-0 wn-9840-0 wn-9849-0 wn-9851-0 wn-9854-0 wn-9874-0 wn-9884-0 wn-9886-0 wn-9927-0 wn-9936-0 wn-9945-0 wn-9954-0 wn-9986-0 wn-9995-0 wn-9998-0 wn-10061-0 wn-10062-0 wn-10098-0 wn-10099-0 wn-10115-0 wn-10119-0 wn-10126-0 wn-10129-0 wn-10131-0 wn-10131-1 wn-10134-0 wn-10139-0 wn-10143-0 wn-10147-0 wn-10156-0 wn-10159-0 wn-10163-0 wn-10164-0 wn-10169-0 wn-10170-0 wn-10171-0 wn-10172-0 wn-10173-0 wn-10174-0 wn-10178-0 wn-10181-0 wn-10182-0 wn-10184-0 wn-10185-0 wn-10187-0 wn-10189-0 wn-10191-0 wn-10192-0 wn-10195-0 wn-10196-0 wn-10215-0 wn-10216-0 wn-10217-0 wn-10222-0 wn-10222-1 wn-10225-0 wn-10233-0 wn-10234-0 wn-10235-0 wn-10241-0 wn-10251-0 wn-10253-0 wn-10256-0 wn-10258-0 wn-10261-0 wn-10273-0 wn-10277-0 wn-10278-0 wn-10283-0 wn-10287-0 wn-10289-0 wn-10290-0 wn-10291-0 wn-10297-0 wn-10298-0 wn-10301-0 wn-10302-0 wn-10303-0 wn-10304-0 wn-10307-0 wn-10309-0 wn-10318-0 wn-10325-0 wn-10326-0 wn-10334-0 wn-10338-0 wn-10339-0 wn-10346-0 wn-10349-0 wn-10355-0 wn-10360-0 wn-10362-0 wn-10371-0 wn-10373-0 wn-10398-0 wn-10400-0 wn-10412-0 wn-10449-0 wn-10495-0 wn-10501-0 wn-10506-0 wn-10528-0 wn-10570-0 wn-10593-0 wn-10606-0 wn-10607-0 wn-10613-0 wn-10664-0 wn-10720-0 wn-10780-0 wn-10872-0 wn-10901-0 wn-10902-0 wn-10906-0 wn-10921-0 wn-10936-0 wn-10969-0 wn-10988-0 wn-11085-0 wn-11165-0 wn-11321-0 wn-11379-0 wn-11405-0 wn-11409-0 wn-11435-0 wn-11499-0 wn-11504-0 wn-11511-0 wn-11646-0 wn-11699-0 wn-11733-0 wn-11776-0 wn-11776-1 wn-11777-0 wn-11777-1 wn-11871-0 wn-11878-0 wn-12156-0 wn-12157-0 wn-12159-0 wn-12322-0 wn-12323-0 wn-12324-0 wn-12325-0 wn-12326-0 wn-12402-0 wn-12411-0 wn-12431-0 wn-12460-0 wn-12516-0 wn-12539-0 wn-12540-0 wn-12543-0 wn-12544-0 wn-12545-0 wn-12557-0 wn-12576-0 wn-12578-0 wn-12582-0 wn-12588-0 wn-12604-0 wn-12651-0 wn-12666-0 wn-12717-0 wn-12725-0 wn-12746-0 wn-12747-0 wn-12748-0 wn-12780-0 wn-12880-0 wn-12890-0 wn-12917-0 wn-12919-0 wn-12919-1 wn-12927-0 wn-12935-0 wn-12942-0 wn-12943-0 wn-12948-0 wn-12951-0 wn-12960-0 wn-12963-0 wn-12967-0 wn-12984-0 wn-13061-0 wn-13131-0 wn-13188-0 wn-13192-0 wn-13312-0 wn-13314-0 wn-13320-0 wn-13338-0 wn-13487-0 wn-13487-1 wn-13542-0 wn-13548-0 wn-13571-0 wn-13628-0 wn-13638-0 wn-13702-0 wn-13737-0 wn-13761-0 wn-13775-0 wn-13776-0 wn-13779-0 wn-13782-0 wn-13795-0 wn-13808-0 wn-13820-0 wn-13821-0 wn-13831-0 wn-13839-0 wn-13844-0 wn-13851-0 wn-13869-0 wn-13881-0 wn-13882-0 wn-13891-0 wn-13892-0 wn-13907-0 wn-13908-0 wn-13968-0 wn-13980-0 wn-14011-0 wn-14021-0 wn-14062-0 wn-14087-0 wn-14119-0 wn-14161-0 wn-14186-0 wn-14193-0 wn-14200-0 wn-14202-0 wn-14240-0 wn-14241-0 wn-14308-0 wn-14346-0 wn-14367-0 wn-14374-0 wn-14414-0 wn-14420-0 wn-14462-0 wn-14520-0 wn-14524-0 wn-14525-0 wn-14525-1 wn-14526-0 wn-14541-0 wn-14550-0 wn-14554-0 wn-14554-1 wn-14580-0 wn-14588-0 wn-14639-0 wn-14640-0 wn-14647-0 wn-14647-1 wn-14649-0 wn-14649-1 wn-14667-0 wn-14668-0 wn-14669-0 wn-14679-0 wn-14735-0 wn-14755-0 wn-14756-0 wn-14761-0 wn-14762-0 wn-14806-0 wn-14811-0 wn-14843-0 wn-14845-0 wn-14856-0 wn-14860-0 wn-14865-0 wn-14878-0 wn-14879-0 wn-14879-1 wn-14896-0 wn-14925-0 wn-14927-0 wn-14928-0 wn-14956-0 wn-15109-0 wn-15162-0 wn-15199-0 wn-15209-0 wn-15281-0 wn-15282-0 wn-15302-0 wn-15324-0 wn-15331-0 wn-15341-0 wn-15348-0 wn-15354-0 wn-15355-0 wn-15365-0 wn-15366-0 wn-15403-0 wn-15436-0 wn-15472-0 wn-15502-0 wn-15553-0 wn-15603-0 wn-15630-0 wn-15640-0 wn-15657-0 wn-15676-0 wn-15677-0 wn-15682-0 wn-15696-0 wn-15702-0 wn-15710-0 wn-15746-0 wn-15771-0 wn-15856-0 wn-15931-0 wn-15939-0 wn-15962-0 wn-15963-0 wn-15964-0 wn-15965-0 wn-15982-0 wn-15984-0 wn-16001-0 wn-16018-0 wn-16018-1 wn-16020-0 wn-16052-0 wn-16054-0 wn-16121-0 wn-16122-0 wn-16129-0 wn-16134-0 wn-16165-0 wn-16191-0 wn-16263-0 wn-16263-1 campus-canteen-03 campus-canteen-06 campus-canteen-08 campus-canteen-09 campus-canteen-10 campus-directions-02 campus-directions-06 campus-directions-09 campus-directions-10 campus-teamwork-03 campus-teamwork-04 campus-teamwork-08 campus-teamwork-09 campus-teamwork-10 campus-classmates-01 campus-classmates-02 campus-classmates-03 campus-classmates-08 campus-classmates-09 campus-classmates-10 campus-dorm-02 campus-dorm-04 campus-dorm-05 campus-dorm-09 campus-dorm-10 campus-library-06 campus-clubs-02 campus-clubs-05 campus-clubs-06 campus-clubs-08 campus-clubs-09 campus-clubs-10 campus-internship-02 campus-internship-04 campus-internship-06 campus-internship-07 campus-internship-09 campus-internship-10 campus-clinic-03 campus-clinic-04 campus-clinic-08 campus-clinic-09 campus-social-01 campus-social-02 campus-social-03 campus-social-04 campus-social-05 campus-social-06 campus-social-07 campus-social-09 campus-social-10","segment":"wn-109-0 wn-474-0 wn-625-0 wn-994-0 wn-994-1 wn-995-0 wn-1148-0 wn-1749-0 wn-2307-0 wn-2337-0 wn-2338-0 wn-2437-0 wn-3375-0 wn-4633-0 wn-4789-0 wn-5101-0 wn-5102-0 wn-6812-0 wn-8947-0 wn-10141-0 wn-10347-0 wn-10348-0 wn-10426-0 wn-11541-1 wn-12624-0 wn-12624-1 wn-14466-1 wn-14641-0 wn-14641-1 wn-14754-0","unresolved":"wn-373-0 wn-696-0 wn-734-0 wn-735-0 wn-736-0 wn-891-0 wn-1042-0 wn-1185-0 wn-1284-0 wn-1321-0 wn-1394-0 wn-1427-0 wn-1649-0 wn-1753-0 wn-1828-0 wn-2062-0 wn-2102-0 wn-2292-0 wn-2324-0 wn-2329-0 wn-2336-0 wn-2694-0 wn-2785-0 wn-2785-1 wn-3534-0 wn-3805-0 wn-4407-0 wn-4589-0 wn-4841-0 wn-5278-0 wn-5356-0 wn-5357-0 wn-5583-0 wn-5715-0 wn-5759-0 wn-5900-0 wn-6137-0 wn-6240-0 wn-6404-0 wn-6431-0 wn-6776-0 wn-6792-0 wn-7043-0 wn-7044-0 wn-7108-0 wn-7115-0 wn-7117-0 wn-7331-0 wn-7356-0 wn-7775-0 wn-7926-0 wn-7937-0 wn-8118-0 wn-8176-0 wn-8324-0 wn-8325-0 wn-8473-0 wn-8925-0 wn-8927-0 wn-9208-0 wn-9441-1 wn-10127-0 wn-10224-0 wn-11008-0 wn-13092-0 wn-13315-0 wn-13914-0 wn-15054-0 wn-15349-0 wn-15368-0 wn-15368-1 wn-15503-0 wn-15611-0 wn-16019-0"}))for(const id of ids.split(' '))evidence44.set(id,status)
function amend45(items){
 for(const [id,original,old,head,jp,proof,cn,tw,en] of [["y23","凍檸茶","dung3 ning2 caa4","凍檸茶","dung3 ning2 caa4","listed"],["wn-89-0","覺覺","gaau4 gaau1","覺覺","gaau4 gaau3","alternative"],["wn-129-0","整醒","zing2 seng2","整醒","zing2 seng2","segment"],["wn-361-1","唔係呢","m4 hai6 le1","唔係呢","m4 hai6 le1","listed"],["wn-436-0","呢家","nei1 gaa1","呢家","nei1 gaa1","listed"],["wn-497-1","𣲷黐黐","lap6 ci1 ci1","𣲷黐黐","lap6 ci1 ci1","listed","黏糊糊的","黏糊糊的","sticky"],["wn-499-0","黐𣲷𣲷","ci1 lap6 lap6","黐𣲷𣲷","ci1 lap6 lap6","listed","黏糊糊的","黏糊糊的","sticky"],["wn-552-0","愈嚟愈","jyu6 lei4 jyu6","愈嚟愈","jyut6 lai4 jyut6","listed","越来越","越來越","more and more"],["wn-553-0","越嚟越","jyut6 lei4 jyut6","越嚟越","jyut6 lei4 jyut6","listed","越来越","越來越","more and more"],["wn-567-1","無嗱嗱","mou4 laa1 laa1","無嗱嗱","mou4 laa1 laa1","listed","无缘无故，突然","無緣無故，突然","for no apparent reason"],["wn-641-1","誤差","m6 caa1","誤差","m6 caa1","listed","测量或计算产生的偏差","測量或計算產生的偏差","measurement or calculation error"],["wn-693-0","鯁嚫","kang2 can1","鯁嚫","gang2 can3","listed","噎着，食物卡在喉咙里","噎着，食物卡在喉嚨裏","choke on food"],["wn-706-0","今晚黑","gam1 maan1 hak1","今晚黑","gam1 maan1 hak1","segment","今天晚上","今天晚上","tonight"],["wn-727-0","幫到","bong1 dou2","幫到","bong1 dou2","listed"],["wn-882-0","呢度","lei1 dou6","呢度","lei1 dou6","listed"],["wn-883-1","呢處","lei1 syu3","呢處","lei1 syu3","listed"],["wn-901-1","嬲霸霸","lau1 baa3 baa3","嬲霸霸","lau1 baa3 baa3","listed","气鼓鼓的","氣鼓鼓的","visibly angry"],["wn-1051-0","愛上","oi3 soeng5","愛上","oi3 soeng5","listed"],["wn-1126-0","上漲","soeng5 zoeng3","上漲","soeng6 zoeng3","listed"],["wn-1131-0","獨斷獨行","duk6 dyun3 duk6 hang4","獨斷獨行","duk6 dyun3 duk6 hang4","listed","独断专行，自作主张","獨斷專行，自作主張","act unilaterally"],["wn-1260-0","架罉","gaa3 caang1","架罉","gaa3 caang1","segment","工具，家伙","工具，傢伙","equipment or tools"],["wn-1280-1","採納","coi2 laap6","採納","coi2 laap6","listed"],["wn-1767-0","行軍","haang4 gwan1","行軍","hang4 gwan1","listed","军队行进","軍隊行進","march as a military unit"],["wn-1973-1","不屈不撓","bat1 wat1 bat1 laau4","不屈不撓","bat1 wat1 bat1 laau4","listed","不屈服，不退缩","不屈服，不退縮","remain unyielding"],["wn-2008-0","浸死","zam6 sei2","浸死","zam3 sei2","listed"],["wn-2009-0","溺死","nik6 sei2","溺死","nik6 sei2","listed"],["wn-2009-1","溺死","lik6 sei2","溺死","lik6 sei2","listed"],["wn-2010-0","溺斃","lik6 bai6","溺斃","lik6 bai6","listed"],["wn-2010-1","溺斃","nik6 bai6","溺斃","nik6 bai6","listed"],["wn-2288-1","即將來臨","zik1 zoeng1 lei4 lam4","即將來臨","zik1 zoeng1 lei4 lam4","segment","快要到来","快要到來","about to arrive"],["wn-2325-0","校準","gaau3 zeon2","校準","gaau3 zeon2","listed"],["wn-2455-0","有能力","jau5 lang4 lik6","有能力","jau5 lang4 lik6","listed","有能力，能胜任","有能力，能勝任","capable"],["wn-2483-0","成個","seng4 go3","成個","seng4 go3","listed"],["wn-2536-0","領取","leng5 ceoi2","領取","leng5 ceoi2","listed"],["wn-2730-1","內政部長","loi6 zing3 bou6 zoeng2","內政部長","loi6 zing3 bou6 zoeng2","listed","内政部长","內政部長","interior minister"],["wn-2773-0","室內設計","sat1 loi6 cit3 gai3","室內設計","sat1 loi6 cit3 gai3","listed","室内设计","室內設計","interior design"],["wn-2777-1","騎呢","ke4 ne4","騎呢","ke4 le4","listed","古怪，奇特","古怪，奇特","odd or quirky"],["wn-2963-0","測度","cak1 dok6","測度","cak1 dok6","listed","测量，估量","測量，估量","measure or estimate"],["wn-3252-0","鏈接","lin2 zip3","鏈接","lin2 zip3","listed","链接，连接","鏈接，連接","link or connect"],["wn-3279-0","估到","gu2 dou2","估到","gu2 dou2","listed"],["wn-3785-0","計劃生育","gai3 waak6 saang1 juk6","計劃生育","gai3 waak6 saang1 juk6","listed"],["wn-3820-0","聲討","seng1 tou2","聲討","sing1 tou2","listed","公开谴责","公開譴責","denounce publicly"],["wn-3959-0","復習","fuk6 zaap6","復習","fuk1 zaap6","listed"],["wn-4011-0","怒吼","nou6 haau1","怒吼","nou6 haau1","listed"],["wn-4011-1","怒吼","lou6 haau1","怒吼","lou6 haau1","listed"],["wn-4218-0","意味著","ji3 mei6 zyu6","意味著","ji3 mei6 zoek6","listed","意味着，表示","意味著，表示","mean or imply"],["wn-4233-0","國內戰爭","gwok3 loi6 zin3 zang1","國內戰爭","gwok3 loi6 zin3 zang1","listed"],["wn-4244-0","行劫","haang4 gip3","行劫","hang4 gip3","listed"],["wn-4359-0","咪咪摸摸","mi1 mi1 mo2 mo2","咪咪摸摸","mi1 mi1 mo2 mo2","listed","磨磨蹭蹭，拖拉","磨磨蹭蹭，拖拉","dawdle or drag one's feet"],["wn-4590-0","喃喃自語","laam4 laam4 zi6 jyu5","喃喃自語","laam4 laam4 zi6 jyu5","listed"],["wn-4600-0","怒吼","nou6 haau1","怒吼","nou6 haau1","listed","愤怒地大喊","憤怒地大喊","roar in anger"],["wn-4782-0","社會福利","se5 wui5 fuk1 lei6","社會福利","se5 wui2 fuk1 lei6","listed"],["wn-4924-0","稱心","can3 sam1","稱心","cing3 sam1","listed","合心意，令人满意","合心意，令人滿意","to one's liking"],["wn-5071-0","軟腍腍","jyun5 lam4 lam4","軟腍腍","jyun5 lam4 lam4","listed","软绵绵的","軟綿綿的","soft and squishy"],["wn-5076-0","追到","zeoi1 dou2","追到","zeoi1 dou2","segment"],["wn-5084-0","腍善","lam4 sin6","腍善","lam4 sin6","listed","心软，心地善良","心軟，心地善良","soft-hearted"],["wn-5229-0","攬實","laam2 sat6","攬實","laam2 sat6","listed"],["wn-5243-0","抓獲","zaa1 wok6","抓獲","zaau2 wok6","listed"],["wn-5247-1","緝拿","cap1 laa4","緝拿","cap1 laa4","listed","搜捕，捉拿","搜捕，捉拿","track down and arrest"],["wn-5260-0","捉到","zuk1 dou2","捉到","zuk1 dou2","listed"],["wn-5585-0","夾住","gep6 zyu6","夾住","gep6 zyu6","listed"],["wn-5587-0","黏貼","nim4 tip3","黏貼","nim4 tip3","listed","粘贴，贴上","黏貼，貼上","stick or paste"],["wn-5733-0","馳名","ci4 meng4","馳名","ci4 ming4","listed","出名，享有盛名","出名，享有盛名","renowned"],["wn-5844-0","的咁大","dik1 gam3 daai6","的咁大","dik1 gam3 daai1","listed","只有一点大，极小","只有一點大，極小","tiny"],["wn-5889-0","有可能","jau5 ho2 lang4","有可能","jau5 ho2 lang4","listed","可能，有可能","可能，有可能","possible"],["wn-6196-0","迫入","bik1 jap6","迫入","bik1 jap6","listed"],["wn-6526-0","蛤乸","gap3 laa2","蛤乸","gap3 laa2","listed","青蛙","青蛙","frog"],["wn-6527-0","癩蛤蟆","laai3 haa4 mou1","癩蛤蟆","laai3 haa1 mou1","listed","癞蛤蟆，蟾蜍","癩蛤蟆，蟾蜍","toad"],["wn-6528-0","蛤𧊅","gap3 gwaai2","蛤𧊅","gap3 gwaai2","listed","青蛙","青蛙","frog"],["wn-6530-1","蠄蟝","kam4 keoi4","蠄蟝","kam4 keoi2","listed"],["wn-6717-0","糊裏糊塗","wu4 leoi5 wu4 tou4","糊裏糊塗","wu4 lei1 wu4 tou4","listed"],["wn-6723-1","陀陀擰","to4 to2 ling6","陀陀擰","to4 to2 ling6","listed"],["wn-6744-0","刻畫","hak1 waa6","刻畫","hak1 waak6","listed","刻画，描绘","刻畫，描繪","depict or portray"],["wn-7001-0","激嬲","gik1 lau1","激嬲","gik1 lau1","listed","惹怒，让人生气","惹怒，令人生氣","make someone angry"],["wn-7026-0","雞乸","gai1 laa2","雞乸","gai1 laa2","listed"],["wn-7129-0","冇可能","mou5 ho2 lang4","冇可能","mou5 ho2 lang4","listed","不可能","不可能","impossible"],["wn-7406-1","擰轉頭","ling6 zyun3 tau4","擰轉頭","ling6 zyun3 tau4","listed","转过头","轉過頭","turn one's head"],["wn-7415-0","跨過","kwaa1 gwo3","跨過","kwaa1 gwo3","listed"],["wn-7715-0","碰到","pung3 dou2","碰到","pung3 dou2","listed"],["wn-7981-0","感覺到","gam2 gok3 dou2","感覺到","gam2 gok3 dou2","listed","感觉到，感受到","感覺到，感受到","feel or sense"],["wn-8047-0","睇到","tai2 dou2","睇到","tai2 dou2","listed","看见，看到","看見，看到","see or notice"],["wn-8051-1","諗吓","lam2 haa5","諗吓","lam2 haa5","listed"],["wn-8058-0","望下","mong6 haa5","望下","mong6 haa5","listed"],["wn-8059-0","睇下","tai2 haa5","睇下","tai2 haa5","listed","看一下，看看","看一下，看看","take a look"],["wn-8060-0","𥄫住","gap5 zyu5","𥄫住","gap6 zyu6","listed"],["wn-8216-0","感覺到","gam2 gok3 dou2","感覺到","gam2 gok3 dou2","listed","察觉到，意识到","察覺到，意識到","become aware of"],["wn-8218-1","五百","m5 baak3","五百","m5 baak3","listed"],["wn-8333-0","領取","leng5 ceoi2","領取","leng5 ceoi2","listed","领取，收取","領取，收取","collect or receive"],["wn-8350-0","賣到","maai6 dou2","賣到","maai6 dou2","segment"],["wn-8680-0","俾到","bei2 dou2","俾到","bei2 dou2","segment"],["wn-8691-0","冥頑不靈","ming4 waan4 bat1 ling4","冥頑不靈","ming5 waan4 bat1 ling4","listed","顽固不化，听不进劝告","頑固不化，聽不進勸告","stubbornly unwilling to listen or change"],["wn-9316-1","惡死能登","ok3 sei2 lang4 dang1","惡死能登","ok3 sei2 nang4 dang1","listed","凶巴巴的，态度恶劣","兇巴巴的，態度惡劣","fierce or intimidating in manner"],["wn-9440-1","越來越多","jyut6 lei4 jyut6 do1","越來越多","jyut6 lai4 jyut6 do1","listed"],["wn-9492-0","濕立立","sap1 lap6 lap6","濕立立","sap1 laap6 laap6","listed","湿漉漉的","濕漉漉的","wet or damp"],["wn-9533-0","奀支支","an1 zi1 zi1","奀支支","ngan1 zi1 zi1","listed","又瘦又小","又瘦又小","small and skinny"],["wn-9611-1","傻頭傻腦","so4 tau4 so4 lou5","傻頭傻腦","so4 tau4 so4 nou5","listed"],["wn-9636-0","鯧魚","coeng1 jyu2","鯧魚","coeng1 jyu4","listed","鲳鱼","鯧魚","pomfret"],["wn-9679-0","咁啱","aam1 aam1","咁啱","gam2 ngaam1","listed"],["wn-10028-0","層樓","cang4 lau2","層樓","cang4 lau2","listed"],["wn-10116-0","騎樓","ke4 lau4","騎樓","ke4 lau4","listed"],["wn-10118-1","陽台","joeng4 toi2","陽台","joeng4 toi4","listed"],["wn-10130-0","羅曼蒂克","lo4 maan6 tai3 hak1","羅曼蒂克","lo4 maan6 dai3 hak1","listed"],["wn-10203-0","奶樽","laai5 zeon1","奶樽","naai5 zeon1","listed"],["wn-10276-0","難民營","laan6 man4 jing4","難民營","naan6 man4 jing4","listed"],["wn-10408-0","咕順","ku1 seon2","咕順","gu1 seon2","listed"],["wn-10418-1","探測器","taam3 caak1 hei3","探測器","taam3 caak1 hei3","listed","探测、感应信号的装置","探測、感應信號的裝置","a detector or sensing device"],["wn-10430-0","圓屋頂","jyun4 uk1 ding2","圓屋頂","jyun4 uk1 deng2","listed"],["wn-10515-0","傢俱","gaa1 keoi1","傢俱","gaa1 geoi6","listed"],["wn-10626-0","厘士","lei1 si2","厘士","lei1 si2","listed"],["wn-10637-0","巷仔","hong2 zai2","巷仔","hong2 zai2","listed"],["wn-10657-0","擴音機","kong3 jam1 gei1","擴音機","kwong3 jam1 gei1","listed","把声音放大的设备","把聲音放大的設備","a sound amplifier"],["wn-10675-1","紀念碑","gei2 lim6 bei1","紀念碑","gei2 nim6 bei1","listed","为纪念人物或事件而立的碑","為紀念人物或事件而立的碑","a monument commemorating a person or event"],["wn-10676-1","紀念堂","gei2 lim6 tong4","紀念堂","gei2 nim6 tong4","listed","为纪念人物或事件而建的厅堂","為紀念人物或事件而建的廳堂","a memorial hall"],["wn-10677-1","紀念館","gei2 lim6 gun2","紀念館","gei2 nim6 gun2","listed","陈列纪念资料的场馆","陳列紀念資料的場館","a memorial museum"],["wn-10763-0","欄圈","laan4 hyun1","嬰兒圍欄","jing1 ji4 wai4 laan4","segment","供婴儿玩耍的围栏","供嬰兒玩耍的圍欄","a playpen for a baby"],["wn-10807-0","食坊","sik6 fong2","食坊","sik6 fong1","listed"],["wn-10990-0","捷運","zit6 wan6","捷運","zit3 wan6","listed","快速公共交通系统，常用于台湾轨道交通名称","快速公共交通系統，常用於臺灣軌道交通名稱","a rapid transit system, especially in Taiwan"],["wn-11080-0","忍耐力","jan2 loi6 lik6","忍耐力","jan2 noi6 lik6","listed"],["wn-11245-1","不屈不撓","bat1 wat1 bat1 laau4","不屈不撓","bat1 wat1 bat1 naau4","listed","不向困难屈服","不向困難屈服","unyielding in the face of difficulty"],["wn-11288-1","年歲","lin4 seoi3","年歲","nin4 seoi3","listed"],["wn-11438-1","可能性","ho2 lang4 sing3","可能性","ho2 nang4 sing3","listed"],["wn-11812-1","官能","gun1 lang4","官能","gun1 nang4","listed"],["wn-12055-1","份內事","fan6 loi6 si6","份內事","fan6 noi6 si6","listed","自己职责之内的事","自己職責之內的事","something that is part of one’s duties"],["wn-12137-0","交界處","gaau1 gaai3 syu3","交界處","gaau1 gaai3 cyu3","listed"],["wn-12496-0","通訊錄","tung1 seon3 luk2","通訊錄","tung1 seon3 luk2","listed"],["wn-12615-1","電腦軟件","din6 lou5 jyun5 gin2","電腦軟件","din6 nou5 jyun5 gin2","listed"],["wn-12852-0","俏皮話","ciu3 pei4 waa6","俏皮話","ciu3 pei4 waa2","listed"],["wn-12918-0","和音","wo4 jam1","和音","wo6 jam1","listed","相配合的不同声部或音调","相配合的不同聲部或音調","harmony between voices or notes"],["wn-13013-0","怒吼","nou6 haau1","怒吼","nou6 haau1","segment","愤怒地大声吼叫","憤怒地大聲吼叫","to roar in anger"],["wn-13013-1","怒吼","lou6 haau1","怒吼","nou6 hau3","listed","愤怒地大声吼叫","憤怒地大聲吼叫","to roar in anger"],["wn-13322-0","咕咕聲","gu4 gu4 seng1","咕咕聲","gu4 gu2 seng1","listed","咕噜咕噜的声音，如肚子饿时的响声","咕嚕咕嚕的聲音，如肚子餓時的響聲","a rumbling sound, as from an empty stomach"],["wn-13336-0","上漲","soeng5 zoeng3","上漲","soeng6 zoeng3","listed"],["wn-13530-0","憎惡","zang1 wu3","憎惡","zang1 wu3","listed"],["wn-13549-0","配額","pui3 aak2","配額","pui3 ngaak2","listed"],["wn-13550-0","定額","ding6 aak2","定額","ding6 ngaak2","listed"],["wn-13636-0","年青人","lin4 cing1 jan4","年青人","nin4 cing1 jan4","listed"],["wn-13640-0","年輕人","lin4 hing1 jan4","年輕人","nin4 hing1 jan4","listed"],["wn-13751-0","立法院","lap6 faat3 jyun2","立法院","lap6 faat3 jyun2","listed","台湾的立法机关","臺灣的立法機關","the Legislative Yuan in Taiwan"],["wn-13752-0","立法機關","lap6 faat3 gei1 gwaan1","立法機關","laap6 faat3 gei1 gwaan1","listed","制定法律的机构","制定法律的機構","a lawmaking body"],["wn-13753-0","立法會","lap6 faat3 wui2","立法會","laap6 faat3 wui2","listed","立法议会，如香港立法会","立法議會，如香港立法會","a legislative council, such as Hong Kong’s"],["wn-13778-0","地面部隊","dei6 min2 bou6 deoi2","地面部隊","dei6 min6 bou6 deoi2","listed","在地面作战的部队","在地面作戰的部隊","ground forces"],["wn-13789-0","分隊","fan1 deoi2","分隊","fan1 deoi2","listed","较大队伍下属的小队","較大隊伍下屬的小隊","a squad or detachment"],["wn-13917-0","分會","fan1 wui6","分會","fan1 wui2","listed"],["wn-13933-0","編隊","pin1 deoi2","編隊","pin1 deoi2","listed","按一定队形组成的队伍","按一定隊形組成的隊伍","a group arranged in formation"],["wn-14199-0","賓夕凡尼亞","ban1 zik6 faan4 lei4 aa3","賓夕凡尼亞","ban1 zik6 faan4 nei4 aa3","listed"],["wn-14359-0","小妖精","siu2 jiu2 zing1","小妖精","siu2 jiu2 zing1","listed","小妖怪，小精灵","小妖怪，小精靈","a little sprite or goblin"],["wn-14366-0","妖魔鬼怪","jiu2 mo1 gwai2 gwaai4","妖魔鬼怪","jiu2 mo1 gwai2 gwaai3","listed","各种妖怪鬼怪","各種妖怪鬼怪","all kinds of demons and spirits"],["wn-14445-0","伯母","baak3 mou2","伯母","baak3 mou5","listed"],["wn-14467-0","後生仔","hau6 sang1 zai2","後生仔","hau6 saang1 zai2","listed","年轻男子，小伙子","年輕男子，小夥子","a young man"],["wn-14468-1","新娘子","san1 loeng4 zi2","新娘子","san1 noeng4 zi2","listed"],["wn-14522-0","國會議員","gwok3 wui2 ji5 jyun4","國會議員","gwok3 wui2 ji5 jyun4","listed","国会的成员","國會的成員","a member of a national legislature"],["wn-14527-1","內奸","loi6 gaan1","內奸","noi6 gaan1","listed","暗中出卖自己一方的人","暗中出賣自己一方的人","a traitor on the inside"],["wn-14614-0","調查員","tiu4 caa4 jyun4","調查員","tiu4 caa4 jyun4","segment","负责调查的人员","負責調查的人員","an investigator"],["wn-14620-1","農民","lung4 man4","農民","nung4 man4","listed","从事农业生产的人","從事農業生產的人","a farmer"],["wn-14622-0","農家","lung4 gaa1","農家","nung4 gaa1","listed","从事农业的家庭","從事農業的家庭","a farming household"],["wn-14625-0","細路女","sai3 lou6 leoi2","細路女","sai3 lou6 neoi2","listed","小女孩","小女孩","a little girl"],["wn-14670-0","嚮導","hoeng2 dou6","嚮導","hoeng2 dou6","listed"],["wn-14674-0","主腦","zyu2 lou5","主腦","zyu2 nou5","listed","幕后的策划者，主使者","幕後的策劃者，主使者","the mastermind behind a plan"],["wn-14790-0","鄉下人","hoeng1 haa2 jan4","鄉下人","hoeng1 haa2 jan4","listed"],["wn-14802-0","政治人物","zing3 zi6 jan4 mat2","政治人物","zing3 zi6 jan4 mat6","listed"],["wn-15023-1","熱能","jit6 lang4","熱能","jit6 nang4","listed"],["wn-15169-0","免稅額","min5 seoi3 aak2","免稅額","min5 seoi3 ngaak2","listed","免征税款的金额","免徵稅款的金額","a tax-free allowance"],["wn-15227-0","找贖","zaau2 zuk6","找贖","zaau2 zuk6","listed","付款后找回的零钱","付款後找回的零錢","change returned after a payment"],["wn-15533-0","完璧","jyun4 bik3","完璧","jyun4 bik1","listed","完整无损的玉璧，比喻完好无缺的事物","完整無損的玉璧，比喻完好無缺的事物","an intact jade disc, figuratively something undamaged"],["wn-15622-0","心花怒放","sam1 faa1 lou6 fong3","心花怒放","sam1 faa1 nou6 fong3","listed"],["wn-15683-1","惡心","wu3 sam1","惡心","ok3 sam1","listed","恶心，感到想吐","噁心，感到想吐","nausea or feeling sick to one’s stomach"],["wn-15800-0","厄難","ak1 laan6","厄難","aak1 naan6","listed"],["wn-15800-1","厄難","ak1 naan6","厄難","aak1 naan6","listed"],["wn-15802-0","大災難","daai6 zoi1 laan6","大災難","daai6 zoi1 naan6","listed"],["wn-15840-0","赤貧","cik3 pan4","赤貧","cek3 pan4","listed"],["wn-15934-0","塑料","sok3 liu2","塑料","sou3 liu2","listed"],["wn-16055-0","呢家","lei1 gaa1","呢家","li1 gaa1","listed","现在，眼下","現在，眼下","now or at present"],["wn-16130-0","財政年度","coi4 zing3 lin4 dou6","財政年度","coi4 zing3 nin4 dou6","listed"],["wn-16183-0","黑暗時代","hak1 ngam3 si4 doi6","黑暗時代","hak1 am3 si4 doi6","listed"],["wn-16213-0","嗰陣","go3 zan6","嗰陣","go2 zan6","listed"],["wn-16213-1","嗰陣","go3 zan2","嗰陣","go2 zan2","listed"],["wn-16214-0","嗰陣時","go3 zan6 si4","嗰陣時","go2 zan6 si4","listed"],["wn-16228-0","上嚟","soeng5 lei4","上嚟","soeng5 lei4","listed"],["campus-directions-08","直行","zik6 haang4","直行","zik6 haang4","listed"],["campus-dorm-01","舍友","se3 jau5","舍友","se3 jau5","listed"],["wn-373-0","好Q","hou2 kiu1","好Q","hou2 kiu1","listed","特别，非常（口语，语气较重）","特別，非常（口語，語氣較重）","really or extremely (informal, emphatic)"],["wn-696-0","濁嚫","zuk6 can1","濁嚫","zuk6 can1","segment","呛到，噎到","嗆到，噎到","to choke on something"],["wn-734-0","餵...藥","wai3 joek6","餵...藥","wai3 joek6","letters_only","给……喂药","給……餵藥","to give someone medicine"],["wn-735-0","灌...藥","gun3 joek6","灌...藥","gun3 joek6","letters_only","强行给……灌药","強行給……灌藥","to force someone to swallow medicine"],["wn-736-0","落...藥","lok6 joek6","落...藥","lok6 joek6","segment"],["wn-891-0","在﹍之內","zoi6 zi1 noi6","在﹍之內","zoi6 zi1 noi6","segment","在……之内","在……之內","within a given time or range"],["wn-1042-0","堕入","doi6 jap6","堕入","do6 jap6","listed","陷入某种状态","陷入某種狀態","to fall into a state"],["wn-1185-0","咪咪摸摸噉","mi1 mi1 mo1 mo1 gam2","咪咪摸摸噉","mi1 mi1 mo1 mo1 gam2","segment","磨磨蹭蹭地","磨磨蹭蹭地","in a slow, dawdling way"],["wn-1284-0","除咗...之外","ceoi4 zo2 zi1 ngoi6","除咗...之外","ceoi4 zo2 zi1 ngoi6","segment"],["wn-1321-0","偷偷地塞","tau1 tau1 dei2 sat1","偷偷地塞","tau1 tau1 dei2 sak1","segment","偷偷塞进去","偷偷塞進去","to slip something in unnoticed"],["wn-1394-0","𤍠切噉","jit6 cit3 gam2","𤍠切噉","jit6 cit3 gam2","segment","热切地，殷切地","熱切地，殷切地","eagerly"],["wn-1427-0","精確噉","zing1 kok3 gam3","精確噉","zing1 kok3 gam2","segment","精确地","精確地","precisely"],["wn-1649-0","喺...嗰度嚟","hai2 go2 dou6 lai4","喺...嗰度嚟","hai2 go2 dou6 lai4","segment"],["wn-1753-0","爛嘅","laan5 ge3","爛嘅","laan6 ge3","letters_only","破了的，损坏的","破了的，損壞的","broken or damaged"],["wn-1828-0","搭...車","daap3 ce1","搭...車","daap3 ce1","segment","乘坐……车","乘坐……車","to take a particular kind of vehicle"],["wn-2062-0","紅扑扑嘅","hung4 bok1 bok1 ge3","紅扑扑嘅","hung4 bok1 bok1 ge3","segment","红扑扑的","紅撲撲的","rosy or flushed"],["wn-2102-0","黑鼆鼆嘅","hak1 mang1 mang1 ge3","黑鼆鼆嘅","hak1 mang1 mang1 ge3","segment","黑漆漆的，昏暗的","黑漆漆的，昏暗的","pitch-dark"],["wn-2292-0","即將來臨嘅","zik1 zoeng1 lei4 lam4 ge3","即將來臨嘅","zik1 zoeng1 lei4 lam4 ge3","segment","即将到来的","即將到來的","about to happen"],["wn-2324-0","叫...收聲","giu3 sau1 seng1","叫...收聲","giu3 sau1 seng1","segment"],["wn-2329-0","亂哂籠","lyu6 saai3 lung4","亂哂籠","lyun6 saai3 lung4","listed","乱成一团","亂成一團","in a complete mess"],["wn-2336-0","亂哂籠嘅","lyu6 saai3 lung4 ge3","亂哂籠嘅","lyun6 saai3 lung4 ge3","segment","乱成一团的","亂成一團的","chaotic or in a mess"],["wn-2694-0","再以三嘅","zoi3 ji4 saam1 ge3","再而三嘅","zoi3 ji4 saam1 ge3","segment","接二连三的，反复发生的","接二連三的，反覆發生的","recurring again and again"],["wn-2785-0","騎呢嘅","ke4 ne4 ge3","騎呢嘅","ke4 ne4 ge3","segment","古怪的，不寻常的","古怪的，不尋常的","odd or eccentric"],["wn-2785-1","騎呢嘅","ke4 le4 ge3","騎呢嘅","ke4 le4 ge3","segment","古怪的，有点怪异的","古怪的，有點怪異的","odd or eccentric"],["wn-3534-0","搵...幫手","wan2 bong1 sau2","搵...幫手","wan2 bong1 sau2","segment","找……帮忙","找……幫忙","to ask someone for help"],["wn-3805-0","𠱁...笑","tam3 siu3","𠱁...笑","tam3 siu3","letters_only","逗……笑","逗……笑","to make someone laugh"],["wn-4407-0","瘦嘅","saau3 ge3","瘦嘅","sau3 ge3","letters_only","瘦的，身材纤细的","瘦的，身材纖細的","thin or slender"],["wn-4589-0","嘰嘰咕咕","gi1 gi1 gu1 gu1","嘰嘰咕咕","gei1 gei1 gu1 gu1","listed","小声嘀咕","小聲嘀咕","to mutter under one's breath"],["wn-4841-0","騎呢嘅","ke4 le4 ge3","騎呢嘅","ke4 le4 ge3","segment","稀奇古怪的","稀奇古怪的","peculiar or quirky"],["wn-5278-0","搾住","zaa1 zyu6","揸住","zaa1 zyu6","listed","紧紧握住","緊緊握住","to grip firmly"],["wn-5356-0","坐喺到嘅","co5 hai2 dou6 ge3","坐喺度嘅","co5 hai2 dou6 ge3","segment","坐在那里的","坐在那裡的","sitting there"],["wn-5357-0","坐住喺到嘅","co5 zyu6 hai2 dou6 ge3","坐住喺度嘅","co5 zyu6 hai2 dou6 ge3","segment","一直坐在那里的","一直坐在那裡的","remaining seated there"],["wn-5583-0","撠住","kik1 zyu6","撠住","kik1 zyu6","segment","钩住，卡住","鉤住，卡住","to get caught or snagged"],["wn-5715-0","寬厚嘅","fun1 hau6 ge3","寬厚嘅","fun1 hau6 ge3","segment","待人宽厚的","待人寬厚的","kind and generous"],["wn-5759-0","出名嘅","ceot1 ming2 ge3","出名嘅","ceot1 meng2 ge3","segment","有名的，出名的","有名的，出名的","well-known"],["wn-5900-0","打...一拳","daa2 jat1 kyun4","打...一拳","daa2 jat1 kyun4","segment","打……一拳","打……一拳","to punch someone"],["wn-6137-0","引起...注意","jan5 hei2 zyu3 ji3","引起...注意","jan5 hei2 zyu3 ji3","segment"],["wn-6240-0","𧿫","tau2","𧿫","tau2","listed","歇脚，休息","歇腳，休息","to rest or take a breather"],["wn-6404-0","榨爛","zaa1 laan6","榨爛","zaa3 laan6","segment","挤烂，压碎","擠爛，壓碎","to crush or squash"],["wn-6431-0","擺...上去","baai2 soeng5 heoi3","擺...上去","baai2 soeng5 heoi3","segment"],["wn-6776-0","有簷嘅","jau5 jim2 ge3","有簷嘅","jau5 jim4 ge3","letters_only","带屋檐的","帶屋簷的","with overhanging eaves"],["wn-6792-0","痛嘅","tung4 ge3","痛嘅","tung3 ge3","listed","疼的，令人痛苦的","疼的，令人痛苦的","painful"],["wn-7043-0","令...失望","ling6 sat1 mong6","令...失望","ling6 sat1 mong6","segment"],["wn-7044-0","令...沮喪","ling6 zeoi2 song3","令...沮喪","ling6 zeoi2 song3","segment"],["wn-7108-0","𠱁...開心","tam3 hoi1 sam1","𠱁...開心","tam3 hoi1 sam1","segment","哄……开心","哄……開心","to cheer someone up"],["wn-7115-0","令...滿意","ling6 mun5 ji3","令...滿意","ling6 mun5 ji3","segment"],["wn-7117-0","令...高興","ling6 gou1 hing3","令...高興","ling6 gou1 hing3","segment"],["wn-7331-0","跣落去","sin3 lok6 heoi3","跣落去","sin3 lok6 heoi3","listed","滑下去","滑下去","to slide down"],["wn-7356-0","爛得戚","laan5 dak1 cik1","懶得戚","laan2 dak1 cik1","listed","得意过头，自以为是","得意過頭，自以為是","smug or cocky"],["wn-7775-0","斜向","king1 hoeng3","傾斜","king1 ce4","listed","倾斜，向一边或向下斜","傾斜，向一邊或向下斜","to slope or tilt"],["wn-7926-0","short short 哋","sot1 sot1 dei2","short short 哋","sot1 sot1 dei2","segment"],["wn-7937-0","short short 哋嘅","sot1 sot1 dei2 ge3","short short 哋嘅","sot1 sot1 dei2 ge3","segment"],["wn-8118-0","睄一睄","saau4 jat1 saau4","睄一睄","saau4 jat1 saau4","segment","瞥一眼，扫一眼","瞥一眼，掃一眼","to take a quick glance"],["wn-8176-0","颯颯聲響","saap4 saap2 seng1 hoeng2","颯颯聲響","saap3 saap3 seng1 hoeng2","segment","发出飒飒声","發出颯颯聲","to make a rustling sound"],["wn-8324-0","滑捋捋嘅","waat6 lyut1 lyut1 ge3","滑捋捋嘅","waat6 lyut1 lyut1 ge3","segment","滑溜溜的","滑溜溜的","very smooth or slippery"],["wn-8325-0","跣嘅","sin3 ge3","跣嘅","sin3 ge3","segment","容易打滑的","容易打滑的","slippery"],["wn-8473-0","擺埋","baai2 maai2","擺埋","baai2 maai4","letters_only","放在一起，收在一旁","放在一起，收在一旁","to put together or set aside"],["wn-8925-0","炒...魷魚","caau2 jau4 jyu2","炒...魷魚","caau2 jau4 jyu2","segment","炒……鱿鱼，解雇某人","炒……魷魚，解僱某人","to fire someone from a job"],["wn-8927-0","革...職","gaak3 zik1","革...職","gaak3 zik1","segment","撤去……的职务","撤去……的職務","to remove someone from office"],["wn-9208-0","略低","loek1 dai1","略低","loek6 dai1","segment","否决、驳回（较少见的口语用法）","否決、駁回（較少見的口語用法）","to shoot down a proposal (uncommon colloquial use)"],["wn-9441-1","越來越多嘅","jyut6 lei4 jyut6 do1 ge3","越來越多嘅","jyut6 lei4 jyut6 do1 ge3","segment","越来越多的","越來越多的","more and more"],["wn-10127-0","羅曼蒂克嘅","lo4 maan6 tai3 hak1 ge3","羅曼蒂克嘅","lo4 maan6 dai3 hak1 ge3","segment","浪漫的","浪漫的","romantic"],["wn-10224-0","釀酒廠","joeng5 zau2 cong2","釀酒廠","joeng6 zau2 cong2","listed","酿酒厂","釀酒廠","a facility where alcoholic drinks are made"],["wn-11008-0","洗面盆","sai2 min5 pun4","洗面盆","sai2 min6 pun4","listed","洗脸盆，洗手盆","洗臉盆，洗手盆","a washbasin"],["wn-13092-0","爭撬","zang1 aau3","爭拗","zang1 aau3","listed","口角，激烈的争吵","口角，激烈的爭吵","a heated argument"],["wn-13315-0","蹦一聲","baang4 jat1 seng1","嘭一聲","baang4 jat1 seng1","listed","砰的一声","砰的一聲","a sudden loud bang"],["wn-13914-0","杰出人士","git6 zeot1 jan4 si6","杰出人士","git6 ceot1 jan4 si6","segment","杰出人士","傑出人士","a distinguished person"],["wn-15054-0","X-光","ik1 si6 gwong1","X-光","ik1 si4 gwong1","listed","X射线","X射線","X-rays"],["wn-15349-0","一劑","jat1 zai6","一劑","jat1 zai6","letters_only","一剂药","一劑藥","one dose of medicine"],["wn-15368-0","𠸎㨢","laa1 lang3","𠸎㨢","laa1 lang3","segment","关联，牵连","關聯，牽連","a connection or link"],["wn-15368-1","𠸎㨢","naa1 nang3","𠸎㨢","naa1 nang3","listed","关联，牵连","關聯，牽連","a connection or link"],["wn-15503-0","凡凡之交","faan6 faan6 zi1 gaau1","泛泛之交","faan6 faan6 zi1 gaau1","listed","交情不深的普通朋友","交情不深的普通朋友","a casual acquaintance"],["wn-15611-0","黑猛猛","hak1 maang1 maang1","黑猛猛","hak1 maang1 maang1","segment","黑乎乎的，乌黑的","黑乎乎的，烏黑的","very dark or black"],["wn-16019-0","坺嘢","bet6 je5","坺嘢","pet6 je5","segment","一摊黏糊糊的东西","一攤黏糊糊的東西","a blob of sticky stuff"]]){
  const w=items[id]
  if(!w||!((w.yue===original&&w.jp===old)||(w.yue===head&&w.jp===jp)))continue
  evidence44.set(id,proof)
  if(head!==original)w.freq=0
  w.yue=head
  w.jp=jp
  if(cn&&tw&&en)Object.assign(w,{cn,tw,en})
 }
}
function amend44(items){
 const fixes={"wn-109-0":["可以接受嘅","ho2 ji3 zip3 sau6 ge3","ho2 ji5 zip3 sau6 ge3"],"wn-474-0":["可以勝任嘅","ho2 ji3 sing1 jam6 ge3","ho2 ji5 sing1 jam6 ge3"],"wn-625-0":["比較好","nei2 gaau3 hou2","bei2 gaau3 hou2"],"wn-994-0":["錯誤嘅","co3 m5 ge3","co3 ng6 ge3"],"wn-994-1":["錯誤嘅","co3 ng5 ge3","co3 ng6 ge3"],"wn-995-0":["唔合適嘅","bat1 hap6 sik1 ge3","m4 hap6 sik1 ge3"],"wn-1148-0":["自己一個","zi5 gei2 jat1 go3","zi6 gei2 jat1 go3"],"wn-1747-0":["目光短淺","muk6 gwong1 dyu2 cin2","muk6 gwong1 dyun2 cin2"],"wn-1749-0":["短見","dyu2 gin3","dyun2 gin3"],"wn-2307-0":["加番滿","maa1 faan1 mun5","gaa1 faan1 mun5"],"wn-2337-0":["亂嘅","lyu6 ge3","lyun6 ge3"],"wn-2338-0":["混亂嘅","wan6 lyu6 ge3","wan6 lyun6 ge3"],"wn-2437-0":["大力噉","daa6 lik6 gam2","daai6 lik6 gam2"],"wn-2985-0":["人口調查","jan4 hau2 diu5 caa4","jan4 hau2 diu6 caa4"],"wn-2985-1":["人口調查","jan4 hau2 tiu5 caa4","jan4 hau2 diu6 caa4"],"wn-3196-0":["有氣冇力","jau5 hei3 mou4 lik6","jau5 hei3 mou5 lik6"],"wn-3375-0":["容易嘅","jung6 ji6 ge3","jung4 ji6 ge3"],"wn-4628-0":["攞命","lo2 me6","lo2 meng6"],"wn-4633-0":["攞命嘅","lo2 me6 ge3","lo2 meng6 ge3"],"wn-4789-0":["全職嘅","zyun4 zik1 ge3","cyun4 zik1 ge3"],"wn-5101-0":["酒精含量高","zau2 zing1 ham3 loeng6 gou1","zau2 zing1 ham4 loeng6 gou1"],"wn-5102-0":["酒精含量高嘅","zau2 zing1 ham3 loeng6 gou1 ge3","zau2 zing1 ham4 loeng6 gou1 ge3"],"wn-5178-0":["大吃大喝","daa6 hek3 daa6 hot3","daai6 hek3 daai6 hot3"],"wn-6767-0":["外便","hoi1 bin6","ngoi6 bin6"],"wn-6812-0":["大細超嘅","daa6 sai3 ciu1 ge3","daai6 sai3 ciu1 ge3"],"wn-6813-0":["大細超","daa6 sai3 ciu1","daai6 sai3 ciu1"],"wn-8638-0":["老笠","lou4 lap1","lou5 lap1"],"wn-8944-0":["唔耐煩","bat1 noi6 faan4","m4 noi6 faan4"],"wn-8947-0":["唔耐煩嘅","bat1 noi6 faan4 ge3","m4 noi6 faan4 ge3"],"wn-10141-0":["太陽系嘅","taai3 joeng4 hai4 ge3","taai3 joeng4 hai6 ge3"],"wn-10347-0":["航海圖","dou6 hoi2 tou4","hong4 hoi2 tou4"],"wn-10348-0":["航空圖","dou6 hung1 tou4","hong4 hung1 tou4"],"wn-10426-0":["天線碟","tin1 sin4 dip2","tin1 sin3 dip2"],"wn-10485-0":["電風扇","tin6 fung1 sin3","din6 fung1 sin3"],"wn-10982-0":["輪齒","leon3 ci2","leon4 ci2"],"wn-11057-0":["團隊精神","dyun4 deoi2 zing1 san4","tyun4 deoi2 zing1 san4"],"wn-11270-0":["自我價值","ji6 ngo5 gaa3 zik6","zi6 ngo5 gaa3 zik6"],"wn-11328-0":["色度","sik1 diu6","sik1 dou6"],"wn-11541-0":["使用權","si2 jung6 kyu4","si2 jung6 kyun4"],"wn-11541-1":["使用權","sai2 jung6 kyu4","sai2 jung6 kyun4"],"wn-11689-0":["屎窟","si5 fat1","si2 fat1"],"wn-12533-0":["調查表","diu5 caai4 biu2","diu6 caa4 biu2"],"wn-12533-1":["調查表","tiu4 caai4 biu2","diu6 caa4 biu2"],"wn-12624-0":["電腦蠕蟲","din5 lou5 jyu4 cung4","din6 lou5 jyu4 cung4"],"wn-12624-1":["電腦蠕蟲","din5 nou5 jyu4 cung4","din6 nou5 jyu4 cung4"],"wn-13104-0":["求愛","jau4 oi3","kau4 oi3"],"wn-14466-0":["年青人","nin4 cing1 nin4","nin4 cing1 jan4"],"wn-14466-1":["年青人","lin4 cing1 nin4","lin4 cing1 jan4"],"wn-14540-0":["堂大佬","tong4 daa6 lou2","tong4 daai6 lou2"],"wn-14570-0":["心肝椗","sam1 gong1 ding3","sam1 gon1 ding3"],"wn-14641-0":["大學一年級生","daa6 hok6 jat1 nin4 kap1 sang1","daai6 hok6 jat1 nin4 kap1 sang1"],"wn-14641-1":["大學一年級生","daa6 hok6 jat1 lin4 kap1 sang1","daai6 hok6 jat1 lin4 kap1 sang1"],"wn-14754-0":["母親大人","mou5 can1 daa6 jan4","mou5 can1 daai6 jan4"],"wn-15240-0":["收支平衡","su1 zi1 ping4 hang4","sau1 zi1 ping4 hang4"]},glosses={"可以接受嘅":["可以接受的","可以接受的","acceptable"],"可以勝任嘅":["有能力做好的","有能力做好的","capable of doing the job"],"比較好":["相对更好","相對更好","better"],"錯誤嘅":["不正确的","不正確的","incorrect"],"唔合適嘅":["不合适的","不合適的","unsuitable"],"自己一個":["独自一人","獨自一人","on one’s own"],"目光短淺":["缺乏远见","缺乏遠見","short-sighted"],"短見":["短浅的见识","短淺的見識","a short-sighted view"],"加番滿":["重新加满","重新加滿","to fill back up"],"亂嘅":["杂乱的","雜亂的","messy"],"混亂嘅":["混乱的","混亂的","chaotic"],"大力噉":["用力地","用力地","forcefully"],"人口調查":["人口调查","人口調查","a population survey"],"有氣冇力":["没精打采，提不起劲","沒精打采，提不起勁","listless"],"容易嘅":["容易的","容易的","easy"],"攞命":["要命，真让人受不了","要命，真讓人受不了","unbearable"],"攞命嘅":["令人受不了的","令人受不了的","exasperating"],"全職嘅":["全职的","全職的","full-time"],"酒精含量高":["酒精含量高","酒精含量高","high in alcohol"],"酒精含量高嘅":["酒精含量高的","酒精含量高的","having a high alcohol content"],"大吃大喝":["放开肚子吃喝","放開肚子吃喝","to eat and drink heartily"],"外便":["外面","外面","outside"],"大細超嘅":["偏心的","偏心的","showing favouritism"],"大細超":["偏心，区别对待","偏心，區別對待","to play favourites"],"老笠":["抢劫，也可形容收费贵得离谱","搶劫，也可形容收費貴得離譜","robbery, also used for a rip-off"],"唔耐煩":["不耐烦","不耐煩","to lose patience"],"唔耐煩嘅":["不耐烦的","不耐煩的","impatient"],"太陽系嘅":["太阳系的","太陽系的","of the solar system"],"航海圖":["航海用的海图","航海用的海圖","a nautical chart"],"航空圖":["飞行导航用的地图","飛行導航用的地圖","an aeronautical chart"],"天線碟":["碟形天线","碟形天線","a satellite dish"],"電風扇":["电风扇","電風扇","an electric fan"],"輪齒":["齿轮上的齿","齒輪上的齒","a gear tooth"],"團隊精神":["团队合作精神","團隊合作精神","team spirit"],"自我價值":["自我价值","自我價值","self-worth"],"色度":["颜色的色调和饱和程度","顏色的色調和飽和程度","chromaticity"],"使用權":["使用某物的权利","使用某物的權利","the right to use something"],"屎窟":["屁股（粗俗说法）","屁股（粗俗說法）","arse (vulgar)"],"調查表":["调查问卷","調查問卷","a questionnaire"],"電腦蠕蟲":["能自行传播的电脑恶意程序","能自行傳播的電腦惡意程式","a computer worm"],"求愛":["向心仪的人表达爱意","向心儀的人表達愛意","to court someone"],"年青人":["年轻人","年輕人","a young person"],"堂大佬":["堂哥，父亲兄弟家比自己年长的儿子","堂哥，父親兄弟家比自己年長的兒子","an older male cousin (your father’s brother’s son)"],"心肝椗":["心肝宝贝","心肝寶貝","the apple of one’s eye"],"大學一年級生":["大学一年级学生","大學一年級學生","a first-year university student"],"母親大人":["对母亲的尊称","對母親的尊稱","a respectful way to address one’s mother"],"收支平衡":["收入和支出相抵","收入和支出相抵","to break even"]}
 for(const [id,[yue,old,jp]] of Object.entries(fixes)){
  const w=items[id]
  if(!w||w.yue!==yue||w.jp!==old&&w.jp!==jp)continue
  w.jp=jp
  ;[w.cn,w.tw,w.en]=glosses[yue]
 }
}
function soundNote44(w){
 if(w.status==='published')return L('已发布','已發佈','Published')
 const k=evidence44.get(w.id)
 if(k==='letters_only')return evidenceText44(0,L('仅字音有据','僅字音有據','Character readings only'))
 if(k==='segment')return evidenceText44(1,L('已核对相关字词读音','已核對相關字詞讀音','Component readings checked'))
 if(k==='alternative')return evidenceText44(2,L('词典另有读音','詞典另有讀音','Dictionaries list other readings'))
 if(k==='unresolved'||w.book)return evidenceText44(3,L('整词读音依据不足','整詞讀音依據不足','Whole-word reading unverified'))
 return evidenceText44(4,L('词典收录此读音','詞典收錄此讀音','Reading listed in a dictionary'))
}
const lexReview=()=>evidenceText44(5,L('读音按词表比对。释义仅供参考，合成音未经逐条听审。','讀音按詞表比對。釋義僅供參考，合成音未經逐條聽審。','Readings checked against word lists. Definitions are for reference. Synthetic clips have not all been reviewed by ear.'))
function source44(w){
 const label=(w.source||'').replace('场景义改写，待复核','场景释义改写')
 return label+' · '+soundNote44(w)
}
const lexOpen=()=>L('打开词卡','打開詞卡','Open flashcard')
// Keep editorial cautions keyed to the exact reading and sense, separate from quiz answers.
function glossCaution(w){
 if(w.status==='published')return ''
 if(w.id==='wn-16229-0'&&w.jp==='lok6 heoi3')return L(
  '读音待核。「落嚟」常读 lok6 lai4，表示往说话者这边下来。lok6 heoi3 对应「落去」。',
  '讀音待核。「落嚟」常讀 lok6 lai4，表示往說話者這邊下來。lok6 heoi3 對應「落去」。',
  'Reading under review. 落嚟 is usually lok6 lai4, towards the speaker. The listed lok6 heoi3 is for 落去, away from the speaker.')
 if(w.id==='wn-16268-0'&&w.jp==='gin2')return L(
  '读音待核。「一件衫」中的量词「件」常读 gin6，词尾的「件」如「文件」可读 gin2。',
  '讀音待核。「一件衫」中的量詞「件」常讀 gin6，詞尾的「件」如「文件」可讀 gin2。',
  'Reading under review. In 一件衫 (a shirt), 件 is normally gin6. You hear gin2 at the end of words such as 文件 (document).')
 if(w.id==='wn-16239-0'&&w.jp==='dim6')return L(
  '「搞掂」里的「掂」读 dim6，表示办妥。表示触碰时通常读 dim3。',
  '「搞掂」裡的「掂」讀 dim6，表示辦妥。表示觸碰時通常讀 dim3。',
  'In 搞掂 (get it sorted), 掂 is dim6. For “touch”, the usual reading is dim3.')
 return ''
}
// action('read') adds num * 20. Recover the exact source position even across old page breaks.
const lexOffset=index=>index-num*20
function lexRow(senses,high){
 const {w,index}=senses[0],fourth=senses.length>3
 const marker=j=>'①②③④⑤⑥⑦⑧⑨'[j]||String(j+1)
 const name=esc(w.yue),jp=esc(w.jp),open=lexOpen()
 const pendingReview=senses.some(s=>s.w.status!=='published')
 const status=soundNote44(w)
 const heat=high?L('口语高频','口語高頻','Frequent in speech'):''
 const info=[heat,status,L('查看详情','查看詳情','Show details')].filter(Boolean).join(' · ')
 const sense=({w:entry,index:i},j)=>{
  const meaning=esc(gloss(entry)),n=j+1
  // Only fold exact duplicates in this locale. The index and accessible label remain independent.
  const first=senses.findIndex(s=>gloss(s.w)===gloss(entry))
  const text=entry[lang]&&first<j?L('同','同','Same as ')+marker(first):meaning
  const review=soundNote44(entry)
  return `<button type="button" class="lex-sense" data-a="read" data-id="${lexOffset(i)}" data-entry-id="${esc(entry.id)}" title="${open}" aria-label="${open} · ${name} · ${n} · ${meaning} · ${review}"><span aria-hidden="true">${marker(j)}</span>${text}</button>`
 }
 return `<li class="lex-row" data-yue="${name}" data-jp="${jp}">
  <button class="lex-open" type="button" title="${open}" aria-label="${open} · ${name} · ${jp} · ${esc(gloss(w))}" data-a="read" data-id="${lexOffset(index)}" data-entry-id="${esc(w.id)}">${lexArrow()}</button>
  <div class="lex-head"><b lang="yue-HK">${name}</b><span class="lex-jp">${jp}</span>
   <button type="button" class="lex-info" title="${info}" aria-label="${name} · ${info}" aria-controls="lex-note-${index}" aria-expanded="false">${heat?menuIcon('heat'):''}${!w.freq?noFreq44():''}${menuIcon('info')}</button>
  </div>
  ${senses.length===1?`<p>${esc(gloss(w))}</p>`:`<div class="lex-senses">${senses.slice(0,3).map(sense).join('')}
   ${fourth?`<details class="lex-more"><summary>+ ${senses.length-3} ${L('义项','義項','more')}</summary>${senses.slice(3).map((s,j)=>sense(s,j+3)).join('')}</details>`:''}</div>`}
  <div hidden class="lex-notes" id="lex-note-${index}">${count(w)} · ${status}${pendingReview?'　'+lexReview():''}${senses.map(s=>glossCaution(s.w)).filter(Boolean).map(t=>'<div>'+esc(t)+'</div>').join('')}</div>
 </li>`
}
main.addEventListener('click',event=>{
 const trigger=event.target.closest('.lex-info')
 if(!trigger)return
 const note=document.getElementById(trigger.getAttribute('aria-controls'))
 note.hidden=!note.hidden
 trigger.setAttribute('aria-expanded',String(!note.hidden))
})
function searchForm(hint=L('搜索','搜尋','Search')){
 const search=L('搜索','搜尋','Search')
 return `<form id="search" class="row" role="search"><label>${menuIcon('search')}<input type="search" name="q" value="${esc(query)}" placeholder="${hint}" aria-label="${hint}"></label><button type="submit">${search}</button></form>`
}
function libraryList(){
 const frequency=page==='freq'
 const groups=list===words?(wordIndex().offsets??=readingOffsets(words)):readingOffsets(list)
 num=Math.min(num,Math.max(0,Math.ceil(groups.length/20)-1))
 const part=groupReadings(list,num*20,num*20+21,groups)
 // Use distinct written forms in the full frequency-sorted catalog, including ties at 100.
 const top=new Set()
 let cutoff=Infinity
 for(const w of words){
  if(!w.freq)break
  top.add(w.yue);cutoff=w.freq
  if(top.size===100)break
 }
 const hasData=top.size>0&&viewKind!=='unknown'&&list.some(w=>w.freq)
 const guide=hasData?L('香港人日常常说的词，先刷最常用的','香港人日常常說的詞，先刷最常用的','Hong Kong’s most common words first.'):L('按字词、粤拼或释义找词卡','按字詞、粵拼或釋義找詞卡','Find a card by word, Jyutping or meaning.')
 const filter=(label,control)=>`<label class="lex-filter">${label}${control.replace(/aria-label="(mode|scope)"/,`aria-label="${label}"`)}</label>`
 const scope=select('scope',{all:L('全部','全部','All'),ranked:L('有词频','有詞頻','Ranked'),unknown:noFreq44()},viewKind)
 const method=`<details class="lex-source"><summary>${menuIcon('info')}${L('词频依据','詞頻依據','Frequency data')}</summary>
  <p>${L('按香港成人口语中的词形统计，各读音和义项共享次数。绿色三竖线标出库中出现次数前 100 的词形，含并列。','按香港成人口語中的詞形統計，各讀音和義項共用次數。綠色三直線標出庫中出現次數前 100 的詞形，含並列。','Counts in adult Hong Kong speech are shared across readings and senses. Green bars mark the 100 most frequent written forms in this library, including ties.')}</p>
  <span>Cifu v1 · SpokenAdult · 2020 · GPL-3.0</span></details>`
 return `<div class="lex-page">
  <div class="lex-intro">${frequency?libraryTabs():''}<div><h1>${title(page)}</h1>${frequency?`<p>${guide}</p>`:''}</div></div>
  <div class="lex-tools">
   ${searchForm(L('搜索粤语字、粤拼或释义','搜尋粵語字、粵拼或釋義','Word, Jyutping or meaning'))}
   ${frequency?filter(L('词频','詞頻','Frequency'),scope):''}
   ${filter(L('题型','題型','Quiz type'),testModes())}
  </div>
  <div class="lex-bar"><div><span role="status">${displayNumber(groups.length)} ${L('组','組',countNoun('group',groups.length))} · ${displayNumber(list.length)} ${L('条记录','條記錄',countNoun('entry',list.length))}</span>
   ${frequency?method:''}</div>
   ${part.length?btn('read',L('开刷这一页','開刷這一頁','Start this page')+menuIcon('arrow'),lexOffset(part[0][0].index),'lex-cta'):''}</div>
  ${part.length?`<ul class="lex-list">${part.slice(0,20).map(items=>lexRow(items,items[0].w.freq>=cutoff)).join('')}</ul>${pager(part.length)}`:`<p class="box">${query?L('没找到匹配的词，试试其他字或粤拼。','找不到相符的詞，試試其他字或粵拼。','No matches. Try another word or Jyutping.'):L('暂无词条','暫無詞條','No entries yet')}</p>`}
 </div>`
}

const intro=['你好','早晨','唔該','多謝','再見']
const priority=w=>w.topic==='greet'&&intro.includes(w.yue)?intro.indexOf(w.yue):w.id.startsWith('y')?5:6
// Scope the index to the loaded catalog. Never cache user-specific results.
let catalogIndex
function wordIndex(){
 if(catalogIndex?.source===words&&catalogIndex.length===words.length)return catalogIndex
 const names=new Set(),scenes=new Map()
 for(const w of words){
  names.add(w.yue)
  if(!w.topic)continue
  if(!scenes.has(w.topic))scenes.set(w.topic,[])
  scenes.get(w.topic).push(w)
 }
 catalogIndex={source:words,length:words.length,total:names.size,scenes}
 return catalogIndex
}
function group(id){
 const bucket=wordIndex().scenes.get(id)
 if(!bucket)return []
 if(!Object.isFrozen(bucket)){
  bucket.sort((a,b)=>priority(a)-priority(b)||a.id.localeCompare(b.id))
  Object.freeze(bucket)
 }
 return bucket.slice()
}
function gloss(w){if(w.book)return uiLocale==='en'?w.en:(uiLocale==='cn'&&w.form!==w.yue?Book39.t(10)+' · '+w.form:Book39.title(w.book));return globalThis.CantoMessages?.gloss[w.id]?.[globalThis.CantoMessages.columns[uiLocale]]||w[lang]||L('中文释义待补录','中文釋義待補錄','No English gloss')}
function controls(w){
 return `<div class="row center">${btn('normal',icon('play')+L('正常语速','正常語速','Normal'),w.id,'sound')}${btn('slow',icon('play')+L('慢速','慢速','Slow'),w.id)}</div>`
}




function badge(w){return `<span class="pill">${soundNote44(w)}</span>`}
function count(w){return w.freq?L('口语出现 ','口語出現 ','Spoken count ')+w.freq+L(' 次',' 次',''):noFreq44()}
const sets=[["compare",["早晨","早唞"]],["compare",["唔該","多謝"]],["greeting",["你好","你好呀","早晨"]],["greeting",["再見","早唞","早晨"]],["compare",["你","你哋"]],["compare",["今日","聽日","噚日"]],["compare",["呢度","嗰度"]],["compare",["返工","放工","加班"]],["compare",["開心","嬲","驚"]],["compare",["擔心","緊張","失望"]],["compare",["現金","信用卡","八達通"]],["compare",["幾多錢","平啲","找錢"]],["compare",["小巴","巴士","地鐵","電車"]],["compare",["出口","入口"]],["compare",["左邊","右邊"]],["compare",["前面","後面"]],["compare",["早餐","午餐","晚飯"]],["compare",["見到","認識","介紹"]],["compare",["醫生","牙醫"]],["compare",["醫院","診所","藥房"]],["syn",["幫忙","幫助"]],["syn",["早飯","早餐"]],["syn",["午餐","午飯","晏晝飯"]],["syn",["尋日","琴日","噚日"]],["syn",["星期三","禮拜三"]],["syn",["星期六","禮拜六"]],["syn",["價錢","價格"]],["syn",["老細","老闆"]],["syn",["媽媽","阿媽","媽咪"]],["syn",["耳仔","耳朵"]],["syn",["手指公","拇指"]],["syn",["鍾意","喜愛"]],["syn",["妒嫉","嫉妒"]],["syn",["細路","細路仔","小朋友"]],["syn",["哥哥","阿哥"]],["syn",["細佬","弟弟"]],["syn",["超市","超級市場"]],["syn",["到埗","到達","抵達"]],["syn",["高興","開心","快樂"]],["scene",["飲茶","奶茶","凍檸茶","埋單"]],["scene",["即食麵","嘢食","麵包"]],["scene",["有落","小巴","司機","車站"]],["scene",["收據","埋單","找錢"]],["scene",["開會","同事","公司"]],["scene",["朋友","同學","鄰居"]],["scene",["屋企人","爸爸","媽媽"]],["scene",["拍拖","結婚","女朋友"]],["scene",["頭痛","發燒","咳","休息"]],["scene",["落雨","打雷","天氣","太陽"]],["scene",["大海","海灣","海岸"]],["scene",["樹","樹葉","樹林"]],["scene",["驚","擔心","緊張"]],["scene",["阿嬸","阿叔","阿姨","阿伯"]],["scene",["阿公","爺爺"]],["scene",["小姐","先生"]],["scene",["教授","老師","講師"]],["scene",["好意","關心","問候"]],["scene",["邀請","介紹","見面"]],["scene",["鼓勵","支持","安慰"]],["scene",["大佬","阿哥","細佬"]],["scene",["青瓜","南瓜","蘿蔔","菠菜"]],["scene",["青蛙","蛇","蜘蛛","蝴蝶"]],["scene",["白色","黑色","灰色"]],["scene",["手袋","銀包","背囊"]],["scene",["時間","工作"]],["scene",["乘客","遊客","導遊"]],["scene",["神經","大腦"]],["scene",["血壓","醫生","健康"]],["scene",["專家","醫生","牙醫"]],["scene",["公司","老闆"]],["scene",["懷孕","分娩"]],["scene",["聽講","聽聞","知道"]],["scene",["睇書","畫畫","唱歌"]],["scene",["太陽","月亮","天空"]],["scene",["老板","經理"]],["scene",["朋友","老友","同學"]],["scene",["蝸牛","螞蟻","蝴蝶"]],["scene",["碗","餐巾","紙巾"]],["same",["肌肉","腰","膝頭"]],["same",["眼睛","鼻","耳仔"]],["compare",["厭倦","無聊"]],["scene",["花生","雞蛋"]],["scene",["社長","主任","經理"]],["scene",["先生","小姐","老師","教授"]],["scene",["阿叔","阿姨","阿伯","阿嬸","阿哥","阿公","大佬"]],["scene",["認識","見到"]],["scene",["介紹","認識"]],["scene",["你","你哋"]],["scene",["關心","問候","邀請","幫忙","幫助","支持","鼓勵","好意"]],["scene",["咖啡","豆漿","涼茶","啤酒"]],["scene",["麵包","餐包","薯條","雪糕","朱古力","雞蛋","米飯"]],["scene",["蘋果","橙","香蕉","車厘子","櫻桃","檸檬"]],["scene",["早餐","午餐","早飯","晏晝飯","午飯","晚飯","早點"]],["scene",["餐巾紙","餐巾","紙巾"]],["scene",["餐廳","餐室","咖啡室","飯店"]],["scene",["飛機","巴士","火車","船","電車"]],["scene",["機場","酒店","出口","入口","路口","橋","隧道","停車場"]],["scene",["地圖","路線","時間表","車費","票價"]],["scene",["轉彎","泊車","泊","停車"]],["scene",["出門","到達","抵達","返去","出去","落去","離開","到埗"]],["scene",["東邊","西邊","前面","後面","左邊","右邊","對面","附近","海旁"]],["scene",["乘客","導遊","遊客"]],["scene",["俾錢","付款","退款","講價","減價","打折"]],["scene",["價錢","價格","費用","折扣","優惠"]],["scene",["銀包","手袋","背囊"]],["scene",["衫","恤衫","外套","產品","貨品"]],["scene",["舖","舖頭","銀行","超級市場","百貨公司","商場","超市"]],["scene",["老板","經理"]],["scene",["白色","黑色","紅色","藍色","黃色","紫色","粉紅色","灰色","橙色"]],["scene",["琴日","尋日","噚日","以前","頭先","今晚","夜晚","當時","啱啱"]],["scene",["一陣","禮拜三","禮拜六","星期二","星期三","星期四","星期六","星期日"]],["scene",["覺得","知","諗","知道","以為","相信","記得","聽講","聽聞","發覺"]],["scene",["瞓覺","瞓晏覺","休息","坐","睇書","行街","跑步","游水","畫畫","唱歌"]],["scene",["打電話","返屋企","打掃","行山","去街","散步"]],["scene",["閂","推"]],["scene",["屋企","公園","樓下","學校","戲院"]],["scene",["工作","人手","時間","流程","會議","面試","訓練","計劃","業務"]],["scene",["影印","檢查","處理","修改","整理","保存","分析","翻譯"]],["scene",["客戶","廠商","代表","合夥人"]],["scene",["效率","生產力","產量"]],["scene",["工廠","電視台","機構","企業","部門","集團"]],["scene",["報告","文件","表格","合約","收據"]],["scene",["兄弟","夫婦","家屬","夫妻","同學"]],["scene",["團聚","見面"]],["scene",["同學","同事","親戚","老友","朋友"]],["scene",["小朋友","細路仔","細路","男仔","女仔"]],["scene",["血壓","腎臟","腎","神經","大腦","支氣管","闌尾","盲腸"]],["scene",["牙醫","醫生","專家"]],["scene",["治療","感染","傳染","康復","手術","健康","懷孕","分娩","醫治","診療"]],["scene",["診所","藥房"]],["scene",["羨慕","嫉妒","妒嫉","憎","珍惜","鍾意","喜愛","欣賞","信任","討厭"]],["scene",["期望","憂慮","恐懼","熱心","敵意","怨恨","信心","希望","決心"]],["scene",["安慰","鼓勵","開解","慰問"]],["scene",["魚","鯨魚","海豚","鯊魚"]],["scene",["樹葉","樹木","鬱金香","花卉","花朵","鮮花","蒲公英","蘭花","百合花","玫瑰","灌木"]],["scene",["陽光","天色","雲"]],["same",["耳仔","耳朵","鼻哥","鼻","嘴"]],["same",["肚","腸","腸胃"]],["same",["喉嚨","咽喉","喉"]],["same",["牙齒","智慧齒","牙醫"]],["same",["手指","手掌","手腕"]],["same",["食指","拇指","手指公"]],["same",["頸部","頸","頭部"]],["same",["嘴唇","嘴","口腔"]],["same",["腎","腎臟"]],["same",["胸口","心口","胸"]],["same",["支氣管","咳嗽","咳"]],["same",["食指","手指","手指公"]],["same",["下巴","額頭","頭部"]],["same",["闌尾","盲腸","腸"]],["same",["緊張","焦慮","不安"]],["same",["開心","快樂","幸福"]],["same",["高興","興奮","愉快"]],["same",["驕傲","自豪"]],["same",["悲痛","悲傷","憂傷"]],["same",["震驚","驚奇","驚訝"]],["same",["焦急","焦慮","苦惱"]],["same",["驚恐","驚慌","恐懼"]],["same",["羞愧","尷尬","難堪"]],["same",["沮喪","失望"]],["same",["感動","感激"]],["same",["難過","失落","痛苦"]],["same",["痛苦","悲傷","心痛"]],["same",["滿意","幸福","舒服"]],["same",["舒服","輕鬆"]],["same",["不滿","困擾","苦惱"]],["same",["牛","馬","豬"]],["same",["雞肉","牛肉","火腿"]],["same",["蜜蜂","蝴蝶","螞蟻","蟋蟀","蚊","蒼蠅","蟲"]],["same",["狗","貓","貓仔","兔仔","老鼠"]],["same",["馬騮","老虎","獅子","大笨象","熊"]],["same",["母雞","鴨","白鴿","鴿"]],["same",["綿羊","山羊","牛"]],["same",["湖","大海"]],["same",["港灣","海灣","海岸","島","島嶼"]],["same",["山脈","丘陵","山坡","山丘","高山","山谷"]],["same",["田野","草地","平原","濕地"]],["same",["叢林","樹林","樹木"]],["same",["月亮","太陽","日出"]],["same",["天空","彩虹","雲","陽光"]],["same",["主席","總裁","主任","主管"]],["same",["講師","教授","老師"]],["same",["律師","牙醫","醫生"]],["same",["工程師","會計","助理"]],["same",["公務員","工人","職員"]],["same",["記者","電視台"]],["same",["老闆","老細","伙記"]],["same",["午飯","早餐","晚飯"]],["same",["雞蛋","麵包","牛油"]],["same",["果醬","奶油","牛油"]],["same",["菜油","植物油"]],["same",["臘腸","香腸","腸仔"]],["same",["香草","鹽","醬汁"]],["same",["冰塊","凍檸茶"]],["same",["表姐","表哥","堂哥"]],["same",["愛人","伴侶"]],["same",["舅父","姑媽","親戚"]],["same",["爸爸","媽媽","母親"]],["same",["同學","老友","朋友"]],["same",["爺爺","阿公"]],["same",["親戚","家屬","屋企人"]],["same",["阿哥","細佬","兄弟"]],["same",["專家","牙醫"]],["same",["星期二","星期三","星期四","星期六","星期日"]],["same",["大佬","阿哥"]],["same",["知道","知"]],["same",["今晚","夜晚"]],["same",["頭先","啱啱"]],["same",["狗","豬","貓"]],["same",["希望","期望"]],["same",["嬲","憎","討厭"]]]
const relationNames=()=>({
 compare:L('对比记','對比記','Compare'),
 greeting:L('见面与道别','見面與道別','Greetings and farewells'),
 syn:L('近义词','近義詞','Similar meaning'),
 scene:L('同场景','同場景','In context'),
 hom:L('同音词','同音詞','Same sound and tones'),
 family:L('同字组词','同字組詞','Shared character'),
 same:L('同类词','同類詞','Related words')
})
const tips=()=>({
 '早晨':L('早上见面说「早晨」，晚上道别时可以说「早唞」。','早上見面說「早晨」，晚上道別時可以說「早唞」。','Say 早晨 in the morning and 早唞 when parting at night.'),
 '早唞':L('睡前说「早唞」，是在祝对方早点休息。','睡前說「早唞」，是在祝對方早點休息。','At bedtime, 早唞 wishes someone a good night.'),
 '你好':L('跟熟人打招呼，可以在「你好」后面加个「呀」。','跟熟人打招呼，可以在「你好」後面加個「呀」。','Add 呀 to 你好 for a friendly greeting.'),
 '再見':L('约好明天再见，可以直接说「聽日見」。','約好明天再見，可以直接說「聽日見」。','If you are meeting tomorrow, try 聽日見.'),
 '驚':L('「驚」后面可以接害怕的事物，例如「驚黑」就是怕黑。','「驚」後面可以接害怕的事物，例如「驚黑」就是怕黑。','Put what you fear after 驚. 驚黑 means afraid of the dark.'),
 '飲茶':L('约人「飲茶」，常常也有一起吃点心的意思。','約人「飲茶」，常常也有一起吃點心的意思。','An invitation to 飲茶 often includes dim sum.'),
 '你哋':L('把「哋」放在人称代词后面，像「我哋」「佢哋」，表示复数。','把「哋」放在人稱代詞後面，像「我哋」「佢哋」，表示複數。','哋 marks a plural pronoun, as in 我哋 and 佢哋.'),
 '多謝':L('感谢礼物或心意，常说「多謝」。感谢帮忙也常说「唔該」，用法有重叠。','感謝禮物或心意，常說「多謝」。感謝幫忙也常說「唔該」，用法有重疊。','多謝 often thanks someone for a gift or kind gesture. 唔該 is common for help. Usage overlaps.'),
 '唔該':L('请求帮忙或感谢服务，常说「唔該」。感谢心意常说「多謝」，具体要看情境。','請求幫忙或感謝服務，常說「唔該」。感謝心意常說「多謝」，具體要看情境。','唔該 often accompanies a request or thanks for help. 多謝 often thanks a kind gesture. Context matters.')
})
function connections(w){
 if(w.book)return ''
 const pool=words.filter(v=>v.yue!==w.yue&&v.jp&&v[lang]&&v[lang].length<= (lang==='en'?48:17)&&!v[lang].includes('待补录'))
 const chosen=[],used=new Set()
 function add(kind,v){
  if(!v||chosen.length>=2||used.has(v.yue))return
  used.add(v.yue);chosen.push([kind,v])
 }
 for(const [kind,group] of sets){
  if(!group.includes(w.yue)||!w.topic)continue
  for(const y of group)add(kind,pool.find(v=>v.topic&&v.yue===y))
  if(chosen.length===2)break
 }
 if(w.jp&&chosen.length<2){
  for(const v of pool)if(v.jp===w.jp){add('hom',v);if(chosen.length>=2)break}
 }
 if(chosen.length<2){
  for(const v of pool)if(v.yue.length>w.yue.length&&v.yue.includes(w.yue)&&v.yue.length<=w.yue.length+2){
   add('family',v);if(chosen.length>=2)break
  }
 }
 const note=tips()[w.yue]||(w.note&&lang==='cn'?(w.note==='粤拼已按字词对齐，待复核。'?soundNote44(w):w.note):'')
 if(!chosen.length&&!note)return ''
 const names=relationNames()
 return `<div class="related tr-panel"><h2>${icon('greet')}${note?L('用法提示','用法提示','Usage tip'):L('关联词','關聯詞','Related words')}</h2>${note?`<p>${esc(note)}</p>`:''}<div class="wordlinks">${chosen.map(([kind,v])=>`<div class="linkword"><small>${names[kind]}</small><div><b>${esc(v.yue)}</b> <span>${esc(v.jp)}</span></div><div class="meaning">${esc(gloss(v))}</div></div>`).join('')}</div></div>`
}
let packEnd=0,packStart=0
function card(){
 const w=pool[idx],f=LocalLesson.cardFlags(w.id),isLast=idx+1===packEnd
 const back=Book39.isBook(route)?Book39.t(13):esc(title(backPage)),meaning=w.book&&uiLocale!=='en'?w.yue:gloss(w),saved=!!f.fav
 const next=isLast?L('完成本组','完成本組','Finish set'):L('下一词','下一詞','Next')
 const prev=L('上一词','上一詞','Previous')
 const arrow=forward=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${forward?'M5 12H19M12 5l7 7-7 7':'M19 12H5M12 5l-7 7 7 7'}"/></svg>`
 preloadCard(w,isLast?null:pool[idx+1])
 return `<div class="studyFrame tr-page">
 <div class="tr-head"><div><button type="button" data-a="nav" data-id="${esc(Book39.isBook(route)?route:backPage)}" aria-label="${back}" title="${back}">${arrow(false)}</button><h1>${esc(title(route))}</h1></div>
 <b>${idx-packStart+1}<span> / ${packEnd-packStart}</span></b></div>
 <progress max="${packEnd-packStart}" value="${idx-packStart+1}" aria-label="${L('词卡进度','詞卡進度','Card progress')}"></progress><svg class="cg-trip" aria-hidden="true" focusable="false" width="100%" height="1"><use href="#cg-coach45" x="${Math.min(100,Math.max(0,100*(idx-packStart+1)/Math.max(1,packEnd-packStart)))}%" width="35" height="35" y="-24"/></svg>
 <section class="tr-panel focusCard ${move}">
  <div class="learnInfo">
   <div class="study-meta"><small>${w.book?esc(Book39.title(w.book)):count(w)}</small></div>
   <button type="button" data-a="fav" data-id="${esc(w.id)}" aria-pressed="${saved}" class="study-save">${icon('star')}${saved?L('已收藏','已收藏','Saved'):L('收藏','收藏','Save')}</button>
  </div>
  <h2 class="study-word ${trSize(w.yue)}" lang="yue-HK">${esc(w.yue)}</h2>
  <div class="study-pron">${esc(w.jp)||L('粤拼待核实','粵拼待核實','Reading unverified')}</div>
  ${meaning!==w.yue?`<p class="study-gloss ${trSize(meaning)}">${esc(meaning)}</p>`:''}
  ${glossCaution(w)?`<small class="reading-note">${esc(glossCaution(w))}</small>`:''}
  <div class="study-audio" role="group" aria-label="${L('词语发音','詞語發音','Word audio')}">${trSpeeds(w)}</div>
  ${w.book?Book39.details(w):w.example?cardExample(w):''}
  <div class="learnFoot">
   ${idx>packStart?`<button type="button" class="study-prev" data-a="before" aria-label="${prev}">${arrow(false)}<span>${prev}</span></button>`:''}
   <button type="button" data-a="known" data-id="${esc(w.id)}" aria-pressed="${!!f.known}" class="master"><span aria-hidden="true">${f.known?trMark(true):''}</span>${f.known?CGStudy38.text(4):L('我已掌握','我已掌握','I know this')}<small class="cg38-tip">· ${CGStudy38.text(f.known?15:5)}</small></button>
   ${btn(isLast?'complete':'next',next+arrow(true),'','tr-next')}
  </div>
 </section>
 ${connections(w)}
 </div>`
}

// Native disclosure controls keep their normal click, Enter and Space behavior.
main.addEventListener('toggle',event=>{
 const panel=event.target
 if(panel.matches('.wrapup details'))panel.querySelector('summary').setAttribute('aria-expanded',String(panel.open))
},true)
function wrapup(){
 const selected=CGStudy38.studied(),available=db.question.filter(q=>selected.has(q.word))

 const chevron='<svg class="set-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
 const documentIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13 3v6h6M8 13h7M8 17h5"/></svg>'
 const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
 const wordsLabel=L('个词','個詞',countNoun('word',seen.size))
 return `<section class="wrapup" aria-labelledby="set-title">
  <svg class="set-medal" viewBox="0 0 120 94" aria-hidden="true">
   <circle cx="60" cy="47" r="44" fill="#ddf7c2" stroke="none"/>
   <g stroke-width="3.1">
    <path d="M47 54 41 71l9-3 5 8 5-16 5 16 5-8 9 3-6-17"/>
    <circle cx="60" cy="41" r="19" fill="#ddf7c2"/>
    <path stroke-width="2.6" d="m60 30 3.2 6.7 7.3 1-5.3 5.2 1.3 7.3-6.5-3.5-6.5 3.5 1.3-7.3-5.3-5.2 7.3-1Z"/>
   </g>
   <g class="set-sparks" fill="#58cc02" stroke="none">
    <path d="M18 18Q19 27 27 27Q19 28 18 36Q17 28 9 27Q17 26 18 18Z"/>
    <path d="M100 8Q101 19 111 19Q101 20 100 30Q99 20 89 19Q99 18 100 8Z"/>
    <circle cx="108" cy="63" r="3.2"/>
   </g>
  </svg>
  <h1 id="set-title">${L('这组学完了！','這組學完了！','Set complete!')}</h1>
  <p class="set-count">${esc(title(route))} · ${seen.size} ${wordsLabel}</p>
  ${selected.size?btn('quiz',CGStudy38.text(8)+' · '+selected.size+arrow,'','set-start'):`<p class="set-count cg38-empty">${CGStudy38.text(7)}</p>${btn('nav',CGStudy38.text(9)+arrow,'themes','set-start')}`}

  <div class="set-links">
   ${btn('return',L('返回词卡','返回詞卡','Back to cards'))}
   ${Book39.isBook(route)?btn('nav',Book39.t(13),route):''}
   <i aria-hidden="true"></i>
   ${packEnd<pool.length?btn('moreCards',L('继续下一组','繼續下一組','Next set')):btn('nav',L('返回首页','返回首頁','Back home'),'home')}
  </div>
  <div class="set-extras">
   ${available.length?`<details class="set-context">
    <summary aria-expanded="false">${icon('greet')}<span>${L('情境练习','情境練習','Practice in context')}</span>${chevron}</summary>
    <div class="set-dialogues">${available.map(q=>btn('dialogue',esc(by[q.word].yue),q.id)).join('')}</div>
   </details>`:''}
   <details class="set-resources">
    <summary aria-expanded="false">${documentIcon}<span>${L('查看本组资料','查看本組資料','View resources')}</span>${chevron}</summary>
    <ul class="set-sources">${[...seen].map(id=>`<li><div><b lang="yue-HK">${esc(by[id].yue)}</b><small>${esc(source44(by[id]))}</small></div></li>`).join('')}</ul>
    <div class="set-references">
     <span>粵典 · 早晨</span>
     <span>粵典 · 早唞</span>
     <span>VITS Cantonese</span>
    </div>
    <small>${L('部分内容由 AI 辅助编写，示范发音为合成语音。','部分內容由 AI 輔助編寫，示範發音為合成語音。','Some material was prepared with AI assistance. Pronunciations are synthesised.')}</small>
   </details>
  </div>
 </section>`
}
function art(){return `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">
 <circle cx="274" cy="68" r="44" fill="#ffda83"/>
 <path fill="#fff1bc" d="M259 30a44 44 0 0 1 57 51 44 44 0 0 0-57-51Z"/>
 <g fill="#e1ffc4">
  <path d="M71 72q2 11 11 12-9 1-11 12-1-11-11-12 10-1 11-12Zm113-50q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Zm153 30q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8Z"/>
  <circle cx="127" cy="47" r="2.6"/><circle cx="52" cy="132" r="2.2"/><circle cx="315" cy="22" r="2.4"/>
 </g>
 <path d="M303 82h47m-38 0q1-8 10-8c3-13 22-10 22 8M108 70h56m-51 0q2-9 11-8c3-14 22-13 25 0q7-2 10 8" fill="#d9edd0" stroke="#d9edd0" stroke-width="2.5"/>
 <path d="M35 199q29-46 60-47c34-6 55-42 99-26 60-14 57-46 91-25s55-15 75-15v128H45Z" fill="#307662"/>
 <path d="M53 203v-50h9v-13h16v13h14v-25h31v61h142v-55h23v-17h11v-13h22v48h26v-31h13v99H53Z" fill="#55937a"/>
 <path d="M80 193v-71l15-13V89l17 11v93Zm239 11V99l13-16 13 16v105Z" fill="#85b99a"/>
 <path d="M95 89v-9m4 11v-7m-19 38 32 22-32 24 32 24m-32-24 32-24-32-22 15-13 17 11m217 19V98l3-14 3 14v41" fill="none" stroke="#c1dfab" stroke-width="2"/>
 <path d="M64 158v17m6-17v17m284-39v29m-31-59v17m17-17v55" fill="none" stroke="#387864" stroke-width="3" stroke-dasharray="4 6"/>
 <path d="M17 252q8-30 47-42c66-20 142-18 296-21v91H8q-8-12 9-28Z" fill="#91bd87"/>
 <path d="M0 280q16-49 124-62l236-29v91Z" fill="#b5d593"/>
 <path d="M61 280q77-61 299-77v15q-164 18-216 62Z" fill="#90be88"/>
 <path d="M58 284q65-62 302-82m-219 82q48-47 219-67" stroke="#276350" stroke-width="4" fill="none"/>
 <path d="M63 284q67-61 297-80m-211 80q47-45 211-65" stroke="#e9f4b7" stroke-width="2.4" fill="none"/>
 <path d="M94 221q19-16 201-20l36 16-135 35Q68 244 94 221Z" fill="#306b52" opacity=".45"/>
 <g fill="#45845d">
  <path d="M40 232c-16-16-5-42 14-40 1-18 20-30 34-23 23 10 14 46 3 55Zm282-27c-20-20-9-53 12-51 2-10 15-19 26-18v66Z"/>
  <path d="M40 231c-5-26 24-37 33-14-2-26 26-35 42-19v24Z" fill="#76af69"/>
 </g>
 <path d="M56 215q12-12 15-33m-6 18-10-4m270-3q21-11 29-39m-16 28 16-4" fill="none" stroke="#a2cc78" stroke-width="2.6"/>
 <path d="M125 14q126 53 235 28" stroke="#9ebc95" stroke-width="1.5" fill="none"/>
 <path d="m169 94 92-46m-73 47 73-47m-7 0 14 1" stroke="#214c40" stroke-width="4" fill="none"/>
 <path d="m169 92 92-45m-7 0 14 1" stroke="#e9dcb0" stroke-width="2" fill="none"/>
 <g stroke="#183f36" stroke-width="3.1">
  <path d="M113 215h92l97-16v15l-104 25h-85Z" fill="#203f36"/>
  <path d="M112 231v5a9 9 0 0 0 18 0v-5m44 0v8a9 9 0 0 0 18 0v-8m19-8v7a9 10 0 0 0 18 0v-7m46-10v5a7 8 0 0 0 14-1v-8" fill="#203f36"/>
  <path d="m188 84 111 18q13 2 13 16v85q0 7-9 9l-103 21Z" fill="#e37043"/>
  <path d="m203 99 108 15v31l-108-2Zm0 55h108v32l-108 11Z" fill="#ffdb9a" stroke-width="2"/>
  <path d="m206 201 105-12m-105 18 105-12" stroke="#ffc574" stroke-width="2"/>
  <g stroke-width="2.3" fill="#407267">
   <path d="m217 107 17 2v29l-17-1Zm23 3 15 2v27l-15-1Zm21 3 13 2v24h-13Zm18 2 12 2v23h-12Zm17 2 10 2v21h-10Z"/>
   <path d="M240 160h15v25l-15 2Zm21 0h13v23l-13 1Zm18 0h12v21l-12 1Zm17 0h10v20l-10 1Z"/>
   <path d="M217 160h17v57l-17 3Z"/>
  </g>
  <path d="M223 166v44m6-44v43m15-93 7 1m14 1 5 1m13 1 4 .5m-43 45h7m14 0h5m13 0h4" fill="none" stroke="#86bfa7" stroke-width="3"/>
  <path d="M100 104q0-16 15-17l73-3q20-1 20 18v121q0 11-13 10l-83-5q-12-1-12-12Z" fill="#fb8a4d"/>
  <path d="m100 105 108-3v43l-108-1Zm0 51 108 1v41l-108-4Z" fill="#fff2c7" stroke-width="2.5"/>
  <path d="M106 100q0-7 11-7l65-3" stroke="#ffca78" stroke-width="3"/>
  <path d="M130 105v-9q0-4 5-4l36-1q5 0 5 5v8Z" fill="#1e5244" stroke-width="2.2"/>
  <path d="M138 99l29-1" stroke="#ffe199" stroke-width="3"/>
  <g fill="#437569" stroke-width="2.6">
   <rect x="107" y="112" width="25" height="26" rx="4"/>
   <rect x="138" y="110" width="30" height="28" rx="4"/>
   <rect x="174" y="109" width="27" height="29" rx="4"/>
   <rect x="107" y="162" width="25" height="26" rx="4"/>
   <rect x="138" y="163" width="30" height="26" rx="4"/>
   <rect x="174" y="164" width="27" height="27" rx="4"/>
  </g>
  <path d="m109 134 14-20h6l-15 22h-5Zm31-10 8-12h14l-18 24h-4Zm36 4 12-17h9l-17 25h-4Zm-67 54 13-18h7l-16 22h-4Zm31-4 10-13h10l-15 22h-5Zm36 0 9-12h11l-17 23h-3Z" stroke="none" fill="#78af9c"/>
  <path d="m105 149 98 1m-98 59 98 5" stroke="#ffda94" stroke-width="3"/>
  <path d="M101 219q50 7 105 6l105-19" fill="none" stroke-width="4"/>
  <circle cx="153" cy="207" r="12" fill="#ffb562"/>
  <circle cx="153" cy="207" r="7" fill="#fff4b1" stroke="none"/>
  <path d="M120 210h4m58 3h4" stroke="#b94a36" stroke-width="6"/>
  <path d="m120 209 3 .3m59 2.7 3 .3" stroke="#ffe9a1" stroke-width="2"/>
 </g>
 <path d="M9 269c-16-14-5-34 11-25 5-23 28-23 30-7 9-10 30-6 29 6 8-3 15 1 16 6Q53 259 32 280H7Z" fill="#5b9c68"/>
 <path d="M2 280c-9-17 17-28 25-16 2-23 28-31 34-14 25-9 33 8 16 17 12-1 15 5 16 13Zm236 0q-4-26 32-24c-7-14 14-35 34-22-3-22 19-38 33-29-2-11 9-22 23-22v97Z" fill="#22694e"/>
 <path d="M13 278q26-5 40-23m-27 21 4-9m16-4 17-2m221 19q15-24 43-34m-27 15 2-12m12 4 11 1" fill="none" stroke="#91be64" stroke-width="3"/>
 <path d="M318 280q-8-24 13-25c-12-21-5-40 11-33 10-16 21-14 26-12v70Z" fill="#549862"/>
 <g fill="#ffdb79"><circle cx="60" cy="271" r="3"/><circle cx="72" cy="264" r="2.6"/><circle cx="277" cy="268" r="3.6"/><circle cx="290" cy="250" r="3"/><circle cx="344" cy="242" r="4"/></g>
</svg>`}
let list=[],lastQuiz='',quizLang,viewKind='all'
const modes=()=>({meaning:L('词义选择','詞義選擇','Meaning'),listen:L('听音选词','聽音選詞','Listening'),tone:L('粤拼声调','粵拼聲調','Tone'),recall:L('看义选词','看義選詞','Recall'),dialogue:L('情境对话','情境對話','Dialogue')})
const testModes=()=>select('mode',Object.fromEntries(Object.entries(modes()).slice(0,4)),mode)
function collection(){
 let all=words
 if(page==='freq'&&viewKind!=='all')all=all.filter(w=>viewKind==='ranked'?w.freq:!w.freq)
 if(!query)list=all
 else{
  // Search runs on form submit. Retain at most one locale's normalized text.
  const index=wordIndex(),needle=query.toLowerCase()
  if(index.locale!==uiLocale||index.lang!==lang){
   index.locale=uiLocale;index.lang=lang;index.search=new WeakMap()
  }
  list=all.filter(w=>{
   let text=index.search.get(w)
   if(text===undefined){
    text=[w.yue,w.jp,w[lang],gloss(w)].join(' ').toLowerCase()
    index.search.set(w,text)
   }
   return text.includes(needle)
  })
 }
 return libraryList()
}
async function startQuiz(qid='',targets=seen){
 round=qid?[by[db.question.find(q=>q.id===qid).word]]:[...targets].map(i=>by[i]).filter(w=>w&&(!globalThis.CGReview36||(mode==='tone'?CGReview36.canTone(w):CGReview36.allowed(w)))).filter(w=>mode==='listen'?sound(w).length:mode==='tone'?w.jp:w[lang]||w.jp).slice(-10)
 if(!round.length)return say(L('本组缺少可用题目','本組缺少可用題目','No eligible questions'))
 pos=score=0;lastQuiz=qid;await ask()
}
async function ask(){
 ans=null;quizLang=lang
 if(pos<round.length){
  quiz=round[pos].book?Book39.question(round[pos],pos):window.POLYU_OFFLINE.quiz({id:round[pos].id,lang,mode,qid:lastQuiz})
  quiz.reviewStatus='questionable'
 }
 page='test'
}
// Tone feedback only. Original question, recorded choice, and score belong to test().
function trMark(correct) {
 return `<svg class="tr-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="${correct?'M5 12.5 10 17 19 7':'M6 6 18 18 M18 6 6 18'}"/></svg>`
}
// Schematic contours, not acoustic measurements. Notes still need native review.
// https://corpus.eduhk.hk/cantonese/eng/chapter3/3-1.html and https://words.hk/zidin/你好
function trReading(w,answer){
 const m=/([a-z]+)([1-6])$/i.exec(answer)
 if(!m)return ''
 const n=Number(m[2]),syllable=m[0]
 const shape=['','M5 6H49','M5 18Q27 18 49 5','M5 18H49','M5 22Q29 23 49 30','M5 29Q27 29 49 18','M5 24H49'][n]
 const desc=[
  '', L('高平调，音高保持在较高的位置。','高平調，音高保持在較高的位置。','high level. Keep the pitch high and steady.'),
  L('高升调，从中音升到高音。','高升調，從中音升到高音。','high rising. Start in the middle and rise high.'),
  L('中平调，音高保持在中间，不上扬。','中平調，音高保持在中間，不上揚。','mid level. Keep the pitch in the middle without rising.'),
  L('低降调，从偏低的位置往下降。','低降調，從偏低的位置往下降。','low falling. Start fairly low and let the pitch fall.'),
  L('低升调，从低音升到中音。','低升調，從低音升到中音。','low rising. Start low and rise to the middle.'),
  L('低平调，音高保持在偏低的位置。','低平調，音高保持在偏低的位置。','low level. Keep the pitch low and steady.')
 ][n]
 const isHello=w.yue==='你好'&&answer==='nei5 hou2'
 const hint=isHello?L('打招呼时，「好」读 hou2，从中音升到高音。hou3 保持中音平直，hou5 则从低音升到中音。','打招呼時，「好」讀 hou2，從中音升到高音。hou3 保持中音平直，hou5 則從低音升到中音。','In this greeting, 好 is hou2. Start in the middle and rise high. Compare hou3, which stays level in the middle, with hou5, which rises from low to mid.'):
 L(`听${answer.includes(' ')?'最后一个':''}音节 ${syllable}。数字 ${n} 表示${desc}`,`聽${answer.includes(' ')?'最後一個':''}音節 ${syllable}。數字 ${n} 表示${desc}`,uiFormat('Listen for {0}. Tone {1} is {2}',syllable,n,desc))
 return `<div class="tr-reading"><strong lang="yue-HK">${esc(w.yue)}</strong><b>${esc(answer)}</b>
 <svg class="tr-contour" viewBox="0 0 54 36" aria-hidden="true"><path class="tr-guides" d="M4 6H50M4 18H50M4 30H50"/><path d="${shape}"/></svg>
 </div><p class="tr-hint">${esc(hint)}</p>`
}
function exampleTranslation(w){
 const sample=w.example?.trim()
 if(!sample||!Object.hasOwn(trTranslations,sample))return ''
 const translation=L(...trTranslations[sample]).trim()
 return translation===sample?'':translation
}
function exampleSpeeds(w){
 const label=L('例句','例句','Example'),normal=L('正常语速','正常語速','Normal'),slow=L('慢速','慢速','Slow')
 const control=(action,caption)=>`<button type="button" data-a="${action}" data-id="${esc(w.id)}" aria-label="${label} · ${caption}">${icon('play')}${caption}</button>`
 return `<div class="sample-speeds" role="group" aria-label="${label}">${control('line',normal)}${control('lineSlow',slow)}</div>`
}
function cardExample(w){
 return trSample(w,true)
}
function trSample(w,card=false){
 if(!w.example)return ''
 const trans=exampleTranslation(w)
 const highlight=esc(w.example.trim()).split(esc(w.yue)).join(`<mark>${esc(w.yue)}</mark>`)
 const translation=!trans?'':card?`<small>${esc(trans)}</small>`:`<span>${esc(trans)}</span>`
 return `<div class="tr-sample${card?' example':''}">
  <div class="example-copy"><b class="sample-caption">${L('例句','例句','Example')}</b><span lang="yue-HK">${highlight}</span>${translation}</div>
  ${exampleSpeeds(w)}
 </div>`
}

function trSpeeds(w){
 return btn('normal',icon('play')+L('正常语速','正常語速','Normal'),w.id,'tr-audio')+
        btn('slow',icon('play')+L('慢速','慢速','Slow'),w.id,'tr-audio')
}
function trPrompt(w,kind){
 if(w.book)return Book39.prompt(w,kind)
 if(kind==='listen'){
  const wave='<svg class="tr-wave" viewBox="0 0 90 60" aria-hidden="true"><path d="M5 26v8M15 20v20M25 25v10M35 14v32M45 18v24M55 8v44M65 19v22M75 5v50M85 17v26"/></svg>'
  if(!ans)return `<p>${L('听录音，选出你听到的粤语词','聽錄音，選出你聽到的粵語詞','Listen and choose the word you hear')}</p>
    <div class="tr-listening">${wave}<div class="tr-listen-buttons">${trSpeeds(w)}</div>${wave}</div>`
  return `<p>${L('你听到的是','你聽到的是','You heard')}</p><h2 lang="yue-HK" class="${trSize(w.yue)}">${esc(w.yue)}</h2>`
 }
 const text=kind==='recall'&&lang!==uiLocale?gloss(w):quiz.prompt
 const label=kind==='tone'?L(`选出「${text}」的正确粤拼`,`選出「${text}」的正確粵拼`,uiFormat('Choose the correct Jyutping for “{0}”',text)):
  kind==='meaning'?L('选出这个粤语词的意思','選出這個粵語詞的意思','Choose the meaning of this word'):
  L('根据释义，选出对应的粤语词','根據釋義，選出對應的粵語詞','Choose the Cantonese word with this meaning')
 return `<p>${esc(label)}</p><h2 ${kind!=='recall'?'lang="yue-HK"':''} class="${trSize(text)}">${esc(text)}</h2>${kind==='meaning'?`<div class="tr-jp">${esc(w.jp)}</div>`:''}`
}
// Use the same type scale for all three choices, including long dictionary glosses.
function trSize(...texts){
 const width=Math.max(...texts.map(s=>s.replace(/[^\x00-\xff]/gu,'xx').length))
 return width>42?'tr-prose':width>18?'tr-long':width>10?'tr-medium':''
}
function trChoices(kind){
 const choices=quiz.choices.map((v,j)=>{
  const w=by[quiz.choiceIds?.[j]||quiz.origin?.ids?.[j]]
  return !quiz.book&&kind==='meaning'&&lang!==uiLocale&&w?gloss(w):v
 })
 const size=trSize(...choices)
 const buttons=choices.map((v,j)=>{
  const right=ans&&ans.right===j,wrong=ans&&!right&&ans.choice===j
  const label=right?L('正确答案','正確答案','Correct answer'):L('你的选择','你的選擇','Your choice')
  const state=!ans?'tr-ready':right?'tr-right':wrong?'tr-wrong':'tr-neutral'
  return `<button type="button" class="option tr-choice ${state}" data-a="answer" data-id="${j}" ${ans||kind==='listen'&&!quiz.heard?'disabled':''}>
    <span class="tr-letter">${'ABC'[j]}</span><span class="tr-value" ${kind==='listen'||kind==='recall'?'lang="yue-HK"':''}>${esc(v)}</span>
    ${right||wrong?`<span class="tr-label">${trMark(right)}${label}</span>`:''}
   </button>`
 }).join('')
 return `<div class="tr-choices ${size}">${buttons}</div>`
}
function trWordInfo(w){
 if(w.book)return `<div class="tr-reading"><strong lang="yue-HK">${esc(w.yue)}</strong><b>${esc(w.jp)}</b></div>${uiLocale==='en'?`<p class="tr-gloss">${esc(w.en)}</p>`:Book39.details(w)}`
 const definition=gloss(w)
 const note=tips()[w.yue]
 return `<div class="tr-reading"><strong lang="yue-HK">${esc(w.yue)}</strong><b>${esc(w.jp)}</b></div>
 ${definition&&definition!==w.yue&&definition!==quiz.prompt?`<p class="tr-gloss">${esc(definition)}</p>`:''}
 ${note?`<p class="tr-hint">${esc(note)}</p>`:''}`
}
function trFeedback(w,kind){
 const letter='ABC'[ans.right]
 const result=ans.ok?L('答对了！','答對了！','Correct!'):L(`差一点，正确答案是 ${letter}`,`差一點，正確答案是 ${letter}`,uiFormat('Almost! The answer is {0}.',letter))

 return `<section class="tr-panel tr-feedback">
  <div class="tr-summary"><div role="status" class="${ans.ok?'tr-hit':'tr-miss'}"><span>${trMark(!!ans.ok)}</span>${esc(result)}</div>
  </div>
  ${kind==='tone'?trReading(w,quiz.choices[ans.right]):trWordInfo(w)}${trSample(w)}
  <div class="tr-actions">
   ${w.example?`<small class="word-caption">${L('词语','詞語','Word')}</small>`:''}
   ${trSpeeds(w)}
   ${btn('advance',L('继续','繼續','Continue')+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12H19M12 5l7 7-7 7"/></svg>','','tr-next')}
  </div>
 </section>`
}
function trPage(w,kind){
 if(ans&&document.activeElement?.matches('.tr-open [data-a="answer"]:focus-visible')){
  queueMicrotask(()=>main.querySelector('.tr-feedback [data-a="normal"]')?.focus())
 }
 const back=Book39.drill(route)?Book39.t(13):route==='mistakes'?title('progress'):L('返回本组','返回本組','Back to set')
 const heading=quiz.book?Book39.t(kind==='meaning'?6:7):kind==='tone'?L('粤拼声调','粵拼聲調','Jyutping tones'):modes()[kind]
 return `<div class="tr-page ${ans?'tr-done':'tr-open'}" data-mode="${kind}" data-review-status="questionable">
 <div class="tr-head"><div><button type="button" data-a="complete" data-id="" aria-label="${back}" title="${back}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></button><h1>${heading}</h1></div><b>${pos+1}<span>/${round.length}</span></b></div>
 <progress max="${round.length}" value="${pos+Number(!!ans)}" aria-label="${L('答题进度','答題進度','Quiz progress')}"></progress><svg class="cg-trip" aria-hidden="true" focusable="false" width="100%" height="1"><use href="#cg-coach45" x="${Math.min(100,Math.max(0,100*(pos+Number(!!ans))/Math.max(1,round.length)))}%" width="35" height="35" y="-24"/></svg>
 <section class="tr-panel tr-question">
  ${trPrompt(w,kind)}
  ${trChoices(kind)}
 </section>
 ${ans?trFeedback(w,kind):''}</div>`
}
function toneReview(w){return trPage(w,'tone')}


function test(){
 let w=round[pos]
 const exit=btn('complete',Book39.drill(route)?Book39.t(13):route==='mistakes'?title('progress'):L('返回本组','返回本組','Back to set'))
 if(!w)return `<section class="card box"><span class="seal">${icon('star')}</span><h1>${score} / ${round.length}</h1><div class="row center">${exit}${btn('nav',L('返回首页','返回首頁','Back home'),'home','primary')}</div></section>`
 if(quiz.mode==='tone')return toneReview(w)
 if(['meaning','listen','recall'].includes(quiz.mode))return trPage(w,quiz.mode)
 return `${exit}<section class="box card slide"><div class="spread"><b>${modes()[quiz.mode]}</b>${pos+1} / ${round.length}</div>${bar((pos+!!ans)/round.length*100)}
 <h2>${esc(translated(quiz.prompt))}</h2>${quiz.mode==='listen'?controls(w):quiz.mode==='meaning'?esc(w.jp):''}
 ${quiz.choices.map((v,j)=>`<button class="option ${ans?(ans.right===j?'good':ans.choice===j?'bad':''):''}" data-a="answer" data-id="${j}" ${ans?'disabled':''}>${'ABC'[j]}　${esc(v)}</button>`).join('')}
 ${ans?`<div class="example" role="status"><b>${ans.ok?L('答对了','答對了','Correct'):L('再听一次','再聽一次','Try listening again')}</b><p>${esc(quiz.choices[ans.right])}</p>${esc(w.yue)} · ${esc(w.jp)}<p>${esc(translated(ans.why)||gloss(w))}</p>${trSample(w)}${controls(w)}</div>${btn('advance',L('继续','繼續','Continue'),'','primary')}`:''}</section>`
}


function draw(){
 if(reader)stop()
 document.documentElement.lang=languageTags[uiLocale]
 document.body.classList.toggle('dark',dark)
 const here=['practice','test','lesson'].includes(page)?'quiz':['card','wrapup'].includes(page)?backPage:page
 const navKey=here==='freq'?'themes':here
 $('header').innerHTML=siteHeader(navKey)
 Personal39.clear()
 main.innerHTML=({home,personal:()=>'<div id="me39-root"></div>',lesson:()=>LocalLesson.view(),practice:practicePage,progress:progressView,settings:settingsView,themes:courses,freq:collection,card,wrapup,test})[page]();move=''
 if(page==='personal')Personal39.render(document.getElementById('me39-root'),personalData39())
 window.CGVoice?.attach(main,page,uiLocale)
 if(page==='home'){classics42.attach(main);CGStudy38.home(main)}
 if(page==='card')rememberView(pool[idx])
 guardBack()
 if(page==='test'&&pos===round.length&&pos>0)main.querySelector('.card .row')?.insertAdjacentHTML('beforebegin',checkinMessage())
}
async function refresh(){
 draw()
}
async function go(k){
 if(!['home','themes','freq','progress','settings','personal'].includes(k))return
 if(k==='home'){calendarOpen=false;monthOffset=0}
 fromPersonal39=k==='settings'&&page==='personal'
 page=k;query='';num=0;await refresh();scrollTo(0,0)
 if(page==='personal')main.querySelector('.me39-icon')?.focus({preventScroll:true})
 if(fromPersonal39)main.querySelector('.me39-back')?.focus({preventScroll:true})
}
function begin(a,j,k){
 if(!a.length)return say(L('暂无词卡','暫無詞卡','Nothing here yet'))
 openSet(savedLearning())
 backPage=page;pool=a;packStart=idx=j;packEnd=Math.min(a.length,j+5);route=k;page='card';seen=new Set([pool[idx].id]);move='flip';draw();scrollTo(0,0);return checkpoint()
}
async function action(a,id,confirmed=false){
 if(a==='keepLearning')return dismissPrompt()
 if(a==='saveLeave')return leaveSaved()
 if(a==='confirmReset')return resetLearning()
 if(leaveIntent||resetPending)return
 if(a==='resetLearning'&&page==='settings')return askReset()
 if(!confirmed&&exitKind()&&guardAction(a))return askLeave(a,id,exitKind())
 if(a==='close')return dlg.close()
 if(a==='replay')return replayReading()
 if(['line','lineSlow','normal','slow','plisten','pslow'].includes(a)&&toggleReading(a,id))return
 if(a==='line'||a==='lineSlow')return play(by[id],a==='lineSlow',true)
 if(a==='normal'||a==='slow')return play(by[id],a==='slow')
 if(a!=='fav'&&a!=='known')stop()
 if(a==='nav'&&Book39.isBook(id)){await go('themes');return Book39.openBook(id)}
 if(a==='nav')return go(id)
 if(a==='myBooks'&&page==='personal')return ExtraBooks.open()
 if(a==='myCalendar'&&page==='personal'){
  await go('home');calendarOpen=true;draw()
  const btn=main.querySelector('.calendar-toggle')
  btn?.focus({preventScroll:true});main.querySelector('.study-calendar')?.scrollIntoView({block:'center'});return
 }
 if(a==='quizMenu')return quizMenu()
 if(window.POLYU_LOCAL){
  if(page==='home'&&a.startsWith('ck'))return Checkins.act(a,id)
  if(a==='pstart'&&id==='mixed'&&!practiceMenu?.inGroup)return LocalLesson.start('mixed',false)
  if(page==='lesson'&&(a.startsWith('lesson')||a.startsWith('p')))return LocalLesson.act(a,id)
  if(a==='knownList')return CGStudy38.list()
  if(a==='resumeWord')return CGStudy38.restore(id)
  if(a==='localSaved')return LocalLesson.favorites()
  if(page==='progress'&&(a==='prevMistakes'||a==='nextMistakes')){
   num=Math.max(0,num+(a==='nextMistakes'?1:-1));draw()
   const heading=document.getElementById('mistake-heading')
   heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})
   return
  }
  if(page==='progress'&&(a==='retryMistakes'||a==='retryMistake')){
   const ids=Array.from(document.querySelectorAll('.mistake-row[data-word]'),node=>node.dataset.word)
   if(!ids.length||(a==='retryMistake'&&!ids.includes(id)))return
   LocalLesson.clock()
   mode='meaning';route='mistakes';backPage='progress'
   seen=new Set(a==='retryMistake'?[id]:ids)
   await startQuiz();draw();scrollTo(0,0);return
  }
  if(page==='progress'&&a==='fav'){
   LocalLesson.flag(id,a)
   Array.from(document.querySelectorAll('.mistake-row [data-a=fav]')).find(el=>el.dataset.id===id)?.focus({preventScroll:true})
   return
  }
  if(a==='localExport')return ProgressTransfer.exportFile()
  if(a==='localImport')return $('#localFile').click()
  if(a==='fav'||a==='known'){
   LocalLesson.flag(id,a)
   main.querySelector('[data-a="'+a+'"]')?.focus({preventScroll:true})
   return
  }
  if(a.startsWith('p')&&(page==='practice'||a==='pstart'))return LocalLesson.manual(a,id)
 }
 if(a.startsWith('p')&&(page==='practice'||a==='pstart'))return prAction(a,id)
 if(a==='quickQuiz')return quickQuiz(id)
 if(a==='calendarToggle'||a==='calendarMove'){
  if(a==='calendarToggle'){calendarOpen=!calendarOpen;monthOffset=0}
  else monthOffset=Math.min(0,monthOffset+Number(id))
  const calendar=main.querySelector('.study-calendar')
  calendar.outerHTML=calendarView(studyData())
  const target=main.querySelector(`[data-a="${a}"]${id?'[data-id="'+id+'"]':''}`)
  ;(target?.disabled?main.querySelector('[data-a="calendarMove"]:enabled'):target)?.focus({preventScroll:true})
  return
 }
 if(a==='setMode'&&page==='settings'&&window.POLYU_LOCAL)return applyMode(id)
 if(a==='toggleTap'&&page==='settings'){
  answerTap.toggle()
  draw()
  document.querySelector('[data-a="toggleTap"]')?.focus({preventScroll:true})
  return
 }
 if(a==='dark'){dark=!dark;localStorage.theme=dark?'dark':'light'}
 if(a==='start'&&page==='home')return CGStudy38.start()
 if(a==='film')return window.CantoFilm?.open(uiLocale)
 if(a==='campus'){campusView=true;return go('themes')}
 if(a==='collection'&&page==='themes'){
  campusView=id==='campus'
  draw()
  document.querySelector('.scene-collections [aria-pressed=true]')?.focus({preventScroll:true})
  return
 }
 if(a==='topic')return CGStudy38.theme(id)
 if(a==='read')return begin(list,num*20+Number(id),page)
 if(a==='complete'){
  if(page==='test'&&Book39.drill(route)){const k=route.slice(6);await go(backPage);return Book39.openBook(k)}
  if(page==='test'&&route==='mistakes'){page='progress';draw();scrollTo(0,0);return}
  if(page==='card'&&(idx!==packEnd-1||!await saveSet(true)))return
  if(!['card','test'].includes(page))return
  page='wrapup';draw();scrollTo(0,0);return
 }
 if(a==='moreCards'){
  if(page!=='wrapup'||packEnd>=pool.length)return
  openSet(savedLearning())
  packStart=idx=packEnd;packEnd=Math.min(pool.length,idx+5);seen=new Set([pool[idx].id]);move='flip';page='card'
  draw();scrollTo(0,0);return checkpoint()
 }
 if(a==='next'||a==='before'){
  if(page!=='card'||(a==='next'?idx+1>=packEnd:idx<=packStart))return
  const prev=idx,previousSeen=new Set(seen)
  idx+=a==='next'?1:-1;move=a==='next'?'flip':'reverse';seen.add(pool[idx].id)
  if(await checkpoint()===false){idx=prev;seen=previousSeen;move='';return}
  scrollTo(0,0)
 }
 if(a==='quiz'&&page==='wrapup'&&[...seen].some(id=>by[id]?.book)){
  const targets=CGStudy38.studied()
  if(!targets.size)return draw()
  mode='meaning';LocalLesson.clock()
  await startQuiz('',targets);draw();scrollTo(0,0);return
 }
 if(a==='quiz')return openPracticeMenu(true)
 if(a==='dialogue'){await startQuiz(id);scrollTo(0,0)}
 if(a==='return'){
  page='card';scrollTo(0,0)
  if(!liveSet||liveSet.done){openSet(savedLearning());await saveSet()}
 }
 if(a==='answer'&&!ans){
  if(page!=='test'||!round[pos]||!quiz?.choices?.some((_,i)=>String(i)===String(id)))return
  if(quiz.mode==='listen'&&!quiz.heard)return
  if(window.POLYU_LOCAL&&quiz.guest){
   try{recordLocalQuiz({entryId:round[pos].id,isCorrect:quiz.correct===Number(id)})}
   catch(error){return LocalLesson.failure(error)}
  }
  ans={ok:Number(quiz.correct===Number(id)),xp:0,right:quiz.correct,why:quiz.why};ans.choice=Number(id);score+=ans.ok
if(quiz.guest&&!window.POLYU_LOCAL)recordLocalQuiz({entryId:round[pos].id,isCorrect:!!ans.ok})
  if(!ans.ok)navigator.vibrate?.(45)
  draw()
  afterQuizAnswer({entryId:round[pos].id,isCorrect:!!ans.ok})
  return
 }
 if(a==='advance'){
  if(page!=='test'||!ans||!round[pos])return
  const keyboard=document.activeElement?.matches('[data-a=advance]:focus-visible')
  pos++;await ask();scrollTo(0,0)
  draw()
  if(keyboard){
   const next=main.querySelector('[data-a=answer]:enabled')||main.querySelector('[data-a=normal]:enabled')||main.querySelector('[data-a=complete]')
   next?.focus({preventScroll:true})
  }
  return
 }
 if(a==='prev'||a==='more'){num+=a==='more'?1:-1;await refresh();scrollTo(0,0);return}
 draw()
}
// One lock for cooperating same-origin tabs. Don't wait behind a different
// question or import, and don't hold the lock during media requests or prompts.
function withStudyLock(write){
 if(!window.POLYU_LOCAL||!globalThis.navigator?.locks?.request)return write()
 return navigator.locks.request('cantogo:lesson-local',{ifAvailable:true},lock=>{
  if(!lock)throw Error('stale')
  return write()
 })
}
const writesStudy=new Set(['confirmReset','saveLeave','answer','next','before','complete',
 'read','moreCards','topic','fav','known','resumeWord','lessonBegin','lessonKnow','pnext','panswer',
 'pleft','pright','pbank','pslot','pundo','pclear','psubmit','ckConfirm'])
async function run(fn){
 if(pending)return
 pending=true;document.body.classList.add('busy')
 try{await fn()}catch(e){if(window.POLYU_LOCAL)LocalLesson.failure(e);else say(e.message)}finally{pending=false;document.body.classList.remove('busy')}
}
document.onkeydown=e=>{
 if(window.POLYU_LOCAL&&page==='settings'&&modeKey(e))return
 if(e.repeat&&e.key==='Enter'&&e.target.closest?.('.pair-card'))return e.preventDefault()
 return languageKeys(e)
}
document.onpointerdown=e=>closeMenus(e.target.closest?.('.language-field'))
document.onclick=e=>{
 const field=e.target.closest('.language-field')
 if(field&&e.target.closest('.language-trigger'))return field.querySelector('.choice-list').hidden?openMenu(field):closeMenus(null,true)
 const pick=e.target.closest('.language-choice')
 if(field&&pick){
  if(pending)return
  const id=field.dataset.picker,control=field.querySelector('select')
  closeMenus(null,true)
  if(control.value===pick.dataset.value)return
  control.value=pick.dataset.value
  control.dispatchEvent(new Event('change',{bubbles:true}))
  $(`[data-picker="${id}"] .language-trigger`)?.focus({preventScroll:true})
  return
 }
 closeMenus()
 const b=e.target.closest('[data-a]')
 if(b)run(()=>{
  const {a,id}=b.dataset
  if(!writesStudy.has(a))return action(a,id)
  return withStudyLock(()=>b.isConnected?action(a,id):undefined)
 })
}
document.onsubmit=e=>{
 e.preventDefault()
 run(async()=>{
  let b=Object.fromEntries(new FormData(e.target))
  switch(e.target.getAttribute('id')){
   case 'search':query=b.q.trim();num=0;return refresh()

  }
  dlg.close();await refresh()
 })
}
document.onchange=e=>run(async()=>{
 const el=e.target,v=el.value
 switch(el.id){
  case 'lang':
   if(!Object.hasOwn(interfaceLanguages,v))return
   stop();uiLocale=v;lang=catalogLang(v);localStorage.lang=v
   if(page==='test')questionLocale()
   clearTimeout(hearTimer);return draw()
  case 'voicePack':return chooseVoice(v)
  case 'localFile':if(window.POLYU_LOCAL)return ProgressTransfer.importFile(el);return
  case 'localGoal':if(window.POLYU_LOCAL)return withStudyLock(()=>LocalLesson.setGoal(Number(v)));return
  case 'mode':mode=v;return
  case 'scope':viewKind=v;break
  default:return
 }
 num=0;await refresh()
})
document.body.classList.toggle('dark',dark)
main.innerHTML=`<div role="status" class="home-loading">${menuIcon('smile')}<b>${L('叮叮！词卡马上到站。','叮叮！詞卡馬上到站。','Ding ding! Your cards are on the way.')}</b><span class="loading-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>`
run(async()=>{
 try{await catalog();if(window.POLYU_LOCAL)LocalLesson.boot();await refresh();globalThis.SiteRank?.boot()
  const entry=location.hash==='#film'?'[data-a="film"]':location.hash==='#wordbooks'?'[data-books29]':''
  if(entry)requestAnimationFrame(()=>{if(!document.querySelector('dialog[open]'))main.querySelector('.home-discover '+entry)?.click()})
 }
 catch(e){main.innerHTML=`<div role="alert" class="home-loading">${L('暂时无法载入，请刷新重试。','暫時無法載入，請重新整理。','Unable to load. Please refresh to try again.')}</div>`;throw e}
})
// Display-only translations shared by cards and quiz feedback.
const trTranslations={"你好，我叫阿晴。":["你好，我叫阿晴。","你好，我叫阿晴。","Hi, I’m Ah Ching."],
"唔該，借借。":["麻烦让一让。","麻煩讓一讓。","Excuse me, may I get by?"],
"你有冇時間一齊食飯呀？":["你有时间一起吃饭吗？","你有時間一起吃飯嗎？","Do you have time to grab a meal together?"],
"你哋住邊度呀？":["你们住在哪儿？","你們住在哪兒？","Where do you all live?"],
"今日你得唔得閒？":["你今天有空吗？","你今天有空嗎？","Are you free today?"],
"我喺呢度等你。":["我在这里等你。","我在這裏等你。","I’ll wait for you here."],
"嗰度有間便利店。":["那里有家便利店。","那裏有家便利店。","There’s a convenience store over there."],
"如果落雨就唔去喇。":["如果下雨就不去了。","如果下雨就不去了。","We won’t go if it rains."],
"司機提醒我哋扣安全帶。":["司机提醒我们系好安全带。","司機提醒我們繫好安全帶。","The driver reminded us to fasten our seat belts."],
"今晚煮個即食麵食。":["今晚煮碗方便面吃。","今晚煮碗方便麵吃。","I’ll make a bowl of instant noodles tonight."],
"我去買啲嘢食。":["我去买点吃的。","我去買點吃的。","I’m going to buy something to eat."],
"我有個問題想問你。":["我有个问题想问你。","我有個問題想問你。","I have a question for you."],
"早晨，食咗早餐未呀？":["早上好，吃过早餐了吗？","早上好，吃過早餐了嗎？","Good morning! Have you had breakfast yet?"],
"多謝你特登買水畀我呀！":["谢谢你特意给我买水！","謝謝你特意給我買水！","Thanks for going out of your way to buy me water!"],
"再見，下次再傾。":["再见，下次再聊。","再見，下次再聊。","Bye, let’s chat again soon."],
"星期日一齊去飲茶啦。":["星期天一起去喝茶吃点心吧。","星期天一起去喝茶吃點心吧。","Let’s go for dim sum on Sunday."],
"唔該，一杯凍檸茶，少甜。":["请给我一杯冰柠檬茶，少糖。","請給我一杯冰檸檬茶，少糖。","An iced lemon tea with less sugar, please."],
"唔該，埋單。":["麻烦结账。","麻煩結賬。","The bill, please."],
"唔該，前面有落。":["麻烦在前面让我下车。","麻煩在前面讓我下車。","I’d like to get off up ahead, please."],
"搭小巴會快啲。":["坐小巴会快一些。","坐小巴會快一些。","It’d be quicker by minibus."],
"我搭地鐵返工。":["我坐地铁上班。","我坐地鐵上班。","I take the MTR to work."],
"呢件衫幾多錢呀？":["这件衣服多少钱？","這件衣服多少錢？","How much is this shirt?"],
"可唔可以平啲呀？":["可以便宜一点吗？","可以便宜一點嗎？","Could you lower the price a little?"],
"唔該，畀張收據我。":["请给我一张收据。","請給我一張收據。","May I have a receipt, please?"],
"我張八達通冇錢喇。":["我的八达通没余额了。","我的八達通沒餘額了。","My Octopus card is out of credit."],
"你好呀，好耐冇見！":["你好，好久不见！","你好，好久不見！","Hi, long time no see!"],
"佢哋拍拖兩年喇。":["他们谈恋爱两年了。","他們談戀愛兩年了。","They’ve been dating for two years."],
"佢呢排成日咳嗽。":["他最近总是咳嗽。","他最近總是咳嗽。","They’ve been coughing a lot lately."],
"我咳咗兩日。":["我咳嗽两天了。","我咳嗽兩天了。","I’ve been coughing for two days."],
"夜喇，快啲去瞓覺啦。":["夜深了，快去睡觉吧。","夜深了，快去睡覺吧。","It’s late. Time for bed."],
"我食完飯慣咗瞓晏覺。":["我习惯吃完饭睡午觉。","我習慣吃完飯睡午覺。","I usually take a nap after lunch."],
"第一次上台好緊張。":["第一次上台很紧张。","第一次上臺很緊張。","I was so nervous my first time on stage."],
"考完試，成個人輕鬆晒。":["考完试，整个人都放松了。","考完試，整個人都放鬆了。","I felt so relieved once the exam was over."],
"我哋要重新安排時間。":["我们要重新安排时间。","我們要重新安排時間。","We need to reschedule."],
"我頭先去咗圖書館。":["我刚才去了图书馆。","我剛才去了圖書館。","I went to the library a little while ago."],
"我哋一陣見啦。":["我们一会儿见吧。","我們一會兒見吧。","See you in a bit!"],
"聽到呢個消息，我覺得好高興。":["听到这个消息，我感到很高兴。","聽到這個消息，我感到很高興。","Hearing the news made me feel glad."],
"一家人齊齊整整，我覺得好幸福。":["一家人都在一起，我觉得很幸福。","一家人都在一起，我覺得很幸福。","Having the whole family together makes me feel so lucky."],
"見到你真係好開心。":["见到你真开心。","見到你真開心。","I’m so happy to see you."],
"佢懷孕三個月喇。":["她已经怀孕三个月了。","她已經懷孕三個月了。","She’s three months pregnant."],
"醫院有冇分娩講座呀？":["医院有分娩讲座吗？","醫院有分娩講座嗎？","Does the hospital offer talks on childbirth?"],
"巴士站喺商場後面。":["公交车站在商场后面。","公車站在商場後面。","The bus stop is behind the mall."],
"我好驚打雷。":["我很怕打雷。","我很怕打雷。","I’m scared of thunder."],
"呢種病可以點樣醫治？":["这种病可以怎么治疗？","這種病可以怎麼治療？","How can this illness be treated?"],
"仲要做幾多次治療呀？":["还要做几次治疗？","還要做幾次治療？","How many more treatment sessions do I need?"],
"呢間診所有咩診療服務？":["这家诊所有哪些诊疗服务？","這家診所有哪些診療服務？","What services does this clinic offer?"],
"今晚得唔得閒食飯呀？":["今晚有空一起吃饭吗？","今晚有空一起吃飯嗎？","Are you free for dinner tonight?"],
"祝你早日康復！":["祝你早日康复！","祝你早日康復！","Get well soon!"],
"我哋喺樓下等你。":["我们在楼下等你。","我們在樓下等你。","We’ll wait for you downstairs."],
"你仲嬲我呀？":["你还在生我的气吗？","你還在生我的氣嗎？","Are you still mad at me?"],
"我以前成日嚟呢度。":["我以前经常来这里。","我以前經常來這裡。","I used to come here all the time."],
"聽日要交文件。":["明天要交文件。","明天要交文件。","The document is due tomorrow."],
"聽到呢個消息，我覺得好驚奇。":["听到这个消息，我感到很惊奇。","聽到這個消息，我感到很驚奇。","Hearing the news made me feel surprised."],
"份文件保存咗未呀？":["文件保存了吗？","文件保存了嗎？","Has the document been saved?"],
"呢件衫有冇黑色呀？":["这件衣服有黑色的吗？","這件衣服有黑色的嗎？","Does this come in black?"],
"麻煩你幫我處理呢份文件。":["麻烦你帮我处理这份文件。","麻煩你幫我處理這份文件。","Could you process this document for me?"],
"夜喇，早唞啦！":["很晚了，早点休息吧！","很晚了，早點休息吧！","It’s late. Get some rest!"],
"學生有冇折扣呀？":["学生有折扣吗？","學生有折扣嗎？","Is there a student discount?"],
"呢件衫打折之後幾多錢呀？":["这件衣服打折后多少钱？","這件衣服打折後多少錢？","How much is this top after the discount?"],
"呢對鞋減價喇！":["这双鞋降价了！","這雙鞋降價了！","These shoes are on sale!"],
"我鍾意橙色嗰個袋。":["我喜欢橙色的那个包。","我喜歡橙色的那個包。","I like the orange bag."],
"可唔可以試吓粉紅色嗰件呀？":["可以试试粉红色那件吗？","可以試試粉紅色那件嗎？","Could I try on the pink one?"],
"紫色嗰條裙幾多錢呀？":["紫色那条裙子多少钱？","紫色那條裙子多少錢？","How much is the purple skirt?"],
"灰色嗰件太大喇。":["灰色那件太大了。","灰色那件太大了。","The grey one is too big."],
"我整理緊啲會議記錄。":["我正在整理会议记录。","我正在整理會議記錄。","I’m organising the meeting notes."],
"仲有冇黃色嘅雨遮呀？":["还有黄色的雨伞吗？","還有黃色的雨傘嗎？","Do you have any yellow umbrellas left?"],
"張梳化坐得好舒服。":["这张沙发坐着很舒服。","這張沙發坐着很舒服。","This sofa is really comfortable."],
"架巴士啱啱走咗。":["公交车刚刚开走了。","公車剛剛開走了。","The bus just left."],
"我哋要重新安排工作。":["我们要重新安排工作。","我們要重新安排工作。","We need to reorganize our work."],
"你知唔知點去呀？":["你知道怎么去吗？","你知道怎麼去嗎？","Do you know how to get there?"],
"陳教授，早晨！":["陈教授，早上好！","陳教授，早上好！","Good morning, Professor Chan!"],
"聽聞呢間舖好出名。":["听说这家店很有名。","聽說這家店很有名。","I’ve heard this shop is famous."],
"我叫錯咗人哋個名，好尷尬。":["我叫错了人家的名字，真尴尬。","我叫錯了人家的名字，真尷尬。","I got their name wrong. How embarrassing!"],
"記得帶遮呀！":["记得带伞！","記得帶傘！","Remember to bring an umbrella!"],
"我哋幾點離開呀？":["我们几点离开？","我們幾點離開？","What time will we leave?"],
"呢個問題困擾咗我好耐。":["这个问题困扰了我很久。","這個問題困擾了我很久。","This question has been bothering me for ages."],
"我哋一齊分析吓啲數據。":["我们一起分析一下数据吧。","我們一起分析一下數據吧。","Let’s look at the data together."],
"你覺得點呀？":["你觉得怎么样？","你覺得怎麼樣？","What do you think?"],
"我相信你做得到。":["我相信你能做到。","我相信你能做到。","I believe you can do it."],
"寄出之前，記得檢查吓個地址。":["寄出之前，记得检查一下地址。","寄出之前，記得檢查一下地址。","Remember to check the address before sending it."],
"多謝你嘅支持。":["谢谢你的支持。","謝謝你的支持。","Thank you for your support."],
"個手術要做幾耐呀？":["手术要做多久？","手術要做多久？","How long will the operation take?"],
"我以為佢已經返咗屋企。":["我以为他已经回家了。","我以為他已經回家了。","I thought he’d already gone home."],
"我諗佢就嚟到喇。":["我想他快到了。","我想他快到了。","I think he’ll be here soon."],
"個計劃要改一改。":["计划需要改一改。","計劃需要改一改。","The plan needs a few changes."],
"麻煩你幫我閂道門。":["麻烦你帮我关门。","麻煩你幫我關門。","Could you close the door for me?"],
"你點知道㗎？":["你怎么知道的？","你怎麼知道的？","How did you know?"],
"你對份新工有咩期望？":["你对新工作有什么期望？","你對新工作有什麼期望？","What do you hope to get out of your new job?"],
"坐低休息一陣啦。":["坐下来休息一会儿吧。","坐下來休息一會兒吧。","Sit down and rest for a while."],
"你到咗就打電話畀我啦。":["你到了就给我打电话吧。","你到了就給我打電話吧。","Call me when you get there."],
"西邊有個出口。":["西边有个出口。","西邊有個出口。","There’s an exit on the west side."],
"我約咗代表傾合作。":["我约了代表谈合作。","我約了代表談合作。","I’ve arranged to meet a representative to discuss working together."],
"今個星期五有員工訓練。":["这星期五有员工培训。","這星期五有員工培訓。","We’ve got staff training this Friday."],
"代我問候你屋企人呀！":["替我向你家人问好！","替我向你家人問好！","Give my regards to your family!"],
"不如我哋互相介紹吓。":["不如我们互相介绍一下吧。","不如我們互相介紹一下吧。","Why don’t we introduce ourselves?"],
"我哋要提高產量。":["我们要提高产量。","我們要提高產量。","We need to increase output."],
"麻煩你幫我翻譯呢份文件。":["麻烦你帮我翻译这份文件。","麻煩你幫我翻譯這份文件。","Could you translate this document for me?"],
"佢哋下年結婚。":["他们明年结婚。","他們明年結婚。","They’re getting married next year."],
"我好欣賞佢。":["我很欣赏他。","我很欣賞他。","I really admire them."],
"我好鍾意佢。":["我很喜欢他。","我很喜歡他。","I really like them."],
"有咩要我幫忙呀？":["有什么需要我帮忙的吗？","有甚麼需要我幫忙的嗎？","Is there anything I can help with?"],
"我想安慰吓佢。":["我想安慰一下对方。","我想安慰一下對方。","I want to comfort them."],
"聽到呢個消息，我覺得好難過。":["听到这个消息，我感到很难过。","聽到這個消息，我感到很難過。","Hearing the news made me feel sad."],
"佢哋下個月團聚。":["他们下个月团聚。","他們下個月團聚。","They’ll have a reunion next month."],
"我哋一齊打掃間房啦。":["我们一起打扫房间吧。","我們一起打掃房間吧。","Let’s clean the room together."],
"道門要推，唔係拉。":["这扇门要推，不是拉。","這扇門要推，不是拉。","Push the door, don’t pull it."],
"水族館入面有幾條鯊魚。":["水族馆里有几条鲨鱼。","水族館裏有幾條鯊魚。","There are a few sharks at the aquarium."],
"我想坐一陣。":["我想坐一会儿。","我想坐一會兒。","I’d like to sit for a bit."],
"池塘邊有隻青蛙。":["池塘边有只青蛙。","池塘邊有隻青蛙。","There’s a frog by the pond."],
"散場嗰陣，我有啲失落。":["散场的时候，我有点失落。","散場的時候，我有點失落。","I felt a little empty when the show ended."],
"我細個好鍾意畫畫。":["我小时候很喜欢画画。","我小時候很喜歡畫畫。","I loved drawing as a child."],
"頭先有條蛇爬過條路。":["刚才有条蛇爬过了马路。","剛纔有條蛇爬過了馬路。","A snake just slithered across the road."],
"我當時仲讀緊書。":["我当时还在上学。","我當時還在上學。","I was still in school at the time."],
"你鍾唔鍾意唱歌呀？":["你喜欢唱歌吗？","你喜歡唱歌嗎？","Do you like singing?"],
"唔該幫我影印兩份。":["麻烦帮我复印两份。","麻煩幫我複印兩份。","Could I have two copies, please?"],
"窗邊有隻蜘蛛織緊網。":["窗边有只蜘蛛正在织网。","窗邊有隻蜘蛛正在織網。","A spider’s spinning a web by the window."],
"我好珍惜同你一齊嘅時間。":["我很珍惜和你在一起的时间。","我很珍惜和你在一起的時間。","I treasure the time we spend together."],
"唔使擔心我。":["不用担心我。","不用擔心我。","Don’t worry about me."],
"隻母雞帶住幾隻雞仔搵食。":["母鸡带着几只小鸡找吃的。","母雞帶着幾隻小雞找喫的。","The hen is looking for food with her chicks."],
"張卡上面畫咗隻白鴿。":["卡片上画了一只白鸽。","卡片上畫了一隻白鴿。","There’s a white dove drawn on the card."],
"廣場有一群鴿。":["广场上有一群鸽子。","廣場上有一羣鴿子。","There’s a flock of pigeons in the square."],
"我哋去醫院慰問受傷嘅同事。":["我们去医院慰问受伤的同事。","我們去醫院慰問受傷的同事。","We went to the hospital to see how our injured colleague was doing."],
"佢心情唔好，你開解吓佢啦。":["他心情不好，你劝慰他一下吧。","他心情不好，你勸慰他一下吧。","He’s feeling down. Could you talk things through with him?"],
"希望聽日唔好落雨啦。":["希望明天不要下雨。","希望明天不要下雨。","I hope it doesn’t rain tomorrow."],
"我好羨慕佢。":["我很羡慕他。","我很羨慕他。","I really envy them."],
"我承認我有啲嫉妒佢。":["我承认我有点嫉妒她。","我承認我有點嫉妒她。","I admit I’m a little jealous of her."],
"佢好妒嫉自己個哥哥。":["他很嫉妒自己的哥哥。","他很嫉妒自己的哥哥。","He’s very jealous of his older brother."],
"我同朋友去街。":["我和朋友出去逛街。","我和朋友出去逛街。","I’m going out with friends."],
"出門之前記得帶鎖匙。":["出门前记得带钥匙。","出門前記得帶鑰匙。","Remember your keys before you leave."],
"由邊度出去呀？":["从哪里出去？","從哪裡出去？","Which way is out?"],
"啲鴨喺池塘度游緊水。":["鸭子们正在池塘里游泳。","鴨子們正在池塘裏游泳。","The ducks are swimming in the pond."],
"我朝朝都去公園跑步。":["我每天早上都去公园跑步。","我每天早上都去公園跑步。","I go running in the park every morning."],
"不如一齊去行街吖？":["不如一起去逛街吧？","不如一起去逛街吧？","Shall we go shopping together?"],
"我而家去散步。":["我现在去散步。","我現在去散步。","I’m going to take a walk now."],
"星期日一齊去行山啦。":["星期天一起去爬山吧。","星期天一起去爬山吧。","Let’s go hiking on Sunday."],
"塊葉上面有條蟲。":["叶子上有条虫子。","葉子上有條蟲子。","There’s a little bug on the leaf."],
"聽到呢個消息，我覺得好不安。":["听到这个消息，我感到很不安。","聽到這個消息，我感到很不安。","Hearing the news made me feel uneasy."],
"呢度可唔可以泊車呀？":["这里可以泊车吗？","這裏可以泊車嗎？","Can I park here?"],
"架車泊喺邊度呀？":["车停在哪里了？","車停在哪裏了？","Where’s the car parked?"],
"呢度可唔可以停車呀？":["这里可以停车吗？","這裏可以停車嗎？","Can I stop here?"],
"落完雨，地下有好多蝸牛。":["雨后地上有很多蜗牛。","雨後地上有很多蝸牛。","There are lots of snails on the ground after the rain."],
"我仲未識游水。":["我还不会游泳。","我還不會游泳。","I can’t swim yet."],
"我哋行樓梯落去啦。":["我们走楼梯下去吧。","我們走樓梯下去吧。","Let’s take the stairs down."],
"你想幾時返去呀？":["你想什么时候回去？","你想甚麼時候回去？","When would you like to go back?"],
"我而家返屋企喇。":["我现在回家了。","我現在回家了。","I’m heading home now."],
"班機預計六點抵達香港。":["航班预计六点抵达香港。","航班預計六點抵達香港。","The flight is due to arrive in Hong Kong at six."],
"到埗之後打個電話畀我呀。":["到了之后给我打个电话。","到了之後給我打個電話。","Give me a call when you get there."],
"我哋幾點到達呀？":["我们几点到达？","我們幾點到達？","What time will we arrive?"],
"好高興見到你。":["很高兴见到你。","很高興見到你。","It’s nice to see you."],
"佢哋下個月見面。":["他们下个月见面。","他們下個月見面。","They’ll meet next month."],
"呢度可唔可以轉彎呀？":["这里可以转弯吗？","這裏可以轉彎嗎？","Can I turn here?"],
"我睇過一套講鯨魚嘅紀錄片。":["我看过一部关于鲸鱼的纪录片。","我看過一部關於鯨魚的紀錄片。","I’ve seen a documentary about whales."],
"我哋坐船嗰陣見到海豚。":["我们坐船时看到了海豚。","我們坐船時看到了海豚。","We saw dolphins on the boat trip."],
"地鐵站喺學校對面。":["地铁站在学校对面。","地鐵站在學校對面。","The MTR station is opposite the school."],
"出面有隻狗。":["外面有一只狗。","外面有一隻狗。","There’s a dog outside."],
"聽講你搬咗屋喎。":["听说你搬家了。","聽說你搬家了。","I hear you’ve moved."],
"我落咗車先發覺唔見咗個銀包。":["我下车后才发现钱包不见了。","我下車後才發現錢包不見了。","I only noticed my wallet was missing after I got off."],
"隻貓瞓咗喺梳化度。":["猫睡在沙发上了。","貓睡在沙發上了。","The cat’s asleep on the sofa."],
"隻貓仔啱啱識行。":["小猫刚学会走路。","小貓剛學會走路。","The kitten has just learnt to walk."],
"你見過真嘅獅子未呀？":["你见过真的狮子吗？","你見過真的獅子嗎？","Have you ever seen a real lion?"],
"隻老虎身上面有黑色嘅紋。":["那只老虎身上有黑色条纹。","那隻老虎身上有黑色條紋。","That tiger has black stripes."],
"呢本圖畫書入面有三隻熊。":["这本图画书里有三只熊。","這本圖畫書裏有三隻熊。","There are three bears in this picture book."],
"書上面寫嘅蒼蠅，就係我哋講嘅烏蠅。":["书上写的苍蝇，就是我们口语里说的“乌蝇”。","書上寫的蒼蠅，就是我們口語裏說的“烏蠅”。","The book uses 蒼蠅 for a fly. In everyday Cantonese we say 烏蠅."],
"我尋晚畀蚊咬咗幾啖。":["我昨晚被蚊子咬了几口。","我昨晚被蚊子咬了幾口。","I got a few mosquito bites last night."],
"蜜蜂喺花叢度飛嚟飛去。":["蜜蜂在花丛中飞来飞去。","蜜蜂在花叢中飛來飛去。","Bees are buzzing around the flowers."],
"有一排螞蟻爬緊上牆。":["有一排蚂蚁正在往墙上爬。","有一排螞蟻正在往牆上爬。","A line of ants is climbing up the wall."],
"夜晚聽到蟋蟀叫。":["晚上能听见蟋蟀叫。","晚上能聽見蟋蟀叫。","You can hear crickets chirping at night."],
"你啲意見對我好有幫助。":["你的建议对我很有帮助。","你的建議對我很有幫助。","Your suggestions really helped me."],
"呢度可唔可以俾錢呀？":["这里可以付钱吗？","這裏可以付錢嗎？","Can I pay here?"],
"可以用信用卡付款嗎？":["可以用信用卡付款吗？","可以用信用卡付款嗎？","Can I pay by credit card?"],
"呢度可唔可以講價呀？":["这里可以讲价吗？","這裏可以講價嗎？","Can I bargain here?"],
"隻蝴蝶停咗喺朵花度。":["蝴蝶停在了花上。","蝴蝶停在了花上。","The butterfly landed on a flower."],
"想退款要唔要帶收據呀？":["退款需要带收据吗？","退款需要帶收據嗎？","Do I need the receipt for a refund?"],
"你隻兔仔叫咩名呀？":["你的小兔子叫什么名字？","你的小兔子叫什麼名字？","What’s your rabbit called?"],
"有隻老鼠匿咗喺櫃底。":["有只老鼠躲在柜子底下。","有隻老鼠躲在櫃子底下。","There’s a mouse hiding under the cupboard."],
"我有少少失望。":["我有点失望。","我有點失望。","I’m a little disappointed."],
"前面就係出口喇。":["前面就是出口了。","前面就是出口了。","The exit is just ahead."],
"嗰匹馬跑得好快。":["那匹马跑得很快。","那匹馬跑得很快。","That horse runs really fast."],
"聽日去旅行，我興奮到瞓唔着。":["明天要去旅行，我兴奋得睡不着。","明天要去旅行，我興奮得睡不着。","I’m too excited about tomorrow’s trip to sleep."],
"我喺農場見到幾隻豬。":["我在农场看到了几头猪。","我在農場看到了幾頭豬。","I saw a few pigs on the farm."],
"啲牛喺度食緊草。":["牛正在吃草。","牛正在喫草。","The cattle are grazing."],
"等成績嗰幾日，我好焦慮。":["等成绩的那几天，我很焦虑。","等成績的那幾天，我很焦慮。","I felt anxious while waiting for my results."],
"啲綿羊啱啱剪完毛。":["绵羊刚剪完毛。","綿羊剛剪完毛。","The sheep have just been shorn."],
"山坡上面有幾隻山羊。":["山坡上有几只山羊。","山坡上有幾隻山羊。","There are a few goats on the hillside."],
"我哋行山嗰陣見到馬騮。":["我们爬山时看到了猴子。","我們爬山時看到了猴子。","We saw monkeys on our hike."],
"小朋友畫咗隻大笨象。":["小朋友画了一头大象。","小朋友畫了一頭大象。","The child drew an elephant."],
"條魚游咗去邊呀？":["那条鱼游到哪儿去了？","那條魚游到哪兒去了？","Where did the fish swim off to?"],
"記得照顧好自己，身體健康最緊要。":["记得照顾好自己，身体健康最重要。","記得照顧好自己，身體健康最重要。","Take care of yourself. Your health comes first."],
"我哋今次坐飛機去。":["我们这次坐飞机去。","我們這次坐飛機去。","We’re going by plane this time."],
"去機場搭邊架巴士呀？":["去机场坐哪路公交车？","去機場坐哪路公車？","Which bus goes to the airport?"],
"出面落雨，帶遮呀。":["外面在下雨，带上伞。","外面在下雨，帶上傘。","It’s raining outside. Take an umbrella."],
"我想買個手袋。":["我想买个手提包。","我想買個手提包。","I’d like to buy a handbag."],
"我唔記得咗帶銀包。":["我忘记带钱包了。","我忘記帶錢包了。","I forgot my wallet."],
"唔該，畀多隻碗我。":["麻烦再给我一个碗。","麻煩再給我一個碗。","Could I have another bowl, please?"],
"過咗條橋就到喇。":["过了桥就到了。","過了橋就到了。","It’s just across the bridge."],
"我哋搭巴士定搭地鐵呀？":["我们坐公交车还是坐地铁？","我們坐公車還是坐地鐵？","Shall we take the bus or the MTR?"],
"我哋喺學校對面嗰間咖啡室見啦。":["我们在学校对面那家咖啡馆见吧。","我們在學校對面那家咖啡館見吧。","Let’s meet at the café opposite the school."],
"呢間餐廳好多人排隊。":["这家餐厅有很多人在排队。","這家餐廳有很多人在排隊。","There’s a long line at this restaurant."],
"呢間係家族企業。":["这是一家家族企业。","這是一家家族企業。","This is a family business."],
"公司搬咗去中環。":["公司搬到中环了。","公司搬到中環了。","The company moved to Central."],
"我喺電視台做嘢。":["我在电视台工作。","我在電視臺工作。","I work at a TV station."],
"我哋喺戲院等你。":["我们在电影院等你。","我們在電影院等你。","We’ll wait for you at the cinema."],
"我想買件衫。":["我想买一件衣服。","我想買一件衣服。","I’d like to buy something to wear."],
"下個路口轉左。":["下个路口左转。","下個路口左轉。","Turn left at the next junction."],
"唔該，入口喺邊度呀？":["请问入口在哪里？","請問入口在哪裡？","Excuse me, where’s the entrance?"],
"我想去藥房。":["我想去药房。","我想去藥房。","I’d like to go to the pharmacy."],
"你返到屋企未呀？":["你到家了吗？","你到家了嗎？","Are you home yet?"],
"呢款產品有冇保養呀？":["这款产品有保修吗？","這款產品有保修嗎？","Does this product come with a warranty?"],
"我喺前面等你。":["我在前面等你。","我在前面等你。","I’ll wait for you up ahead."],
"我想試吓呢件外套。":["我想试试这件外套。","我想試試這件外套。","I’d like to try on this coat."],
"間診所幾點開門呀？":["诊所几点开门？","診所幾點開門？","What time does the clinic open?"],
"由酒店行去碼頭要幾耐呀？":["从酒店走到码头要多久？","從酒店走到碼頭要多久？","How long is the walk from the hotel to the pier?"],
"呢間飯店嘅燒鵝好出名。":["这家饭店的烧鹅很有名。","這家飯店的燒鵝很有名。","This restaurant is famous for roast goose."],
"唔該，我想睇吓地圖。":["请让我看看地图。","請讓我看看地圖。","Could I see the map, please?"],
"減價貨品可唔可以換呀？":["打折商品可以换吗？","打折商品可以換嗎？","Can I exchange sale items?"],
"呢個背囊放唔放得落部電腦呀？":["这个背包装得下电脑吗？","這個背包裝得下電腦嗎？","Will my laptop fit in this backpack?"],
"我喺工廠做嘢。":["我在工厂工作。","我在工廠工作。","I work in a factory."],
"呢間商場幾點閂門呀？":["这家商场几点关门？","這家商場幾點關門？","What time does this mall close?"],
"百貨公司喺地鐵站隔籬。":["百货公司就在地铁站旁边。","百貨公司就在地鐵站旁邊。","The department store is next to the MTR station."],
"轉角有間小餐室。":["拐角有家小餐馆。","拐角有家小餐館。","There’s a little diner on the corner."],
"我行路返學校。":["我走路去学校。","我走路去學校。","I walk to school."],
"我哋搭船去長洲。":["我们坐船去长洲。","我們坐船去長洲。","We’re taking the ferry to Cheung Chau."],
"呢件恤衫有冇細一個碼呀？":["这件衬衫有小一号的吗？","這件襯衫有小一號的嗎？","Do you have this shirt one size smaller?"],
"呢間舖頭賣咩㗎？":["这家店卖什么的？","這家店賣甚麼的？","What does this shop sell?"],
"呢間舖今日冇開。":["这家店今天没开门。","這家店今天沒開門。","This shop is closed today."],
"呢架電車去唔去銅鑼灣呀？":["这趟电车去铜锣湾吗？","這趟電車去銅鑼灣嗎？","Does this tram go to Causeway Bay?"],
"我去超市買啲生果。":["我去超市买点水果。","我去超市買點水果。","I’m going to the supermarket for some fruit."],
"附近有冇超級市場呀？":["附近有超市吗？","附近有超市嗎？","Is there a supermarket nearby?"],
"我差啲趕唔切班火車。":["我差点没赶上火车。","我差點沒趕上火車。","I nearly missed the train."],
"隧道口好塞車。":["隧道口堵车很厉害。","隧道口堵車很厲害。","Traffic is heavy at the tunnel entrance."],
"多謝你嘅好意，不過我自己嚟得喇。":["谢谢你的好意，不过我自己来就行。","謝謝你的好意，不過我自己來就行。","Thanks for offering, but I can manage."],
"多謝你嘅關心。":["谢谢你的关心。","謝謝你的關心。","Thank you for your concern."],
"我落咗決心要學識游水。":["我下定决心要学会游泳。","我下定決心要學會游泳。","I’ve made up my mind to learn to swim."],
"我想買件白色恤衫。":["我想买件白衬衫。","我想買件白襯衫。","I’d like to buy a white shirt."],
"紅色嗰對賣晒喇。":["红色那款卖完了。","紅色那款賣完了。","We’ve sold out of the red ones."],
"不如揀藍色吖？":["要不选蓝色吧？","要不選藍色吧？","How about the blue one?"],
"呢個價錢包唔包送貨呀？":["这个价格含送货费吗？","這個價格含送貨費嗎？","Does this price include delivery?"],
"網上同門市嘅價格一唔一樣呀？":["网上和门店的价格一样吗？","網上和門市的價格一樣嗎？","Is the price the same online and in store?"],
"我哋要提高生產力。":["我们要提高生产力。","我們要提高生產力。","We need to improve productivity."],
"今日有咩優惠呀？":["今天有什么优惠？","今天有甚麼優惠？","What offers do you have today?"],
"送貨費用點計呀？":["送货费用怎么算？","送貨費用怎麼算？","How much do you charge for delivery?"],
"我想約個時間檢查牙齒。":["我想约个时间检查牙齿。","我想約個時間檢查牙齒。","I’d like to book a dental check-up."],
"跑完步，對腳啲肌肉好攰。":["跑完步，腿部肌肉很累。","跑完步，腿部肌肉很累。","My leg muscles feel tired after the run."],
"唔該擘大個嘴。":["请把嘴张大。","請把嘴張大。","Please open your mouth wide."],
"今日個講座係講口腔衞生嘅。":["今天的讲座是关于口腔卫生的。","今天的講座是關於口腔衛生的。","Today’s talk is about oral hygiene."],
"我嘅嘴唇好乾。":["我的嘴唇很干。","我的嘴脣很乾。","My lips are very dry."],
"我隻智慧齒又痛喇。":["我的智齿又疼了。","我的智齒又疼了。","My wisdom tooth is hurting again."],
"請你合埋眼睛。":["请闭上眼睛。","請閉上眼睛。","Please close your eyes."],
"我左邊隻耳仔入咗水。":["我的左耳进水了。","我的左耳進水了。","I’ve got water in my left ear."],
"幅圖畫咗一對耳朵。":["图上画了一双耳朵。","圖上畫了一雙耳朵。","The picture shows a pair of ears."],
"醫生話要檢查吓腎臟。":["医生说要检查一下肾脏。","醫生說要檢查一下腎臟。","The doctor said the kidneys need to be checked."],
"佢話聽日要去驗腎功能。":["他说明天要去检查肾功能。","他說明天要去檢查腎功能。","He says he’s having a kidney function test tomorrow."],
"我個肚有啲痛。":["我肚子有点疼。","我肚子有點疼。","I have a bit of a stomach ache."],
"呢條神經喺邊度㗎？":["这条神经在哪里？","這條神經在哪裏？","Where is this nerve?"],
"老師攞咗個大腦模型返嚟。":["老师带来了一个大脑模型。","老師帶來了一個大腦模型。","The teacher brought in a model of the brain."],
"醫生話我有支氣管炎。":["医生说我得了支气管炎。","醫生說我得了支氣管炎。","The doctor says I have bronchitis."],
"我呢排腸胃唔係幾舒服。":["我最近肠胃不太舒服。","我最近腸胃不太舒服。","My stomach’s been a bit upset lately."],
"幅圖入面邊度係條腸呀？":["图上哪里是肠子？","圖上哪裏是腸子？","Where are the intestines in this diagram?"],
"醫生話要檢查吓闌尾。":["医生说要检查一下阑尾。","醫生說要檢查一下闌尾。","The doctor said to check the appendix."],
"你知唔知盲腸同闌尾有咩分別？":["你知道盲肠和阑尾有什么区别吗？","你知道盲腸和闌尾有什麼區別嗎？","Do you know the difference between the caecum and the appendix?"],
"佢跌親，頭部受咗傷。":["他摔倒了，头部受了伤。","他摔倒了，頭部受了傷。","He fell and hurt his head."],
"今日我哋做頸部伸展運動。":["今天我们做颈部伸展运动。","今天我們做頸部伸展運動。","We’re doing neck stretches today."],
"我條頸好攰。":["我的脖子很累。","我的脖子很累。","My neck feels tired."],
"我呢幾日喉嚨有啲痛。":["我这几天喉咙有点疼。","我這幾天喉嚨有點疼。","My throat has been hurting a little lately."],
"我有啲喉痛。":["我嗓子有点疼。","我嗓子有點疼。","I’ve got a bit of a sore throat."],
"我想約耳鼻咽喉科。":["我想预约耳鼻咽喉科。","我想預約耳鼻咽喉科。","I’d like to book an ENT appointment."],
"佢雙手交叉擺喺胸前。":["他双手交叉放在胸前。","他雙手交叉放在胸前。","He crossed his arms over his chest."],
"我呢幾日胸口有啲痛。":["我这几天胸口有点疼。","我這幾天胸口有點疼。","My chest has been hurting a little lately."],
"佢隻手放咗喺心口度。":["他把手放在了胸口。","他把手放在了胸口。","He put his hand on his chest."],
"呢條褲腰位太鬆喇。":["这条裤子的腰太松了。","這條褲子的腰太鬆了。","These trousers are too loose at the waist."],
"攤開手掌畀我睇吓。":["摊开手掌给我看看。","攤開手掌給我看看。","Open your hand and show me your palm."],
"你隻手指流緊血呀！":["你的手指在流血！","你的手指在流血！","Your finger’s bleeding!"],
"佢豎起手指公讚我。":["他竖起大拇指夸我。","他豎起大拇指誇我。","He gave me a thumbs-up."],
"用拇指撳住呢度。":["用拇指按住这里。","用拇指按住這裏。","Press here with your thumb."],
"用食指指住個字。":["用食指指着这个字。","用食指指着這個字。","Point to the character with your index finger."],
"我跌親，擦損咗膝頭。":["我摔倒了，擦伤了膝盖。","我摔倒了，擦傷了膝蓋。","I fell and grazed my knee."],
"我隻手腕有啲痛。":["我的手腕有点疼。","我的手腕有點疼。","My wrist hurts a little."],
"你個鼻哥有粒飯。":["你的鼻子上有一粒米饭。","你的鼻子上有一粒米飯。","There’s a grain of rice on your nose."],
"我個鼻塞咗。":["我鼻塞了。","我鼻塞了。","My nose is blocked."],
"佢托住下巴諗嘢。":["他托着下巴想事情。","他託着下巴想事情。","He rested his chin on his hand, deep in thought."],
"你額頭好多汗呀。":["你额头上都是汗。","你額頭上都是汗。","Your forehead’s all sweaty."],
"我哋要提高效率。":["我们要提高效率。","我們要提高效率。","We need to improve efficiency."],
"我對你有信心。":["我对你有信心。","我對你有信心。","I believe in you."],
"睇完封信，我好感動。":["看完那封信，我很感动。","看完那封信，我很感動。","I was really moved by the letter."],
"有啲嘢講唔出口，真係好痛苦。":["有些事说不出口，真的很痛苦。","有些事說不出口，真的很痛苦。","It hurts to keep things bottled up."],
"好高興認識你。":["很高兴认识你。","很高興認識你。","It’s nice to meet you."],
"我瞓覺之前鍾意睇書。":["我睡前喜欢看书。","我睡前喜歡看書。","I like reading before bed."],
"我明白你嗰份憂慮。":["我理解你的忧虑。","我理解你的憂慮。","I understand your concern."],
"我好信任佢。":["我很信任他。","我很信任他。","I really trust him."],
"聽日要交報告。":["明天要交报告。","明天要交報告。","The report is due tomorrow."],
"填好張表格先交畀我。":["填好表格再交给我。","填好表格再交給我。","Fill in the form before handing it to me."],
"我睇吓時間表先。":["我先看看时间表。","我先看看時間表。","Let me check the timetable first."],
"抱歉，我遲咗少少。":["抱歉，我迟到了一会儿。","抱歉，我遲到了一會兒。","Sorry I’m a little late."],
"份合約幾時到期呀？":["合同什么时候到期？","合同什麼時候到期？","When does the contract expire?"],
"我哋要重新安排會議。":["我们要重新安排会议。","我們要重新安排會議。","We need to reschedule the meeting."],
"我想邀請你嚟我哋學校。":["我想邀请你来我们学校。","我想邀請你來我們學校。","I’d like to invite you to our school."],
"我聽朝有個面試。":["我明天上午有个面试。","我明天上午有個面試。","I’ve got an interview tomorrow morning."],
"你咁幫我，我真係好感激。":["你这么帮我，我真的很感激。","你這麼幫我，我真的很感激。","I really appreciate all your help."],
"份報告仲有冇嘢要修改？":["报告还有什么需要修改的吗？","報告還有什麼需要修改的嗎？","Does anything else in the report need changing?"],
"我哋喺山上面見到日出。":["我们在山上看到了日出。","我們在山上看到了日出。","We saw the sunrise from the mountain."],
"你驚唔驚傳染畀屋企人呀？":["你担心传染给家人吗？","你擔心傳染給家人嗎？","Are you worried about passing it on to your family?"],
"醫生話傷口有感染。":["医生说伤口有感染。","醫生說傷口有感染。","The doctor says the wound is infected."],
"可唔可以講解吓個流程？":["能介绍一下流程吗？","能介紹一下流程嗎？","Could you walk me through the process?"],
"隔籬個叔叔好熱心，成日幫人。":["隔壁的叔叔很热心，经常帮助别人。","隔壁的叔叔很熱心，經常幫助別人。","Our neighbour is always happy to lend a hand."],
"祝你旅途愉快！":["祝你旅途愉快！","祝你旅途愉快！","Have a great trip!"],
"祝你生日快樂！":["祝你生日快乐！","祝你生日快樂！","Happy birthday!"],
"聽到呢個消息，我覺得好悲痛。":["听到这个消息，我感到很悲痛。","聽到這個消息，我感到很悲痛。","Hearing the news made me feel heartbroken."],
"見到佢咁辛苦，我好心痛。":["看到他这么辛苦，我很心疼。","看到他這麼辛苦，我很心疼。","It breaks my heart to see him struggling."],
"個故事嘅結局好悲傷。":["故事的结局很悲伤。","故事的結局很悲傷。","The story has a sad ending."],
"呢首歌嘅旋律帶住一絲憂傷。":["这首歌的旋律带着一丝忧伤。","這首歌的旋律帶着一絲憂傷。","There’s a hint of sadness in this tune."],
"我仲苦惱緊揀邊科好。":["我还在为选哪门课而苦恼。","我還在爲選哪門課而苦惱。","I’m still struggling to decide which subject to take."],
"我唔係討厭佢。":["我并不讨厌他。","我並不討厭他。","I don’t dislike them."],
"我好憎佢。":["我很讨厌他。","我很討厭他。","I really dislike them."],
"大家對個安排有啲不滿。":["大家对这个安排有点不满。","大家對這個安排有點不滿。","People are a bit unhappy with the arrangements."],
"諗返起自己講過嘅嘢，我好羞愧。":["回想自己说过的话，我很羞愧。","回想自己說過的話，我很羞愧。","Looking back, I’m ashamed of what I said."],
"唔好當眾咁講，會令佢好難堪。":["别当众这么说，会让他很难堪。","別當衆這麼說，會讓他很難堪。","Don’t say that in public. It’ll embarrass him."],
"聽到呢個消息，我覺得好驚訝。":["听到这个消息，我感到很惊讶。","聽到這個消息，我感到很驚訝。","Hearing the news made me feel surprised."],
"聽到呢個消息，我覺得好震驚。":["听到这个消息，我感到很震惊。","聽到這個消息，我感到很震驚。","Hearing the news made me feel shocked."],
"隻貓聽到巨響，個樣好驚恐。":["那只猫听到巨响，显得很惊恐。","那隻貓聽到巨響，顯得很驚恐。","The cat looked terrified when it heard the bang."],
"我明白你嗰份恐懼。":["我理解你的恐惧。","我理解你的恐懼。","I understand your fear."],
"大家唔使驚慌。":["大家不用惊慌。","大家不用驚慌。","There’s no need to panic."],
"等極都等唔到車，我開始有啲焦急。":["等了半天车也没来，我开始有点着急。","等了半天車也沒來，我開始有點着急。","I was getting anxious waiting so long for the bus."],
"我真係替你感到驕傲！":["我真为你骄傲！","我真爲你驕傲！","I’m so proud of you!"],
"我為自己嘅進步感到自豪。":["我为自己的进步感到自豪。","我爲自己的進步感到自豪。","I’m proud of how far I’ve come."],
"我開始厭倦日日做同一樣嘢。":["我开始厌倦每天做同样的事。","我開始厭倦每天做同樣的事。","I’m getting tired of doing the same thing every day."],
"一個人喺屋企好無聊。":["一个人在家很无聊。","一個人在家很無聊。","I get bored at home on my own."],
"聽到呢個消息，我覺得好沮喪。":["听到这个消息，我感到很沮丧。","聽到這個消息，我感到很沮喪。","Hearing the news made me feel discouraged."],
"呢本書深受小朋友喜愛。":["这本书深受孩子们喜爱。","這本書深受孩子們喜愛。","Children love this book."],
"佢對我冇敵意。":["他对我没有敌意。","他對我沒有敵意。","He bears me no ill will."],
"佢對我仲有冇怨恨呀？":["他对我还有怨恨吗？","他對我還有怨恨嗎？","Does he still resent me?"],
"酒店有冇供應早點呀？":["酒店供应早点吗？","酒店供應早點嗎？","Does the hotel serve breakfast?"],
"你想去邊度食早餐呀？":["你想去哪儿吃早餐？","你想去哪兒吃早餐？","Where would you like to go for breakfast?"],
"我未食早飯就出咗門。":["我没吃早饭就出门了。","我沒吃早飯就出門了。","I left home without breakfast."],
"午餐包唔包嘢飲呀？":["午餐包括饮料吗？","午餐包括飲料嗎？","Does lunch come with a drink?"],
"一齊食晏晝飯吖？":["一起吃午饭吧？","一起吃午飯吧？","Shall we have lunch together?"],
"食完午飯先返去啦。":["吃完午饭再回去吧。","吃完午飯再回去吧。","Let’s head back after lunch."],
"呢排朱古力幾多錢呀？":["这块巧克力多少钱？","這塊巧克力多少錢？","How much is this bar of chocolate?"],
"我想要一球雪糕。":["我想要一球冰淇淋。","我想要一球冰淇淋。","I’d like a scoop of ice cream."],
"多士搽咩果醬好呀？":["吐司上抹什么果酱好呢？","吐司上抹甚麼果醬好呢？","Which jam should I put on my toast?"],
"呢個三文治入面有冇雞肉呀？":["这个三明治里面有鸡肉吗？","這個三明治裡有雞肉嗎？","Is there chicken in this sandwich?"],
"我唔食牛肉㗎。":["我不吃牛肉。","我不吃牛肉。","I don’t eat beef."],
"唔該，我想要份火腿奄列。":["请给我一份火腿煎蛋卷。","請給我一份火腿煎蛋卷。","A ham omelette, please."],
"屋企仲有冇菜油呀？":["家里还有菜油吗？","家裡還有菜油嗎？","Do we have any cooking oil left at home?"],
"呢隻餅係用植物油整嘅。":["这种饼干是用植物油做的。","這種餅乾是用植物油做的。","These biscuits are made with vegetable oil."],
"香腸煎好未呀？":["香肠煎好了吗？","香腸煎好了嗎？","Are the sausages ready yet?"],
"我鍾意用臘腸炒飯。":["我喜欢用腊肠炒饭。","我喜歡用臘腸炒飯。","I like making fried rice with Chinese sausage."],
"可唔可以加多條腸仔呀？":["可以再加一根小香肠吗？","可以再加一根小香腸嗎？","Could I have an extra sausage?"],
"啲麵包啱啱出爐。":["面包刚出炉。","麵包剛出爐。","The bread is fresh out of the oven."],
"個湯跟兩個餐包。":["汤配两个小面包。","湯配兩個小麵包。","The soup comes with two bread rolls."],
"份薯條走鹽，唔該。":["薯条不要放盐，谢谢。","薯條不要放鹽，謝謝。","No salt on the fries, please."],
"三文治唔要青瓜，唔該。":["三明治里不要放黄瓜，谢谢。","三明治裡不要放黃瓜，謝謝。","No cucumber in the sandwich, please."],
"今日嘅餐湯係南瓜湯。":["今天的例汤是南瓜汤。","今天的例湯是南瓜湯。","The soup of the day is pumpkin."],
"啲蘿蔔煮到好腍。":["萝卜煮得很软。","蘿蔔煮得很軟。","The radishes are nice and tender."],
"呢碟菠菜好嫩。":["这盘菠菜很嫩。","這盤菠菜很嫩。","This spinach is really tender."],
"呢個醬有冇花生㗎？":["这个酱里有花生吗？","這個醬裡有花生嗎？","Does this sauce contain peanuts?"],
"我想切啲蘋果嚟食。":["我想切点苹果吃。","我想切點蘋果吃。","I’d like to cut up some apples to eat."],
"呢個橙好甜呀！":["这个橙子真甜！","這個橙子真甜！","This orange is so sweet!"],
"唔該，幫我加片檸檬落杯水度。":["麻烦往水里加片柠檬。","麻煩往水裡加片檸檬。","Could you put a slice of lemon in my water, please?"],
"食條香蕉先啦。":["先吃根香蕉吧。","先吃根香蕉吧。","Have a banana first."],
"呢盒車厘子幾多錢呀？":["这盒樱桃多少钱？","這盒櫻桃多少錢？","How much is this box of cherries?"],
"個蛋糕上面有粒櫻桃。":["蛋糕上有颗樱桃。","蛋糕上有顆櫻桃。","There’s a cherry on top of the cake."],
"你鍾意食米飯定麵呀？":["你喜欢吃米饭还是面条？","你喜歡吃米飯還是麵條？","Do you prefer rice or noodles?"],
"呢碟意粉加咗新鮮香草。":["这盘意面加了新鲜香草。","這盤意麵加了新鮮香草。","There are fresh herbs in this pasta."],
"醬汁另外上，唔該。":["酱汁请另外放。","醬汁請另外放。","Sauce on the side, please."],
"煎隻雞蛋畀我得唔得呀？":["可以给我煎个鸡蛋吗？","可以給我煎個雞蛋嗎？","Could you fry an egg for me?"],
"我想要一杯豆漿，唔該。":["请给我一杯豆浆。","請給我一杯豆漿。","A glass of soy milk, please."],
"我鍾意搽牛油食多士。":["我喜欢在吐司上抹黄油吃。","我喜歡在吐司上抹黃油吃。","I like butter on my toast."],
"我想要一份奶油多，唔該。":["请给我一份炼乳黄油吐司。","請給我一份煉乳黃油吐司。","One order of toast with condensed milk and butter, please."],
"呢度有冇無酒精啤酒呀？":["这里有无酒精啤酒吗？","這裡有無酒精啤酒嗎？","Do you have any alcohol-free beer?"],
"杯咖啡唔落糖，唔該。":["咖啡不要加糖，谢谢。","咖啡不要加糖，謝謝。","No sugar in my coffee, please."],
"呢杯涼茶有啲苦。":["这杯凉茶有点苦。","這杯涼茶有點苦。","This herbal tea is a bit bitter."],
"佢喺一間慈善機構做嘢。":["她在一家慈善机构工作。","她在一家慈善機構工作。","She works for a charity."],
"佢係我親戚。":["这位是我的亲戚。","這位是我的親戚。","This is my relative."],
"我係病人嘅家屬。":["我是病人的家属。","我是病人的家屬。","I’m a member of the patient’s family."],
"我同屋企人一齊住。":["我和家人一起住。","我和家人一起住。","I live with my family."],
"佢哋兩公婆係一對模範夫婦。":["他们俩是一对模范夫妻。","他們倆是一對模範夫妻。","They’re a model couple."],
"佢哋兩夫妻一齊開咗呢間舖。":["这家店是他们夫妻俩一起开的。","這家店是他們夫妻倆一起開的。","They run this shop together as a married couple."],
"呢兩間公司屬於同一個集團。":["这两家公司属于同一个集团。","這兩家公司屬於同一個集團。","Both companies belong to the same group."],
"我約咗廠商傾合作。":["我约了厂商谈合作。","我約了廠商談合作。","I’ve arranged to meet a manufacturer to discuss working together."],
"我哋公司今年擴展咗海外業務。":["我们公司今年拓展了海外业务。","我們公司今年拓展了海外業務。","Our company expanded its overseas business this year."],
"你喺邊個部門做嘢㗎？":["你在哪个部门工作？","你在哪個部門工作？","Which department do you work in?"],
"我哋要重新安排人手。":["我们要重新安排人手。","我們要重新安排人手。","We need to adjust staffing."],
"你想去邊度食晚飯呀？":["你想去哪儿吃晚饭？","你想去哪兒吃晚飯？","Where would you like to go for dinner?"],
"呢條路線經唔經機場呀？":["这条路线经过机场吗？","這條路線經過機場嗎？","Does this route go past the airport?"],
"呢間銀行幾點閂門呀？":["这家银行几点关门？","這家銀行幾點關門？","What time does this bank close?"],
"套戲講佢哋去叢林探險。":["这部电影讲的是他们去丛林探险。","這部電影講的是他們去叢林探險。","The film follows them on a jungle adventure."],
"穿過片樹林就到喇。":["穿过那片树林就到了。","穿過那片樹林就到了。","We’ll be there once we’re through the woods."],
"公園入面有個湖。":["公园里有个湖。","公園裡有個湖。","There’s a lake in the park."],
"我哋喺山上面見到田野。":["我们在山上看到了田野。","我們在山上看到了田野。","We saw fields from the mountain."],
"條河流過一大片平原。":["那条河流过一大片平原。","那條河流過一大片平原。","The river flows across a vast plain."],
"不如坐喺草地度食嘢啦。":["不如坐在草地上吃东西吧。","不如坐在草地上喫東西吧。","Let’s sit on the grass and have a bite."],
"停車場仲有冇位呀？":["停车场还有车位吗？","停車場還有車位嗎？","Are there any spaces left in the car park?"],
"右邊嗰架先係我哋架車。":["右边那辆才是我们的车。","右邊那輛才是我們的車。","Our car is the one on the right."],
"你望吓左邊。":["你看看左边。","你看看左邊。","Look to your left."],
"港灣入面泊咗好多船。":["港湾里停了很多船。","港灣裏停了很多船。","Lots of boats are moored in the harbour."],
"附近有冇巴士站？":["附近有公交车站吗？","附近有公交車站嗎？","Is there a bus stop nearby?"],
"多謝你成日鼓勵我講廣東話。":["谢谢你总是鼓励我说粤语。","謝謝你總是鼓勵我說粵語。","Thanks for always encouraging me to speak Cantonese."],
"呢個海灣好靜。":["这个海湾很安静。","這個海灣很安靜。","This bay is so peaceful."],
"嗰嚿雲好似隻兔仔。":["那朵云很像一只小兔子。","那朵雲很像一隻小兔子。","That cloud looks like a rabbit."],
"呢一帶多數係丘陵。":["这一带大多是丘陵。","這一帶大多是丘陵。","This area is mostly rolling hills."],
"越過嗰座山丘就見到條村。":["翻过那座小山就能看到村子。","翻過那座小山就能看到村子。","You’ll see the village just over that hill."],
"成個山坡都開滿花。":["整个山坡都开满了花。","整個山坡都開滿了花。","The hillside is covered in flowers."],
"地圖上面啲島嶼好細。":["地图上的岛屿很小。","地圖上的島嶼很小。","The islands look tiny on the map."],
"去呢個島要坐船。":["去这个岛要坐船。","去這個島要坐船。","You need to take a boat to this island."],
"我哋沿住個湖行咗一圈。":["我们绕着湖走了一圈。","我們繞着湖走了一圈。","We walked all the way around the lake."],
"星期日一齊去濕地睇雀呀？":["星期天一起去湿地看鸟吗？","星期天一起去溼地看鳥嗎？","Shall we go birdwatching in the wetlands on Sunday?"],
"今晚個月亮好圓。":["今晚的月亮很圆。","今晚的月亮很圓。","The moon looks so round tonight."],
"呢條山脈叫咩名呀？":["这条山脉叫什么名字？","這條山脈叫什麼名字？","What’s this mountain range called?"],
"呢啲花喺高山上先見到。":["这些花只有在高山上才能看到。","這些花只有在高山上才能看到。","You only see these flowers high up in the mountains."],
"雨停咗，出面有道彩虹呀！":["雨停了，外面有一道彩虹！","雨停了，外面有一道彩虹！","The rain’s stopped. There’s a rainbow outside!"],
"我哋沿住海岸行。":["我们沿着海岸走。","我們沿着海岸走。","We’re walking along the coast."],
"食完飯去海旁行吓啦。":["吃完饭去海边走走吧。","吃完飯去海邊走走吧。","Let’s walk along the waterfront after dinner."],
"今日嘅天空好藍。":["今天的天空很蓝。","今天的天空很藍。","The sky’s so blue today."],
"山谷入面有條小河。":["山谷里有一条小河。","山谷裏有一條小河。","There’s a stream in the valley."],
"我約咗客戶傾合作。":["我约了客户谈合作。","我約了客戶談合作。","I’ve arranged to meet a client to discuss working together."],
"呢位係新嚟嘅工程師。":["这位是新来的工程师。","這位是新來的工程師。","This is the new engineer."],
"佢寫咗首歌送畀愛人。":["他写了一首歌送给心爱的人。","他寫了一首歌送給心愛的人。","He wrote a song for the person he loves."],
"呢位係新嚟嘅會計。":["这位是新来的会计。","這位是新來的會計。","This is the new accountant."],
"我想問吓專家點睇呢份報告。":["我想问问专家怎么看这份报告。","我想問問專家怎麼看這份報告。","I’d like an expert’s opinion on this report."],
"呢位係新嚟嘅助理。":["这位是新来的助理。","這位是新來的助理。","This is the new assistant."],
"呢間舖係我同合夥人一齊開嘅。":["这家店是我和合伙人一起开的。","這家店是我和合夥人一起開的。","My business partner and I opened this shop together."],
"佢係我新同事。":["这位是我的新同事。","這位是我的新同事。","This is my new colleague."],
"阿嬸，早晨呀！":["婶婶，早上好！","嬸嬸，早上好！","Good morning, Auntie!"],
"阿姨，早晨呀！":["阿姨，早上好！","阿姨，早上好！","Good morning, Auntie!"],
"佢係我姑媽。":["她是我姑妈。","她是我姑媽。","She’s my dad’s older sister."],
"我細個嗰陣成日同男仔一齊玩。":["我小时候经常和男孩一起玩。","我小時候經常和男孩一起玩。","When I was little, I often played with boys."],
"我哥哥大我三年。":["我哥哥比我大三岁。","我哥哥比我大三歲。","My older brother is three years older than me."],
"呢個係我阿哥。":["这位是我哥哥。","這位是我哥哥。","This is my older brother."],
"我細佬仲讀緊書。":["我弟弟还在上学。","我弟弟還在上學。","My younger brother is still at school."],
"佢係我弟弟。":["这位是我的弟弟。","這位是我的弟弟。","This is my younger brother."],
"我哋係兄弟。":["我们是兄弟。","我們是兄弟。","We’re brothers."],
"小朋友，排好隊先上車呀。":["小朋友们，排好队再上车。","小朋友們，排好隊再上車。","Children, please line up before getting on."],
"嗰個細路仔喺度砌積木。":["那个小孩子正在搭积木。","那個小孩子正在搭積木。","That kid’s playing with building blocks."],
"啲細路放咗學未呀？":["孩子们放学了吗？","孩子們放學了嗎？","Are the kids out of school yet?"],
"我同佢係識咗十年嘅老友。":["我和他是认识了十年的老朋友。","我和他是認識了十年的老朋友。","We’ve been good friends for ten years."],
"佢係我好朋友。":["这位是我的好朋友。","這位是我的好朋友。","This is a good friend of mine."],
"我同伴侶一齊搬咗嚟香港。":["我和伴侣一起搬来了香港。","我和伴侶一起搬來了香港。","My partner and I moved to Hong Kong together."],
"伯父個大仔係我堂哥。":["伯父的大儿子是我堂哥。","伯父的大兒子是我堂哥。","My dad’s older brother’s eldest son is my older cousin."],
"舅父個仔大過我，我叫佢表哥。":["舅舅的儿子比我大，我叫他表哥。","舅舅的兒子比我大，我叫他表哥。","My mum’s brother has a son older than me, so I call him 表哥."],
"姨媽個女係我表姐。":["姨妈的女儿是我表姐。","姨媽的女兒是我表姐。","My mum’s sister’s daughter is my older cousin."],
"爸爸今晚返唔返嚟食飯呀？":["爸爸今晚回来吃饭吗？","爸爸今晚回來喫飯嗎？","Is Dad coming home for dinner?"],
"我約咗下晝睇牙醫。":["我约了下午看牙医。","我約了下午看牙醫。","I’ve got a dentist’s appointment this afternoon."],
"主任去咗開會。":["主任去开会了。","主任去開會了。","The head of the department is in a meeting."],
"我想搵個老板幫手。":["我想找老板帮忙。","我想找老闆幫忙。","I’d like to ask the owner for help."],
"老闆今日唔喺公司。":["老板今天不在公司。","老闆今天不在公司。","The boss isn’t in the office today."],
"唔該，我想同經理傾吓。":["麻烦你，我想跟经理谈谈。","麻煩你，我想跟經理談談。","Could I speak to the manager, please?"],
"呢位係新嚟嘅主管。":["这位是新来的主管。","這位是新來的主管。","This is the new supervisor."],
"我問過老細先答你。":["我先问问老板再答复你。","我先問問老闆再答覆你。","I’ll check with my boss before I get back to you."],
"嗰個女仔係我同學。":["那个女孩是我的同学。","那個女孩是我的同學。","That girl is in my class."],
"陳小姐，你好！":["陈小姐，你好！","陳小姐，你好！","Hello, Ms Chan!"],
"我女朋友好鍾意行山。":["我女朋友很喜欢爬山。","我女朋友很喜歡爬山。","My girlfriend loves hiking."],
"阿公，你食咗早餐未呀？":["外公，你吃过早餐了吗？","外公，你吃過早餐了嗎？","Grandpa, have you had breakfast yet?"],
"我成日陪爺爺飲早茶。":["我经常陪爷爷去喝早茶。","我經常陪爺爺去喝早茶。","I often go for dim sum with my grandad."],
"呢個位留畀導遊。":["这个座位留给导游。","這個座位留給導遊。","This seat is reserved for the tour guide."],
"我想搵律師睇吓份合約。":["我想找律师看看合同。","我想找律師看看合同。","I’d like a lawyer to look over the contract."],
"佢喺大學做講師。":["他在大学当讲师。","他在大學當講師。","He’s a university lecturer."],
"母親節你有咩節目呀？":["母亲节你有什么安排？","母親節你有什麼安排？","What are your plans for Mother’s Day?"],
"啲工人搬緊貨。":["工人们正在搬货。","工人們正在搬貨。","The workers are moving goods."],
"媽咪，我返嚟喇！":["妈妈，我回来了！","媽媽，我回來了！","Mum, I’m home!"],
"佢係我媽媽。":["这位是我的妈妈。","這位是我的媽媽。","This is my mom."],
"我阿媽煮飯好叻。":["我妈妈很会做饭。","我媽媽很會做飯。","My mum’s a great cook."],
"隔籬鄰居好好人。":["隔壁邻居人很好。","隔壁鄰居人很好。","My next-door neighbor is very kind."],
"有咩問題可以問職員。":["有问题可以问工作人员。","有問題可以問工作人員。","If you have any questions, ask a member of staff."],
"我哥哥係公務員。":["我哥哥是公务员。","我哥哥是公務員。","My older brother is a civil servant."],
"我大佬大我三年。":["我大哥比我大三岁。","我大哥比我大三歲。","My big brother is three years older than me."],
"畀乘客落咗車先啦。":["先让乘客下车吧。","先讓乘客下車吧。","Let the passengers get off first."],
"佢係攝影學會嘅社長。":["她是摄影社的社长。","她是攝影社的社長。","She’s the president of the photography club."],
"集團總裁聽日會嚟。":["集团总裁明天会来。","集團總裁明天會來。","The group’s president is coming tomorrow."],
"大家選咗佢做主席。":["大家选了她当主席。","大家選了她當主席。","They elected her chair."],
"有幾個記者想訪問你。":["有几位记者想采访你。","有幾位記者想採訪你。","A few reporters want to interview you."],
"先生，早晨！":["先生，早上好！","先生，早上好！","Good morning, sir!"],
"我想同老師講聲多謝。":["我想跟老师说声谢谢。","我想跟老師說聲謝謝。","I’d like to thank my teacher."],
"呢度好多遊客影相。":["这里有很多游客拍照。","這裡有很多遊客拍照。","Lots of tourists take photos here."],
"阿伯，呢個位畀你坐吖。":["伯伯，这个座位给您坐吧。","伯伯，這個座位給您坐吧。","Here, sir, please take my seat."],
"我阿叔住喺沙田。":["我叔叔住在沙田。","我叔叔住在沙田。","My uncle lives in Sha Tin."],
"我舅父係阿媽個細佬。":["我舅舅是我妈妈的弟弟。","我舅舅是我媽媽的弟弟。","My uncle is my mum’s younger brother."],
"間舖有三個伙記。":["店里有三名店员。","店裏有三名店員。","Three people work in the shop."],
"唔該幫我度吓血壓。":["麻烦帮我量一下血压。","麻煩幫我量一下血壓。","Could you take my blood pressure, please?"],
"太陽出嚟喇。":["太阳出来了。","太陽出來了。","The sun’s out."],
"今日嘅陽光好靚。":["今天的阳光真美。","今天的陽光真美。","The sunshine is lovely today."],
"今日天氣幾好。":["今天天气不错。","今天天氣不錯。","The weather is nice today."],
"天色開始暗喇，我哋返去啦。":["天色开始暗了，我们回去吧。","天色開始暗了，我們回去吧。","It’s getting dark. Let’s head back."],
"你今年有冇去睇花卉展覽呀？":["你今年去看花展了吗？","你今年去看花展了嗎？","Did you go to the flower show this year?"],
"張相影到花朵上面嘅水珠。":["照片拍到了花朵上的水珠。","照片拍到了花朵上的水珠。","The photo captures the water droplets on the flowers."],
"張枱上面擺咗一束鮮花。":["桌上放着一束鲜花。","桌上放着一束鮮花。","There’s a bouquet of fresh flowers on the table."],
"公園入面有好多蒲公英。":["公园里有很多蒲公英。","公園裏有很多蒲公英。","There are lots of dandelions in the park."],
"我阿媽種咗幾盆蘭花。":["我妈妈种了几盆兰花。","我媽媽種了幾盆蘭花。","My mum grows orchids in pots."],
"啲百合花好香。":["这些百合花很香。","這些百合花很香。","These lilies smell lovely."],
"呢度嘅鬱金香有好多隻色。":["这里的郁金香有很多种颜色。","這裏的鬱金香有很多種顏色。","The tulips here come in lots of colours."],
"佢送咗一枝玫瑰畀我。":["他送了我一枝玫瑰。","他送了我一枝玫瑰。","He gave me a rose."],
"棵樹好高。":["这棵树很高。","這棵樹很高。","That tree is very tall."],
"公園入面有好多樹木。":["公园里有很多树木。","公園裏有很多樹木。","There are lots of trees in the park."],
"有隻雀匿咗喺灌木叢入面。":["有只鸟躲进了灌木丛。","有隻鳥躲進了灌木叢。","A bird’s hiding in the bushes."],
"風吹到啲樹葉沙沙聲。":["风把树叶吹得沙沙响。","風把樹葉吹得沙沙響。","The leaves rustle in the wind."],
"去中環車費幾多呀？":["去中环的车费是多少？","去中環的車費是多少？","How much is the fare to Central?"],
"成人同小童嘅票價有咩分別呀？":["成人票和儿童票的价格有什么区别？","成人票和兒童票的價格有甚麼區別？","How do adult and child ticket prices differ?"],
"呢度收唔收信用卡？":["这里可以刷信用卡吗？","這裏可以刷信用卡嗎？","Do you take credit cards?"],
"可唔可以畀現金？":["可以付现金吗？","可以付現金嗎？","Can I pay in cash?"],
"唔使找錢喇。":["不用找钱了。","不用找錢了。","Keep the change."],
"車站東邊有間便利店。":["车站东边有家便利店。","車站東邊有家便利店。","There’s a convenience store east of the station."],
"你對今次嘅表現滿唔滿意呀？我就幾滿意喇。":["你对这次的表现满意吗？我挺满意的。","你對這次的表現滿意嗎？我挺滿意的。","Are you happy with how it went? I am."],
"佢尋晚發燒。":["他昨晚发烧了。","他昨晚發燒了。","They had a fever last night."],
"啲冰塊溶晒喇。":["冰块全化了。","冰塊全化了。","All the ice has melted."],
"我想加啲鹽。":["我想加点盐。","我想加點鹽。","I’d like to add some salt."],
"枱面有包餐巾紙。":["桌上有包餐巾纸。","桌上有包餐巾紙。","There’s a pack of paper napkins on the table."],
"唔該，畀條餐巾我。":["请给我一条餐巾。","請給我一條餐巾。","Could I have a napkin, please?"],
"唔該，我想要張紙巾。":["请给我一张纸巾。","請給我一張紙巾。","Could I have a tissue, please?"],
"我尋日去咗圖書館。":["我昨天去了图书馆。","我昨天去了圖書館。","I went to the library yesterday."],
"琴日落咗成日雨。":["昨天下了一整天雨。","昨天下了一整天雨。","It rained all day yesterday."],
"我噚日見到你阿哥。":["我昨天见到你哥哥了。","我昨天見到你哥哥了。","I saw your brother yesterday."],
"我哋星期日見啦。":["我们星期日见吧。","我們星期日見吧。","See you on Sunday."],
"逢星期二休息。":["每周二休息。","每週二休息。","Closed on Tuesdays."],
"星期三要交功課。":["星期三要交作业。","星期三要交作業。","The homework is due on Wednesday."],
"今日係咪禮拜三呀？":["今天是星期三吗？","今天是星期三嗎？","Is it Wednesday today?"],
"改到星期四得唔得呀？":["改到星期四行吗？","改到星期四行嗎？","Can we move it to Thursday?"],
"星期六使唔使返工呀？":["星期六要上班吗？","星期六要上班嗎？","Do you have to work on Saturday?"],
"禮拜六有咩節目呀？":["星期六有什么安排？","星期六有甚麼安排？","Any plans for Saturday?"],
"呢度夜晚好靜。":["这里晚上很安静。","這裡晚上很安靜。","It’s quiet here at night."],
"聽日見！":["明天见！","明天見！","See you tomorrow!"],
"我想要杯熱奶茶。":["我想要一杯热奶茶。","我想要一杯熱奶茶。","I’d like a hot milk tea."],
"我喺車站等你。":["我在车站等你。","我在車站等你。","I’ll wait for you at the station."],
"我朝早九點返工。":["我早上九点上班。","我早上九點上班。","I start work at nine in the morning."],
"放工一齊食飯啦。":["下班后一起吃饭吧。","下班後一起吃飯吧。","Let’s have dinner together after work."],
"下晝三點開會。":["下午三点开会。","下午三點開會。","The meeting is at three this afternoon."],
"今晚要加班。":["今晚需要加班。","今晚需要加班。","I have to work late tonight."],
"我哋以前係同學。":["我们以前是同学。","我們以前是同學。","We used to be classmates."],
"我聽日去睇醫生。":["我明天去看医生。","我明天去看醫生。","I’m seeing a doctor tomorrow."],
"醫院喺前面。":["医院就在前面。","醫院就在前面。","The hospital is just ahead."],
"我有啲頭痛。":["我有点头疼。","我有點頭疼。","I have a slight headache."],
"頭先有冇打雷？":["刚才打雷了吗？","剛才打雷了嗎？","Did it thunder just now?"],
"呢度望到大海。":["从这里可以看到大海。","從這裏可以看到大海。","You can see the sea from here."],
"我哋去飯堂食晏啦。":["我们去食堂吃午饭吧。","我們去食堂吃午飯吧。","Let’s have lunch at the canteen."],
"唔該，我要個兩餸飯。":["麻烦给我一份两菜饭。","麻煩給我一份兩菜飯。","Rice with two dishes, please."],
"叉燒飯，少飯唔該。":["一份叉烧饭，米饭少一点，谢谢。","一份叉燒飯，米飯少一點，謝謝。","Barbecued pork with rice, please. Just a little rice."],
"碗麵可唔可以加底呀？":["这碗面能加量吗？","這碗麪能加量嗎？","Can I get extra noodles in this bowl?"],
"魚蛋粉走蔥，唔該。":["鱼丸粉不要葱，谢谢。","魚丸粉不要葱，謝謝。","Fish ball noodles with no spring onions, please."],
"跟餐有咩飲品呀？":["套餐配什么饮料？","套餐配什麼飲料？","What drinks come with the set meal?"],
"餐具喺邊度攞呀？":["餐具在哪里拿？","餐具在哪裏拿？","Where can I pick up cutlery?"],
"叫到我個號碼喇，我去攞餐。":["叫到我的号码了，我去取餐。","叫到我的號碼了，我去取餐。","They’ve called my number. I’ll get my food."],
"唔好意思，呢度有冇人坐呀？":["请问这里有人坐吗？","請問這裏有人坐嗎？","Excuse me, is this seat taken?"],
"收餐盤嘅架喺門口。":["回收餐盘的架子在门口。","回收餐盤的架子在門口。","The tray return rack is by the door."],
"呢間課室喺幾樓呀？":["这间教室在几楼？","這間教室在幾樓？","What floor is this classroom on?"],
"個演講廳喺地下。":["讲堂在地面那层。","講堂在地面那層。","The lecture theatre is on the ground floor."],
"呢座教學樓有兩個入口。":["这栋教学楼有两个入口。","這棟教學樓有兩個入口。","This teaching block has two entrances."],
"過咗行人天橋就到喇。":["过了人行天桥就到了。","過了人行天橋就到了。","It’s just across the footbridge."],
"搭升降機上六樓啦。":["坐电梯上六楼吧。","坐電梯上六樓吧。","Take the lift to the sixth floor."],
"搭扶手電梯落去啦。":["坐自动扶梯下去吧。","坐自動扶梯下去吧。","Take the escalator down."],
"出門口轉左就見到。":["出门往左拐就能看见。","出門往左拐就能看見。","Turn left as you go out and you’ll see it."],
"沿住條走廊直行。":["沿着走廊一直往前走。","沿着走廊一直往前走。","Go straight down the corridor."],
"我好似行錯路喎。":["我好像走错路了。","我好像走錯路了。","I think I’ve gone the wrong way."],
"你喺門口等我吖。":["你在门口等我吧。","你在門口等我吧。","Wait for me at the entrance, please."],
"我哋不如分工做啦。":["我们不如分工做吧。","我們不如分工做吧。","Why don’t we split up the work?"],
"今次我同你同組。":["这次我和你在同一组。","這次我和你在同一組。","We’re in the same group this time."],
"我負責搵資料。":["我负责查找资料。","我負責查找資料。","I’ll handle the research."],
"聽日嘅小組會議幾點開始呀？":["明天的小组会议几点开始？","明天的小組會議幾點開始？","What time does tomorrow’s group meeting start?"],
"記得今晚交功課呀。":["记得今晚交作业。","記得今晚交作業。","Remember to hand in the assignment tonight."],
"份報告嘅死線係星期五。":["报告的截止日期是星期五。","報告的截止日期是星期五。","The report is due on Friday."],
"可唔可以留多啲時間改稿呀？":["能多留一些时间改稿吗？","能多留一些時間改稿嗎？","Could we leave more time for revisions?"],
"我今晚負責整簡報。":["今晚我负责做演示文稿。","今晚我負責做演示文稿。","I’ll put the slides together tonight."],
"我哋上台之前試講一次啦。":["我们上台前试讲一遍吧。","我們上台前試講一遍吧。","Let’s run through the presentation before we go on stage."],
"我哋夾時間見個面啦。":["我们找个大家都有空的时间见一面吧。","我們找個大家都有空的時間見一面吧。","Let’s find a time we can all meet."],
"我介紹個新同學畀你識。":["我介绍一位新同学给你认识。","我介紹一位新同學給你認識。","Let me introduce you to a new classmate."],
"唔好意思，點稱呼你呀？":["请问怎么称呼你？","請問怎麼稱呼你？","Sorry, what should I call you?"],
"你讀咩科㗎？":["你学什么专业？","你學什麼專業？","What are you studying?"],
"我讀緊工程。":["我正在学工程。","我正在學工程。","I’m studying engineering."],
"我係大學一年級學生。":["我是大一学生。","我是大一學生。","I’m a first-year university student."],
"原來我哋同班㗎！":["原来我们是同班同学！","原來我們是同班同學！","We’re in the same class after all!"],
"我同佢係同系嘅。":["我和他是同一个系的。","我和他是同一個系的。","We’re in the same department."],
"我坐你隔籬位得唔得呀？":["我可以坐你旁边吗？","我可以坐你旁邊嗎？","Can I sit next to you?"],
"不如交換電話號碼啦。":["我们互留个电话号码吧。","我們互留個電話號碼吧。","Shall we swap numbers?"],
"放假都要保持聯絡呀！":["放假也要保持联系啊！","放假也要保持聯繫啊！","Let’s stay in touch over the holidays!"],
"我同舍友一齊煮飯。":["我和室友一起做饭。","我和室友一起做飯。","My roommate and I cook together."],
"我今年住宿舍。":["我今年住宿舍。","我今年住宿舍。","I’m living in halls this year."],
"我唔記得帶房卡。":["我忘了带房卡。","我忘了帶房卡。","I forgot my key card."],
"用完共用廚房要執返好。":["用完公用厨房要收拾好。","用完公用廚房要收拾好。","Tidy up the shared kitchen after you use it."],
"洗衫房喺一樓。":["洗衣房在一楼。","洗衣房在一樓。","The laundry room is on the first floor."],
"部乾衣機仲用緊。":["这台烘干机还在使用中。","這台烘乾機還在使用中。","This dryer is still in use."],
"我哋輪流倒垃圾啦。":["我们轮流倒垃圾吧。","我們輪流倒垃圾吧。","Let’s take turns taking out the rubbish."],
"瞓之前記得熄燈。":["睡觉前记得关灯。","睡覺前記得關燈。","Remember to turn off the lights before bed."],
"可唔可以細聲啲呀？":["能小声一点吗？","能小聲一點嗎？","Could you keep it down a little?"],
"我間房部冷氣壞咗。":["我房间里的空调坏了。","我房間裏的空調壞了。","The air conditioner in my room is broken."],
"呢本書可唔可以續借呀？":["这本书能续借吗？","這本書能續借嗎？","Can I renew this book?"],
"我去圖書館還書。":["我去图书馆还书。","我去圖書館還書。","I’m going to the library to return a book."],
"我張借書證唔見咗。":["我的借书证找不到了。","我的借書證找不到了。","I’ve lost my library card."],
"放入還書箱就得㗎喇。":["放进还书箱就可以了。","放進還書箱就可以了。","Just drop it in the book return box."],
"自修室仲有冇位呀？":["自习室还有空位吗？","自習室還有空位嗎？","Are there any seats left in the study room?"],
"我哋訂咗間討論室。":["我们预约了一间讨论室。","我們預約了一間討論室。","We’ve booked a discussion room."],
"上網就查到館藏。":["上网就能查到馆藏资料。","上網就能查到館藏資料。","You can search the collection online."],
"部影印機冇紙喇。":["复印机没纸了。","複印機沒紙了。","The photocopier is out of paper."],
"呢本書逾期咗兩日。":["这本书逾期两天了。","這本書逾期兩天了。","This book is two days overdue."],
"一齊去圖書館溫書吖。":["一起去图书馆复习吧。","一起去圖書館複習吧。","Let’s go to the library to revise together."],
"我想入會呀。":["我想加入社团。","我想加入社團。","I’d like to join the society."],
"攝影學會仲有冇招收新會員呀？":["摄影社还招新会员吗？","攝影社還招新會員嗎？","Is the photography society still taking new members?"],
"你會唔會去迎新營呀？":["你会参加迎新营吗？","你會參加迎新營嗎？","Are you going to orientation camp?"],
"報名表喺邊度填呀？":["在哪里填报名表？","在哪裏填報名表？","Where can I fill in the sign-up form?"],
"幾時要交會費呀？":["什么时候要交会费？","什麼時候要交會費？","When do I need to pay the membership fee?"],
"我報咗名去試堂。":["我报名去试听了。","我報名去試聽了。","I’ve signed up for a trial class."],
"今晚去球場練波。":["今晚去球场练球。","今晚去球場練球。","We’re heading to the court for practice tonight."],
"我哋逢星期四排戲。":["我们每周四排戏。","我們每週四排戲。","We rehearse the play every Thursday."],
"我想幫手搞活動。":["我想帮忙组织活动。","我想幫忙組織活動。","I’d like to help organise events."],
"名額有限，想去就早啲報名啦。":["名额有限，想去就早点报名吧。","名額有限，想去就早點報名吧。","Places are limited, so sign up early if you’d like to go."],
"我聽朝去見工。":["我明天早上去面试。","我明天早上去面試。","I have a job interview tomorrow morning."],
"我搵緊暑期實習。":["我正在找暑期实习。","我正在找暑期實習。","I’m looking for a summer internship."],
"封求職信寫好未呀？":["求职信写好了吗？","求職信寫好了嗎？","Have you finished your cover letter?"],
"我帶咗份履歷表嚟。":["我带了一份简历来。","我帶了一份簡歷來。","I’ve brought a copy of my CV."],
"可唔可以做個簡單嘅自我介紹呀？":["可以简单介绍一下自己吗？","可以簡單介紹一下自己嗎？","Could you introduce yourself briefly?"],
"你有冇相關嘅工作經驗呀？":["你有相关工作经验吗？","你有相關工作經驗嗎？","Do you have any relevant work experience?"],
"星期五我可以返全日。":["星期五我可以上一整天班。","星期五我可以上一整天班。","I can work a full day on Friday."],
"你最快幾時可以到職呀？":["你最早什么时候可以到岗？","你最早什麼時候可以到崗？","How soon could you start?"],
"幾時會通知我面試結果呀？":["什么时候会告诉我面试结果？","什麼時候會告訴我面試結果？","When will I hear back about the interview?"],
"佢叫我返去等通知。":["对方让我回去等通知。","對方讓我回去等通知。","They asked me to wait to hear back."],
"我想約時間睇醫生。":["我想预约看医生。","我想預約看醫生。","I’d like to make a doctor’s appointment."],
"我想睇校醫。":["我想找校医看病。","我想找校醫看病。","I’d like to see the campus doctor."],
"校園診所幾點開門呀？":["校内诊所几点开门？","校內診所幾點開門？","When does the campus clinic open?"],
"唔該，喺邊度排隊登記呀？":["请问在哪里排队登记？","請問在哪裏排隊登記？","Excuse me, where do I queue to register?"],
"我尋晚開始喉嚨痛。":["我从昨晚开始嗓子疼。","我從昨晚開始嗓子疼。","I’ve had a sore throat since last night."],
"我呢兩日成日流鼻水。":["这两天我老是流鼻涕。","這兩天我老是流鼻涕。","My nose has been running a lot these past two days."],
"姑娘啱啱幫我探熱。":["护士刚帮我量了体温。","護士剛幫我量了體温。","The nurse just took my temperature."],
"你有冇藥物敏感呀？":["你对什么药物过敏吗？","你對什麼藥物過敏嗎？","Are you allergic to any medicines?"],
"睇完醫生去邊度攞藥呀？":["看完医生去哪里取药？","看完醫生去哪裏取藥？","Where do I collect my medicine after the appointment?"],
"醫生開咗張病假紙畀我。":["医生给我开了病假证明。","醫生給我開了病假證明。","The doctor gave me a sick note."],
"你今晚得唔得閒呀？":["你今晚有空吗？","你今晚有空嗎？","Are you free tonight?"],
"不如約埋阿欣啦。":["不如也叫上阿欣吧。","不如也叫上阿欣吧。","Let’s invite Yan along too."],
"放學之後一齊去食嘢吖。":["放学后一起去吃东西吧。","放學後一起去吃東西吧。","Let’s grab a bite after class."],
"我哋喺邊度等呀？":["我们在哪儿碰头？","我們在哪兒碰頭？","Where shall we meet?"],
"你哋去行山就預埋我呀！":["你们去爬山就算我一个！","你們去爬山就算我一個！","Count me in if you’re going hiking!"],
"我會遲少少到。":["我会晚一点到。","我會晚一點到。","I’ll be there a little later."],
"今晚唔得，改日先啦。":["今晚不行，改天吧。","今晚不行，改天吧。","I can’t tonight. Let’s do it another day."],
"我哋夾錢買蛋糕啦。":["我们一起凑钱买蛋糕吧。","我們一起湊錢買蛋糕吧。","Let’s chip in for a cake."],
"今餐我請客！":["这顿我请！","這頓我請！","This meal’s on me!"],
"今日好開心，下次見啦！":["今天很开心，下次见！","今天很開心，下次見！","I had a great time today. See you next time!"]}
