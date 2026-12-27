'use strict'
// Settings labels and explanations are plain text in the current UI language.
globalThis.settingsCopy=(()=>{
 const columns={cn:0,tw:1,en:2,kk:3,fil:4,ko:5,ru:6}
 const copy={
  sub:['按你喜欢的方式，慢慢来。','按你喜歡的方式，慢慢來。','Make it yours. Go at your own pace.','Өзіңе ыңғайлы қарқынмен, асықпай үйрен.','Dahan-dahan lang, sa paraang gusto mo.','내가 좋아하는 방식으로, 천천히 해 봐요.','Настройте всё под себя и занимайтесь в своём темпе.'],
  prefs:['学习偏好','學習偏好','Learning preferences','Оқу баптаулары','Mga kagustuhan sa pag-aaral','학습 환경','Настройки занятий'],
  sounds:['答题音效','答題音效','Answer sounds','Жауап дыбыстары','Tunog sa pagsagot','정답·오답 효과음','Звуки ответов'],
  soundHint:['答对、答错时播放轻提示音。','答對、答錯時播放輕提示音。','Hear a soft sound for right and wrong answers.','Дұрыс не қате жауап бергенде бәсең дыбыс естіледі.','May mahinang tunog kapag tama o mali ang sagot.','정답과 오답에 따라 짧고 부드러운 소리가 나요.','Тихий звук подскажет, верно ли вы ответили.'],
  on:['开','開','On','Қосулы','Bukas','켬','Вкл.'],
  off:['关','關','Off','Өшірулі','Patay','끔','Выкл.'],
  pace:['每日练词量','每日練詞量','Daily word goal','Күндік сөз мақсаты','Target na salita bawat araw','하루 단어 목표','Слов в день'],
  goal20:['轻松 · 每天 {0} 词','輕鬆 · 每天 {0} 詞','Easy · {0} words a day','Жеңіл · күніне {0} сөз','Magaan · {0} salita bawat araw','가볍게 · 하루 {0}단어','Легко · {0} слов в день'],
  goal30:['日常 · 每天 {0} 词','日常 · 每天 {0} 詞','Steady · {0} words a day','Бірқалыпты · күніне {0} сөз','Regular · {0} salita bawat araw','꾸준히 · 하루 {0}단어','Ровный темп · {0} слов в день'],
  goal50:['进阶 · 每天 {0} 词','進階 · 每天 {0} 詞','Step up · {0} words a day','Жедел · күніне {0} сөз','Mas mabilis · {0} salita bawat araw','한 단계 더 · 하루 {0}단어','Быстрее · {0} слов в день'],
  goal80:['冲刺 · 每天 {0} 词','衝刺 · 每天 {0} 詞','Sprint · {0} words a day','Серпін · күніне {0} сөз','Paspasan · {0} salita bawat araw','집중 · 하루 {0}단어','Спринт · {0} слов в день'],
  goal100:['硬核 · 每天 {0} 词','硬核 · 每天 {0} 詞','Intensive · {0} words a day','Қарқынды · күніне {0} сөз','Matindi · {0} salita bawat araw','도전 · 하루 {0}단어','Интенсивно · {0} слов в день'],
  recommended:['（推荐）','（推薦）',' (Recommended)',' (Ұсынылады)',' (Inirerekomenda)',' (추천)',' (Рекомендуем)'],
  aim20:['先养成习惯','先養成習慣','Build a habit','Әдет қалыптастыр','Masanay muna','습관부터 길러요','Начните с привычки'],
  aim30:['稳步积累','穩步累積','Build your vocabulary steadily','Сөз қорыңды біртіндеп молайт','Unti-unting dagdagan ang bokabularyo','차근차근 쌓아 가요','Пополняйте словарь постепенно'],
  aim50:['加快进步','加快進步','Pick up the pace','Қарқыныңды арттыр','Bilisan ang pag-usad','속도를 높여 봐요','Ускорьте темп'],
  aim80:['集中冲刺','集中衝刺','Focus on a short sprint','Бар назарыңды шоғырландыр','Magpokus at humataw','한 번에 집중해요','Сосредоточьтесь на практике'],
  aim100:['高强度挑战','高強度挑戰','Take on a bigger challenge','Өзіңді сынап көр','Subukan ang mas malaking hamon','더 큰 도전에 나서요','Проверьте свои силы'],
  paceHint:['当天练过的不同词条达到目标就点亮日历。答错、复习也计入，量力而行，不必每天完成。','當天練過的不同詞條達到目標就點亮日曆。答錯、複習也計入，量力而行，不必每天完成。','Reach your goal to mark the calendar. Each word counts once a day, including reviews and wrong answers. Go at your own pace. There’s no need to hit your goal every day.','Күндік мақсатқа жеткенде күнтізбеге белгі қойылады. Қайталаған не қате жауап берген сөз де күніне бір рет есептеледі. Өзіңе ыңғайлы қарқынды таңда. Күн сайын мақсатқа жету міндетті емес.','Mamarkahan ang kalendaryo kapag naabot mo ang target. Minsan lang bibilangin ang bawat salita sa isang araw, kahit inulit mo o mali ang sagot mo. Ayon lang sa kaya mo. Hindi kailangang maabot ang target araw-araw.','목표를 채우면 달력에 출석 표시가 생겨요. 복습한 단어나 틀린 단어도 하루에 한 번씩 세요. 무리하지 마세요. 매일 목표를 채우지 않아도 괜찮아요.','Достигнете цели — в календаре появится отметка. Каждое слово идёт в зачёт раз в день, даже при повторении или ошибке. Занимайтесь по силам. Достигать цели каждый день необязательно.'],
  paceNote:['今天起生效，已得的打卡都会保留。','今天起生效，已得的打卡都會保留。','Changes apply today. You keep every check-in you’ve earned.','Жаңа мақсат бүгіннен бастап қолданылады. Барлық белгілер сақталады.','Simula ngayon ang bagong target. Mananatili ang lahat ng check-in mo.','새 목표는 오늘부터 적용돼요. 이미 받은 출석 표시는 유지돼요.','Новая цель действует с сегодняшнего дня. Все полученные отметки сохранятся.'],
  look:['外观','外觀','Appearance','Көрініс','Hitsura','화면 설정','Оформление'],
  light:['浅色','淺色','Light','Ашық','Maliwanag','라이트','Светлая'],
  dark:['深色','深色','Dark','Қараңғы','Madilim','다크','Тёмная'],
  data:['数据与备份','資料與備份','Data and backups','Деректер мен сақтық көшірме','Data at backup','데이터 및 백업','Данные и резервные копии'],
  local:['学习记录和积分保存在这个浏览器。换设备时，先导出记录，再到新设备导入。','學習紀錄和積分儲存在這個瀏覽器。換裝置時，先匯出紀錄，再到新裝置匯入。','Your history and points stay in this browser. To switch devices, export your records here and import them on the new device.','Оқу тарихы мен ұпайлар осы браузерде сақталады. Құрылғы ауыстырсаң, алдымен жазбаларды осында файлға сақтап, жаңа құрылғыға жүкте.','Sa browser na ito naka-save ang mga tala at puntos mo. Kung lilipat ka ng device, i-export muna ang mga tala rito at i-import sa bagong device.','학습 기록과 포인트는 이 브라우저에 저장돼요. 기기를 바꿀 때는 여기서 기록을 내보낸 뒤 새 기기에서 가져오세요.','История занятий и баллы хранятся в этом браузере. При смене устройства экспортируйте записи здесь и импортируйте их на новом устройстве.'],
  export:['导出记录','匯出紀錄','Export records','Файлға сақтау','I-export ang mga tala','기록 내보내기','Экспорт записей'],
  import:['导入记录','匯入紀錄','Import records','Файлдан жүктеу','I-import ang mga tala','기록 가져오기','Импорт записей'],
  info:['导入说明','匯入說明','How imports work','Жүктеу туралы','Paano mag-import','가져오기 안내','Как работает импорт'],
  infoText:['支持 CantoGo 备份和旧版 daily.json。答题历史、收藏、已掌握和看过的词会合并，保留已有记录与当前进度。','支援 CantoGo 備份和舊版 daily.json。答題紀錄、收藏、已掌握和看過的詞會合併，保留原有紀錄與目前進度。','Choose a CantoGo backup or an older daily.json file. We merge your answers, favourites, mastered words and words you’ve seen. Your existing records and current place are preserved.','CantoGo сақтық көшірмесін немесе бұрынғы daily.json файлын таңда. Жауаптар, таңдаулылар, меңгерген және көрген сөздер біріктіріледі. Бұрынғы жазбалар мен тоқтаған жерің сақталады.','Puwede ang CantoGo backup o lumang daily.json. Pagsasamahin ang mga sagot, paborito, at mga salitang kabisado mo o nakita mo na. Mananatili ang mga tala at kung saan ka huminto.','CantoGo 백업이나 이전 버전의 daily.json 파일을 사용할 수 있어요. 답변 기록, 즐겨찾기, 익힌 단어와 본 단어를 합쳐요. 기존 기록과 이어서 할 위치는 유지돼요.','Подойдёт резервная копия CantoGo или старый файл daily.json. История ответов, избранное, освоенные и просмотренные слова объединятся. Текущие записи и место, где вы остановились, сохранятся.'],
  restoreGoals:['新设备还可恢复打卡目标和有效补卡。已有目标优先保留。','新裝置還可還原打卡目標和有效補卡。優先保留現有目標。','You can also restore goals and valid make-up days on a new device. Any goals already set there take priority.','Жаңа құрылғыда күндік мақсаттар мен жарамды толықтырылған күндерді де қалпына келтіре аласың. Бұрын орнатылған мақсаттар сақталады.','Maaari ring maibalik sa bagong device ang mga target at mga wastong binawing araw. Uunahin ang mga target na nakatakda na roon.','새 기기에서는 출석 목표와 유효한 보충 출석 기록도 복원할 수 있어요. 이미 설정한 목표가 우선이에요.','На новом устройстве также можно восстановить цели и действительные отметки за пропущенные дни. Уже заданные цели имеют приоритет.'],
  restart:['重新开始','重新開始','Start over','Қайта бастау','Magsimulang muli','다시 시작','Начать заново'],
  resetHint:['清空学习进度、积分和打卡，重置每日练词量。保留词库、收藏、语言、外观和音效。','清空學習進度、積分和打卡，重設每日練詞量。保留詞庫、收藏、語言、外觀和音效。','Clear progress, points and check-ins, and reset your daily word goal. Your library, favourites, language, appearance and sound settings stay.','Оқу барысы, ұпайлар мен күнтізбедегі белгілер өшеді. Күндік сөз мақсаты бастапқы күйге оралады. Сөздік, таңдаулылар, тіл, көрініс пен дыбыс баптаулары сақталады.','Mabubura ang pag-unlad, puntos at mga check-in. Babalik sa dati ang target. Mananatili ang mga salita, paborito, wika, hitsura at tunog.','학습 진도, 포인트, 출석 기록을 지우고 하루 단어 목표을 초기화해요. 단어장, 즐겨찾기, 언어, 화면, 효과음 설정은 유지돼요.','Сбросятся прогресс, баллы, отметки в календаре и дневная цель. Словарь, избранное, язык, оформление и настройки звука сохранятся.'],
  reset:['重置进度','重設進度','Reset progress','Барысты өшіру','I-reset ang progreso','진도 초기화','Сбросить прогресс'],
  confirm:['重新开始吗？','重新開始嗎？','Start over?','Қайта бастайсың ба?','Magsimulang muli?','다시 시작할까요?','Начать заново?'],
  warning:['将清空这个浏览器里的答题记录、学习进度、掌握标记、打卡和积分，重置每日练词量。保留词库、收藏、语言、外观和音效。此操作无法撤销。','將清空這個瀏覽器裏的答題紀錄、學習進度、掌握標記、打卡和積分，重設每日練詞量。保留詞庫、收藏、語言、外觀和音效。此操作無法復原。','This clears your answers, progress, mastery marks, check-ins and points in this browser. Your daily word goal will reset. Your library, favourites, language, appearance and sound settings stay. This can’t be undone.','Осы браузердегі жауаптар, оқу барысы, меңгеру белгілері, күнтізбе белгілері мен ұпайлар өшеді. Күндік сөз мақсаты бастапқы күйге оралады. Сөздік, таңдаулылар, тіл, көрініс пен дыбыс баптаулары сақталады. Бұл әрекетті кері қайтару мүмкін емес.','Mabubura sa browser na ito ang mga sagot, progreso, marka sa mga salitang kabisado mo, mga check-in at puntos. Mare-reset ang target mo. Mananatili ang mga salita, paborito, wika, hitsura at tunog. Hindi ito mababawi.','이 브라우저의 답변 기록, 학습 진도, 단어 습득 표시, 출석 기록과 포인트가 삭제되고 하루 단어 목표가 초기화돼요. 단어장, 즐겨찾기, 언어, 화면, 효과음 설정은 유지돼요. 이 작업은 되돌릴 수 없어요.','В этом браузере удалятся ответы, прогресс, отметки об освоении слов, дни занятий и баллы. Дневная цель сбросится. Словарь, избранное, язык, оформление и настройки звука сохранятся. Отменить это действие нельзя.'],
 }
 return (key,...parts)=>{
  const locale=typeof uiLocale==='undefined'?'en':uiLocale
  const text=copy[key]?.[columns[locale]]??copy[key]?.[2]??key
  return text.replace(/\{(\d+)\}/g,(_,i)=>String(parts[i]))
 }
})()

;
'use strict'
// Share labels with any compact picker. Values must stay in sync with the calendar.
function dailyGoalLabels(){
 const {goalOptions,defaultGoal}=LessonDomain
 return Object.fromEntries(goalOptions.map(n=>[n,
  settingsCopy('goal'+n,n)+(n===defaultGoal?settingsCopy('recommended'):'')
 ]))
}
// Settings are a projection of the same local controls and stored preferences.
function preferencesView(){
 const t=settingsCopy
 const paths={
  sliders:'M4 7h4m4 0h8M4 17h9m4 0h3M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  speaker:'M4 9h3l5-4v14l-5-4H4ZM16 9q3 3 0 6m3-9q6 6 0 12',
  sprout:'M5 21h14M12 21v-7Q12 4 21 4q0 9-9 9Zm0 4Q3 17 3 9q8 0 9 8Z',
  look:'M12 3a9 9 0 1 0 0 18 2 2 0 0 0 2-2c0-1.4-1.6-2.4-.2-3.8C15.5 13.5 21 16.4 21 11a9 9 0 0 0-9-8ZM7 11h.2M10 7.5h.2M15.5 8h.2',
  light:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5M7 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0',
  dark:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  box:'M3 4h18v5H3zm2 5v11h14V9m-9 4h4',
  shield:'M12 3c3.3 1.6 6 2.4 8 3v5q0 7-8 10-8-3-8-10V6q3-.9 8-3ZM8.8 11.6l2.1 2.2 4.6-4.5',
  export:'M12 3v12m-5-5 5 5 5-5M4 15v3q0 2 2 2h12q2 0 2-2v-3',
  import:'M12 15V3M7 8l5-5 5 5M4 15v3q0 2 2 2h12q2 0 2-2v-3',
  reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7'
 }
 const sym=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
 const section=(key,symbol,panel)=>`<section class="pref-section" aria-labelledby="pref-${key}"><h2 id="pref-${key}">${sym(symbol)}${t(key)}</h2>${panel}</section>`
 const choice=style=>{
  const selected=(style==='dark')===dark
  return `<button type="button" data-a="setMode" data-id="${style}" class="preview-mode is-${style}" role="radio" aria-checked="${selected}" tabindex="${selected?0:-1}">
   <span class="mode-sample" aria-hidden="true"><i></i><i></i><i></i></span>
   <span class="mode-label">${sym(style)}${t(style)}</span>
   <span class="mode-check" aria-hidden="true">${menuIcon('check')}</span>
  </button>`
 }
 const goal=LocalLesson.calendar().goal
 const sound=answerTap.enabled
 const prefs=`<div class="pref-panel">
  <div class="pref-row">${sym('speaker')}<div class="pref-copy"><h3 id="tap-title">${t('sounds')}</h3><p id="tap-help">${t('soundHint')}</p></div>
  <button type="button" role="switch" class="sound-toggle" data-a="toggleTap" aria-checked="${sound}" aria-labelledby="tap-title" aria-describedby="tap-help"><span aria-hidden="true">${t(sound?'on':'off')}</span><i aria-hidden="true"></i></button></div>
  <div class="pref-row pref-goal">${sym('sprout')}<div class="pref-copy">
   <div class="pref-goal-title"><h3>${t('pace')}</h3><span aria-live="polite">${t('aim'+goal)}</span></div>
   <p>${t('paceHint')}</p><p class="pref-goal-note">${t('paceNote')}</p></div>
  ${optionMenu(t('pace'),'localGoal',dailyGoalLabels(),String(goal))}</div>
 </div>`
 const modes=`<div class="pref-panel pref-themes" role="radiogroup" aria-labelledby="pref-look">${choice('light')}${choice('dark')}</div>`
 const data=`<div class="pref-panel pref-data">
   <div class="pref-storage">${sym('shield')}<p>${t('local')}</p></div>
   <div class="pref-files">${btn('localExport',sym('export')+t('export'))}${btn('localImport',sym('import')+t('import'))}
    <input hidden id="localFile" type="file" accept=".json,application/json"></div>
   <details class="pref-info"><summary>${t('info')}${menuIcon('down')}</summary><p>${t('infoText')}</p><p>${t('restoreGoals')}</p></details>
   <div class="pref-row pref-reset"><div class="pref-copy"><h3>${t('restart')}</h3><p>${t('resetHint')}</p></div>
    ${btn('resetLearning',sym('reset')+t('reset'),'','restart-action')}</div>
 </div>`
 return `<div class="nav-view cg-settings"><h1>${title('settings')}</h1><p class="pref-intro">${t('sub')}</p>
  ${section('prefs','sliders',prefs)}${section('look','look',modes)}${section('data','box',data)}${voiceSettings()}
 </div>`
}
function applyMode(id){
 if(!['light','dark'].includes(id))return
 const details=main.querySelector('.pref-info')?.open
 try{localStorage.theme=id}catch{return say(saveProblem())}
 dark=id==='dark'
 draw()
 if(details)main.querySelector('.pref-info').open=true
 main.querySelector('.preview-mode[aria-checked="true"]')?.focus({preventScroll:true})
}
function modeKey(e){
 if(!e.target.closest?.('.preview-mode'))return false
 const arrow=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)
 if(!arrow&&!['Home','End'].includes(e.key))return false
 e.preventDefault()
 if(!pending)applyMode((arrow?!dark:e.key==='End')?'dark':'light')
 return true
}

;
window.CantoFilmLines=[{"id":"cg-film-sintel-008","cantonese":"我搵緊一個人。","jyutping":"ngo5 wan2 gan2 jat1 go3 jan4","zhHans":"我正在找一个人。","zhHant":"我正在找一個人。","en":"I'm searching for someone.","translations":{"kk":"Мен біреуді іздеп жүрмін.","fil":"May hinahanap akong tao.","ko":"누군가를 찾고 있어요.","ru":"Я кое-кого ищу."},"reviewStatus":"questionable","provenance":[{"type":"open-license","title":"Sintel (2010)","creator":"© copyright Blender Foundation | www.sintel.org","url":"https://durian.blender.org/wp-content/content/subtitles/sintel_en.srt","cue":8,"start":"00:02:15,000","end":"00:02:17,500","sha256":"4ed7e1f1bc5ff69fe33606960e4c048ba6766237bf33b132fef76e1a92cb64b2","license":"CC-BY-3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rightsUrl":"https://durian.blender.org/sharing/","collectedAt":"2026-12-27","aiAssisted":true,"changes":"CantoGo · selected English subtitles, joined line breaks, adapted into Cantonese and added Jyutping and learner translations. No film audio or imagery."}]},{"id":"cg-film-sintel-012","cantonese":"由細到大，我都係自己一個。","jyutping":"jau4 sai3 dou3 daai6 ngo5 dou1 hai6 zi6 gei2 jat1 go3","zhHans":"从我记事起，我就一直是一个人。","zhHant":"從我記事起，我就一直是一個人。","en":"I've been alone for as long as I can remember.","translations":{"kk":"Ес білгелі жалғызбын.","fil":"Bata pa lang ako, mag-isa na ako.","ko":"기억이 닿는 한 늘 혼자였어요.","ru":"Сколько себя помню, я всегда была одна."},"reviewStatus":"questionable","provenance":[{"type":"open-license","title":"Sintel (2010)","creator":"© copyright Blender Foundation | www.sintel.org","url":"https://durian.blender.org/wp-content/content/subtitles/sintel_en.srt","cue":12,"start":"00:02:32,950","end":"00:02:35,870","sha256":"4ed7e1f1bc5ff69fe33606960e4c048ba6766237bf33b132fef76e1a92cb64b2","license":"CC-BY-3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rightsUrl":"https://durian.blender.org/sharing/","collectedAt":"2026-12-27","aiAssisted":true,"changes":"CantoGo · selected English subtitles, joined line breaks, adapted into Cantonese and added Jyutping and learner translations. No film audio or imagery."}]},{"id":"cg-film-sintel-014","cantonese":"喂，坐定定啦。","jyutping":"wai3 co5 ding6 ding6 laa1","zhHans":"哎，坐好，别动。","zhHant":"哎，坐好，別動。","en":"Hey, sit still.","translations":{"kk":"Әй, тыныш отыршы.","fil":"Uy, umupo ka nang tahimik.","ko":"얘, 가만히 앉아 있어.","ru":"Эй, сиди смирно."},"reviewStatus":"questionable","provenance":[{"type":"open-license","title":"Sintel (2010)","creator":"© copyright Blender Foundation | www.sintel.org","url":"https://durian.blender.org/wp-content/content/subtitles/sintel_en.srt","cue":14,"start":"00:03:30,750","end":"00:03:33,500","sha256":"4ed7e1f1bc5ff69fe33606960e4c048ba6766237bf33b132fef76e1a92cb64b2","license":"CC-BY-3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rightsUrl":"https://durian.blender.org/sharing/","collectedAt":"2026-12-27","aiAssisted":true,"changes":"CantoGo · selected English subtitles, joined line breaks, adapted into Cantonese and added Jyutping and learner translations. No film audio or imagery."}]},{"id":"cg-film-sintel-023","cantonese":"其實你比自己想像中更近。","jyutping":"kei4 sat6 nei5 bei2 zi6 gei2 soeng2 zoeng6 zung1 gang3 gan6","zhHans":"其实你比自己想象的更近。","zhHant":"其實你比自己想像的更近。","en":"You are closer than you know.","translations":{"kk":"Сен өзің ойлағаннан да жақынсың.","fil":"Mas malapit ka na kaysa sa akala mo.","ko":"네가 생각하는 것보다 더 가까이 와 있어.","ru":"Ты ближе, чем думаешь."},"reviewStatus":"questionable","provenance":[{"type":"open-license","title":"Sintel (2010)","creator":"© copyright Blender Foundation | www.sintel.org","url":"https://durian.blender.org/wp-content/content/subtitles/sintel_en.srt","cue":23,"start":"00:07:40,850","end":"00:07:44,000","sha256":"4ed7e1f1bc5ff69fe33606960e4c048ba6766237bf33b132fef76e1a92cb64b2","license":"CC-BY-3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rightsUrl":"https://durian.blender.org/sharing/","collectedAt":"2026-12-27","aiAssisted":true,"changes":"CantoGo · selected English subtitles, joined line breaks, adapted into Cantonese and added Jyutping and learner translations. No film audio or imagery."}]}]
;
// Optional, unscored readings. Native modal handles Escape and background inertness.
;(() => {
 const lines=window.CantoFilmLines
 if(!lines?.length)return
 const copy={
  cn:['电影金句','粤语教学改译 · AI 辅助，待母语者复核','关闭','英文字幕与许可'],
  tw:['電影金句','粵語教學改譯 · AI 輔助，待母語者覆核','關閉','英文字幕與授權'],
  en:['Movie lines','AI-assisted Cantonese adaptations for learners. Native review pending.','Close','English subtitles and licence'],
  kk:['Кинодан үзінділер','Кантон тіліне оқыту үшін ЖИ көмегімен бейімделген. Ана тілінде сөйлейтін маман әлі тексерген жоқ.','Жабу','Ағылшынша субтитрлер мен лицензия'],
  fil:['Mga linya sa pelikula','Halaw sa Ingles para sa pag-aaral ng Cantonese gamit ang AI. Hindi pa nasusuri ng katutubong tagapagsalita.','Isara','Mga subtitle sa Ingles at lisensya'],
  ko:['영화 속 명대사','AI의 도움으로 광둥어 학습용으로 옮겼어요. 원어민 검토 전입니다.','닫기','영어 자막 및 라이선스'],
  ru:['Фразы из кино','Учебная адаптация на кантонском с помощью ИИ. Проверка носителем языка ещё не проведена.','Закрыть','Английские субтитры и лицензия']
 }
 const add=(parent,tag,text,lang)=>{
  const el=document.createElement(tag)
  if(text)el.textContent=text
  if(lang)el.lang=lang
  parent.append(el)
  return el
 }
 function open(locale){
  if(document.querySelector('dialog[open]'))return
  const opener=document.querySelector('[data-a="film"]')
  const [title,notice,close,credit]=copy[locale]
  const source=lines[0].provenance[0]
  const box=document.createElement('dialog')
  box.className='cg-film'
  box.setAttribute('aria-labelledby','cg-film-title')
  box.setAttribute('aria-describedby','cg-film-note')
  const top=add(box,'div')
  add(top,'h2',title+' · '+source.title).id='cg-film-title'
  const done=add(top,'button','×')
  done.type='button'
  done.setAttribute('aria-label',close)
  done.onclick=()=>box.close()
  const body=add(box,'section')
  body.tabIndex=0
  body.setAttribute('aria-labelledby','cg-film-title')
  add(body,'p',notice).id='cg-film-note'

  const spoken=[{"cg-film-sintel-008":"assets/148766e504042104.wav","cg-film-sintel-012":"assets/6a02043d695ec8d1.wav"},{"cg-film-sintel-008":"assets/e31e96de91920a5c.wav","cg-film-sintel-012":"assets/e0d3d64732c9d6d0.wav"},{"cg-film-sintel-008":"assets/1ed1259a2d98757e.wav","cg-film-sintel-012":"assets/b6fc25df86694bd7.wav"},{"cg-film-sintel-008":"assets/91aa337652db2065.wav","cg-film-sintel-012":"assets/e891e68ee21d6e35.wav"},{"cg-film-sintel-008":"assets/80a05b2f3c5300ef.wav","cg-film-sintel-012":"assets/385322810f20cb2d.wav"}]
  const lang={
   cn:['合成试听 · 待审','正常语速','慢速','暂停','暂时无法播放','女','男'],
   tw:['合成試聽 · 待審','正常語速','慢速','暫停','暫時無法播放','女','男'],
   en:['Synthetic preview · unreviewed','Normal','Slow','Pause','Audio unavailable','F','M'],
   kk:['Жасанды дауыс · тексерілмеген','Қалыпты','Баяу','Кідірту','Дыбыс қолжетімсіз','Әйел','Ер'],
   ru:['Синтез речи · без проверки','Обычно','Медленно','Пауза','Звук недоступен','Ж','М'],
   ko:['합성 음성 · 검토 전','보통','느리게','일시 정지','재생할 수 없어요','여','남'],
   fil:['Sintetikong boses · susuriin pa','Normal','Mabagal','I-pause','Walang audio','Babae','Lalaki']
  }[locale]
  const label=add(body,'label',lang[0]+' ')
  const select=add(label,'select')
  select.className='demo-voice'
  for(const [k,name] of ['晴和','清朗','沉稳','明亮','温柔'].entries())
    add(select,'option',name+' · '+lang[k===1||k===2?6:5]).value=String(k)
  const status=add(body,'small','')
  status.setAttribute('role','status')
  let clip,trigger
  const stopDemo=()=>{
   if(clip){clip.pause();clip.removeAttribute('src');clip.load();clip=null}
   if(trigger){trigger.textContent=trigger.dataset.label;trigger.removeAttribute('aria-busy');trigger=null}
  }
  select.onchange=stopDemo
  const hide=()=>{if(document.hidden)stopDemo()}
  document.addEventListener('visibilitychange',hide)
  window.addEventListener('pagehide',stopDemo)
  box.addEventListener('close',()=>{stopDemo();window.removeEventListener('pagehide',stopDemo);document.removeEventListener('visibilitychange',hide)},{once:true})
  const controls=(part,id)=>{
   if(!spoken[0][id])return
   for(const [rate,txt] of [[1,lang[1]],[0.78,lang[2]]]){
    const b=add(part,'button',txt);b.type='button';b.dataset.label=txt;b.className='demo-rate'
    b.onclick=async()=>{
     status.textContent=''
     if(clip&&trigger===b){if(!clip.paused){clip.pause();b.textContent=txt;return}}
     else{stopDemo();clip=new Audio(spoken[select.selectedIndex][id]);trigger=b}
     const player=clip
     const failed=()=>{if(clip===player){stopDemo();status.textContent=lang[4]}}
     player.preservesPitch=true;player.playbackRate=rate
     player.onended=()=>{if(player===clip)stopDemo()}
     player.onerror=failed
     b.setAttribute('aria-busy','true')
     try{await player.play();if(clip===player&&!player.paused)b.textContent=lang[3]}
     catch{failed()}finally{if(clip===player)b.removeAttribute('aria-busy')}
    }
   }
  }

  for(const row of lines){
   const part=add(body,'article')
   const time=add(part,'small',row.provenance[0].start.slice(3,8))
   time.dir='ltr'
   add(part,'h3',row.cantonese,'yue-Hant')
   add(part,'p',row.jyutping,'yue-Latn').className='film-jp'
   add(part,'p',row.en,'en')
   const meaning=locale==='cn'?row.zhHans:locale==='tw'?row.zhHant:row.translations[locale]
   if(meaning)add(part,'p',meaning)
   controls(part,row.id)
  }
  const sources=add(body,'footer')
  add(sources,'strong',credit)
  // URLs are selectable for attribution, including on school machines without network access.
  for(const s of [source.creator,source.url,'CC BY 3.0 · '+source.licenseUrl,source.rightsUrl])add(sources,'div',s,'en')
  box.onkeydown=e=>{
   if(e.key==='Tab'){
    e.preventDefault()
    const list=[done,body,...body.querySelectorAll('select,button')];list[(list.indexOf(document.activeElement)+(e.shiftKey?-1:1)+list.length)%list.length].focus()
   }
  }
  box.onclick=e=>{
   if(e.target!==box)return
   const r=box.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
  }
  box.onclose=()=>{
   box.remove()
   if(opener?.isConnected)opener.focus({preventScroll:true})
  }
  document.body.append(box)
  box.showModal()
  done.focus()
 }
 window.CantoFilm=Object.freeze({title:key=>copy[key][0],open})
})()

