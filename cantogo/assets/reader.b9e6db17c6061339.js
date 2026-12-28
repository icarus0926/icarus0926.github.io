;(function(){
 let prev='',end
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function light(host){
  if(reduced.matches||!host||document.hidden)return
  const old=document.querySelector('.cg37-glint')
  if(old)old.remove()
  clearTimeout(end)
  const glow=document.createElement('span')
  glow.className='cg37-glint';glow.setAttribute('aria-hidden','true')
  for(let i=0;i<5;i++)glow.append(document.createElement('i'))
  host.append(glow)
  end=setTimeout(()=>glow.remove(),690)
 }
 window.sparkRoute37=p=>{
  if(!p||p===prev)return
  if(prev)light(document.body)
  prev=p
 }
 new MutationObserver(list=>{
  for(const x of list)if(x.target.open&&x.target.matches('dialog.ck-dialog,dialog.cg-film,dialog.cg-mix,dialog.eb-reader')){
    light(x.target);break
  }
 }).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['open']})
 reduced.addEventListener?.('change',()=>document.querySelector('.cg37-glint')?.remove())
})();
window.CGClips={"我搵緊一個人。\tngo5 wan2 gan2 jat1 go3 jan4":[["df1a0af9788447c00137d27bba274751614e36ba608a2ff0b895d9a25e521cf8.bin",0,73042,"audio/wav"],["df1a0af9788447c00137d27bba274751614e36ba608a2ff0b895d9a25e521cf8.bin",203592,72436,"audio/wav"],["84378d3ac1d1103efa0cb20f6960d146a681e3a65bbe2cae1be3214ba80785a9.bin",174758,74324,"audio/wav"],["b4af8d143a7c6c74a868b98770b25be8e3a00b1a8d022a148b33e7bf4ae55a7c.bin",0,91712,"audio/wav"],["80a05b2f3c5300efc1012107af60f3ba6efe1f7b49b951c320d6249ae66582f4.bin",0,123326,"audio/wav"]],"由細到大，我都係自己一個。\tjau4 sai3 dou3 daai6 ngo5 dou1 hai6 zi6 gei2 jat1 go3":[["df1a0af9788447c00137d27bba274751614e36ba608a2ff0b895d9a25e521cf8.bin",73042,130550,"audio/wav"],["84378d3ac1d1103efa0cb20f6960d146a681e3a65bbe2cae1be3214ba80785a9.bin",0,174758,"audio/wav"],["b6fc25df86694bd77d8fd224b52c6d0871469130701a0cd2cf4d5f7dd6aff724.bin",0,215764,"audio/wav"],["b4af8d143a7c6c74a868b98770b25be8e3a00b1a8d022a148b33e7bf4ae55a7c.bin",91712,152152,"audio/wav"],["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",0,176508,"audio/wav"]],"呢件事仲有邊個知呀？\tni1 gin6 si6 zung6 jau5 bin1 go3 zi1 aa3":[["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",176508,15144,"audio/mpeg"],["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",191652,21192,"audio/mpeg"],["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",212844,14880,"audio/mpeg"],["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",227724,12072,"audio/mpeg"],["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",239796,16704,"audio/mpeg"]],"你放心讀書啦，我養你呀！\tnei5 fong3 sam1 duk6 syu1 laa1 ngo5 joeng5 nei5 aa3":[["5c14d344880e35494b42fb8e7160fc324f965d179f84066970fe4dcd863fc11d.bin",256500,17904,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",0,17736,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",17736,21288,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",39024,15312,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",54336,15456,"audio/mpeg"]],"好啊，就咁決定，聽日見！\thou2 aa3 zau6 gam2 kyut3 ding6 ting1 jat6 gin3":[["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",69792,14016,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",83808,16968,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",100776,17256,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",118032,14784,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",132816,14640,"audio/mpeg"]],"今次唔趕時間，不如由頭嚟過？\tgam1 ci3 m4 gon2 si4 gaan3 bat1 jyu4 jau4 tau4 lai4 gwo3":[["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",147456,16536,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",163992,23136,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",187128,16272,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",203400,16872,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",220272,19560,"audio/mpeg"]],"淨係諗同真係做，有咩分別呀？\tzing6 hai6 nam2 tung4 zan1 hai6 zou6 jau5 me1 fan1 bit6 aa3":[["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",239832,16536,"audio/mpeg"],["8e6c5de519d7ec7d1c6b680a6ce03153dd7fb2189351c6775bb3df85376ecac3.bin",256368,19536,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",0,14520,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",14520,17664,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",32184,12120,"audio/mpeg"]],"今日練拳，我要打十個回合！\tgam1 jat6 lin6 kyun4 ngo5 jiu3 daa2 sap6 go3 wui4 hap6":[["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",44304,15336,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",59640,16248,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",75888,15264,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",91152,16632,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",107784,14352,"audio/mpeg"]],"九點半，大會堂門口等你。\tgau2 dim2 bun3 daai6 wui6 tong4 mun4 hau2 dang2 nei5":[["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",122136,15192,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",137328,17088,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",154416,15816,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",170232,18144,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",188376,14448,"audio/mpeg"]],"唔好怯，當平時練習咁就得㗎喇。\tm4 hou2 hip3 dong3 ping4 si4 lin6 zaap6 gam2 zau6 dak1 gaa3 laa3":[["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",202824,22584,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",225408,26184,"audio/mpeg"],["f916a2691fcd6065ca66767560a593300f6bdf23ae872c62e1ce1efe64a78055.bin",251592,21720,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",0,19056,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",19056,18528,"audio/mpeg"]],"仲有一球，唔好放棄！\tzung6 jau5 jat1 kau4 m4 hou2 fong3 hei3":[["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",37584,16080,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",53664,14304,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",67968,16968,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",84936,15264,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",100200,12456,"audio/mpeg"]],"我走喇，返到屋企再打畀你。\tngo5 zau2 laa3 faan1 dou3 uk1 kei2 zoi3 daa2 bei2 nei5":[["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",112656,19536,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",132192,22416,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",154608,15504,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",170112,15552,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",185664,17712,"audio/mpeg"]],"打牌最緊要牌品好。\tdaa2 paai2 zeoi3 gan2 jiu3 paai4 ban2 hou2":[["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",203376,12576,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",215952,14616,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",230568,13464,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",244032,13440,"audio/mpeg"],["b99d151354f0f764cad7a18618f0a2432f77b722346ae8a4a6704fa10d69813f.bin",257472,16224,"audio/mpeg"]],"我唔想做英雄，我淨係想幫你。\tngo5 m4 soeng2 zou6 jing1 hung4 ngo5 zing6 hai6 soeng2 bong1 nei5":[["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",0,16344,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",16344,14856,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",31200,17328,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",48528,14472,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",63000,18744,"audio/mpeg"]],"喂，坐定定啦。\twai3 co5 ding6 ding6 laa1":[["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",81744,10008,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",91752,12096,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",103848,10344,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",114192,9024,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",123216,10368,"audio/mpeg"]],"其實你比自己想像中更近。\tkei4 sat6 nei5 bei2 zi6 gei2 soeng2 zoeng6 zung1 gang3 gan6":[["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",133584,18864,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",152448,21768,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",174216,20016,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",194232,16824,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",211056,18984,"audio/mpeg"]],"你好\tnei5 hou2":[["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",230040,4512,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",234552,4440,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",238992,6144,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",245136,6528,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",251664,6888,"audio/mpeg"]],"你好，我叫阿晴。\t":[["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",258552,10272,"audio/mpeg"],["ca31054e407f37df843d07d454cd05cee8d9e5cf75aaf6bed8835855aed1ad08.bin",268824,11784,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",0,12168,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",12168,11784,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",23952,10512,"audio/mpeg"]],"唔該\tm4 goi1":[["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",34464,4704,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",39168,5496,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",44664,6336,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",51000,4848,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",55848,4344,"audio/mpeg"]],"唔該，借借。\t":[["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",60192,10488,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",70680,10488,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",81168,12744,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",93912,9024,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",102936,11304,"audio/mpeg"]],"早晨\tzou2 san4":[["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",114240,5328,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",119568,5952,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",125520,4656,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",130176,6480,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",136656,5784,"audio/mpeg"]],"早晨，食咗早餐未呀？\t":[["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",142440,14640,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",157080,14568,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",171648,14136,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",0,12120,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",12120,14376,"audio/mpeg"]],"多謝\tdo1 ze6":[["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",217104,8448,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",225552,7584,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",233136,8160,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",241296,7296,"audio/mpeg"],["bb019de360466c71950065b0b65f701fe635dc570ac207b5e8ef32a0f74b55e8.bin",248592,5880,"audio/mpeg"]],"多謝你特登買水畀我呀！\t":[["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",26496,15456,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",41952,16272,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",58224,16008,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",74232,14712,"audio/mpeg"],["f12fe2f09805f32e0b144817d442e564bf526ebb14e9354dc19a21256a84fe53.bin",88944,14544,"audio/mpeg"]],"再見\tzoi3 gin3":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",65136,4224,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",69360,6864,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",76224,5544,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",81768,4800,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",86568,4944,"audio/mpeg"]],"再見，下次再傾。\t":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",91512,10848,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",102360,13584,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",115944,12048,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",127992,12360,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",140352,12888,"audio/mpeg"]],"你\tnei5":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",153240,2856,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",156096,4008,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",160104,5208,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",165312,4920,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",170232,3744,"audio/mpeg"]],"你有冇時間一齊食飯呀？\t":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",173976,14712,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",188688,15984,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",204672,14112,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",218784,15024,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",233808,15552,"audio/mpeg"]],"佢\tkeoi5":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",249360,3360,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",252720,3600,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",256320,5928,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",262248,3144,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",265392,3096,"audio/mpeg"]],"佢哋\tkeoi5 dei6":[["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",268488,4680,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",273168,4608,"audio/mpeg"],["eb6305fd4b24b3a69caceb5a2c6f848d229b86625eb310bdad9df672473bbeb9.bin",277776,5688,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",0,5400,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",5400,4272,"audio/mpeg"]],"你哋\tnei5 dei6":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",9672,5328,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",15000,8304,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",23304,6648,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",29952,3888,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",33840,7104,"audio/mpeg"]],"你哋住邊度呀？\t":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",40944,10272,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",51216,13128,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",64344,12096,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",76440,11376,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",87816,11136,"audio/mpeg"]],"今日\tgam1 jat6":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",98952,4272,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",103224,4968,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",108192,5256,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",113448,5112,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",118560,5424,"audio/mpeg"]],"今日你得唔得閒？\t":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",123984,12192,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",136176,12288,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",148464,14160,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",162624,14328,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",176952,10968,"audio/mpeg"]],"呢度\tni1 dou6":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",187920,4320,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",192240,5784,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",198024,4248,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",202272,4488,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",206760,3576,"audio/mpeg"]],"我喺呢度等你。\t":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",210336,12816,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",223152,13920,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",237072,11448,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",248520,12024,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",260544,10056,"audio/mpeg"]],"嗰度\tgo2 dou6":[["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",270600,7008,"audio/mpeg"],["b17ef8dc5e6e5a558d5c34e01d10fa4552abd783a99c3a065a44996f48e2c418.bin",277608,4584,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",0,5040,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",5040,4008,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",9048,3888,"audio/mpeg"]],"嗰度有間便利店。\t":[["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",12936,10464,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",23400,15072,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",38472,12576,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",51048,9576,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",60624,11112,"audio/mpeg"]],"唔好意思\tm4 hou2 ji3 si3":[["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",71736,9024,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",80760,9456,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",90216,9336,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",99552,9576,"audio/mpeg"],["bd8db828002754e119be5ab842c6ed98c435749a88a645bc82f09b2e896968c9.bin",109128,10512,"audio/mpeg"]],"對唔住，我係差人。\tdeoi3 m4 zyu6 ngo5 hai6 caai1 jan4":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",0,10656,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",0,13224,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",0,16536,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",0,11976,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",0,12144,"audio/mpeg"]],"努力！奮鬥！\tnou5 lik6 fan5 dau3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",10656,9600,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",13224,8688,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",16536,8520,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",11976,8856,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",12144,9552,"audio/mpeg"]],"我要打十個！\tngo5 jiu3 daa2 sap6 go3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",20256,7776,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",21912,10800,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",25056,11112,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",20832,11136,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",21696,14040,"audio/mpeg"]],"做人如果冇夢想，咁同條鹹魚有咩分別呀？\tzou6 jan4 jyu4 gwo2 mou5 mung6 soeng2 gam2 tung4 tiu4 haam4 jyu4 jau5 me1 fan1 bit6 aa3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",28032,25416,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",32712,28152,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",36168,22824,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",31968,21336,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",35736,23016,"audio/mpeg"]],"想學呀？我教你！\tsoeng2 hok6 aa3 ngo5 gaau3 nei5":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",53448,11568,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",60864,20832,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",58992,16728,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",53304,11664,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",58752,10320,"audio/mpeg"]],"打開門，行出去，去遠啲。\tdaa2 hoi1 mun4 haang4 ceot1 heoi3 heoi3 jyun5 di1":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",65016,16704,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",81696,17808,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",75720,18048,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",64968,13512,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",69072,18528,"audio/mpeg"]],"如果有多一張船飛，你會唔會同我一齊走？\tjyu4 gwo2 jau5 do1 jat1 zoeng1 syun4 fei1 nei5 wui5 m4 wui5 tung4 ngo5 jat1 cai4 zau2":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",81720,19272,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",99504,27816,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",93768,21744,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",78480,23256,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",87600,16536,"audio/mpeg"]],"法律面前人人平等。\tfaat3 leot6 min6 cin4 jan4 jan4 ping4 dang2":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",100992,12192,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",127320,14352,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",115512,13632,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",101736,11664,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",104136,11880,"audio/mpeg"]],"一人一罐！\tjat1 jan4 jat1 gun3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",113184,7368,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",141672,9024,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",129144,9120,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",113400,7920,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",116016,9816,"audio/mpeg"]],"咁你想去邊呀？\tgam2 nei5 soeng2 heoi3 bin1 aa3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",120552,12720,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",150696,13176,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",138264,12912,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",121320,10776,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",125832,11208,"audio/mpeg"]],"我養你呀！\tngo5 joeng5 nei5 aa3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",133272,15552,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",163872,17976,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",151176,14520,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",132096,9000,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",137040,6768,"audio/mpeg"]],"我衰咗三年。\tngo5 seoi1 zo2 saam1 nin4":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",148824,8616,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",181848,12456,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",165696,11448,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",141096,11208,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",143808,12840,"audio/mpeg"]],"邊個知呀？\tbin1 go3 zi1 aa3":[["20ea459c488dcd4be34bfbcc6049878a66f395ffd7155fe19f13c2d697bf1f42.bin",157440,9456,"audio/mpeg"],["5a3bfa70cd5044a4fb0b50e3cff8c7ef753fac1addd430c7023f1a42acd4e7ed.bin",194304,12096,"audio/mpeg"],["480b7bb6c1e74c49f759e8ac6c89d9a6d2b4c4c2c1b8b0a5dcd84be16a4949b4.bin",177144,11400,"audio/mpeg"],["973c62da58e71916a236f639531a9e76ee9b1bb8974e2e8bc3b859e932aa59c1.bin",152304,8952,"audio/mpeg"],["415dda3f2a34f6b0abb82bc4e006134c1898db73817b88ee1a4c93990e90ea8b.bin",156648,9960,"audio/mpeg"]],"咁又唔得。\tgam2 jau6 m4 dak1":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",0,9720,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",0,9504,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",0,8832,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",0,8880,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",0,7632,"audio/mpeg"]],"唔係！我佩服你咋嘛！\tm4 hai6 ngo5 pui3 fuk6 nei5 zaa1 maa3":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",9720,13464,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",9504,12024,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",8832,12816,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",8880,13848,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",7632,13440,"audio/mpeg"]],"姐夫呀！\tze2 fu1 aa3":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",23184,9936,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",21528,8616,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",21648,12816,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",22728,6768,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",21072,9360,"audio/mpeg"]],"吓，後面嗰單嘢呢都幾靚仔嘅。\thaa1 hau6 min6 go2 daan1 je5 le1 dou1 gei2 leng3 zai2 ge2":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",33120,21888,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",30144,23688,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",34464,17304,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",29496,19128,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",30432,22176,"audio/mpeg"]],"乜你哋食粥㗎？\tmat1 nei5 dei6 sik6 zuk1 gaa4":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",55008,11016,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",53832,10296,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",51768,13776,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",48624,11592,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",52608,8544,"audio/mpeg"]],"啊，世伯，請入嚟坐。\taa3 sai3 baak3 cing2 jap6 lai4 co5":[["a5d32c6f5d20212941ba173bc31d94418b6b95955f7df5069eeae74eac04693d.bin",66024,13656,"audio/mpeg"],["9274d78f2c16f35f48d37fe097d0751f88946b2ae02b771a9e643611ee8a67a4.bin",64128,14160,"audio/mpeg"],["b4b80397efc0435813b24045694b8f0ab0af5dcc2536cee1ab446554a0fc7007.bin",65544,15312,"audio/mpeg"],["b1d7a9fc89a8259afc77410e593d1985a5f1d882ce1bacb1f94006d2f719ea44.bin",60216,14568,"audio/mpeg"],["68b01931da74920822ba4cd3f9bb2d968096df4f9a0a3f2323822f236decbeb5.bin",61152,15576,"audio/mpeg"]]};
window.CGHKScenes=[{"id":"cg-film-hk-infernal","kind":"original-practice","filmTitle":"無間道","filmTitleEn":"Infernal Affairs","year":2002,"focus":"邊個","cantonese":"呢件事仲有邊個知呀？","jyutping":"ni1 gin6 si6 zung6 jau5 bin1 go3 zi1 aa3","zhHans":"这件事还有谁知道？","zhHant":"這件事還有誰知道？","en":"Who else knows about this?","translations":{"kk":"Бұл туралы тағы кім біледі?","fil":"Sino pa ang nakakaalam nito?","ko":"이 일은 또 누가 알아요?","ru":"Кто ещё об этом знает?"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"無間道 (2002)","creator":"CantoGo","url":"https://www.hk01.com/%E7%9C%BE%E6%A8%82%E8%BF%B7/123886/%E4%B8%80%E9%A6%96%E6%AD%8C-%E5%8A%89%E5%BE%B7%E8%8F%AF%E6%A2%81%E6%9C%9D%E5%81%89-%E7%84%A1%E9%96%93%E9%81%93-%E6%88%91%E4%B8%8D%E6%AD%BB%E4%B9%9F%E7%82%BA%E6%B4%BB%E5%BE%97%E5%A5%BD","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-comedy","kind":"original-practice","filmTitle":"喜劇之王","filmTitleEn":"King of Comedy","year":1999,"focus":"放心","cantonese":"你放心讀書啦，我養你呀！","jyutping":"nei5 fong3 sam1 duk6 syu1 laa1 ngo5 joeng5 nei5 aa3","zhHans":"你安心读书吧，我来养你！","zhHant":"你安心讀書吧，我來養你！","en":"Focus on your studies. I'll support you!","translations":{"kk":"Алаңдамай оқи бер, сені мен асыраймын!","fil":"Mag-aral ka lang nang walang alalahanin. Ako ang susuporta sa iyo!","ko":"걱정 말고 공부해. 생활비는 내가 댈게!","ru":"Учись спокойно, я тебя обеспечу!"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"喜劇之王 (1999)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/285501/%E6%96%B0%E5%96%9C%E5%8A%87%E4%B9%8B%E7%8E%8B-%E5%BC%B5%E6%A0%A2%E8%8A%9D%E7%94%A2%E5%BE%8C%E7%8F%BE%E8%BA%AB%E6%92%90%E6%98%9F%E7%88%BA-%E8%88%87%E7%8E%8B%E5%AF%B6%E5%BC%B7%E9%87%8D%E6%BC%94-%E6%88%91%E9%A4%8A%E4%BD%A0%E5%91%80","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-delivery","kind":"original-practice","filmTitle":"破壞之王","filmTitleEn":"Love on Delivery","year":1994,"focus":"就咁","cantonese":"好啊，就咁決定，聽日見！","jyutping":"hou2 aa3 zau6 gam2 kyut3 ding6 ting1 jat6 gin3","zhHans":"好，就这么定了，明天见！","zhHant":"好，就這麼定了，明天見！","en":"Great, it's settled. See you tomorrow!","translations":{"kk":"Жақсы, келістік. Ертең көрісеміз!","fil":"Sige, usapan na 'yan. Kita tayo bukas!","ko":"좋아, 그렇게 하자. 내일 봐!","ru":"Хорошо, договорились. До завтра!"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"破壞之王 (1994)","creator":"CantoGo","url":"https://apps.orangenews.hk/app/common/details_html?contentId=151952","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-happy","kind":"original-practice","filmTitle":"春光乍洩","filmTitleEn":"Happy Together","year":1997,"focus":"由頭嚟過","cantonese":"今次唔趕時間，不如由頭嚟過？","jyutping":"gam1 ci3 m4 gon2 si4 gaan3 bat1 jyu4 jau4 tau4 lai4 gwo3","zhHans":"这次不赶时间，要不从头再来？","zhHant":"這次不趕時間，要不從頭再來？","en":"We're not in a rush this time. Shall we start over?","translations":{"kk":"Бұл жолы асықпаймыз. Басынан бастасақ қайтеді?","fil":"Hindi naman tayo nagmamadali ngayon. Simulan kaya natin ulit?","ko":"이번엔 시간 여유가 있으니까 처음부터 다시 해 볼까?","ru":"В этот раз мы не спешим. Может, начнём сначала?"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"春光乍洩 (1997)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/349170/%E6%98%A5%E5%85%89%E4%B9%8D%E6%B4%A9-%E5%8A%89%E5%BE%B7%E8%8F%AF%E6%9C%AC%E4%BE%86%E6%BC%94%E4%BD%95%E5%AF%B6%E6%A6%AE-%E8%A2%AB%E5%BC%B5%E5%9C%8B%E6%A6%AE%E5%8F%96%E4%BB%A3-%E6%B2%92%E6%9C%89%E6%84%9F%E5%82%B7%E5%AE%B3","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-soccer","kind":"original-practice","filmTitle":"少林足球","filmTitleEn":"Shaolin Soccer","year":2001,"focus":"有咩分別","cantonese":"淨係諗同真係做，有咩分別呀？","jyutping":"zing6 hai6 nam2 tung4 zan1 hai6 zou6 jau5 me1 fan1 bit6 aa3","zhHans":"光想和真的去做，有什么区别？","zhHant":"光想和真的去做，有什麼區別？","en":"What's the difference between just thinking about it and actually doing it?","translations":{"kk":"Тек ойлау мен шынымен істеп көрудің айырмасы неде?","fil":"Ano ang kaibahan ng pag-iisip lang at ng talagang paggawa?","ko":"생각만 하는 것과 실제로 하는 건 뭐가 달라요?","ru":"Чем отличается «просто подумать» от «взять и сделать»?"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"少林足球 (2001)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/976666/%E5%91%A8%E6%98%9F%E9%A6%B3%E5%89%AA%E8%BC%AF%E7%B6%93%E5%85%B8%E7%89%87%E6%AE%B5%E8%BF%8E%E6%96%B0%E5%B9%B4-%E7%82%BA%E8%A7%80%E7%9C%BE%E6%89%93%E6%B0%A3-%E5%86%8D%E5%81%89%E5%A4%A7%E7%9A%84%E4%BA%BA%E9%83%BD%E6%9B%BE%E6%98%AFnobody","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-ipman","kind":"original-practice","filmTitle":"葉問","filmTitleEn":"Ip Man","year":2008,"focus":"回合","cantonese":"今日練拳，我要打十個回合！","jyutping":"gam1 jat6 lin6 kyun4 ngo5 jiu3 daa2 sap6 go3 wui4 hap6","zhHans":"今天练拳，我要打十个回合！","zhHant":"今天練拳，我要打十個回合！","en":"I'm going ten rounds at boxing practice today!","translations":{"kk":"Бүгін бокс жаттығуында он раунд өткізгім келеді!","fil":"Sampung round ang balak ko sa ensayo sa boksing ngayon!","ko":"오늘 권투 연습은 열 라운드 할 거야!","ru":"Сегодня на тренировке по боксу я проведу десять раундов!"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"葉問 (2008)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/224508/%E5%A4%A7%E5%B8%AB%E5%85%84-%E7%94%84%E5%AD%90%E4%B8%B9%E7%82%BA%E6%B1%AA%E8%A9%A9%E8%A9%A915%E5%B9%B4%E4%BE%86%E6%8B%92%E6%8B%8D%E5%BA%8A%E6%88%B2%E5%90%BB%E6%88%B2-%E7%95%B6%E5%B9%B4%E4%B8%80%E8%A6%8B%E9%8D%BE%E6%83%85%E9%96%83%E5%A9%9A","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-dragon","kind":"original-practice","filmTitle":"逆流大叔","filmTitleEn":"Men on the Dragon","year":2018,"focus":"門口","cantonese":"九點半，大會堂門口等你。","jyutping":"gau2 dim2 bun3 daai6 wui6 tong4 mun4 hau2 dang2 nei5","zhHans":"九点半，我在大会堂门口等你。","zhHant":"九點半，我在大會堂門口等你。","en":"I'll meet you at the entrance to the town hall at nine thirty.","translations":{"kk":"Тоғыз жарымда қалалық мәдениет сарайының алдында сені күтемін.","fil":"Hihintayin kita sa may pasukan ng bulwagang bayan nang alas-nuwebe y medya.","ko":"아홉 시 반에 문화회관 입구에서 기다릴게.","ru":"В половине десятого буду ждать тебя у входа в городской концертный зал."},"reviewStatus":"questionable","provenance":[{"type":"original","title":"逆流大叔 (2018)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/221580/%E9%80%86%E6%B5%81%E5%A4%A7%E5%8F%94-%E7%9B%A4%E9%BB%9E%E5%8D%81%E5%A4%A7%E7%86%B1%E8%A1%80%E9%87%91%E5%8F%A5-%E6%9C%80%E5%A4%9A%E4%BA%BA%E8%A8%98%E5%BE%97%E7%AB%9F%E7%84%B6%E4%BF%82%E7%B5%90%E5%B1%80%E5%91%A2%E5%8F%A5","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-fight","kind":"original-practice","filmTitle":"激戰","filmTitleEn":"Unbeatable","year":2013,"focus":"唔好怯","cantonese":"唔好怯，當平時練習咁就得㗎喇。","jyutping":"m4 hou2 hip3 dong3 ping4 si4 lin6 zaap6 gam2 zau6 dak1 gaa3 laa3","zhHans":"别怯场，就当是平时练习好了。","zhHant":"別怯場，就當是平時練習好了。","en":"Don't lose your nerve. Just treat it like a normal practice session.","translations":{"kk":"Саспа, әдеттегі жаттығу деп ойла.","fil":"Huwag kang kabahan. Isipin mo na karaniwang ensayo lang ito.","ko":"긴장하지 마. 평소처럼 연습한다고 생각하면 돼.","ru":"Не робей. Считай, что это обычная тренировка."},"reviewStatus":"questionable","provenance":[{"type":"original","title":"激戰 (2013)","creator":"CantoGo","url":"https://www.hk01.com/%E9%96%8B%E7%BD%90/133061/%E6%9C%89%E8%81%B2post-%E6%80%AF%E4%BD%A0%E5%B0%B1%E8%BC%B8%E6%88%90%E4%B8%96-%E8%A6%8B%E8%AD%89%E5%BC%B5%E5%AE%B6%E8%BC%9D%E8%BD%89%E5%9E%8B%E7%9A%845%E5%8F%A5%E9%9B%BB%E5%BD%B1%E9%87%91%E5%8F%A5","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-baseball","kind":"original-practice","filmTitle":"點五步","filmTitleEn":"Weeds on Fire","year":2016,"focus":"唔好放棄","cantonese":"仲有一球，唔好放棄！","jyutping":"zung6 jau5 jat1 kau4 m4 hou2 fong3 hei3","zhHans":"还有一球，别放弃！","zhHant":"還有一球，別放棄！","en":"One more pitch. Don't give up!","translations":{"kk":"Әлі бір доп қалды. Берілме!","fil":"May isa pang tira. Huwag kang susuko!","ko":"아직 공 하나 남았어. 포기하지 마!","ru":"Осталась ещё одна подача. Не сдавайся!"},"reviewStatus":"questionable","provenance":[{"type":"original","title":"點五步 (2016)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/824311/%E6%B7%B1%E5%AE%B5%E9%96%83%E9%81%BF%E7%90%83-%E9%84%AD%E4%BC%8A%E5%81%A5%E5%90%8D%E5%8F%A5%E5%AF%93%E6%84%8F%E7%99%BE%E6%8A%98%E4%B8%8D%E6%92%93-%E7%9B%A4%E9%BB%9E%E5%85%AD%E5%8F%A5%E9%81%8B%E5%8B%95%E9%9B%BB%E5%BD%B1%E7%86%B1%E8%A1%80%E5%B0%8D%E7%99%BD","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-mcdull","kind":"original-practice","filmTitle":"麥兜菠蘿油王子","filmTitleEn":"McDull, Prince de la Bun","year":2004,"focus":"打畀你","cantonese":"我走喇，返到屋企再打畀你。","jyutping":"ngo5 zau2 laa3 faan1 dou3 uk1 kei2 zoi3 daa2 bei2 nei5","zhHans":"我先走了，到家再给你打电话。","zhHant":"我先走了，到家再給你打電話。","en":"I'm heading off. I'll call you when I get home.","translations":{"kk":"Мен кеттім. Үйге жеткенде саған қоңырау шаламын.","fil":"Aalis na ako. Tatawagan kita pagdating ko sa bahay.","ko":"나 먼저 갈게. 집에 도착하면 전화할게.","ru":"Я ухожу. Позвоню, когда доберусь до дома."},"reviewStatus":"questionable","provenance":[{"type":"original","title":"麥兜菠蘿油王子 (2004)","creator":"CantoGo","url":"https://theculturist.hk/2022/01/%E8%97%9D%E8%A1%93/%E6%8B%8D%E8%B3%A3/%E9%BA%A5%E5%98%9C%E5%AE%B6%E6%97%8F%E9%A6%96%E6%8B%8D%E8%B3%A3-%E9%BB%9E%E7%B7%9A%E8%A3%8F%E5%B0%8B%E7%AB%A5%E5%B9%B4%E5%9B%9E%E6%86%B6%E3%80%90%E9%BA%A5%E5%85%9C%E5%85%9C%E5%85%9C%E8%98%87%E5%AF%8C/","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-mahjong","kind":"original-practice","filmTitle":"嚦咕嚦咕新年財","filmTitleEn":"Fat Choi Spirit","year":2002,"focus":"最緊要","cantonese":"打牌最緊要牌品好。","jyutping":"daa2 paai2 zeoi3 gan2 jiu3 paai4 ban2 hou2","zhHans":"打麻将最重要的是有牌品。","zhHant":"打麻將最重要的是有牌品。","en":"Good sportsmanship matters most at the mahjong table.","translations":{"kk":"Маджонг ойнағанда ең маңыздысы — әдеп сақтау.","fil":"Sa paglalaro ng mahjong, ang pinakamahalaga ay marunong kang makisama, manalo man o matalo.","ko":"마작을 할 땐 매너가 제일 중요해요.","ru":"За игрой в маджонг главное — вести себя достойно."},"reviewStatus":"questionable","provenance":[{"type":"original","title":"嚦咕嚦咕新年財 (2002)","creator":"CantoGo","url":"https://www.hk01.com/%E9%96%8B%E7%BD%90/239661/%E7%9B%A4%E9%BB%9E7%E5%80%8B%E5%8A%89%E5%BE%B7%E8%8F%AF%E7%B6%93%E5%85%B8%E7%9E%AC%E9%96%93-%E7%B9%BC%E7%BA%8C%E5%90%B9-%E5%8E%9F%E4%BE%86%E6%9C%89%E6%AE%B5%E6%95%85","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]},{"id":"cg-film-hk-tears","kind":"original-practice","filmTitle":"旺角卡門","filmTitleEn":"As Tears Go By","year":1988,"focus":"淨係","cantonese":"我唔想做英雄，我淨係想幫你。","jyutping":"ngo5 m4 soeng2 zou6 jing1 hung4 ngo5 zing6 hai6 soeng2 bong1 nei5","zhHans":"我不想当英雄，我只想帮你。","zhHant":"我不想當英雄，我只想幫你。","en":"I don't want to be a hero. I just want to help you.","translations":{"kk":"Мен батыр болғым келмейді. Тек саған көмектескім келеді.","fil":"Ayokong maging bayani. Gusto lang kitang tulungan.","ko":"영웅이 되고 싶은 게 아냐. 그냥 널 돕고 싶어.","ru":"Я не хочу быть героем. Просто хочу тебе помочь."},"reviewStatus":"questionable","provenance":[{"type":"original","title":"旺角卡門 (1988)","creator":"CantoGo","url":"https://www.hk01.com/%E9%9B%BB%E5%BD%B1/61401/%E9%A3%9F%E5%B1%8E%E5%95%A6%E4%BD%A0-jpg-%E4%B9%9D%E5%A4%A7%E9%9B%BB%E5%BD%B1cap%E5%9C%96-%E5%AD%B8%E5%8F%8B-%E6%97%BA%E8%A7%92%E5%8D%A1%E9%96%80-%E4%B8%80%E5%8F%A5ng%E5%85%AD%E5%8D%81%E6%AC%A1","license":"CantoGo original teaching text","collectedAt":"2026-12-28","aiAssisted":true,"changes":"Original practice using an everyday expression. External article for context only. Not a film transcript or original recording."}]}];
// A single preference for every Cantonese playback surface. No study writes.
;(() => {
 'use strict'
 if(window.CGVoicePicker)return
 const key='cantogo.voice32'
 const eventName='cg-voice-change'
 const labels={
  cn:['声音','女','男','晴和','低沉','清朗','醇厚','明亮'],
  tw:['聲音','女','男','晴和','低沉','清朗','醇厚','明亮'],
  en:['Voice','Female','Male','Warm','Deep','Clear','Mellow','Bright'],
  kk:['Дауыс','Әйел','Ер','Жылы','Қоңыр','Ашық','Жұмсақ','Жарқын'],
  fil:['Boses','Babae','Lalaki','Magiliw','Malalim','Malinaw','Banayad','Masigla'],
  ko:['목소리','여성','남성','따뜻한','낮은','또렷한','부드러운','밝은'],
  ru:['Голос','Жен.','Муж.','Тёплый','Низкий','Ясный','Мягкий','Звонкий']
 }
 const valid=n=>Number.isInteger(n)&&n>=0&&n<5
 const fromStorage=s=>typeof s==='string'&&/^[0-4]$/.test(s)?Number(s):0
 let current=0,custom=null
 try{current=fromStorage(localStorage.getItem(key))}catch{}
 function redraw(select){
  const text=labels[select.dataset.locale]||labels.en
  for(let i=0;i<5;i++){
   const caption=custom?custom[i]:text[3+i]+' · '+text[i===1||i===2?2:1]
   if(select.options[i])select.options[i].textContent=caption
   else select.add(new Option(caption,String(i)))
  }
  select.value=String(current)
 }
 function reflect(){
  for(const select of document.querySelectorAll('select.cg-voice-select'))select.value=String(current)
 }
 function notify(index){
  if(!valid(index)||index===current)return
  window.dispatchEvent(new CustomEvent(eventName,{detail:index}))
 }
 window.addEventListener(eventName,e=>{
  if(!valid(e.detail)||e.detail===current)return
  current=e.detail
  try{if(localStorage.getItem(key)!==String(current))localStorage.setItem(key,String(current))}catch{}
  reflect()
 })
 window.addEventListener('storage',e=>{
  if(e.key!==key||e.newValue===null)return
  // Ignore obsolete cross-tab events, including those delayed during page suspension.
  try{if(e.storageArea===localStorage&&localStorage.getItem(key)===e.newValue)notify(fromStorage(e.newValue))}catch{}
 })
 function mount(container,locale,compact=false){
  if(!container)return null
  const lang=Object.hasOwn(labels,locale)?locale:'en'
  let group=container.querySelector(':scope > label.cg-voice-choice')
  if(!group){
   group=document.createElement('label')
   group.className='cg-voice-choice'
   const title=document.createElement('span')
   title.className='cg-voice-title'
   const field=document.createElement('span')
   field.className='cg-voice-field'
   const select=document.createElement('select')
   select.className='cg-voice-select'
   select.tabIndex=0
   select.addEventListener('change',e=>{
    e.stopPropagation()
    notify(select.selectedIndex)
   })
   select.addEventListener('keydown',e=>{
    if(e.key!=='Tab'&&e.key!=='Escape')e.stopPropagation()
   })
   field.append(select)
   group.append(title,field)
   container.append(group)
  }
  group.classList.toggle('cg-voice-compact',!!compact)
  group.querySelector('.cg-voice-title').textContent=labels[lang][0]
  const select=group.querySelector('select')
  select.dataset.locale=lang
  select.setAttribute('aria-label',labels[lang][0])
  redraw(select)
  return select
 }
 function configure(names){
  if(names!=null&&(!Array.isArray(names)||names.length!==5||
     !Array.from(names).every(n=>typeof n==='string'&&n.trim())))return false
  custom=names?names.slice():null
  document.querySelectorAll('select.cg-voice-select').forEach(redraw)
  return true
 }
 window.CGVoicePicker=Object.freeze({mount,configure,value:()=>current})
})()
;
// CantoGo: per-speaker register and resonance for the five original synthetic
// references. Shared by the prepared tracks and on-device synthesis. The
// normal/slow switch happens independently in the existing audio transport.
;(() => {
 'use strict'
 const sr=24000
 // Constant register offset in semitones, followed by a small resonant EQ.
 // No per-syllable pitch targets, gating, added ambience or pause trimming.
 const profiles=[
   [ .12,[[330, .74, 1.3],[1550,.83, .6],[4500,.75,-.8]]],
   [-.76,[[180, .65, 1.4],[1280,.78,-1.6],[3100,.85,-.6]]],
   [1.76,[[240, .7,-2.0],[1450,.75, 1.9],[4200,.81,1.4]]],
   [-1.05,[[360,.72, 1.5],[1550,.87, .5],[4700,.8,-1.4]]],
   [1.9,[[340, .68,-1.8],[1950,.77, 1.4],[4100,.84,2.1]]]
 ]
 function resonate(pcm,frequency,q,db){
   const w=2*Math.PI*frequency/sr,alpha=Math.sin(w)/(2*q),g=10**(db/40)
   const inv=1/(1+alpha/g)
   const b0=(1+alpha*g)*inv,b1=-2*Math.cos(w)*inv,b2=(1-alpha*g)*inv,a2=(1-alpha/g)*inv
   let d1=0,d2=0
   for(let i=0;i<pcm.length;i++){
     const x=pcm[i],y=b0*x+d1
     d1=b1*(x-y)+d2;d2=b2*x-a2*y
     pcm[i]=y
   }
 }
 // Fractional-delay windowed sinc table; suppress aliases when pitching up.
 function resample(x,factor){
   const radius=8,count=128,cut=Math.min(.972,.98/factor)
   const h=new Float32Array(2*radius*count)
   for(let f=0;f<count;f++){
     const offset=f*radius*2
     let sum=0
     for(let i=0;i<radius*2;i++){
       const dx=i-radius+1-f/count
       const t=Math.PI*dx*cut
       const val=(t===0?1:Math.sin(t)/t)*(.5+.5*Math.cos(Math.PI*dx/radius))
       h[offset+i]=val;sum+=val
     }
     for(let k=0;k<radius*2;k++)h[offset+k]/=sum
   }
   const pad=new Float32Array(x.length+radius*2+1),y=new Float32Array(Math.ceil(x.length/factor))
   pad.set(x,radius)
   for(let i=0;i<y.length;i++){
     const at=i*factor,index=Math.floor(at),offset=Math.floor((at-index)*count)*(radius*2)
     let sample=0
     for(let k=0;k<radius*2;k++)sample+=pad[index+k+1]*h[offset+k]
     y[i]=sample
   }
   return y
 }
 // Match a waveform to its neighbour before each overlap. Always anchor
 // positions to the original timeline, so neither speed nor gaps can drift.
 function align(x,previous,desired,overlap){
   const span=204,left=Math.max(0,desired-span),right=Math.min(desired+span,x.length-overlap)
   let a=0
   for(let k=0;k<overlap;k+=4)a+=x[previous+k]*x[previous+k]
   if(a<.000012)return desired
   let best=desired,max=-Infinity
   function score(from,to,stride){
     for(let j=from;j<=to;j+=stride){
       let dot=0,b=0
       for(let k=0;k<overlap;k+=4){
         const v=x[j+k]
         dot+=x[previous+k]*v;b+=v*v
       }
       const drift=Math.abs(j-desired)/span
       const s=2*dot/(a+b)-.073*drift*drift
       if(s>max){max=s;best=j}
     }
   }
   score(left,right,4)
   score(Math.max(left,best-3),Math.min(right,best+3),1)
   return best
 }
 function register(x,semitones){
   const factor=2**(semitones/12)
   if(Math.abs(semitones)<.2 || x.length<2000)return x
   const hop=576,overlap=360
   const raw=resample(x,factor),padded=new Float32Array(raw.length+2*(hop+overlap))
   padded.set(raw)
   const out=new Float32Array(x.length)
   out.set(padded.subarray(0,hop+overlap))
   const weight=Float32Array.from({length:overlap},(_,k)=>.5-.5*Math.cos(Math.PI*(k+1)/(overlap+1)))
   let pos=0
   for(let i=hop;i<out.length;i+=hop){
     pos=align(padded,pos+hop,Math.round(i/factor),overlap)
     for(let k=0;k<overlap&&i+k<out.length;k++)out[i+k]+=weight[k]*(padded[pos+k]-out[i+k])
     const n=Math.min(out.length-i,hop+overlap)
     if(n>overlap)out.set(padded.subarray(pos+overlap,pos+n),i+overlap)
   }
   return out
 }
 function develop(src,idx){
   const [shift,eq]=profiles[idx]
   const a=register(src,shift)
   for(const band of eq)resonate(a,...band)
   let peak=0,sum=0,active=0
   for(let k=0;k<a.length;k+=480){
     const len=Math.min(480,a.length-k)
     let energy=0
     for(let j=k;j<k+len;j++){const val=a[j];peak=Math.max(peak,Math.abs(val));energy+=val*val}
     if(energy>.0003*len){sum+=energy;active+=len}
   }
   if(!active||!Number.isFinite(peak)||!peak)throw Error('Empty speech')
   const gain=Math.min(.93/peak,1.75,Math.max(.65,.122/Math.sqrt(sum/active)))
   for(let i=0;i<a.length;i++)a[i]*=gain
   return a
 }
 function encode(samples){
   const buf=new ArrayBuffer(44+samples.length*2),v=new DataView(buf)
   const mark=(offset,s)=>{for(const c of s)v.setUint8(offset++,c.charCodeAt(0))}
   mark(0,'RIFF');v.setUint32(4,buf.byteLength-8,true);mark(8,'WAVEfmt ')
   v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true)
   v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true)
   mark(36,'data');v.setUint32(40,samples.length*2,true)
   for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.round(samples[i]*32767),true)
   return new Blob([buf],{type:'audio/wav'})
 }
 let decoder
 async function process(blob,voice){
   // A failed enhancement cannot suppress the selected original recording.
   if(!Number.isInteger(voice)||!profiles[voice]||!blob?.size||blob.size>4194304)return blob
   try{
     const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext
     if(!Offline)return blob
     decoder??=new Offline(1,1,sr)
     const buffer=await decoder.decodeAudioData(await blob.arrayBuffer())
     if(buffer.sampleRate!==sr||buffer.numberOfChannels!==1||buffer.duration>30)return blob
     return encode(develop(buffer.getChannelData(0),voice))
   }catch{return blob}
 }
 window.CGProfiles=Object.freeze({process})
})();
// Preview audio and on-device synthesis share one cancellable transport.
// Only public, checksummed binaries/weights are downloaded; no text is uploaded.
;(()=>{
 'use strict'
 const pick=window.CGVoicePicker, bank=window.CGClips
 const copy={
  cn:['全库语音首次下载约 245 MB，建议连接 Wi-Fi。继续吗？','准备粤语语音','正在合成','播放失败，请重试','暂停','继续','合成粤语 · 待复核','全库语音未启用','全库合成不可用，尝试备用粤语声。'],
  tw:['全庫語音首次下載約 245 MB，建議連接 Wi-Fi。繼續嗎？','準備粵語語音','正在合成','播放失敗，請重試','暫停','繼續','合成粵語 · 待覆核','全庫語音未啟用','全庫合成不可用，嘗試備用粵語聲。'],
  en:['Voices for the full library need a one-time download of about 245 MB. Wi-Fi recommended. Continue?','Loading Cantonese voices','Generating speech','Playback failed. Try again.','Pause','Resume','Synthetic Cantonese · review pending','Full-library voices are off','Synthesis unavailable. Trying a backup Cantonese voice.'],
  fil:['Kailangan ng 245 MB para sa mga boses. Mas mainam ang Wi-Fi. Ituloy?','Inihahanda ang mga boses','Ginagawa ang audio','Hindi ma-play. Subukang muli.','I-pause','Ituloy','Sintetikong boses · susuriin pa','Hindi naka-on ang mga boses','Susubukan ang ibang boses sa Cantonese.'],
  kk:['Дыбыстау үшін шамамен 245 МБ жүктеледі. Wi-Fi ұсынылады. Жалғастыру керек пе?','Дауыс жүктелуде','Дыбысталуда','Қайта көріңіз','Кідірту','Жалғастыру','Жасанды дауыс · тексерілмеген','Толық дыбыстау өшірулі','Басқа кантон дауысын тексереміз.'],
  ko:['처음에 약 245 MB를 다운로드합니다. Wi-Fi를 권장합니다. 계속할까요?','광둥어 음성 준비 중','음성 생성 중','재생할 수 없어요. 다시 시도하세요.','일시 정지','계속','합성 음성 · 검토 전','전체 음성 꺼짐','다른 광둥어 음성을 시도합니다.'],
  ru:['Для всей библиотеки нужно скачать около 245 МБ. Рекомендуем Wi-Fi. Продолжить?','Загружаем голоса','Синтез речи','Не удалось воспроизвести. Повторите.','Пауза','Продолжить','Синтез речи · без проверки','Полная озвучка отключена','Пробуем другой кантонский голос.']
 }
 const t=n=>(copy[typeof uiLocale==='string'?uiLocale:'cn']||copy.en)[n]
 const root=new URL('./v32/',document.baseURI)
 const cache=new Map(),chunks=new Map()
 let worker,active,ticket=0,clip,clean,consent=false,idleTimer
 const key=(text,jp)=>text.trim()+'\t'+(jp||'').trim()
 try{consent=localStorage.getItem('cantogo.voice32.model')==='yes'}catch{}
 function dispose(){
  if(worker)worker.terminate()
  worker=null
  clearTimeout(idleTimer)
 }
 function end(){
  if(active){
   const a=active;active=null;clearTimeout(a.timeout)
   worker?.postMessage({cancel:true,id:++ticket})
   a.reject(new Error('cancelled'))
  }
  if(clip){clip.pause();clip.removeAttribute('src');clip.load();clip=null}
  clean?.();clean=null
  clearTimeout(idleTimer)
  if(worker)idleTimer=setTimeout(dispose,180000)
 }
 function stopAll(){if(typeof stop==='function')stop();end()}
 function wave(x){
  const buf=new ArrayBuffer(44+x.byteLength),v=new DataView(buf)
  const mark=(i,str)=>{for(const c of str)v.setUint8(i++,c.charCodeAt(0))}
  mark(0,'RIFF');v.setUint32(4,36+x.byteLength,true);mark(8,'WAVEfmt ')
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true)
  v.setUint32(24,48000,true);v.setUint32(28,96000,true);v.setUint16(32,2,true);v.setUint16(34,16,true)
  mark(36,'data');v.setUint32(40,x.byteLength,true);new Int16Array(buf,44).set(x)
  return new Blob([buf],{type:'audio/wav'})
 }
 async function bundled([file,start,size,mime]){
  if(!chunks.has(file)){
   const load=async()=>{
    const r=await fetch(new URL(file,root),{credentials:'omit',signal:AbortSignal.timeout(20000)})
    if(!r.ok)throw Error('clip')
    const a=await r.arrayBuffer()
    const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),v=>v.toString(16).padStart(2,'0')).join('')
    if(file!==h+'.bin')throw Error('invalid clip')
    return a
   }
   if(chunks.size>=8)chunks.delete(chunks.keys().next().value)
   chunks.set(file,load().catch(e=>{chunks.delete(file);throw e}))
  }
  const data=await chunks.get(file)
  return new Blob([data.slice(start,start+size)],{type:mime})
 }
 function send(item){
  if(!worker){
   const instance=worker=new Worker(new URL('engine37.js',root))
   worker.onerror=()=>{if(worker===instance){dispose();active?.reject(new Error('model'))}}
   worker.onmessage=({data:m})=>{
    if(instance!==worker||!active)return
    if(m.progress!=null){active.report(m.progress<100?t(1)+' '+m.progress+'%':t(2));return}
    if(m.id!==active.id)return
    if(m.failed||!m.samples)active.reject(new Error('model'))
    else active.resolve(wave(m.samples))
   }
  }
  worker.postMessage(item)
 }
 async function get(text,jp,report,manual){
  clearTimeout(idleTimer)
  const voice=pick.value(),code=key(text,jp),k=voice+'\t'+code
  if(cache.has(k))return cache.get(k)
  const source=bank[code]?.[voice]
  if(!source&&!consent){
   if(!manual||!window.confirm(t(0)))throw Error('optout')
   consent=true
   try{localStorage.setItem('cantogo.voice32.model','yes')}catch{}
  }
  const id=++ticket
  try{
   const blob=await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{if(active?.id===id){dispose();reject(new Error('timeout'))}},source?24000:300000)
    active={id,report,timeout,reject,resolve}
    if(source)bundled(source).then(resolve,reject)
    else{report(worker?t(2):t(1));send({id,voice,text,jp})}
   })
   if(id!==ticket)throw Error('cancelled')
   const enhanced=await CGProfiles.process(blob,voice)
   if(id!==ticket)throw Error('cancelled')
   const src=URL.createObjectURL(enhanced)
   if(cache.size>=32){const old=cache.keys().next().value;URL.revokeObjectURL(cache.get(old));cache.delete(old)}
   cache.set(k,src)
   return src
  }finally{
   if(active?.id===id){clearTimeout(active.timeout);active=null}
   if(worker)idleTimer=setTimeout(dispose,180000)
  }
 }
 function place(container,lang,compact=false){
  if(!container||container.querySelector('.cg32-row'))return
  const slot=document.createElement('div')
  slot.className='cg32-row'
  pick.mount(slot,lang,compact)
  const msg=document.createElement('span')
  msg.className='cg32-status';msg.setAttribute('role','status');msg.textContent=''
  if(container.matches('.pref-panel')){
   const preview=document.createElement('button'),caution=document.createElement('small')
   const labels=CGPath36.labels(lang)
   preview.type='button';preview.textContent=labels[14];preview.className='v36-preview'
   preview.addEventListener('click',()=>playLine({cantonese:'早晨，食咗早餐未呀？',jyutping:''},false,preview,msg))
   caution.className='v36-note';caution.textContent=labels[15]
   slot.append(preview,caution)
  }else{
   const note=document.createElement('span')
   note.className='v36-synthetic'
   note.textContent=t(6).split(' · ')[0]
   note.title=CGPath36.labels(lang)[15]
   note.setAttribute('aria-label',note.textContent+' · '+note.title)
   slot.append(note)
  }
  slot.append(msg);container.append(slot)
 }
 function attach(main,page,lang){
  window.CGMix?.enhance(main,page,lang)
  if(page==='settings')return place(main.querySelector('.pref-panel'),lang)
  const btn=main.querySelector('button[data-a=normal],button[data-a=plisten],button[data-a=line]')
  if(!btn)return
  const holder=document.createElement('div')
  const ref=btn.closest('.study-audio,.ls-audio,.tr-voices,.tr-listening,.pr-voices,.sample-speeds,.tr-actions')||btn.parentElement
  if(!ref||ref===main)return
  ref.insertAdjacentElement('afterend',holder)
  place(holder,lang)
 }
 async function playLine(row,slow,b,status){
  if(clip&&b.dataset.cgSpeaking){
   if(!clip.paused){clip.pause();b.textContent=t(5)}
   else{
    const active=clip
    b.setAttribute('aria-busy','true')
    try{await active.play();if(clip===active)b.textContent=t(4)}
    catch{if(clip===active){stopAll();status.textContent=t(3)}}
    finally{if(clip===active)b.removeAttribute('aria-busy')}
   }
   return
  }
  stopAll()
  const old=b.innerHTML,report=s=>{status.textContent=s}
  const reset=()=>{b.innerHTML=old;b.removeAttribute('aria-busy');delete b.dataset.cgSpeaking;report('')}
  clean=reset
  b.setAttribute('aria-busy','true')
  try{
   const src=await get(row.cantonese,row.jyutping,report,true)
   if(clean!==reset||!b.isConnected)return
   const a=clip=new Audio(src)
   a.preservesPitch=true;a.playbackRate=slow?.78:1.06
   a.onended=()=>{if(clip===a)end()}
   a.onerror=()=>{if(clip===a){end();report(t(3))}}
   await a.play()
   if(clip===a){report('');b.removeAttribute('aria-busy');b.dataset.cgSpeaking='1';b.textContent=t(4)}
  }catch(e){if(clean===reset){end();report(e.message==='optout'?t(7):t(3))}}
 }
 function resolveReading(r){
  const status=main.querySelector('.cg32-status')
  function report(s){if(status&&isCurrent(r))status.textContent=s}
  return get(r.example?r.w.example:r.w.yue,r.example?'':r.w.jp,report,!r.hooks.failed||!!r.hooks.started).then(src=>{
   report('');return src
  },e=>{
   if(e.message!=='cancelled')report(e.message==='optout'?t(7):t(8))
   throw e
  })
 }
 window.addEventListener('cg-voice-change',()=>{stopAll();for(const s of document.querySelectorAll('.cg32-status'))s.textContent=''})
 window.addEventListener('pagehide',()=>{end();dispose();for(const v of cache.values())URL.revokeObjectURL(v);cache.clear()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)end()})
 window.CGVoice=Object.freeze({playLine,place,attach,stop:stopAll,cancel:end,resolveReading,has:(s,j)=>!!bank[key(s,j)]||consent})
})()
;
// Editorial corrections for new prompts only. The history, identifiers and saved tasks stay untouched.
;(()=>{
 const excluded={"wn-109-0":"ho2 ji3 zip3 sau6 ge3","wn-474-0":"ho2 ji3 sing1 jam6 ge3","wn-625-0":"nei2 gaau3 hou2","wn-994-0":"co3 m5 ge3","wn-994-1":"co3 ng5 ge3","wn-995-0":"bat1 hap6 sik1 ge3","wn-1148-0":"zi5 gei2 jat1 go3","wn-1747-0":"muk6 gwong1 dyu2 cin2","wn-1749-0":"dyu2 gin3","wn-2307-0":"maa1 faan1 mun5","wn-2337-0":"lyu6 ge3","wn-2338-0":"wan6 lyu6 ge3","wn-2437-0":"daa6 lik6 gam2","wn-2985-0":"jan4 hau2 diu5 caa4","wn-2985-1":"jan4 hau2 tiu5 caa4","wn-12533-0":"diu5 caai4 biu2","wn-12533-1":"tiu4 caai4 biu2","wn-3196-0":"jau5 hei3 mou4 lik6","wn-3375-0":"jung6 ji6 ge3","wn-4628-0":"lo2 me6","wn-4633-0":"lo2 me6 ge3","wn-4789-0":"zyun4 zik1 ge3","wn-5101-0":"zau2 zing1 ham3 loeng6 gou1","wn-5102-0":"zau2 zing1 ham3 loeng6 gou1 ge3","wn-5178-0":"daa6 hek3 daa6 hot3","wn-6767-0":"hoi1 bin6","wn-6812-0":"daa6 sai3 ciu1 ge3","wn-6813-0":"daa6 sai3 ciu1","wn-8638-0":"lou4 lap1","wn-8944-0":"bat1 noi6 faan4","wn-8947-0":"bat1 noi6 faan4 ge3","wn-10141-0":"taai3 joeng4 hai4 ge3","wn-10347-0":"dou6 hoi2 tou4","wn-10348-0":"dou6 hung1 tou4","wn-10426-0":"tin1 sin4 dip2","wn-10485-0":"tin6 fung1 sin3","wn-10982-0":"leon3 ci2","wn-11057-0":"dyun4 deoi2 zing1 san4","wn-11270-0":"ji6 ngo5 gaa3 zik6","wn-11328-0":"sik1 diu6","wn-11541-0":"si2 jung6 kyu4","wn-11541-1":"sai2 jung6 kyu4","wn-11689-0":"si5 fat1","wn-12624-0":"din5 lou5 jyu4 cung4","wn-12624-1":"din5 nou5 jyu4 cung4","wn-13104-0":"jau4 oi3","wn-14466-0":"nin4 cing1 nin4","wn-14466-1":"lin4 cing1 nin4","wn-14540-0":"tong4 daa6 lou2","wn-14570-0":"sam1 gong1 ding3","wn-14641-0":"daa6 hok6 jat1 nin4 kap1 sang1","wn-14641-1":"daa6 hok6 jat1 lin4 kap1 sang1","wn-14754-0":"mou5 can1 daa6 jan4","wn-15240-0":"su1 zi1 ping4 hang4"},exceptions={"y10":"6","y12":"2","y13":"3","y28":"4","y38":"5","y39":"2","y40":"2","y41":"2","wn-31-0":"3","wn-35-0":"2","wn-37-0":"5","wn-40-0":"2","wn-42-0":"5","wn-77-0":"2","wn-83-0":"2","wn-90-0":"3","wn-91-0":"2","wn-115-0":"1","wn-155-0":"5","wn-174-0":"1","wn-207-0":"1","wn-230-0":"2","wn-235-0":"2","wn-240-0":"2","wn-275-0":"12","wn-275-1":"12","wn-279-0":"2","wn-281-0":"3","wn-283-0":"3","wn-306-0":"4","wn-307-0":"6","wn-362-0":"6","wn-362-1":"2","wn-377-0":"2","wn-380-0":"2","wn-447-0":"6","wn-483-0":"6","wn-491-0":"3","wn-551-0":"2","wn-551-1":"6","wn-560-0":"4","wn-560-1":"2","wn-604-0":"4","wn-608-0":"4","wn-615-0":"6","wn-647-0":"6","wn-654-0":"2","wn-657-0":"6","wn-658-0":"12","wn-678-0":"2","wn-704-0":"1","wn-704-1":"5","wn-819-0":"3","wn-847-0":"2","wn-883-0":"2","wn-883-2":"2","wn-888-0":"6","wn-892-0":"1","wn-940-0":"24","wn-941-0":"2","wn-985-0":"2","wn-1005-0":"6","wn-1008-0":"6","wn-1015-0":"6","wn-1016-0":"26","wn-1020-0":"2","wn-1031-0":"2","wn-1039-0":"2","wn-1051-0":"6","wn-1062-0":"2","wn-1096-0":"6","wn-1102-0":"3","wn-1156-0":"12","wn-1184-0":"16","wn-1205-0":"12","wn-1205-1":"12","wn-1207-0":"12","wn-1208-0":"1","wn-1266-0":"6","wn-1276-0":"5","wn-1291-0":"3","wn-1293-0":"6","wn-1382-0":"6","wn-1466-0":"1","wn-1531-0":"1","wn-1546-0":"12","wn-1564-0":"123","wn-1662-0":"6","wn-1752-0":"2","wn-1770-0":"2","wn-1791-0":"3","wn-1858-0":"3","wn-1879-0":"5","wn-1881-0":"56","wn-1909-0":"3","wn-1940-0":"3","wn-1940-1":"2","wn-1955-0":"4","wn-1973-0":"5","wn-1979-0":"5","wn-1985-0":"6","wn-1985-1":"2","wn-2027-0":"2","wn-2057-0":"2","wn-2129-0":"4","wn-2145-0":"2","wn-2244-0":"45","wn-2273-0":"2","wn-2278-0":"26","wn-2300-0":"2","wn-2311-0":"6","wn-2330-0":"2","wn-2369-0":"1","wn-2448-0":"13","wn-2493-0":"5","wn-2497-0":"5","wn-2532-0":"1","wn-2534-0":"2","wn-2534-1":"3","wn-2535-0":"3","wn-2535-1":"2","wn-2538-0":"3","wn-2538-1":"2","wn-2555-0":"3","wn-2560-0":"2","wn-2603-0":"6","wn-2674-0":"2","wn-2708-0":"3","wn-2721-0":"2","wn-2725-0":"3","wn-2774-0":"6","wn-2805-0":"2","wn-2833-0":"24","wn-2859-0":"5","wn-2872-0":"123","wn-2876-0":"2","wn-2888-0":"3","wn-2895-0":"1","wn-2906-0":"2","wn-2909-0":"1","wn-2911-0":"6","wn-2914-0":"2","wn-2915-0":"3","wn-2915-1":"5","wn-2922-0":"2","wn-2944-0":"2","wn-2946-0":"6","wn-2966-0":"6","wn-3011-0":"2","wn-3022-0":"6","wn-3038-0":"3","wn-3051-0":"3","wn-3073-0":"2","wn-3079-0":"2","wn-3101-0":"4","wn-3173-0":"2","wn-3267-0":"1","wn-3289-0":"6","wn-3309-0":"2","wn-3349-0":"6","wn-3353-0":"6","wn-3353-1":"6","wn-3392-0":"2","wn-3428-0":"3","wn-3459-0":"6","wn-3500-0":"1","wn-3522-0":"1","wn-3582-0":"3","wn-3615-0":"2","wn-3654-0":"1","wn-3687-0":"3","wn-3695-0":"3","wn-3696-0":"35","wn-3727-0":"2","wn-3736-0":"23","wn-3776-0":"4","wn-3808-0":"2","wn-3853-0":"6","wn-3915-0":"2","wn-3948-0":"1","wn-3969-0":"2","wn-4087-0":"2","wn-4110-0":"2","wn-4125-0":"1","wn-4126-0":"13","wn-4180-0":"3","wn-4185-0":"3","wn-4231-0":"2","wn-4241-0":"6","wn-4331-0":"12","wn-4361-0":"2","wn-4382-0":"2","wn-4403-0":"5","wn-4425-0":"2","wn-4436-0":"12","wn-4485-0":"1","wn-4486-0":"1","wn-4500-0":"2","wn-4534-0":"1","wn-4733-0":"3","wn-4736-0":"1","wn-4755-0":"6","wn-4779-0":"3","wn-4786-0":"12","wn-4787-0":"2","wn-4809-0":"1","wn-4859-0":"2","wn-4878-0":"6","wn-4899-0":"1","wn-4899-1":"1","wn-4903-0":"3","wn-4963-0":"3","wn-5024-0":"2","wn-5024-1":"6","wn-5025-0":"6","wn-5025-1":"2","wn-5052-0":"2","wn-5072-0":"56","wn-5072-1":"56","wn-5083-0":"56","wn-5087-0":"2","wn-5089-0":"2","wn-5096-0":"2","wn-5150-0":"6","wn-5213-0":"1","wn-5235-0":"4","wn-5239-0":"2","wn-5266-0":"1","wn-5280-0":"5","wn-5280-1":"5","wn-5288-0":"2","wn-5288-1":"1","wn-5323-0":"24","wn-5326-0":"4","wn-5341-0":"2","wn-5348-0":"26","wn-5351-0":"6","wn-5365-0":"2","wn-5378-0":"2","wn-5398-0":"4","wn-5403-0":"12","wn-5460-0":"2","wn-5559-0":"5","wn-5562-0":"2","wn-5586-0":"1","wn-5595-0":"1","wn-5613-0":"2","wn-5618-0":"6","wn-5633-0":"3","wn-5682-0":"2","wn-5701-0":"6","wn-5817-0":"2","wn-5818-0":"26","wn-5841-0":"6","wn-5844-0":"1","wn-5846-0":"2","wn-5859-0":"2","wn-5873-0":"1","wn-5903-0":"2","wn-5920-0":"6","wn-5929-0":"12","wn-5932-0":"2","wn-5974-0":"16","wn-6091-0":"2","wn-6100-0":"3","wn-6106-0":"4","wn-6112-0":"12","wn-6123-0":"6","wn-6189-0":"2","wn-6192-0":"6","wn-6202-0":"2","wn-6242-0":"4","wn-6265-0":"3","wn-6297-0":"2","wn-6309-0":"124","wn-6356-0":"2","wn-6357-0":"1","wn-6382-0":"6","wn-6429-0":"6","wn-6449-0":"23","wn-6530-0":"4","wn-6530-1":"2","wn-6542-0":"5","wn-6578-0":"12345","wn-6597-0":"2","wn-6778-0":"2","wn-6814-0":"4","wn-6831-0":"2","wn-6882-0":"3","wn-6960-0":"2","wn-6963-0":"2","wn-6996-0":"1","wn-7023-0":"5","wn-7096-0":"3","wn-7097-0":"2","wn-7112-0":"3","wn-7135-0":"35","wn-7143-0":"3","wn-7154-0":"12","wn-7172-0":"6","wn-7172-1":"2","wn-7172-2":"6","wn-7172-3":"6","wn-7185-0":"6","wn-7188-0":"2","wn-7208-0":"6","wn-7219-0":"2","wn-7220-0":"3","wn-7237-0":"1","wn-7294-0":"3","wn-7310-0":"1","wn-7317-0":"2","wn-7343-0":"3","wn-7344-0":"6","wn-7369-0":"2","wn-7383-0":"4","wn-7396-0":"2","wn-7399-0":"2","wn-7416-0":"26","wn-7453-0":"2","wn-7475-0":"6","wn-7531-0":"4","wn-7549-0":"6","wn-7559-0":"3","wn-7601-0":"16","wn-7695-0":"2","wn-7704-0":"1","wn-7707-0":"6","wn-7710-0":"2","wn-7715-0":"3","wn-7716-0":"3","wn-7746-0":"2","wn-7746-1":"3","wn-7750-0":"1","wn-7753-0":"6","wn-7820-0":"2","wn-7824-0":"12","wn-7826-0":"6","wn-7873-0":"2","wn-7876-0":"3","wn-7882-0":"3","wn-7889-0":"6","wn-7928-0":"4","wn-7940-0":"1","wn-7981-0":"3","wn-7981-1":"2","wn-7985-0":"3","wn-7985-1":"2","wn-8010-0":"3","wn-8012-0":"1","wn-8021-0":"4","wn-8034-0":"26","wn-8047-0":"3","wn-8059-0":"6","wn-8070-0":"2","wn-8117-0":"3","wn-8129-0":"1","wn-8136-0":"12","wn-8202-0":"3","wn-8204-0":"1","wn-8216-0":"3","wn-8219-0":"4","wn-8227-0":"6","wn-8241-0":"1","wn-8251-0":"3","wn-8253-0":"3","wn-8255-0":"3","wn-8265-0":"26","wn-8321-0":"2","wn-8334-0":"3","wn-8346-0":"2","wn-8356-0":"6","wn-8375-0":"35","wn-8410-0":"2","wn-8411-0":"6","wn-8412-0":"12","wn-8451-0":"6","wn-8452-0":"2","wn-8473-0":"4","wn-8506-0":"2","wn-8510-0":"2","wn-8556-0":"1","wn-8621-0":"4","wn-8622-0":"2","wn-8640-0":"4","wn-8750-0":"4","wn-8791-0":"3","wn-8826-0":"1","wn-8930-0":"2","wn-8986-0":"6","wn-8989-0":"6","wn-9013-0":"2","wn-9060-0":"6","wn-9167-0":"6","wn-9171-0":"13","wn-9179-0":"6","wn-9207-0":"12","wn-9233-0":"1","wn-9318-0":"6","wn-9343-0":"4","wn-9351-0":"2","wn-9351-1":"2","wn-9407-0":"2","wn-9409-0":"2","wn-9409-1":"2","wn-9510-0":"4","wn-9510-1":"2","wn-9510-2":"4","wn-9510-3":"2","wn-9636-0":"4","wn-9657-0":"3","wn-9675-0":"4","wn-9681-0":"3","wn-9687-0":"1","wn-9692-0":"2","wn-9697-0":"2","wn-9702-0":"2","wn-9780-0":"4","wn-9846-0":"4","wn-9859-0":"2","wn-9920-0":"2","wn-9963-0":"2","wn-10010-0":"12345","wn-10015-0":"2","wn-10028-0":"4","wn-10064-0":"2","wn-10076-0":"2","wn-10116-0":"2","wn-10116-1":"4","wn-10118-0":"2","wn-10118-1":"4","wn-10123-0":"2","wn-10124-0":"6","wn-10124-1":"6","wn-10138-0":"6","wn-10158-0":"2","wn-10167-0":"4","wn-10199-0":"6","wn-10207-0":"3","wn-10212-0":"6","wn-10229-0":"2","wn-10245-0":"2","wn-10246-0":"4","wn-10249-0":"4","wn-10259-0":"5","wn-10259-1":"5","wn-10285-0":"6","wn-10293-0":"4","wn-10296-0":"6","wn-10299-0":"2","wn-10305-0":"6","wn-10313-0":"2","wn-10315-0":"2","wn-10333-0":"6","wn-10335-0":"2","wn-10345-0":"4","wn-10392-0":"4","wn-10439-0":"3","wn-10446-0":"2","wn-10448-0":"12","wn-10461-0":"6","wn-10493-0":"3","wn-10504-0":"6","wn-10510-0":"5","wn-10514-0":"4","wn-10522-0":"4","wn-10523-0":"4","wn-10524-0":"2","wn-10544-0":"6","wn-10545-0":"4","wn-10564-0":"3","wn-10565-0":"2","wn-10566-0":"13","wn-10571-0":"2","wn-10576-0":"2","wn-10591-0":"2","wn-10602-0":"6","wn-10616-0":"26","wn-10617-0":"6","wn-10636-0":"6","wn-10638-0":"6","wn-10643-0":"3","wn-10647-0":"2","wn-10654-0":"2","wn-10670-0":"6","wn-10688-0":"56","wn-10706-0":"1","wn-10736-0":"6","wn-10740-0":"1","wn-10758-0":"4","wn-10759-0":"2","wn-10768-0":"4","wn-10771-0":"6","wn-10777-0":"3","wn-10784-0":"4","wn-10784-1":"2","wn-10801-0":"2","wn-10806-0":"2","wn-10807-0":"1","wn-10823-0":"3","wn-10834-0":"6","wn-10840-0":"5","wn-10842-0":"4","wn-10845-0":"2","wn-10850-0":"2","wn-10850-1":"2","wn-10863-0":"2","wn-10869-0":"12","wn-10874-0":"6","wn-10874-1":"2","wn-10888-0":"6","wn-10889-0":"2","wn-10910-0":"4","wn-10918-0":"2","wn-10926-0":"2","wn-10927-0":"2","wn-10935-0":"2","wn-10950-0":"6","wn-10972-0":"2","wn-10992-0":"4","wn-11005-0":"4","wn-11041-0":"6","wn-11084-0":"4","wn-11099-0":"1","wn-11102-0":"6","wn-11107-0":"6","wn-11125-0":"2","wn-11147-0":"4","wn-11169-0":"2","wn-11245-0":"5","wn-11257-0":"1","wn-11304-0":"6","wn-11375-0":"3","wn-11391-0":"1","wn-11391-1":"3","wn-11393-0":"2","wn-11421-0":"2","wn-11439-0":"6","wn-11460-0":"2","wn-11463-0":"1","wn-11466-0":"2","wn-11497-0":"5","wn-11498-0":"2","wn-11500-0":"2","wn-11548-0":"3","wn-11569-0":"6","wn-11608-0":"1","wn-11614-0":"2","wn-11616-0":"2","wn-11625-0":"2","wn-11636-0":"25","wn-11637-0":"2","wn-11642-0":"4","wn-11657-0":"4","wn-11660-0":"2","wn-11667-0":"12","wn-11702-0":"2","wn-11908-0":"6","wn-11934-0":"4","wn-11949-0":"6","wn-11954-0":"6","wn-11955-0":"1","wn-11962-0":"3","wn-11992-0":"2","wn-12005-0":"2","wn-12007-0":"2","wn-12014-0":"4","wn-12019-0":"2","wn-12084-0":"3","wn-12087-0":"2","wn-12099-0":"6","wn-12242-0":"4","wn-12258-0":"2","wn-12268-0":"4","wn-12276-0":"1","wn-12276-1":"3","wn-12385-0":"6","wn-12389-0":"6","wn-12397-0":"6","wn-12408-0":"2","wn-12414-0":"4","wn-12426-0":"2","wn-12467-0":"2","wn-12474-0":"4","wn-12496-0":"6","wn-12496-1":"2","wn-12531-0":"1","wn-12547-0":"4","wn-12623-0":"6","wn-12628-0":"2","wn-12628-1":"1","wn-12658-0":"2","wn-12665-0":"4","wn-12665-1":"2","wn-12665-2":"4","wn-12701-0":"4","wn-12782-0":"2","wn-12783-0":"2","wn-12800-0":"2","wn-12841-0":"2","wn-12852-0":"2","wn-12899-0":"6","wn-12899-1":"2","wn-12909-0":"6","wn-12909-1":"2","wn-12910-0":"2","wn-12916-0":"2","wn-12923-0":"2","wn-12936-0":"4","wn-12937-0":"2","wn-12938-0":"2","wn-12940-0":"4","wn-13001-0":"3","wn-13030-0":"6","wn-13035-0":"356","wn-13043-0":"5","wn-13085-0":"6","wn-13089-0":"2","wn-13114-0":"3","wn-13124-0":"2","wn-13174-0":"2","wn-13203-0":"5","wn-13244-0":"1","wn-13289-0":"6","wn-13296-0":"6","wn-13354-0":"2","wn-13465-0":"3","wn-13469-0":"5","wn-13470-0":"6","wn-13501-0":"5","wn-13543-0":"2","wn-13550-1":"6","wn-13551-0":"6","wn-13551-1":"6","wn-13578-0":"14","wn-13599-0":"34","wn-13606-0":"12","wn-13610-0":"25","wn-13615-0":"6","wn-13623-0":"2","wn-13692-0":"356","wn-13739-0":"6","wn-13739-1":"2","wn-13743-0":"2","wn-13744-0":"25","wn-13789-0":"6","wn-13800-0":"2","wn-13801-0":"6","wn-13803-0":"2","wn-13816-0":"6","wn-13831-0":"2","wn-13832-0":"6","wn-13873-0":"6","wn-13917-0":"25","wn-13929-0":"2","wn-13933-0":"6","wn-13933-1":"2","wn-13937-0":"26","wn-13940-0":"2","wn-13942-0":"6","wn-14002-0":"5","wn-14003-0":"5","wn-14005-0":"2","wn-14008-0":"6","wn-14026-0":"3","wn-14042-0":"2","wn-14048-0":"2","wn-14050-0":"6","wn-14073-0":"2","wn-14078-0":"6","wn-14091-0":"6","wn-14092-0":"6","wn-14135-0":"3","wn-14149-0":"2","wn-14150-0":"2","wn-14227-0":"3","wn-14236-0":"2","wn-14238-0":"2","wn-14253-0":"4","wn-14270-0":"6","wn-14292-0":"6","wn-14316-0":"2","wn-14336-0":"6","wn-14336-1":"2","wn-14353-0":"125","wn-14360-0":"5","wn-14365-0":"6","wn-14366-0":"3","wn-14371-0":"1","wn-14371-1":"2","wn-14393-0":"6","wn-14394-0":"6","wn-14424-0":"5","wn-14444-0":"4","wn-14445-0":"5","wn-14449-0":"2","wn-14469-0":"4","wn-14469-1":"4","wn-14469-2":"2","wn-14469-3":"2","wn-14508-0":"35","wn-14508-1":"6","wn-14519-0":"35","wn-14533-0":"6","wn-14562-0":"2","wn-14563-0":"6","wn-14564-0":"4","wn-14576-0":"1","wn-14576-1":"1","wn-14577-0":"246","wn-14589-0":"6","wn-14593-0":"2","wn-14619-0":"5","wn-14632-0":"2","wn-14672-0":"2","wn-14694-0":"4","wn-14722-0":"5","wn-14753-0":"5","wn-14763-0":"5","wn-14765-0":"5","wn-14780-0":"2","wn-14802-0":"6","wn-14931-0":"6","wn-14932-0":"2","wn-14935-0":"6","wn-14937-0":"2","wn-14953-0":"6","wn-14962-0":"4","wn-14962-1":"4","wn-15012-0":"1","wn-15033-0":"4","wn-15063-0":"2","wn-15080-0":"23","wn-15087-0":"2","wn-15142-0":"2","wn-15146-0":"4","wn-15172-0":"2","wn-15174-0":"2","wn-15194-0":"2","wn-15219-0":"4","wn-15226-0":"4","wn-15335-0":"3","wn-15350-0":"2","wn-15387-0":"2","wn-15393-0":"2","wn-15410-0":"2","wn-15434-0":"6","wn-15434-1":"1","wn-15435-0":"6","wn-15435-1":"2","wn-15443-0":"2","wn-15446-0":"4","wn-15471-0":"2","wn-15515-0":"2","wn-15533-0":"1","wn-15941-0":"1","wn-15944-0":"4","wn-15948-0":"4","wn-15954-0":"4","wn-15961-0":"1","wn-15975-0":"2","wn-15977-0":"2","wn-15977-1":"2","wn-16026-0":"16","wn-16081-0":"12","wn-16116-0":"1","wn-16118-0":"6","wn-16153-0":"2","wn-16163-0":"2","wn-16164-0":"3","wn-16186-0":"2","wn-16213-0":"2","wn-16213-1":"6","wn-16224-0":"12","wn-16226-0":"2","wn-16227-0":"126","wn-16237-0":"1","wn-16239-0":"13","wn-16240-0":"23","wn-16241-0":"3","wn-16242-0":"3","wn-16243-0":"2","wn-16246-0":"3","wn-16248-0":"2","wn-16252-0":"2","wn-16253-0":"26","wn-16256-0":"3","wn-16262-0":"3","wn-16265-0":"2","wn-16268-0":"2","wn-16269-0":"3","wn-16273-0":"12","wn-16274-0":"3","wn-16280-0":"3","wn-16281-0":"1","wn-16282-0":"25","wn-16283-0":"6","wn-16290-0":"2","wn-16291-0":"2","wn-16292-0":"2","wn-16293-0":"2","campus-dorm-01":"2","campus-dorm-07":"2","campus-social-08":"4"},terms={"wn-2042-0":{"yue":"橙色","jp":"caang2 sik1","updates":{"en":["orange","orange (colour)"]}},"wn-13599-0":{"yue":"橙","jp":"caang2","updates":{"en":["orange","orange (fruit)"]}},"wn-7499-0":{"yue":"泊","jp":"paak3","updates":{"en":["park","park a vehicle"]}},"wn-13957-0":{"yue":"公園","jp":"gung1 jyun2","updates":{"en":["park","public park"]}},"campus-social-01":{"yue":"得唔得閒","jp":"dak1 m4 dak1 haan4","updates":{"en":["be free","Are you free?"]}},"wn-16239-0":{"yue":"掂","jp":"dim6","updates":{"cn":["碰到，也可表示办妥","办妥、没问题，也可形容人能干"],"tw":["碰到，也可表示辦妥","辦妥、沒問題，也可形容人能幹"]}}}
 const allowed=w=>!!w&&excluded[w.id]!==w.jp
 function tones(w){
  const blocked=exceptions[w.id]||''
  const options=(/[ptk][136]$/.test(w.jp)?'136':'123456').split('')
  return options.filter(v=>!w.jp.endsWith(v)&&!blocked.includes(v))
 }
 function apply(by){
  for(const [id,item] of Object.entries(terms)){
   const w=by[id]
   if(w?.yue!==item.yue||w.jp!==item.jp)continue
   for(const [k,[before,after]] of Object.entries(item.updates))if(w[k]===before)w[k]=after
  }
 }
 globalThis.CGReview36=Object.freeze({allowed,tones,canTone:w=>allowed(w)&&!!w.jp&&tones(w).length>=2,apply})
})();
(()=>{
 const copy={
 cn:['推荐路线','认词','练习','回顾','自己选主题','日常生活','校园粤语','换个方式练','专项小测','错题与进度','选择主题','点主题词卡学常用词，点港式粤英看中英混说。','上次停在','按示例顺序，从「{0}」开始。','试听','合成语音仍需母语者审听。'],
 tw:['推薦路線','認詞','練習','回顧','自己選主題','日常生活','校園粵語','換個方式練','專項小測','錯題與進度','選擇主題','點主題詞卡學常用詞，點港式粵英看中英混說。','上次停在','按例句順序，從「{0}」開始。','試聽','合成語音仍需母語者審聽。'],
 en:['Guided practice','Explore','Practise','Review','Pick a theme','Everyday life','Campus life','Explore more','Quick quiz','Mistakes & progress','Choose a theme','Use Flashcards for vocabulary or Canto-English for mixed expressions.','Last word','Follow the example. Start with “{0}”.','Preview','Synthetic voices still need a native speaker’s review.'],
 fil:['Gabay sa pagsasanay','Kilalanin','Sanayin','Balikan','Pumili ng tema','Araw-araw','Sa campus','Iba pang gawain','Maikling pagsusulit','Mga mali at progreso','Pumili ng tema','Piliin ang Flashcards para sa mga salita o Canto-English para sa halong wika.','Huling salita','Sundan ang halimbawa. Simulan sa “{0}”.','Pakinggan','Kailangan pang suriin ng katutubong nagsasalita ang sintetikong boses.'],
 kk:['Жаттығу жолы','Танысу','Жаттығу','Қайталау','Тақырып таңдаңыз','Күнделікті өмір','Кампус','Тағы жаттығу','Қысқа тест','Қателер мен нәтиже','Тақырып таңдаңыз','Сөздерді карточкадан, ал ағылшынша аралас тіркестерді бөлек бөлімнен қараңыз.','Соңғы сөз','Үлгі бойынша «{0}» сөзінен бастаңыз.','Тыңдау','Синтезделген дауысты ана тілінде сөйлейтін адам әлі тексермеген.'],
 ko:['추천 코스','익히기','연습','복습','주제 선택','일상생활','학교생활','다른 연습','퀴즈','오답과 진도','주제 선택','단어 카드는 어휘를, 광둥어와 영어에서는 두 언어를 섞어 쓰는 표현을 익혀 보세요.','마지막 단어','예문처럼 「{0}」부터 시작하세요.','미리 듣기','합성 음성은 원어민의 검토가 필요합니다.'],
 ru:['По шагам','Слова','Практика','Итоги','Выберите тему','На каждый день','В кампусе','Другие занятия','Мини-тест','Ошибки и прогресс','Выберите тему','Карточки помогут запомнить слова, а раздел с английским покажет примеры смешанной речи.','Последнее слово','Следуйте образцу. Начните с «{0}».','Послушать','Синтезированную речь ещё должен проверить носитель языка.']
 }
 const el=(tag,name,text)=>{const a=document.createElement(tag);a.className=name;if(text!=null)a.textContent=text;return a}
 const icon=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}"/></svg>`
 const icons=['M3 5Q7 3 12 6Q17 3 21 5v14Q17 17 12 20Q7 17 3 19ZM12 6V20','M12 5H5Q3 5 3 7v12q0 2 2 2h12q2 0 2-2v-7M8 16l1-4 10-10 3 3-10 10z','M4 10a8 8 0 1 1 1 7M4 4v6h6m-1 2 2 2 5-5','M3 19h18M5 19v-9h14v9M3 10l2-6h14l2 6M3 10q2 5 6 0 3 5 6 0 4 5 6 0m-11 9v-4h4v4','M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5m4-3v7','m9 6 6 6-6 6','M4 10h4l5-5v14l-5-5H4zM16 9q3 3 0 6m3-9q6 6 0 12']
 function arrange(main,l){
  const t=copy[l]||copy.en,home=main.querySelector('.learning-home.h35:not(.h36)')
  if(!home)return
  const top=home.querySelector('.home-top'),hero=top.querySelector('.home-hero'),links=home.querySelector('.home-shortcuts'),nav=home.querySelector('.home-discover')
  if(!hero||!links||!nav)return
  home.classList.add('h36')
  const heading=hero.querySelector('h1'),kicker=hero.querySelector('.home-greeting span')
  kicker.textContent=heading.textContent
  heading.textContent=t[0]
  const context=hero.querySelector('.home-context')
  const art=hero.querySelector('.h35-art')
  art.classList.add('cg39-tram')
  // Read only the resumable state already used by the primary action.
  const current=learningHomeState(studyData())
  if(current.resumeWord){
   context.classList.add('p36-resuming')
  }else{
   const line=el('ol','p36-route')
   t.slice(1,4).forEach((name,i)=>{
    const step=el('li',''),badge=el('span','')
    badge.innerHTML=icon(icons[i])
    step.append(badge,el('b','',name))
    line.append(step)
   })
   context.replaceWith(line)
  }
  const daily=links.querySelector('[data-id=themes]'),campus=home.querySelector('.campus-link')
  const select=el('section','p36-choose')
  select.append(el('h2','',t[4]))
  for(const [i,b] of [daily,campus].entries()){
   if(!b)continue
   b.className='p36-topic'
   b.removeAttribute('aria-label');b.removeAttribute('title')
   b.innerHTML=icon(icons[3+i]);b.append(el('span','',t[5+i]))
   b.insertAdjacentHTML('beforeend',icon(icons[5]))
   if(!i)b.addEventListener('click',()=>{campusView=false})
   select.append(b)
  }
  if(select.children.length>1)top.append(select)
  const extras=el('section','p36-extra'),head=el('div','p36-head')
  head.append(el('h2','',t[7]))
  for(const [i,b] of Array.from(links.querySelectorAll('button')).entries()){
   const svg=b.querySelector('svg')
   b.className='p36-secondary'
   b.replaceChildren()
   b.removeAttribute('title');b.removeAttribute('aria-label')
   if(svg)b.append(svg)
   b.append(el('span','',t[8+i]))
   head.append(b)
  }
  links.remove();extras.append(head,nav);top.after(extras)
  const guide=home.querySelector('.ck-welcome')
  if(guide){
   const d=el('details','p36-guide'),s=el('summary','',guide.querySelector('h2').textContent)
   s.insertAdjacentHTML('afterbegin',icon(icons[0]));s.insertAdjacentHTML('beforeend',icon(icons[5]))
   d.append(s,guide)
   home.append(d)
  }
 }
 function attach(main,page,l){
  const t=copy[l]||copy.en
  if(page==='home')arrange(main,l)
  if(page==='themes'){
   const intro=main.querySelector('.scene-page .lex-intro')
   if(intro){
    intro.querySelector('h1').textContent=t[10]
    intro.querySelector('p').textContent=t[11]
   }
  }
  if(page==='lesson'||page==='practice'){
   const q=page==='practice'?prCurrent():LocalLesson.current()?.tasks?.[LocalLesson.current()?.currentIndex]?.state
   const start=q?.kind==='sentence'&&!q.result&&q.exercise&&starts[q.exercise.id]
   const hint=main.querySelector('.pr-hint')
   if(hint&&start&&start===q.exercise.tiles[0])hint.after(el('p','pr-instruction p36-order',t[13].replace('{0}',start)))
  }
 }
 const starts={
  "se-y07": "今日",
  "se-wn-4558-0": "佢哋",
  "se-wn-7724-0": "佢哋",
  "se-wn-15686-0": "佢",
  "se-lesson-42": "我",
  "se-campus-internship-01": "我",
  "se-campus-social-01": "你",
  "se-campus-teamwork-01": "我哋"
}
 window.CGPath36=Object.freeze({attach,labels:l=>copy[l]||copy.en})
})();
// Public, unscored reader. Keep the original licensed subtitles separate from the new practice texts.
;(() => {
 'use strict'
 if(window.CantoFilm)return
// Only the publisher ID and the verified position travel to the playback URL.
// Press quotations, synthetic speech and subtitle adaptations are separate collections.
const filmNav41={
 cn:['原声片段','台词摘录','看原片','香港教育大学 · 粤语数码博物馆','按馆方转录选取开场对白。喇叭播放合成跟读，原声在 YouTube 打开，部分地区可能受限。','这些台词有文字出处，暂未核准同版原声时间点。','以下是英语动画《Sintel》的粤语改译，视频为英语原声。','播放合成跟读','粤语原声','片段开场','看英文原片'],
 tw:['原聲片段','對白摘錄','看原片','香港教育大學 · 粵語數碼博物館','按館方轉錄選取開場對白。喇叭播放合成跟讀，原聲在 YouTube 開啟，部分地區可能受限。','這些對白有文字出處，暫未核准同版原聲時間點。','以下是英語動畫《Sintel》的粵語改譯，影片為英語原聲。','播放合成跟讀','粵語原聲','片段開場','看英文原片'],
 en:['Clips','Quotes','Watch clip','EdUHK · Digital Museum of Cantonese','Opening lines from the museum transcripts. The speaker plays a synthetic reading. Original audio opens on YouTube, where availability varies by region.','Published quotations without a confirmed video cue.','Cantonese adaptations from Sintel. The original film is in English.','Play synthetic reading','Cantonese clip','Opening line','Watch in English'],
 kk:['Үзінділер','Дәйексөз','Үзіндіні көру','EdUHK · Кантон тілінің цифрлық мұражайы','Үзінді осы сөзден басталады. Динамик синтезделген дауысты қосады. Түпнұсқа YouTube сайтында ашылады. Аймақтық шектеу болуы мүмкін.','Бейнежазбадағы уақыты расталмаған дәйексөздер.','Sintel мультфильмінің кантонша аудармасы. Бейне ағылшын тілінде.','Синтезделген дауысты тыңдау','Кантонша түпнұсқа','Алғашқы сөз','Ағылшынша көру'],
 fil:['Mga clip','Mga linya','Panoorin','EdUHK · Digital Museum of Cantonese','Dito nagsisimula ang clip. Sintetiko ang boses sa speaker. Bubukas sa YouTube ang orihinal. Maaaring may limitasyon sa lugar.','May sanggunian ang mga linya, pero hindi pa tiyak ang oras sa video.','Salin sa Cantonese mula sa Sintel. Ingles ang orihinal na video.','Pakinggan ang sintetikong tinig','Clip sa Cantonese','Unang linya','Panoorin sa Ingles'],
 ko:['원본 영상','대사 모음','원본 보기','EdUHK · 광둥어 디지털 박물관','영상은 이 대사로 시작해요. 스피커는 합성 음성이고 원본은 YouTube에서 열려요. 지역에 따라 재생이 제한될 수 있어요.','출처가 있는 대사로, 원본 영상의 재생 시점은 아직 확인되지 않았어요.','Sintel의 광둥어 번역이에요. 원본 영상은 영어로 재생돼요.','합성 음성 듣기','광둥어 원본','첫 대사','영어 원본 보기'],
 ru:['Отрывки','Цитаты','Смотреть','EdUHK · Цифровой музей кантонского языка','Фрагмент начинается с этой реплики. Динамик включает синтез речи. Оригинал откроется на YouTube. Возможны ограничения по регионам.','Цитаты из публикаций. Время реплики в оригинале пока не подтверждено.','Кантонская адаптация реплик из мультфильма Sintel. Оригинал на английском.','Слушать синтез речи','На кантонском','Первая реплика','Смотреть на английском']
}
function position41(row){
 if(row.kind!=='archive'||!/^[-\w]{11}$/.test(row.videoId)||!Number.isSafeInteger(row.start)||row.start<0||row.start>=86400)return null
 if(row.position!==(row.start===0?'clip-opening':'same-cut'))return null
 const u=new URL('https://www.youtube.com/watch')
 u.searchParams.set('v',row.videoId)
 u.searchParams.set('t',row.start+'s')
 return u.href
}

const archive41=[{"id":"hk41-no","kind":"archive","filmTitle":"失匙甲萬濶少爺","filmTitleEn":"The Scatterbrain","year":1956,"cantonese":"咁又唔得。","jyutping":"gam2 jau6 m4 dak1","zhHans":"这样又不行。","zhHant":"這樣又不行。","en":"That won't work either.","translations":{"kk":"Бұлай да болмайды.","fil":"Hindi rin puwede ’yan.","ko":"그것도 안 돼요.","ru":"Так тоже не получится."},"actor":"高魯泉","videoId":"i_0OoCdU7KA","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/vocabulary"}],"alias":"失匙夾萬 失匙夹万"},{"id":"hk41-admire","kind":"archive","filmTitle":"標準丈夫","filmTitleEn":"Standard Husband","year":1965,"cantonese":"唔係！我佩服你咋嘛！","jyutping":"m4 hai6 ngo5 pui3 fuk6 nei5 zaa1 maa3","zhHans":"不是！我只是佩服你嘛！","zhHant":"不是！我只是佩服你嘛！","en":"No! I just admire you, that's all!","translations":{"kk":"Жоқ, мен сізге тек тәнтімін!","fil":"Hindi! Hanga lang ako sa iyo!","ko":"아니, 그냥 네가 대단하다고 생각해서 그래!","ru":"Да нет, я просто вами восхищаюсь!"},"actor":"鄭君綿","videoId":"k8BchVA3Jig","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/vocabulary"}]},{"id":"hk41-brother","kind":"archive","filmTitle":"契爺艷史","filmTitleEn":"Foster-Daddy's Romantic Affairs","year":1952,"cantonese":"姐夫呀！","jyutping":"ze2 fu1 aa3","zhHans":"姐夫！","zhHant":"姐夫！","en":"Hey, brother-in-law!","translations":{"kk":"Жезде!","fil":"Bayaw!","ko":"형부!","ru":"Муж старшей сестры (обращение)."},"actor":"紅線女","videoId":"l2U0xqKDYng","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/vocabulary"}]},{"id":"hk41-guy","kind":"archive","filmTitle":"瘋狂酒吧","filmTitleEn":"The Mad Bar","year":1970,"cantonese":"吓，後面嗰單嘢呢都幾靚仔嘅。","jyutping":"haa1 hau6 min6 go2 daan1 je5 le1 dou1 gei2 leng3 zai2 ge2","zhHans":"哈，后面那个人还挺帅的。","zhHant":"哈，後面那個人還挺帥的。","en":"Hey, that guy back there is pretty good-looking.","translations":{"kk":"Ана арттағы жігіт әжептәуір сымбатты екен.","fil":"Ang guwapo pala ng lalaking nasa likod.","ko":"저 뒤에 있는 남자 꽤 잘생겼네.","ru":"А тот парень сзади довольно симпатичный."},"actor":"沈殿霞","videoId":"QvCzeYnlVhs","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/vocabulary"}]},{"id":"hk41-congee","kind":"archive","filmTitle":"歷盡滄桑一美人","filmTitleEn":"True Love","year":1958,"cantonese":"乜你哋食粥㗎？","jyutping":"mat1 nei5 dei6 sik6 zuk1 gaa4","zhHans":"你们怎么吃粥啊？","zhHant":"你們怎麼吃粥啊？","en":"You're having congee?","translations":{"kk":"Сендер күріш ботқасын жеп отырсыңдар ма?","fil":"Lugaw ang kinakain ninyo?","ko":"너희 죽 먹는 거야?","ru":"Вы что, рисовую кашу едите?"},"actor":"","videoId":"zzmtL0z2prQ","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/vocabulary"}]},{"id":"hk41-welcome","kind":"archive","filmTitle":"十月芥菜","filmTitleEn":"A Ready Lover","year":1952,"cantonese":"啊，世伯，請入嚟坐。","jyutping":"aa3 sai3 baak3 cing2 jap6 lai4 co5","zhHans":"啊，伯父，请进来坐。","zhHant":"啊，伯父，請進來坐。","en":"Oh, Uncle, come in and have a seat.","translations":{"kk":"Аға, төрлетіңіз, отырыңыз.","fil":"Tito, tuloy po kayo. Maupo po kayo.","ko":"아저씨, 들어와서 앉으세요.","ru":"Дядя, проходите, присаживайтесь."},"actor":"歐陽儉","videoId":"xfsQOOCegsw","start":0,"position":"clip-opening","reviewStatus":"questionable","provenance":[{"type":"museum-transcript","url":"https://hkseattle.wixsite.com/cantonesemuseum/term-of-address"}]}]
// Keep the sourced readings, without unsupported links to unrelated edits of films.
const highlights=[
 {"id":"hk39-cop","kind":"reported-line","filmTitle":"無間道","filmTitleEn":"Infernal Affairs","year":2002,"cantonese":"對唔住，我係差人。","jyutping":"deoi3 m4 zyu6 ngo5 hai6 caai1 jan4","zhHans":"对不起，我是警察。","zhHant":"對不起，我是警察。","en":"Sorry, I’m a cop.","translations":{"kk":"Кешіріңіз, мен полицеймін.","fil":"Pasensya na, pulis ako.","ko":"미안하지만 난 경찰이야.","ru":"Извини, я полицейский."},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/123886"}]},
 {"id":"hk39-sea","kind":"reported-line","filmTitle":"喜劇之王","filmTitleEn":"King of Comedy","year":1999,"cantonese":"努力！奮鬥！","jyutping":"nou5 lik6 fan5 dau3","zhHans":"努力！奋斗！","zhHant":"努力！奮鬥！","en":"Work hard! Keep fighting!","translations":{"kk":"Еңбектен! Күрес!","fil":"Magsikap! Lumaban!","ko":"노력하자! 분투하자!","ru":"Старайся! Борись!"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/976666"}]},
 {"id":"hk39-ten","kind":"reported-line","filmTitle":"葉問","filmTitleEn":"Ip Man","year":2008,"cantonese":"我要打十個！","jyutping":"ngo5 jiu3 daa2 sap6 go3","zhHans":"我要挑战十个人！","zhHant":"我要挑戰十個人！","en":"I’ll take on ten!","translations":{"kk":"Он адаммен жекпе-жекке шығамын!","fil":"Sasagupain ko silang sampu!","ko":"열 명과 싸우겠다!","ru":"Я выйду против десятерых!"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/411558"}]},
 {"id":"hk39-dream","kind":"reported-line","filmTitle":"少林足球","filmTitleEn":"Shaolin Soccer","year":2001,"cantonese":"做人如果冇夢想，咁同條鹹魚有咩分別呀？","jyutping":"zou6 jan4 jyu4 gwo2 mou5 mung6 soeng2 gam2 tung4 tiu4 haam4 jyu4 jau5 me1 fan1 bit6 aa3","zhHans":"做人如果没有梦想，那跟一条咸鱼有什么区别？","zhHant":"做人如果沒有夢想，那跟一條鹹魚有甚麼分別？","en":"Without dreams, how are we any different from a salted fish?","translations":{"kk":"Арманымыз болмаса, тұздалған балықтан не айырмамыз бар?","fil":"Kung wala tayong pangarap, ano ang pinagkaiba natin sa daing?","ko":"꿈이 없다면 소금에 절인 생선과 다를 게 뭐야?","ru":"Чем человек без мечты отличается от солёной рыбы?"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/976666"}]},
 {"id":"hk39-kung","kind":"reported-line","filmTitle":"功夫","filmTitleEn":"Kung Fu Hustle","year":2004,"cantonese":"想學呀？我教你！","jyutping":"soeng2 hok6 aa3 ngo5 gaau3 nei5","zhHans":"想学吗？我教你！","zhHant":"想學嗎？我教你！","en":"Want to learn? I’ll teach you!","translations":{"kk":"Үйренгің келе ме? Мен үйретемін!","fil":"Gusto mong matuto? Tuturuan kita!","ko":"배우고 싶어? 내가 가르쳐 줄게!","ru":"Хочешь научиться? Я тебя научу!"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/425753"}]},
 {"id":"hk39-dinner","kind":"reported-line","filmTitle":"飯戲攻心","filmTitleEn":"Table for Six","year":2022,"cantonese":"打開門，行出去，去遠啲。","jyutping":"daa2 hoi1 mun4 haang4 ceot1 heoi3 heoi3 jyun5 di1","zhHans":"打开门，走出去，走远一点。","zhHant":"打開門，走出去，走遠一點。","en":"Open the door. Step outside. Go a little further.","translations":{"kk":"Есікті аш. Далаға шық. Сәл алысырақ бар.","fil":"Buksan mo ang pinto. Lumabas ka. Lumayo ka pa nang kaunti.","ko":"문을 열고 나가. 조금 더 멀리 가 봐.","ru":"Открой дверь. Выйди. Пройди чуть дальше."},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/958786"}]},
 {"id":"hk39-ticket","kind":"reported-line","filmTitle":"花樣年華","filmTitleEn":"In the Mood for Love","year":2000,"cantonese":"如果有多一張船飛，你會唔會同我一齊走？","jyutping":"jyu4 gwo2 jau5 do1 jat1 zoeng1 syun4 fei1 nei5 wui5 m4 wui5 tung4 ngo5 jat1 cai4 zau2","zhHans":"如果多一张船票，你会跟我一起走吗？","zhHant":"如果多一張船票，你會跟我一起走嗎？","en":"If I had another boat ticket, would you leave with me?","translations":{"kk":"Тағы бір кеме билеті болса, менімен бірге кетер ме едің?","fil":"Kung may isa pa akong tiket sa barko, sasama ka ba sa akin?","ko":"배표가 한 장 더 있다면 나와 함께 떠날래요?","ru":"Если бы у меня был ещё один билет на корабль, ты бы уехала со мной?"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/656055"}]},
 {"id":"hk39-law","kind":"reported-line","filmTitle":"毒舌大狀","filmTitleEn":"A Guilty Conscience","year":2023,"cantonese":"法律面前人人平等。","jyutping":"faat3 leot6 min6 cin4 jan4 jan4 ping4 dang2","zhHans":"法律面前人人平等。","zhHant":"法律面前人人平等。","en":"Everyone is equal before the law.","translations":{"kk":"Заң алдында бәрі тең.","fil":"Pantay-pantay ang lahat sa harap ng batas.","ko":"법 앞에 모든 사람은 평등합니다.","ru":"Перед законом все равны."},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/1010706"}]},
 {"id":"hk39-caviar","kind":"reported-line","filmTitle":"門徒","filmTitleEn":"Protégé","year":2007,"cantonese":"一人一罐！","jyutping":"jat1 jan4 jat1 gun3","zhHans":"每人一罐！","zhHant":"每人一罐！","en":"One tin each!","translations":{"kk":"Әркімге бір қалбырдан!","fil":"Tig-iisang lata!","ko":"한 사람에 한 통씩!","ru":"Каждому по банке!"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/171965"}]},
 {"id":"hk39-fly","kind":"reported-line","filmTitle":"重慶森林","filmTitleEn":"Chungking Express","year":1994,"cantonese":"咁你想去邊呀？","jyutping":"gam2 nei5 soeng2 heoi3 bin1 aa3","zhHans":"那你想去哪里？","zhHant":"那你想去哪裡？","en":"So where would you like to go?","translations":{"kk":"Сонымен, қайда барғың келеді?","fil":"Saan mo gustong pumunta?","ko":"그럼 어디로 가고 싶어?","ru":"Так куда ты хочешь поехать?"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://matters.town/a/zt65mfz7wbhn"}]},
 {"id":"hk39-support","kind":"reported-line","filmTitle":"喜劇之王","filmTitleEn":"King of Comedy","year":1999,"cantonese":"我養你呀！","jyutping":"ngo5 joeng5 nei5 aa3","zhHans":"我养你啊！","zhHant":"我養你啊！","en":"I’ll support you!","translations":{"kk":"Мен сені асыраймын!","fil":"Ako ang bubuhay sa iyo!","ko":"내가 먹여 살릴게!","ru":"Я буду тебя содержать!"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/165501"}]},
 {"id":"hk39-hero","kind":"reported-line","filmTitle":"英雄本色","filmTitleEn":"A Better Tomorrow","year":1986,"cantonese":"我衰咗三年。","jyutping":"ngo5 seoi1 zo2 saam1 nin4","zhHans":"我落魄了三年。","zhHant":"我落魄了三年。","en":"I’ve been down and out for three years.","translations":{"kk":"Үш жыл бойы қиындық көрдім.","fil":"Tatlong taon akong lugmok.","ko":"난 3년 동안 밑바닥에서 살았어.","ru":"Три года я был на дне."},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/916130"}]},
 {"id":"hk39-who","kind":"reported-line","filmTitle":"無間道","filmTitleEn":"Infernal Affairs","year":2002,"cantonese":"邊個知呀？","jyutping":"bin1 go3 zi1 aa3","zhHans":"谁知道呢？","zhHant":"誰知道呢？","en":"Who knows?","translations":{"kk":"Кім біледі?","fil":"Sino ang nakakaalam?","ko":"누가 알겠어?","ru":"Кто знает?"},"reviewStatus":"questionable","provenance":[{"type":"reported-quote","url":"https://www.hk01.com/article/123886"}]}
]
const cinema39={
 "cn": {
  "practice": "情境练习",
  "source": "台词出处",
  "note": "按报道摘录，粤拼、译文和合成语音待复核。情境练习为原创，不是原片对白。",
  "intro": "跟着港片练粤语，听一听这句话是怎么说的。"
 },
 "tw": {
  "practice": "情境練習",
  "source": "對白出處",
  "note": "按報道摘錄，粵拼、譯文和合成語音待覆核。情境練習為原創，並非原片對白。",
  "intro": "跟着港片練粵語，聽一聽這句話是怎樣說的。"
 },
 "en": {
  "practice": "Practice",
  "source": "Source",
  "note": "Lines from published accounts. Readings, translations and synthetic voices await review. Practice lines are original exercises.",
  "intro": "Hear how Cantonese sounds on the big screen."
 },
 "kk": {
  "practice": "Жаттығу",
  "source": "Дереккөз",
  "note": "Мәтіндер баспасөзден. Оқылуы, аудармасы мен синтезделген дауысы тексеріледі. Жаттығу сөздері фильмнен алынбаған.",
  "intro": "Гонконг фильмдері арқылы кантон тілін үйреніңіз."
 },
 "fil": {
  "practice": "Pagsasanay",
  "source": "Sanggunian",
  "note": "Mula sa mga ulat. Susuriin pa ang bigkas, salin at sintetikong boses. Orihinal ang mga pagsasanay.",
  "intro": "Pakinggan ang Cantonese sa mga pelikulang Hong Kong."
 },
 "ko": {
  "practice": "연습",
  "source": "출처",
  "note": "보도 자료에서 인용했습니다. 발음과 번역, 합성 음성은 검토 전입니다. 연습 문장은 창작입니다.",
  "intro": "홍콩 영화로 광둥어 표현을 익혀 보세요."
 },
 "ru": {
  "practice": "Практика",
  "source": "Источник",
  "note": "Реплики из публикаций. Чтение, перевод и синтез речи требуют проверки. Упражнения написаны отдельно.",
  "intro": "Послушайте, как звучит кантонская речь в кино Гонконга."
 }
}

 const scenes=(window.CGHKScenes||[]).filter(row=>row.kind==='original-practice')
 const subtitles=window.CantoFilmLines||[]
 const count=archive41.length+highlights.length
 if(!count)return
 const labels={
  cn:["电影金句","选电影","慢速","场景出处","英文字幕改译","英文字幕与许可","暂时无法播放，请再试一次。"],
  tw:["電影金句","選電影","慢速","場景出處","英文字幕改譯","英文字幕與授權","暫時無法播放，請再試一次。"],
  en:["Movie lines","Choose a film","Slow","Scene reference","Adapted from English subtitles","English subtitles and licence","Unable to play. Please try again."],
  kk:["Кинодан үзінділер","Фильм таңдау","Баяу","Көрініс туралы","Ағылшынша субтитрлерден бейімделген","Ағылшынша субтитрлер мен лицензия","Дыбыс ойнатылмады. Қайталап көріңіз."],
  fil:["Mga linya sa pelikula","Pumili ng pelikula","Mabagal","Tungkol sa eksena","Halaw sa mga subtitle sa Ingles","Mga subtitle sa Ingles at lisensya","Hindi mapatugtog. Subukan ulit."],
  ko:["영화 속 명대사","영화 선택","느리게","장면 출처","영어 자막 각색","영어 자막 및 라이선스","재생할 수 없어요. 다시 시도해 주세요."],
  ru:["Фразы из кино","Выбрать фильм","Медленно","О сцене","Адаптация английских субтитров","Английские субтитры и лицензия","Не удалось воспроизвести. Попробуйте снова."]
 }
 const add=(parent,tag,text,cls)=>{
  const el=document.createElement(tag)
  if(text)el.textContent=text
  if(cls)el.className=cls
  parent.append(el)
  return el
 }
 const sites=new Set(['matters.town','hkseattle.wixsite.com','www.youtube.com','www.hk01.com','apps.orangenews.hk','theculturist.hk','durian.blender.org','creativecommons.org'])
 function link(parent,url,title){
  try{
   const u=new URL(url)
   if(u.protocol!=='https:'||u.username||u.password||u.port||!sites.has(u.hostname))return
   const a=add(parent,'a',title)
   a.href=u.href
   a.target='_blank'
   a.rel='noopener noreferrer'
   return a
  }catch{return}
 }
 const artwork=()=>{
  const reel=(x,y,degree,tint)=>`
   <g class="movie-reel-${x}">
    <circle cx="4" cy="3" r="36" fill="#177455"/>
    <circle r="36" fill="${tint}"/>
    <circle r="30.5" stroke="#fff8df" stroke-width="2" opacity=".9"/>
    <circle r="7" fill="#f7ffe7"/>
    <g fill="#286b55" stroke-width="2.4">${[0,60,120,180,240,300].map(a=>{
     const rad=(a+degree)*Math.PI/180
     return '<circle cx="'+(20.5*Math.sin(rad)).toFixed(2)+'" cy="'+(-20.5*Math.cos(rad)).toFixed(2)+'" r="6.6"/>'
    }).join('')}</g>
   </g>`
  return `<svg class="mix-art movie-art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 188" aria-hidden="true" focusable="false" fill="none">
   <defs>
    <pattern id="cg35-blocks" width="15" height="15" patternUnits="userSpaceOnUse">
     <rect x="1" y="1" width="7" height="9" rx="1.5" fill="#62b48d"/>
    </pattern>
    <linearGradient id="cg35-light"><stop stop-color="#fffde6" stop-opacity=".33"/><stop offset="1" stop-color="#fff7bb"/></linearGradient>
    <pattern id="cg35-slate" width="30" height="24" patternUnits="userSpaceOnUse" patternTransform="skewX(-29)">
     <rect width="15" height="24" fill="#fff7d5"/>
    </pattern>
    <path id="cg35-curl" d="M-14 184C61 191 85 120 157 136C218 150 227 194 316 168"/>
   </defs>
   <path d="M0 144Q64 110 98 118Q126 128 158 108Q198 76 236 95Q273 110 315 85Q352 59 389 71Q432 74 472 43Q514 4 540 16V188H0Z" fill="#a8dfbd"/>
   <circle cx="490" cy="27" r="42" fill="#ffedaa"/>
   <g fill="#7fcfa8">
    <path d="M0 126h44V79h26v31h10V69h27v42h35V79h32v31h15v-9h23v48h52v39H0zM424 170V93h27V35h14v-9h9v9h9v43h12V58h15v-5h8v5h11v23h11v107H424z"/>
    <path d="M81 66h24L88 31z"/>
   </g>
   <path d="M46 84h20v40H46zM84 72h20v60H84zm61 13h26v42h-26zm309-44h25v43h-25zm44 22h30v40h-30z" fill="url(#cg35-blocks)"/>
   <path d="M0 188Q58 141 145 155Q254 150 312 160Q470 164 540 129V188Z" fill="#69b88c"/>
   <path d="M242 101L0 3v172l242-50Z" fill="url(#cg35-light)"/>
   <path d="M108 64l106 40m-71 19l66-4" stroke="#fffce7" stroke-width="3" stroke-linecap="round" opacity=".91"/>
   <g fill="#fffcea">
    <path d="M187 25q1 13 13 14-12 1-13 14-1-13-13-14 12-1 13-14M451 5q1 9 10 10-9 1-10 10-2-9-10-10 8-1 10-10M159 92q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9"/>
    <circle cx="117" cy="34" r="4"/><circle cx="206" cy="56" r="3"/><circle cx="429" cy="37" r="4"/>
   </g>
   <path d="M251 41q2 10 11 11-9 1-11 11-1-10-10-11 9-1 10-11" fill="#269368"/>
   <ellipse cx="361" cy="173" rx="157" ry="9" fill="#317d61" opacity=".58"/>
   <g stroke="#164f40" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M304 149l-11 21h16l13-21m57 0l9 21h16l-10-21" fill="#28684e"/>
    <path d="M304 55l21 44m58-42l-10 34" stroke-width="12"/>
    ${reel(310,48,-15,'#fff2bd')}${reel(392,45,18,'#9ce5bb')}
    <rect x="283" y="79" width="150" height="78" rx="15" fill="#127456"/>
    <rect x="275" y="79" width="147" height="78" rx="15" fill="#45c18c"/>
    <path d="M288 85h117" stroke="#9bf1bc" stroke-width="3"/>
    <rect x="300" y="95" width="97" height="45" rx="10" fill="#f7f2cc"/>
    <path d="M314 108h26m-26 9h26m-26 9h26" stroke-width="3.5"/>
    <circle cx="375" cy="117" r="12" fill="#ffa272"/><path d="M375 117l6-7" stroke-width="3"/>
    <path d="M278 97h-13l-16-9v50l16-9h13z" fill="#ffe0a2"/>
    <rect x="235" y="86" width="18" height="54" rx="7" fill="#ff9e66"/>
    <rect x="228" y="86" width="13" height="54" rx="6" fill="#fff5c5"/>
    <path d="M264 99v28"/>
    <g class="movie-board">
     <rect y="13" width="104" height="68" rx="8" fill="#1d6e54"/>
     <path d="M1 14h102v17H1z" fill="url(#cg35-slate)"/>
     <g class="movie-hinge">
      <rect y="-2" width="104" height="17" rx="3" fill="#164f40"/>
      <rect y="-2" width="104" height="17" rx="3" fill="url(#cg35-slate)"/>
     </g>
     <path d="M1 12h12l9 18H1Z" fill="#ffab70"/>
     <circle cx="9" cy="22" r="2.5" fill="#164f40" stroke="none"/>
     <path d="M12 44h47m-47 10h80m-80 14h80m-51-14v14m19-14v14" stroke="#fff4ca" stroke-width="2.7"/>
    </g>
   </g>
   <g stroke="#164f40" fill="none">
    <use href="#cg35-curl" stroke-width="31"/>
    <use href="#cg35-curl" stroke="#f8d39c" stroke-width="16" stroke-dasharray="20 4"/>
    <use href="#cg35-curl" y="-11" stroke="#fff9dd" stroke-width="2.6" stroke-dasharray="3.5 4.4"/>
    <use href="#cg35-curl" y="11" stroke="#fff9dd" stroke-width="2.6" stroke-dasharray="3.5 4.4"/>
   </g>
  </svg>`
 }
 const words={
  cn:['返回','从港片场景到动画对白，听一句，跟着说一句。','全部','港片练习','字幕改译','全部影片','搜片名、粤语、粤拼或释义','清空搜索','播放语速','播放粤语','没有找到相关句子','清除筛选','句','正常','港片为原创情景练习，非电影原话。文句与合成语音均待母语者复核。'],
  tw:['返回','從港片場景到動畫對白，聽一句，跟著說一句。','全部','港片練習','字幕改譯','全部電影','搜尋片名、粵語、粵拼或釋義','清除搜尋','播放速度','播放粵語','找不到相關句子','清除篩選','句','正常','港片部分為原創情境練習，非電影原對白。文句與合成語音均待母語者覆核。'],
  en:['Back','Listen and repeat with scenes inspired by Hong Kong films and animation.','All','HK scenes','Subtitles','All films','Search films, lines or meanings','Clear search','Playback speed','Play Cantonese','No matching lines','Clear filters','lines','Normal','The Hong Kong scenes use original practice lines, not film quotes. All texts and synthetic voices await native review.'],
  kk:['Артқа','Кино мен анимация әлеміне еніп, естігеніңізді қайталаңыз.','Бәрі','Гонконг','Субтитр','Фильмдер','Фильм не сөз іздеу','Тазалау','Оқу жылдамдығы','Кантонша тыңдау','Сөйлем табылмады','Сүзгіні тазалау','сөйлем','Қалыпты','Гонконг фильмдері бойынша жазылған жаттығулар диалогты сөзбе-сөз қайталамайды. Мәтін мен жасанды дауысты тіл иелері әлі тексерген жоқ.'],
  fil:['Bumalik','Makinig at sumabay sa mga eksenang hango sa pelikula at animasyon.','Lahat','Hong Kong','Subtitle','Mga pelikula','Maghanap ng pelikula o salita','Burahin','Bilis','Pakinggan sa Cantonese','Walang tugmang linya','Alisin ang mga filter','linya','Normal','Sariling pagsasanay ang mga halaw sa pelikulang Hong Kong, hindi eksaktong diyalogo. Susuriin pa ng mga katutubong tagapagsalita ang teksto at sintetikong boses.'],
  ko:['뒤로','홍콩 영화와 애니메이션 속 상황을 떠올리며 듣고 따라 해 보세요.','전체','홍콩 영화','자막 각색','모든 영화','영화, 문장, 뜻 검색','검색 지우기','재생 속도','광둥어 듣기','일치하는 문장이 없어요','필터 지우기','문장','보통','홍콩 영화 장면을 바탕으로 만든 연습 문장으로 실제 대사와 다릅니다. 문장과 합성 음성은 원어민 검토 전입니다.'],
  ru:['Назад','Слушайте и повторяйте фразы из мира кино и анимации.','Все','Гонконг','Субтитры','Все фильмы','Поиск по фильмам и фразам','Очистить','Скорость','Слушать на кантонском','Ничего не найдено','Сбросить фильтры','фраз','Обычно','Учебные фразы по мотивам гонконгских фильмов не являются дословными цитатами. Текст и синтезированная речь ждут проверки носителями языка.']
 }
 const icons={
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  voice:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
  play:'<path d="M3 9v6h4l5 4V5L7 9H3Zm13-1c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  clear:'<path d="m6 6 12 12M18 6 6 18"/>',
  arrow:'<path d="M6 18 18 6M7 6h11v11"/>',
  film:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M7 4v16M17 4v16M2 9h5m10 0h5M2 15h5m10 0h5"/>',
  down:'<path d="m6 9 6 6 6-6"/>'
 }
 function icon(parent,name){
  parent.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>')
 }
 function button(parent,cls,text,label,act){
  const b=add(parent,'button',text,cls)
  b.type='button'
  if(label)b.setAttribute('aria-label',label)
  b.onclick=act
  return b
 }
 const norm=value=>String(value??'').normalize('NFKC').toLowerCase()
  .replace(/[瘋標準艷歷盡魯鄭綿歐陽儉鄧濶爺萬紅線陳曉劉張東黃潤華髮]/gu,x=>'疯标准艳历尽鲁郑绵欧阳俭邓阔爷万红线陈晓刘张东黄润华发'['瘋標準艷歷盡魯鄭綿歐陽儉鄧濶爺萬紅線陳曉劉張東黃潤華髮'.indexOf(x)])
  .replace(/[無間劇壞葉問戰點麥蘿嚦財門裡個佢頭趕時淨諗練會當習棄幫聽見話書過]/gu,t=>'无间剧坏叶问战点麦萝呖财门里个佢头赶时净谂练会当习弃帮听见话书过'['無間劇壞葉問戰點麥蘿嚦財門裡個佢頭趕時淨諗練會當習棄幫聽見話書過'.indexOf(t)])
  .replace(/[\s\p{P}]/gu,'')
 function open(locale){
  if(document.querySelector('dialog[open]'))return
  if(!Object.hasOwn(labels,locale))locale='en'
  const [title,choose,slow,reference,adapted,credits,failed]=labels[locale]
  const [back,description,all,hk,subs,every,query,clearText,speedLabel,listen,noRows,resetText,unit,normal,note]=words[locale]
  const txt=cinema39[locale],nav=filmNav41[locale]
  const chinese=locale==='cn'||locale==='tw'
  const opener=document.querySelector('[data-a="film"]')
  const stop=()=>window.CGVoice?.stop()
  stop()
  const box=document.createElement('dialog')
  box.className='cg-film cg-mix cg-movie35'
  box.setAttribute('aria-labelledby','cg-film-title')
  box.setAttribute('aria-describedby','cg-film-note')
  const top=add(box,'div',null,'mix-top')
  const bar=add(top,'div',null,'mix-bar')
  const done=button(bar,'mix-close',null,back,()=>box.close())
  icon(done,'back')
  done.title=back
  add(done,'span','CantoGo')
  const voice=add(bar,'div',null,'mix-voice cg-film-voice')
  const select=window.CGVoicePicker?.mount(voice,locale,true)
  const showName=()=>{
   if(select)select.parentElement.dataset.short=select.selectedOptions[0]?.textContent.split(' · ')[0]||''
  }
  showName()
  select?.classList.add('demo-voice')
  icon(voice,'voice')
  window.addEventListener('cg-voice-change',showName)
  window.addEventListener('storage',showName)
  const speed=add(bar,'div',null,'mix-speed')
  speed.setAttribute('role','group')
  speed.setAttribute('aria-label',speedLabel)
  let slower=false
  for(const [index,text] of [normal,slow].entries()){
   const rate=button(speed,'mix-rate',text,null,()=>{
    if(slower===!!index)return
    stop()
    slower=!!index
    for(const btn of speed.children)btn.setAttribute('aria-pressed',String(btn===rate))
   })
   rate.setAttribute('aria-pressed',String(!index))
  }
  const page=add(box,'div',null,'mix-inner')
  const banner=add(page,'div',null,'mix-banner')
  const intro=add(banner,'div',null,'mix-intro')
  add(intro,'div','CANTO CINEMA','mix-kicker')
  add(intro,'h2',title).id='cg-film-title'
  add(intro,'p',txt.intro)
  banner.insertAdjacentHTML('beforeend',artwork())
  const controls=add(page,'div',null,'mix-controls')
  const tabs=add(controls,'div',null,'mix-tabs')
  tabs.setAttribute('role','group')
  tabs.setAttribute('aria-label',title)
  const facet=add(controls,'label',null,'mix-facet')
  icon(facet,'film')
  const picker=add(facet,'select',null,'mix-topic cg-film-jump')
  picker.setAttribute('aria-label',choose)
  add(picker,'option',every).value=''
  icon(facet,'down')
  const search=add(controls,'div',null,'mix-find')
  icon(search,'search')
  const input=add(search,'input',null,'mix-search')
  input.placeholder=({cn:'搜片名或句子',tw:'搜尋片名或句子',en:'Search lines',ru:'Поиск',fil:'Maghanap',kk:'Іздеу',ko:'영화나 문장 검색'})[locale]
  input.type='search'
  input.autocomplete='off'
  input.setAttribute('aria-label',query)
  const clear=button(search,'mix-clear',null,clearText,()=>{input.value='';paint();input.focus()})
  icon(clear,'clear')
  const live=add(page,'div',null,'mix-live')
  const filmNote=add(page,'p',nav[4],'cg39-note')
  live.setAttribute('role','status')
  const list=add(page,'div',null,'mix-rows')
  let mode=0
  const names=new Set()
  const models=[]
  const watch=new MutationObserver(records=>{
   for(const {target} of records){
    const action=target.dataset.cgSpeaking?target.textContent:nav[7]
    target.setAttribute('aria-label',action+' · '+target.dataset.heading)
   }
  })
  function card(row,isScene){
   const src=row.provenance[0],quote=row.kind==='reported-line',original=row.kind==='archive'
   const part=add(list,'article',null,'mix-entry')
   part.dataset.entry=row.id||''
   part.dataset.kind=original?'archive':quote?'quote':isScene?'scene':'subtitle'
   const name=isScene?(chinese?row.filmTitle:row.filmTitleEn):src.title
   const key=isScene?name+' · '+row.year:name
   if(!names.has(key)){
    names.add(key)
    add(picker,'option',key).value=key
   }
   const caption=add(part,'div',null,'cg-film-caption')
   const film=add(caption,'strong',null,'movie-tag')
   icon(film,'film')
   add(film,'span',name).lang=isScene&&chinese?'zh-Hant':'en'
   add(caption,'span',isScene?String(row.year):src.start.slice(3,8),'movie-date')
   const line=add(part,'div',null,'mix-line')
   const lead=add(line,'div',null,'mix-info')
   const sentence=add(lead,'h3',null,'mix-headword')
   sentence.lang='yue-HK'
   sentence.id='cg-line-'+models.length
   part.setAttribute('aria-labelledby',sentence.id)
   const focus=isScene&&row.focus?row.cantonese.indexOf(row.focus):-1
   if(focus<0)sentence.textContent=row.cantonese
   else{
    sentence.append(row.cantonese.slice(0,focus))
    add(sentence,'em',row.focus)
    sentence.append(row.cantonese.slice(focus+row.focus.length))
   }
   add(lead,'p',row.jyutping,'mix-jp film-jp').lang='yue-Latn'
   const actions=add(line,'div',null,'mix-actions cg-film-actions')
   const b=button(actions,'mix-sound demo-rate',null,listen+' · '+row.cantonese,async()=>{
    if(b.getAttribute('aria-busy')==='true')return
    status.textContent=''
    try{
     const success=await window.CGVoice.playLine(row,slower,b,status)
     if(success===false&&box.open&&!status.textContent)status.textContent=failed
    }catch{
     if(box.open&&part.isConnected)status.textContent=failed
    }
   })
   icon(b,'play')
   b.dataset.heading=row.cantonese
   b.title=nav[7]+' · '+row.cantonese
   b.setAttribute('aria-label',b.title)
   watch.observe(b,{childList:true})
   const strip=add(part,'div',null,'movie-translation')
   const meaning=locale==='cn'?row.zhHans:locale==='tw'?row.zhHant:locale==='en'?row.en:row.translations?.[locale]
   if(meaning)add(strip,'p',meaning,'mix-gloss cg-film-meaning').lang=({cn:'zh-Hans',tw:'zh-Hant'})[locale]||locale
   if(!isScene&&locale!=='en'&&row.en!==meaning)add(strip,'p',row.en,'cg-film-original').lang='en'
   const refText=original?row.publisher||nav[3]:quote?txt.source:isScene?reference:adapted
   const source=link(strip,isScene?src.url:src.rightsUrl,refText)
   if(source){
    source.setAttribute('aria-label',refText+' · '+key)
    icon(source,'arrow')
   }
   if(original||!isScene){
    const panel=add(part,'div',null,'cg39-video')
    const openVideo=(url,label)=>{
     if(!url)return
     const a=link(panel,url,label)
     if(!a)return
     a.classList.add('cg39-play')
     a.setAttribute('aria-label',label+' · '+name+' · '+row.cantonese)
     a.insertAdjacentHTML('afterbegin','<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6 4.8a1.5 1.5 0 0 1 2.25-1.3l12 7.2a1.5 1.5 0 0 1 0 2.6l-12 7.2A1.5 1.5 0 0 1 6 19.2z"/></svg>')
     a.onclick=stop
    }
    if(original){
     const time=row.start?Math.floor(row.start/60)+':'+String(row.start%60).padStart(2,'0'):nav[9]
     openVideo(position41(row),nav[2]+' · '+time)
     if(row.actor)add(panel,'span',row.actor,'archive-cast')
    }else{
     const [h,m,se]=src.start.split(',')[0].split(':').map(Number)
     openVideo('https://www.youtube.com/watch?v=eRsGyueVLvQ&t='+Math.max(0,h*3600+m*60+se-1)+'s',nav[10]+' · '+src.start.slice(3,8))
    }
   }
   const status=add(part,'div',null,'mix-state cg-film-feedback')
   status.setAttribute('role','status')
   const keywords=[name,key,row.actor,row.year,row.alias,row.filmTitle,row.filmTitleEn,row.cantonese,row.jyutping,row.jyutping.replace(/\d/g,''),row.zhHans,row.zhHant,row.en,meaning]
   models.push({el:part,key,type:original?0:quote?1:isScene?3:2,keywords:keywords.map(norm)})
  }
  archive41.forEach(row=>card(row,true))
  highlights.forEach(row=>card(row,true))
  scenes.forEach(row=>card(row,true))
  subtitles.forEach(row=>card(row,false))
  const filters=[nav[0],nav[1],subs,txt.practice].map((text,n)=>{
   const tab=button(tabs,'mix-filter',null,null,()=>{if(exact){exact=null;input.value=''}mode=n;picker.value='';paint()})
   add(tab,'span',text)
   add(tab,'span',null,'mix-tally')
   return tab
  })
  const empty=add(list,'div',null,'mix-empty')
  icon(empty,'search')
  add(empty,'strong',noRows)
  button(empty,'mix-reset',resetText,null,()=>{input.value='';picker.value='';paint();input.focus()})
  filmNote.id='cg-film-note'
  add(page,'p',txt.note,'mix-note')
  if(subtitles.length){
   const src=subtitles[0].provenance[0]
   const foot=add(page,'footer')
   add(foot,'strong',src.title+' · '+credits)
   add(foot,'p',src.creator,'cg-film-credit').lang='en'
   const links=add(foot,'div')
   link(links,src.url,'Sintel EN (.srt)')
   link(links,src.licenseUrl,'CC BY 3.0')
   link(links,src.rightsUrl,'Blender Foundation')
  }
  function paint(){
   stop()
   if(exact&&!input.value)exact=null
   const q=exact?'':norm(input.value),counts=[0,0,0,0]
   let matches=0
   for(const model of models){
    const hit=!q||model.keywords.some(w=>w.includes(q))
    if(hit)counts[model.type]++
    const show=hit&&(!exact||model.el.dataset.entry===exact.id)&&model.type===mode&&(!picker.value||model.key===picker.value)
    model.el.hidden=!show
    if(show)matches++
   }
   filters.forEach((tab,i)=>{
    tab.lastChild.textContent=String(counts[i])
    tab.setAttribute('aria-pressed',String(mode===i))
   })
   for(const opt of picker.options)if(opt.value){
    opt.hidden=opt.disabled=!models.some(m=>m.type===mode&&m.key===opt.value)
   }
   filmNote.textContent=[nav[4],nav[5],nav[6],note][mode]
   const creditsRow=page.querySelector('footer')
   if(creditsRow)creditsRow.hidden=mode!==2
   clear.hidden=!input.value
   empty.hidden=matches>0
   live.textContent=matches?matches+' '+unit:noRows
   if(box.scrollTop>controls.offsetTop-top.offsetHeight)box.scrollTop=Math.max(0,controls.offsetTop-top.offsetHeight-12)
  }
  picker.onchange=()=>{input.value='';paint()}
  const requested=location.hash==='#film'?new URLSearchParams(location.search).get('line'):null
  let exact=requested&&archive41.find(r=>r.id===requested)
  if(exact)input.value=exact.cantonese
  input.oninput=()=>{exact=null;paint()}
  box.onkeydown=e=>{
   e.stopPropagation()
   box.classList.remove('mx-initial')
   if(e.key==='Escape'){
    e.preventDefault()
    box.close()
   }else if(e.key==='Tab'){
    const controls=[...box.querySelectorAll('button:enabled,select:enabled,input:enabled,a[href]')].filter(n=>n.getClientRects().length)
    const last=controls[controls.length-1]
    if(e.shiftKey&&document.activeElement===done){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();done.focus()}
   }
  }
  box.onclick=e=>e.stopPropagation()
  box.onclose=()=>{
   watch.disconnect()
   window.removeEventListener('cg-voice-change',showName)
   window.removeEventListener('storage',showName)
   try{stop()}finally{
    box.remove()
    if(opener?.isConnected && document.activeElement===document.body)opener.focus({preventScroll:true})
   }
  }
  if(!opener?.matches(':focus-visible'))box.classList.add('mx-initial')
  document.body.append(box)
  paint()
  box.showModal()
  done.focus({preventScroll:true})
 }
 window.CantoFilm=Object.freeze({title:key=>(labels[key]||labels.en)[0],open,count,summary:l=>{const n=filmNav41[l]||filmNav41.en;return n[0]+' '+archive41.length+' · '+n[1]+' '+highlights.length}})
})()
;
window.CGMixData={"groups":{"topic:greet":["日常问候","日常問候","Greetings",[0,1,2,3,4,5,6,7,8,9]],"topic:food":["茶餐厅","茶餐廳","Café",[10,11,12,13,14,15,16,17,18,19,20,21,287,288,289]],"topic:travel":["搭车出行","搭車出行","Transport",[22,23,24,25,26,27,28,29,30,31,32,33,284,285]],"topic:shop":["购物付款","購物付款","Shopping",[34,35,36,37,38,39,40,41,42,43,44,45,298,299]],"topic:daily":["日常表达","日常表達","Everyday",[46,47,48,49,50,51,52,53,54,55,56,57,293]],"topic:work":["工作职场","工作職場","Work",[58,59,60,61,62,63,64,65,66,67,68,69,296]],"topic:family":["人物关系","人物關係","People",[70,71,72,73,74,75,76,77,78,79]],"topic:health":["健康身体","健康身體","Health",[80,81,82,83,84,85,86,87,88,89,90,91]],"topic:feelings":["情绪感受","情緒感受","Feelings",[92,93,94,95,96,97,98,99,100,101,102,103]],"topic:nature":["自然环境","自然環境","Nature",[104,105,106,107,108,109,110,111,112,113,114,115]],"topic:canteen":["食堂点餐","飯堂點餐","Campus dining",[116,117,118,119,120,121,122,123,124,125,126,127,290,291]],"topic:directions":["教室问路","課室問路","Finding a classroom",[128,129,130,131,132,133,134,135,136,137,138,139,286]],"topic:teamwork":["小组作业","小組功課","Group projects",[140,141,142,143,144,145,146,147,148,149,150,151]],"topic:classmates":["认识同学","認識同學","Meeting classmates",[152,153,154,155,156,157,158,159,160,161,162,163]],"topic:dorm":["宿舍生活","宿舍生活","Life in halls",[164,165,166,167,168,169,170,171,172,173,174,175,292]],"topic:library":["图书馆","圖書館","At the library",[176,177,178,179,180,181,182,183,184,185,186,187]],"topic:clubs":["社团活动","學會活動","Clubs and societies",[188,189,190,191,192,193,194,195,196,197,198,199,294,295]],"topic:internship":["实习面试","實習面試","Internship interviews",[200,201,202,203,204,205,206,207,208,209,210,211]],"topic:clinic":["看医生","睇醫生","At the clinic",[212,213,214,215,216,217,218,219,220,221,222,223]],"topic:social":["日常社交","日常社交","Making plans",[224,225,226,227,228,229,230,231,232,233,234,235,297]],"book:talk":["交流与表达","交流與表達","Communication",[0,1,2,3,4,5,6,7,8,9,224,225,226,227,228,229,230,231,232,233,234,235,297]],"book:food":["饮食与烹饪","飲食與烹飪","Food & cooking",[10,11,12,13,14,15,16,17,18,19,20,21,116,117,118,119,120,121,122,123,124,125,126,127,287,288,289,290,291]],"book:motion":["交通与移动","交通與移動","Travel & motion",[22,23,24,25,26,27,28,29,30,31,32,33,284,285]],"book:trade":["消费与经济","消費與經濟","Money & trade",[34,35,36,37,38,39,40,41,42,43,44,45,298,299]],"book:action":["日常动作","日常動作","Everyday actions",[46,47,48,49,50,51,52,53,54,55,56,57,293]],"book:people":["身份与职业","身份與職業","People & professions",[200,201,202,203,204,205,206,207,208,209,210,211]],"book:society":["社会与关系","社會與關係","Society & relationships",[70,71,72,73,74,75,76,77,78,79,152,153,154,155,156,157,158,159,160,161,162,163,188,189,190,191,192,193,194,195,196,197,198,199,294,295]],"book:body":["身体与健康","身體與健康","Body & health",[80,81,82,83,84,85,86,87,88,89,90,91,212,213,214,215,216,217,218,219,220,221,222,223]],"book:mood":["心情与性格","心情與性格","Feelings & character",[92,93,94,95,96,97,98,99,100,101,102,103]],"book:nature":["天地与自然","天地與自然","Nature & matter",[104,105,106,107,108,109,110,111,112,113,114,115]],"book:life":["动物与植物","動物與植物","Animals & plants",[236,237,238,239,240,241,299]],"book:place":["地理与空间","地理與空間","Places & space",[128,129,130,131,132,133,134,135,136,137,138,139,164,165,166,167,168,169,170,171,172,173,174,175,286,292]],"book:tools":["日用品与工具","日用品與工具","Objects & tools",[167,172,181,242,243,244,245,246,247,294,295]],"book:mind":["学习与思考","學習與思考","Learning & thought",[140,141,142,143,144,145,146,147,148,149,150,151,176,177,178,179,180,181,182,183,184,185,186,187]],"book:built":["建筑与科技","建築與科技","Buildings & technology",[26,31,133,135,170,248,249,250,251,252,253,286]],"book:culture":["文化与艺术","文化與藝術","Culture & arts",[198,254,255,256,257,258,259,294,295,298]],"book:public":["公共事务","公共事務","Public affairs",[174,215,260,261,262,263,264,265]],"book:time":["时间与数量","時間與數量","Time & quantity",[20,29,60,61,161,179,266,267,268,269,270,271]],"book:state":["情况与变化","情況與變化","Events & change",[30,48,57,64,272,273,274,275,276,277]],"book:quality":["外观与特征","外觀與特徵","Appearance & qualities",[41,87,278,279,280,281,282,283]],"book:spoken32":["日常口语补充","日常口語補充","Everyday Cantonese",[0,1,2,3,4,5,6,7,8,9,46,47,48,49,50,51,52,53,54,55,56,57,224,225,226,227,228,229,230,231,232,233,234,235,293,297]]},"rows":[["hi","講聲 hi","gong2 seng1 hi","打个招呼","打個招呼","say hi","見到佢就講聲 hi 啦。","见到他就打个招呼吧。","見到他就打個招呼吧。","Say hi when you see him.","mix"],["hello","講句 hello","gong2 geoi3 hello","跟人问声好","跟人問聲好","say hello to someone","入去記得同大家講句 hello。","进去记得跟大家问好。","進去記得跟大家問好。","Remember to say hello to everyone when you go in.","mix"],["morning","講聲 morning","gong2 seng1 morning","说声早安","說聲早安","say good morning","佢朝朝都同我講聲 morning。","他每天早上都跟我说早安。","他每天早上都跟我說早安。","He says good morning to me every day.","mix"],["bye","講 bye","gong2 bye","说再见","說再見","say bye","我都未講 bye，佢就收咗線。","我还没说再见，他就挂了电话。","我還沒說再見，他就掛了電話。","He hung up before I could say bye.","mix"],["thanks","講聲 thanks","gong2 seng1 thanks","说声谢谢","說聲謝謝","say thanks","幫我同佢講聲 thanks。","帮我跟她说声谢谢。","幫我跟她說聲謝謝。","Say thanks to her for me.","mix"],["sorry","講 sorry","gong2 sorry","道歉","道歉","say sorry","我遲到，梗係要講 sorry 啦。","我迟到了，当然要道歉。","我遲到了，當然要道歉。","Of course I should say sorry for being late.","mix"],["welcome","好 welcome","hou2 welcome","很欢迎","很歡迎","very welcome","你帶埋朋友嚟都好 welcome 㗎。","也很欢迎你带朋友来。","也很歡迎你帶朋友來。","You're very welcome to bring a friend along.","mix"],["take care","講聲 take care","gong2 seng1 take care","叮嘱对方保重","叮囑對方保重","tell someone to take care","臨走前，佢同我講咗聲 take care。","临走前，他让我保重。","臨走前，他讓我保重。","He told me to take care before he left.","mix"],["long time no see","一句 long time no see","jat1 geoi3 long time no see","一句好久不见","一句好久不見","a greeting after a long time apart","佢一見到我就講咗句 long time no see。","他一见我就说了句好久不见。","他一見我就說了句好久不見。","The moment he saw me, he said, “Long time no see.”","mix"],["happy birthday","祝你 happy birthday","zuk1 nei5 happy birthday","祝你生日快乐","祝你生日快樂","wish you a happy birthday","我特登打嚟祝你 happy birthday！","我特意打来祝你生日快乐！","我特意打來祝你生日快樂！","I called just to wish you a happy birthday!","mix"],["set","叫個 set","giu3 go3 set","点一份套餐","點一份套餐","order a set meal","呢個 set 包唔包嘢飲？","这份套餐含饮料吗？","這份套餐含飲料嗎？","Does this set meal come with a drink?","mix"],["menu","睇 menu","tai2 menu","看菜单","看菜單","look at the menu","唔該，我想睇吓個 menu。","麻烦你，我想看一下菜单。","麻煩你，我想看一下菜單。","Could I see the menu, please?","mix"],["order","落 order","lok6 order","下单点餐","下單點餐","place an order","我哋未落 order，想再睇吓。","我们还没点餐，想再看看。","我們還沒點餐，想再看看。","We're not ready to order yet. We'd like another minute.","mix"],["toast","食 toast","sik6 toast","吃烤面包","喫烤麪包","have toast","我朝早通常食 toast。","我早上通常吃烤面包。","我早上通常喫烤麪包。","I usually have toast for breakfast.","mix"],["sandwich","雞蛋 sandwich","gai1 daan2 sandwich","鸡蛋三明治","雞蛋三明治","egg sandwich","我要份雞蛋 sandwich，唔該。","请给我一份鸡蛋三明治。","請給我一份雞蛋三明治。","An egg sandwich, please.","mix"],["combo","早餐 combo","zou2 caan1 combo","早餐组合","早餐組合","breakfast combo","早餐 combo 可唔可以轉凍飲？","早餐组合能换成冷饮吗？","早餐組合能換成冷飲嗎？","Can I switch to a cold drink with the breakfast combo?","mix"],["refill","免費 refill","min5 fai3 refill","免费续杯","免費續杯","free refills","杯咖啡有冇免費 refill 㗎？","这杯咖啡能免费续杯吗？","這杯咖啡能免費續杯嗎？","Does the coffee come with free refills?","mix"],["takeaway","叫 takeaway","giu3 takeaway","点外带餐","點外帶餐","order food to go","今日趕時間，叫 takeaway 啦。","今天赶时间，点外带吧。","今天趕時間，點外帶吧。","We're in a rush today. Let's get it to go.","mix"],["lunch","食 lunch","sik6 lunch","吃午饭","喫午飯","have lunch","一齊去茶餐廳食 lunch 丫？","一起去茶餐厅吃午饭好吗？","一起去茶餐廳喫午飯好嗎？","Want to grab lunch at a cha chaan teng?","mix"],["tea","食 tea","sik6 tea","吃下午茶","喫下午茶","have afternoon tea","三點幾喇，落樓食 tea 啦。","三点多了，下楼吃下午茶吧。","三點多了，下樓喫下午茶吧。","It's past three. Let's go downstairs for afternoon tea.","mix"],["last order","幾點 last order","gei2 dim2 last order","几点停止点餐","幾點停止點餐","what time the kitchen takes its last order","唔該，今晚幾點 last order？","请问今晚几点停止点餐？","請問今晚幾點停止點餐？","What time is the last order tonight?","mix"],["QR code","掃 QR code","sou3 QR code","扫二维码","掃二維碼","scan a QR code","要掃枱面個 QR code 先落到單。","要扫桌上的二维码才能点餐。","要掃桌上的二維碼才能點餐。","Scan the QR code on the table to order.","mix"],["Uber","叫 Uber","giu3 Uber","叫网约车","叫網約車","book an Uber","咁夜冇車喇，叫 Uber 啦。","这么晚没车了，叫辆网约车吧。","這麼晚沒車了，叫輛網約車吧。","It's too late for the bus. Let's get an Uber.","mix"],["taxi","搭 taxi","daap3 taxi","坐出租车","坐出租車","take a taxi","我哋四個人，搭 taxi 抵啲。","我们四个人，坐出租车划算些。","我們四個人，坐出租車划算些。","With four of us, a taxi works out cheaper.","mix"],["MTR","搭 MTR","daap3 MTR","坐港铁","坐港鐵","take the MTR","去中環搭 MTR 快啲。","去中环坐港铁快些。","去中環坐港鐵快些。","The MTR is quicker to Central.","mix"],["exit","邊個 exit","bin1 go3 exit","哪个出口","哪個出口","which exit","我喺金鐘站，行邊個 exit 呀？","我在金钟站，走哪个出口？","我在金鐘站，走哪個出口？","I'm at Admiralty station. Which exit should I take?","mix"],["lift","搭 lift","daap3 lift","坐电梯","坐電梯","take the lift","你有行李，搭 lift 落去啦。","你有行李，坐电梯下去吧。","你有行李，坐電梯下去吧。","You have luggage. Take the lift down.","mix"],["van","客貨 van","haak3 fo3 van","客货两用面包车","客貨兩用麪包車","passenger and goods van","要搬咁多箱，叫架客貨 van 啦。","要搬这么多箱子，叫辆面包车吧。","要搬這麼多箱子，叫輛麪包車吧。","Let's hire a van for all these boxes.","mix"],["shuttle bus","搭 shuttle bus","daap3 shuttle bus","坐接驳巴士","坐接駁巴士","take the shuttle bus","去酒店嘅 shuttle bus 喺邊度搭？","去酒店的接驳巴士在哪里坐？","去酒店的接駁巴士在哪裏坐？","Where can I catch the hotel shuttle?","mix"],["peak hour","避開 peak hour","bei6 hoi1 peak hour","避开高峰期","避開高峯期","avoid rush hour","早少少出門口，避開 peak hour。","早一点出门，避开高峰期。","早一點出門，避開高峯期。","Leave a little earlier to avoid rush hour.","mix"],["delay","班車 delay 咗","baan1 ce1 delay zo2","车晚点了","車晚點了","the bus or train is delayed","班車 delay 咗十分鐘。","这班车晚点了十分钟。","這班車晚點了十分鐘。","The bus is running ten minutes late.","mix"],["GPS","開 GPS","hoi1 GPS","打开定位","打開定位","turn on GPS","開 GPS 睇吓我哋去到邊。","打开定位看看我们到哪里了。","打開定位看看我們到哪裏了。","Turn on GPS to see where we are.","mix"],["location","個 location","go3 location","位置定位","位置定位","a location pin","你 send 個 location 畀我，我過嚟。","你发个位置给我，我过来。","你發個位置給我，我過來。","Send me your location and I'll come over.","mix"],["parking","搵 parking","wan2 parking","找停车位","找停車位","look for parking","呢頭好難搵 parking。","这附近很难找到停车位。","這附近很難找到停車位。","It's hard to find parking around here.","mix"],["cash","畀 cash","bei2 cash","付现金","付現金","pay in cash","呢度淨係可以畀 cash。","这里只能付现金。","這裏只能付現金。","It's cash only here.","mix"],["card","碌 card","luk1 card","刷卡","刷卡","pay by card","買滿幾多先可以碌 card？","买满多少钱才能刷卡？","買滿多少錢才能刷卡？","Is there a minimum spend for card payments?","mix"],["PayMe","用 PayMe","jung6 PayMe","用 PayMe 付款","用 PayMe 付款","pay with PayMe","我用 PayMe 畀返你。","我用 PayMe 把钱转给你。","我用 PayMe 把錢轉給你。","I'll pay you back on PayMe.","mix"],["Apple Pay","收 Apple Pay","sau1 Apple Pay","接受苹果支付","接受蘋果支付","accept Apple Pay","唔該，你哋收唔收 Apple Pay？","请问你们接受苹果支付吗？","請問你們接受蘋果支付嗎？","Do you take Apple Pay?","mix"],["discount","有 discount","jau5 discount","有折扣","有折扣","have a discount","用學生證有冇 discount？","用学生证有折扣吗？","用學生證有折扣嗎？","Is there a student discount?","mix"],["sale","做緊 sale","zou6 gan2 sale","正在促销","正在促銷","have a sale on","對面間舖做緊 sale。","对面那家店正在促销。","對面那家店正在促銷。","The shop across the street has a sale on.","mix"],["coupon","用 coupon","jung6 coupon","用优惠券","用優惠券","use a coupon","呢張 coupon 今日到期。","这张优惠券今天到期。","這張優惠券今天到期。","This coupon expires today.","mix"],["size","試個 size","si3 go3 size","试试尺码","試試尺碼","try a size","可唔可以試細一個 size？","能试小一号吗？","能試小一號嗎？","Can I try one size down?","mix"],["stock","有冇 stock","jau5 mou5 stock","有没有现货","有沒有現貨","in stock or not","黑色仲有冇 stock 呀？","黑色还有现货吗？","黑色還有現貨嗎？","Do you still have it in black?","mix"],["receipt","留返張 receipt","lau4 faan1 zoeng1 receipt","留好收据","留好收據","keep the receipt","想換貨就要留返張 receipt。","想换货就得留好收据。","想換貨就得留好收據。","Keep your receipt if you want to exchange it.","mix"],["refund","做 refund","zou6 refund","办理退款","辦理退款","process a refund","呢張單可唔可以做 refund？","这笔订单可以退款吗？","這筆訂單可以退款嗎？","Can I get a refund on this order?","mix"],["member","做 member","zou6 member","成为会员","成爲會員","become a member","做 member 使唔使畀錢？","成为会员要付钱吗？","成爲會員要付錢嗎？","Is there a membership fee?","mix"],["OK","咁就 OK","gam2 zau6 OK","这样就行","這樣就行","that works","你話得，咁就 OK 喇。","你说行，那就没问题了。","你說行，那就沒問題了。","If it works for you, that's fine.","mix"],["check","check 吓","check haa5","查看一下","查看一下","have a look","等我 check 吓先。","让我先查一下。","讓我先查一下。","Let me check first.","mix"],["confirm","再 confirm","zoi3 confirm","再确认","再確認","confirm again","我聽日再 confirm 個時間。","我明天再确认时间。","我明天再確認時間。","I'll confirm the time tomorrow.","mix"],["send","send 畀你","send bei2 nei5","发给你","發給你","send it to you","張相我陣間 send 畀你。","照片我一会儿发给你。","照片我一會兒發給你。","I'll send you the photo in a bit.","mix"],["WhatsApp","WhatsApp 我","WhatsApp ngo5","用 WhatsApp 联系我","用 WhatsApp 聯繫我","message me on WhatsApp","你到咗就 WhatsApp 我。","你到了就给我发 WhatsApp 消息。","你到了就給我發 WhatsApp 消息。","Message me on WhatsApp when you arrive.","mix"],["call","call 返你","call faan1 nei5","给你回电话","給你回電話","call you back","我依家唔方便，遲啲 call 返你。","我现在不方便，晚点给你回电话。","我現在不方便，晚點給你回電話。","I can't talk now. I'll call you back later.","mix"],["save","save 低","save dai1","保存下来","保存下來","save for later","你個電話號碼我 save 低咗喇。","你的电话号码我存好了。","你的電話號碼我存好了。","I've saved your number.","mix"],["share","share 畀大家","share bei2 daai6 gaa1","分享给大家","分享給大家","share with everyone","條片幾得意，share 畀大家睇。","这段视频挺有趣，分享给大家看看。","這段視頻挺有趣，分享給大家看看。","This video's fun. I'll share it with everyone.","mix"],["join","一齊 join","jat1 cai4 join","一起参加","一起參加","join in together","我哋去行山，你想唔想一齊 join？","我们去爬山，你要一起吗？","我們去爬山，你要一起嗎？","We're going hiking. Want to join us?","mix"],["plan","有咩 plan","jau5 me1 plan","有什么安排","有什麼安排","what the plans are","你週末有咩 plan 呀？","你周末有什么安排？","你週末有什麼安排？","What are your plans for the weekend?","mix"],["cancel","臨時 cancel","lam4 si4 cancel","临时取消","臨時取消","cancel at the last minute","落大雨，個活動臨時 cancel 咗。","下大雨，活动临时取消了。","下大雨，活動臨時取消了。","The event was called off at the last minute because of heavy rain.","mix"],["ready","ready 未","ready mei6","准备好了吗","準備好了嗎","ready yet","你 ready 未？我哋要出門口喇。","你准备好了吗？我们要出门了。","你準備好了嗎？我們要出門了。","Are you ready? We need to head out.","mix"],["meeting","開 meeting","hoi1 meeting","开会","開會","have a meeting","我十點要開 meeting。","我十点要开会。","我十點要開會。","I have a meeting at ten.","mix"],["email","覆 email","fuk1 email","回复邮件","回覆郵件","reply to an email","食完飯我先覆 email。","吃完饭我再回邮件。","喫完飯我再回郵件。","I'll reply to the email after lunch.","mix"],["deadline","趕 deadline","gon2 deadline","赶截止时间","趕截止時間","work to a deadline","我今晚要趕 deadline。","我今晚得赶在截止前做完。","我今晚得趕在截止前做完。","I'm racing to meet a deadline tonight.","mix"],["OT","要 OT","jiu3 OT","要加班","要加班","work overtime","今日使唔使 OT？","今天要加班吗？","今天要加班嗎？","Do we need to work overtime today?","mix"],["project","跟 project","gan1 project","跟进项目","跟進項目","manage a project","呢個 project 邊個跟？","这个项目谁负责跟进？","這個項目誰負責跟進？","Who's handling this project?","mix"],["report","交 report","gaau1 report","交报告","交報告","submit a report","星期五之前要交 report。","星期五之前要交报告。","星期五之前要交報告。","The report is due before Friday.","mix"],["update","有冇 update","jau5 mou5 update","有新进展吗","有新進展嗎","any updates","客戶嗰邊有冇 update？","客户那边有新进展吗？","客戶那邊有新進展嗎？","Any updates from the client?","mix"],["follow up","幫手 follow up","bong1 sau2 follow up","帮忙跟进","幫忙跟進","help follow up","呢件事麻煩你幫手 follow up。","这件事麻烦你帮忙跟进。","這件事麻煩你幫忙跟進。","Could you follow up on this for me?","mix"],["team","成個 team","seng4 go3 team","整个团队","整個團隊","the whole team","成個 team 都會出席。","整个团队都会出席。","整個團隊都會出席。","The whole team will be there.","mix"],["budget","超 budget","ciu1 budget","超预算","超預算","go over budget","再加人就超 budget 喇。","再加人就超预算了。","再加人就超預算了。","Hiring more people would put us over budget.","mix"],["interview","去 interview","heoi3 interview","去面试","去面試","go for an interview","我聽朝要去 interview。","我明早要去面试。","我明早要去面試。","I have a job interview tomorrow morning.","mix"],["print","print 出嚟","print ceot1 lai4","打印出来","打印出來","print it out","份文件要唔要 print 出嚟？","文件要打印出来吗？","文件要打印出來嗎？","Should I print out the document?","mix"],["friend","好 friend","hou2 friend","很要好","很要好","be close friends","我同佢由細到大都好 friend。","我和他从小就很要好。","我和他從小就很要好。","We've been close friends since childhood.","mix"],["best friend","我個 best friend","ngo5 go3 best friend","我最好的朋友","我最好的朋友","my best friend","佢係我個 best friend。","她是我最好的朋友。","她是我最好的朋友。","She's my best friend.","mix"],["ex","我個 ex","ngo5 go3 ex","我的前任","我的前任","my ex","尋日喺街撞到我個 ex。","昨天在街上碰见了前任。","昨天在街上碰見了前任。","I ran into my ex yesterday.","mix"],["date","約人去 date","joek3 jan4 heoi3 date","约人出去约会","約人出去約會","ask someone out","佢約咗我星期六去 date。","他约我星期六出去约会。","他約我星期六出去約會。","He asked me out for Saturday.","mix"],["single","仲係 single","zung6 hai6 single","还是单身","還是單身","still single","我依家仲係 single。","我现在还是单身。","我現在還是單身。","I'm still single.","mix"],["couple","一對 couple","jat1 deoi3 couple","一对情侣","一對情侶","a couple","原來佢哋係一對 couple。","原来他们是一对情侣。","原來他們是一對情侶。","It turns out they're a couple.","mix"],["partner","我個 partner","ngo5 go3 partner","我的伴侣","我的伴侶","my partner","今晚我會帶埋我個 partner 嚟。","今晚我会带上我的伴侣。","今晚我會帶上我的伴侶。","I'll bring my partner along tonight.","mix"],["roommate","同 roommate 住","tung4 roommate zyu6","和室友一起住","和室友一起住","live with a roommate","我同 roommate 一齊煮飯。","我和室友一起做饭。","我和室友一起做飯。","I cook with my roommate.","mix"],["uncle","叫聲 uncle","giu3 seng1 uncle","叫一声叔叔","叫一聲叔叔","greet an older man as uncle","見到爸爸個朋友，記得叫聲 uncle。","见到爸爸的朋友，记得叫声叔叔。","見到爸爸的朋友，記得叫聲叔叔。","Remember to say hi to Dad's friend and call him uncle.","mix"],["auntie","叫聲 auntie","giu3 seng1 auntie","叫一声阿姨","叫一聲阿姨","greet an older woman as auntie","見到隔籬屋嗰位，記得叫聲 auntie。","见到隔壁那位女士，记得叫声阿姨。","見到隔壁那位女士，記得叫聲阿姨。","Remember to greet our neighbour as auntie.","mix"],["body check","做 body check","zou6 body check","做体检","做體檢","have a check-up","我約咗下星期做 body check。","我预约了下周体检。","我預約了下週體檢。","I've booked a check-up for next week.","mix"],["appointment","改 appointment","goi2 appointment","更改预约","更改預約","reschedule an appointment","我想改聽日個 appointment。","我想更改明天的预约。","我想更改明天的預約。","I'd like to reschedule tomorrow's appointment.","mix"],["X-ray","照 X-ray","ziu3 X-ray","拍 X 光片","拍 X 光片","have an X-ray","醫生叫我去照 X-ray。","医生让我去拍 X 光片。","醫生讓我去拍 X 光片。","The doctor asked me to get an X-ray.","mix"],["MRI","照 MRI","ziu3 MRI","做磁共振检查","做磁共振檢查","have an MRI scan","我下晝去醫院照 MRI。","我下午去医院做磁共振检查。","我下午去醫院做磁共振檢查。","I'm having an MRI at the hospital this afternoon.","mix"],["report","攞 report","lo2 report","取检查报告","取檢查報告","pick up test results","我幾時可以攞 report？","我什么时候能取检查报告？","我什麼時候能取檢查報告？","When can I pick up my test results?","mix"],["physio","做 physio","zou6 physio","做物理治疗","做物理治療","have physiotherapy","佢每個禮拜都要做 physio。","他每周都要做物理治疗。","他每週都要做物理治療。","He has physiotherapy every week.","mix"],["gym","做 gym","zou6 gym","去健身","去健身","work out at the gym","我放工之後去做 gym。","我下班后去健身。","我下班後去健身。","I work out at the gym after work.","mix"],["fit","好 fit","hou2 fit","很健壮","很健壯","in great shape","佢成日跑步，真係好 fit。","她经常跑步，身体真的很好。","她經常跑步，身體真的很好。","She runs a lot and is in great shape.","mix"],["yoga","做 yoga","zou6 yoga","练瑜伽","練瑜伽","do yoga","我鍾意朝早做 yoga。","我喜欢早上练瑜伽。","我喜歡早上練瑜伽。","I like doing yoga in the morning.","mix"],["stretching","做 stretching","zou6 stretching","做拉伸","做拉伸","do some stretching","我哋喺墊上面做 stretching。","我们在垫子上做拉伸。","我們在墊子上做拉伸。","We're doing some stretches on the mat.","mix"],["sick leave","請 sick leave","ceng2 sick leave","请病假","請病假","take sick leave","我今日唔舒服，要請 sick leave。","我今天不舒服，要请病假。","我今天不舒服，要請病假。","I'm not feeling well today. I need to take sick leave.","mix"],["mask","戴 mask","daai3 mask","戴口罩","戴口罩","wear a mask","我今日戴咗 mask 出街。","我今天戴着口罩出门。","我今天戴着口罩出門。","I wore a mask when I went out today.","mix"],["happy","好 happy","hou2 happy","很开心","很開心","very happy","見到你真係好 happy。","见到你真的很开心。","見到你真的很開心。","I'm so happy to see you.","mix"],["down","有啲 down","jau5 di1 down","有点低落","有點低落","a bit down","我呢幾日有啲 down。","我这几天心情有点低落。","我這幾天心情有點低落。","I've been feeling a bit down lately.","mix"],["high","玩到好 high","waan2 dou3 hou2 high","玩得很尽兴","玩得很盡興","have a blast","噚晚個派對，大家玩到好 high。","昨晚的派对大家玩得很尽兴。","昨晚的派對大家玩得很盡興。","Everyone had a blast at the party last night.","mix"],["chill","好 chill","hou2 chill","很放松","很放鬆","relaxed","坐喺海邊吹風，好 chill。","坐在海边吹风，很放松。","坐在海邊吹風，很放鬆。","It's so relaxing to sit by the sea and feel the breeze.","mix"],["relax","relax 吓","relax haa5","放松一下","放鬆一下","unwind","放假就想留喺屋企 relax 吓。","放假就想留在家里放松一下。","放假就想留在家裏放鬆一下。","I just want to unwind at home on my day off.","mix"],["mood","冇 mood","mou5 mood","没心情","沒心情","not in the mood","我今晚冇 mood 出街。","我今晚没心情出门。","我今晚沒心情出門。","I don't feel like going out tonight.","mix"],["feel","有 feel","jau5 feel","有感觉","有感覺","feel a spark","我對佢真係有 feel。","我对他真的有感觉。","我對他真的有感覺。","I really do feel a spark with him.","mix"],["surprise","畀個 surprise","bei2 go3 surprise","给个惊喜","給個驚喜","give someone a surprise","我哋想畀個 surprise 佢。","我们想给她一个惊喜。","我們想給她一個驚喜。","We want to surprise her.","mix"],["excited","好 excited","hou2 excited","很兴奋","很興奮","very excited","聽日去旅行，我好 excited！","明天去旅行，我好兴奋！","明天去旅行，我好興奮！","I'm so excited about tomorrow's trip!","mix"],["stress","好多 stress","hou2 do1 stress","压力很大","壓力很大","under a lot of stress","最近返工好多 stress。","最近上班压力很大。","最近上班壓力很大。","Work has been really stressful lately.","mix"],["awkward","好 awkward","hou2 awkward","很尴尬","很尷尬","very awkward","大家都唔出聲，氣氛好 awkward。","大家都不说话，气氛很尴尬。","大家都不說話，氣氛很尷尬。","Nobody said a word. It was really awkward.","mix"],["sweet","好 sweet","hou2 sweet","很贴心","很貼心","so sweet","你記得我鍾意食咩，真係好 sweet。","你还记得我爱吃什么，真贴心。","你還記得我愛喫什麼，真貼心。","It's so sweet of you to remember what I like to eat.","mix"],["camping","去 camping","heoi3 camping","去露营","去露營","go camping","我哋打算去西貢 camping。","我们打算去西贡露营。","我們打算去西貢露營。","We're planning to go camping in Sai Kung.","mix"],["camp","紮 camp","zaat3 camp","搭帐篷","搭帳篷","pitch a tent","呢度可唔可以紮 camp？","这里可以搭帐篷吗？","這裏可以搭帳篷嗎？","Can we pitch a tent here?","mix"],["glamping","去 glamping","heoi3 glamping","去精致露营","去精緻露營","go glamping","今次去 glamping，唔使自己帶帳篷。","这次去精致露营，不用自己带帐篷。","這次去精緻露營，不用自己帶帳篷。","We're going glamping this time, so we don't need our own tent.","mix"],["hiking","去 hiking","heoi3 hiking","去徒步","去徒步","go hiking","天氣涼返啲先去 hiking 啦。","等天气凉快点再去徒步吧。","等天氣涼快點再去徒步吧。","Let's go hiking when it cools down.","mix"],["trail","行條 trail","haang4 tiu4 trail","走一条山径","走一條山徑","walk a trail","呢條 trail 沿住海邊行。","这条小径沿着海边延伸。","這條小徑沿着海邊延伸。","This trail runs along the coast.","mix"],["picnic","去 picnic","heoi3 picnic","去野餐","去野餐","go for a picnic","星期日去草地 picnic 好唔好？","星期天去草地上野餐好吗？","星期天去草地上野餐好嗎？","How about a picnic on the grass on Sunday?","mix"],["view","個 view 好靚","go3 view hou2 leng3","风景很美","風景很美","a beautiful view","山頂個 view 真係好靚。","山顶的风景真美。","山頂的風景真美。","The view from the summit is gorgeous.","mix"],["sunset","睇 sunset","tai2 sunset","看日落","看日落","watch the sunset","傍晚去海邊睇 sunset 啦。","傍晚去海边看日落吧。","傍晚去海邊看日落吧。","Let's watch the sunset by the sea this evening.","mix"],["UV","UV 指數","UV zi2 sou3","紫外线指数","紫外線指數","UV index","今日 UV 指數幾高呀？","今天的紫外线指数是多少？","今天的紫外線指數是多少？","What's the UV index today?","mix"],["kayak","扒 kayak","paa4 kayak","划皮划艇","劃皮划艇","go kayaking","我第一次喺海度扒 kayak。","这是我第一次在海上划皮划艇。","這是我第一次在海上劃皮划艇。","It's my first time kayaking at sea.","mix"],["SUP","玩 SUP","waan2 SUP","玩直立桨板","玩直立槳板","go stand-up paddleboarding","我見到有人喺個灣度玩 SUP。","我看到有人在海湾里玩直立桨板。","我看到有人在海灣裏玩直立槳板。","I saw someone paddleboarding in the bay.","mix"],["BBQ","去 BBQ","heoi3 BBQ","去烧烤","去燒烤","have a barbecue","郊野公園有燒烤爐，我哋去 BBQ 啦。","郊野公园有烧烤炉，我们去烧烤吧。","郊野公園有燒烤爐，我們去燒烤吧。","There are barbecue pits at the country park. Let's have a barbecue.","mix"],["canteen","去 canteen","heoi3 canteen","去食堂","去食堂","go to the canteen","一陣去 canteen 食飯好唔好？","待会儿去食堂吃饭好吗？","待會兒去食堂喫飯好嗎？","Shall we eat at the canteen in a bit?","mix"],["set lunch","叫個 set lunch","giu3 go3 set lunch","点份午市套餐","點份午市套餐","order a lunch set","我想叫個 set lunch，包唔包嘢飲㗎？","我想点份午餐套餐，含饮料吗？","我想點份午餐套餐，含飲料嗎？","I'd like a lunch set. Does it come with a drink?","mix"],["menu","睇下 menu","tai2 haa5 menu","看看菜单","看看菜單","look at the menu","等我睇下 menu 先。","我先看看菜单。","我先看看菜單。","Let me check the menu first.","mix"],["regular","要 regular","jiu3 regular","要标准份量","要標準份量","choose the regular size","薯條要 regular 就得喇。","薯条要常规份量就行。","薯條要常規份量就行。","Regular fries are fine.","mix"],["combo","轉做 combo","zyun2 zou6 combo","改成套餐","改成套餐","make it a combo","呢個漢堡包可唔可以轉做 combo？","这个汉堡能改成套餐吗？","這個漢堡能改成套餐嗎？","Can I make this burger a combo?","mix"],["upgrade","upgrade 做大餐","upgrade zou6 daai6 caan1","升级成大份套餐","升級成大份套餐","upsize a meal","加幾多錢可以 upgrade 做大餐？","加多少钱能换成大份套餐？","加多少錢能換成大份套餐？","How much extra is it to upsize the meal?","mix"],["salad","加份 salad","gaa1 fan6 salad","加一份沙拉","加一份沙拉","add a salad","唔該，幫我加份 salad。","麻烦再给我加一份沙拉。","麻煩再給我加一份沙拉。","Could I add a salad, please?","mix"],["toast","要份 toast","jiu3 fan6 toast","要一份烤面包","要一份烤麪包","have some toast","我淨係要份 toast 就夠喇。","我只要一份烤面包就够了。","我只要一份烤麪包就夠了。","Just some toast will do for me.","mix"],["latte","凍 latte","dung3 latte","冰拿铁","冰拿鐵","iced latte","一杯凍 latte，少冰，唔該。","请给我一杯冰拿铁，少冰。","請給我一杯冰拿鐵，少冰。","An iced latte with less ice, please.","mix"],["decaf","轉 decaf","zyun2 decaf","换成低因咖啡","換成低因咖啡","switch to decaf","杯咖啡可唔可以轉 decaf？","这杯咖啡能换成低因的吗？","這杯咖啡能換成低因的嗎？","Can I get that coffee decaf?","mix"],["dine in","今次 dine in","gam1 ci3 dine in","这次在店里吃","這次在店裏喫","eat in this time","今次 dine in 啦，出面落緊雨。","这次在店里吃吧，外面在下雨。","這次在店裏喫吧，外面在下雨。","Let's eat in this time. It's raining outside.","mix"],["student price","有冇 student price","jau5 mou5 student price","有没有学生价","有沒有學生價","ask about student pricing","呢個餐有冇 student price 㗎？","这份套餐有学生价吗？","這份套餐有學生價嗎？","Is there a student price for this meal?","mix"],["campus","入 campus","jap6 campus","进校园","進校園","enter the campus","由邊個閘入 campus 最近呀？","从哪个门进校园最近？","從哪個門進校園最近？","Which gate is the closest way onto campus?","mix"],["map","睇 map","tai2 map","看地图","看地圖","check the map","等我睇睇個 map 先。","我先看看地图。","我先看看地圖。","Let me check the map first.","mix"],["block","邊座 block","bin1 zo6 block","哪栋楼","哪棟樓","which building","你知唔知個課室喺邊座 block？","你知道教室在哪栋楼吗？","你知道教室在哪棟樓嗎？","Do you know which building the classroom is in?","mix"],["escalator","搭 escalator","daap3 escalator","乘扶手电梯","乘扶手電梯","take the escalator","搭 escalator 上一層，再轉右。","乘扶手电梯上一层，再右转。","乘扶手電梯上一層，再右轉。","Take the escalator up one floor, then turn right.","mix"],["lobby","喺 lobby 等","hai2 lobby dang2","在大堂等","在大堂等","wait in the lobby","我喺 lobby 等你，一齊上去。","我在大堂等你，一起上去。","我在大堂等你，一起上去。","I'll wait in the lobby so we can go up together.","mix"],["ground floor","落 ground floor","lok6 ground floor","下到地面层","下到地面層","go down to the ground floor","落 ground floor 之後轉左。","下到地面层后左转。","下到地面層後左轉。","Turn left when you get down to the ground floor.","mix"],["lecture theatre","搵 lecture theatre","wan2 lecture theatre","找阶梯讲堂","找階梯講堂","find the lecture theatre","我搵緊三號 lecture theatre。","我在找三号阶梯讲堂。","我在找三號階梯講堂。","I'm looking for Lecture Theatre 3.","mix"],["lab","去 lab","heoi3 lab","去实验室","去實驗室","go to the lab","去 lab 係咪要過條橋？","去实验室是不是要过那座桥？","去實驗室是不是要過那座橋？","Do I need to cross the bridge to get to the lab?","mix"],["studio","上 studio","soeng5 studio","上楼去工作室","上樓去工作室","go up to the studio","上 studio 要撳幾樓呀？","去工作室要上几楼？","去工作室要上幾樓？","What floor is the studio on?","mix"],["main entrance","行去 main entrance","haang4 heoi3 main entrance","走到正门","走到正門","walk to the main entrance","行去 main entrance 要幾耐呀？","走到正门要多久？","走到正門要多久？","How long does it take to walk to the main entrance?","mix"],["car park","過咗個 car park","gwo3 zo2 go3 car park","经过停车场后","經過停車場後","past the car park","過咗個 car park 就見到教學樓。","经过停车场就能看到教学楼。","經過停車場就能看到教學樓。","You'll see the teaching building just past the car park.","mix"],["gate","喺邊個 gate 等","hai2 bin1 go3 gate dang2","在哪个门等","在哪個門等","which gate to meet at","去禮堂嘅話，喺邊個 gate 等好呀？","如果去礼堂，在哪个门等比较好？","如果去禮堂，在哪個門等比較好？","Which gate should we meet at for the auditorium?","mix"],["project","做 project","zou6 project","做课程项目","做課程項目","work on a project","今晚一齊做 project 啦。","今晚一起做课程项目吧。","今晚一起做課程項目吧。","Let's work on the project together tonight.","mix"],["group","分 group","fan1 group","分组","分組","split into groups","老師話今日要分 group。","老师说今天要分组。","老師說今天要分組。","The teacher said we're splitting into groups today.","mix"],["brainstorm","一齊 brainstorm","jat1 cai4 brainstorm","一起想点子","一起想點子","brainstorm together","不如一齊 brainstorm 下個題目？","要不大家一起想想选题？","要不大家一起想想選題？","Shall we brainstorm some ideas for the topic?","mix"],["rehearsal","做次 rehearsal","zou6 ci3 rehearsal","排练一次","排練一次","do a rehearsal","聽日匯報，今晚做次 rehearsal 啦。","明天汇报，今晚排练一次吧。","明天彙報，今晚排練一次吧。","We're presenting tomorrow. Let's rehearse tonight.","mix"],["part","負責邊 part","fu6 zaak3 bin1 part","负责哪部分","負責哪部分","be in charge of which part","你想負責邊 part 呀？","你想负责哪部分？","你想負責哪部分？","Which part would you like to take on?","mix"],["draft","交個 draft","gaau1 go3 draft","提交初稿","提交初稿","submit a first draft","星期五之前要交個 draft。","星期五之前要交一份初稿。","星期五之前要交一份初稿。","We need to hand in a draft before Friday.","mix"],["slides","整 slides","zing2 slides","做幻灯片","做幻燈片","make the slides","你搵資料，我整 slides。","你找资料，我做幻灯片。","你找資料，我做幻燈片。","You do the research and I'll make the slides.","mix"],["present","出嚟 present","ceot1 lai4 present","上台汇报","上臺彙報","give a presentation","今次邊個出嚟 present 呀？","这次谁上台汇报？","這次誰上臺彙報？","Who's presenting this time?","mix"],["feedback","畀 feedback","bei2 feedback","提反馈意见","提反饋意見","give feedback","睇完可唔可以畀啲 feedback 我？","看完能给我提点意见吗？","看完能給我提點意見嗎？","Could you give me some feedback once you've read it?","mix"],["edit","一齊 edit","jat1 cai4 edit","一起编辑","一起編輯","edit together","份文件可以幾個人一齊 edit。","这份文件可以几个人一起编辑。","這份文件可以幾個人一起編輯。","Several of us can edit this document at once.","mix"],["link","條 link","tiu4 link","链接","鏈接","a link","唔該 send 條 link 畀我。","麻烦把链接发给我。","麻煩把鏈接發給我。","Could you send me the link?","mix"],["submit","撳 submit","gam6 submit","点击提交","點擊提交","click submit","撳 submit 之前對多次名。","点击提交前再核对一次姓名。","點擊提交前再覈對一次姓名。","Check the names once more before clicking submit.","mix"],["year","讀緊 year 幾","duk6 gan2 year gei2","在读大几","在讀大幾","which year of study","你而家讀緊 year 幾呀？","你现在读大几？","你現在讀大幾？","What year are you in?","mix"],["major","major 係咩","major hai6 me1","主修什么","主修什麼","what someone's major is","你個 major 係咩呀？","你主修什么？","你主修什麼？","What's your major?","mix"],["minor","讀個 minor","duk6 go3 minor","修个辅修专业","修個輔修專業","take a minor","我想讀個 minor，仲諗緊揀咩。","我想修个辅修专业，还在考虑选什么。","我想修個輔修專業，還在考慮選什麼。","I'd like to take a minor, but I haven't picked one yet.","mix"],["faculty","同一個 faculty","tung4 jat1 go3 faculty","同一学院","同一學院","in the same faculty","原來我哋係同一個 faculty 㗎！","原来我们是同一个学院的！","原來我們是同一個學院的！","It turns out we're in the same faculty!","mix"],["course","揀 course","gaan2 course","选课","選課","choose courses","你下個學期揀咗咩 course？","你下学期选了什么课？","你下學期選了什麼課？","Which courses did you pick for next term?","mix"],["tutorial","同一班 tutorial","tung4 jat1 baan1 tutorial","同一个小班讨论课","同一個小班討論課","in the same tutorial group","我哋係咪上同一班 tutorial 㗎？","我们是不是上同一个讨论课？","我們是不是上同一個討論課？","Are we in the same tutorial group?","mix"],["lecture","上 lecture","soeng5 lecture","上大课","上大課","attend a lecture","我哋上次一齊上過 lecture 㗎。","我们上次一起上过大课。","我們上次一起上過大課。","We were in the same lecture last time.","mix"],["exchange","嚟做 exchange","lai4 zou6 exchange","来当交换生","來當交換生","come on exchange","你係咪嚟做 exchange 㗎？","你是来交换学习的吗？","你是來交換學習的嗎？","Are you here on exchange?","mix"],["orientation","去 orientation","heoi3 orientation","参加迎新活动","參加迎新活動","go to orientation","我哋去 orientation 嗰日識嘅。","我们是参加迎新活动那天认识的。","我們是參加迎新活動那天認識的。","We met at orientation.","mix"],["timetable","對下 timetable","deoi3 haa5 timetable","对一下课表","對一下課表","compare timetables","對下 timetable，睇下幾時一齊食飯。","对一下课表，看看什么时候能一起吃饭。","對一下課表，看看什麼時候能一起喫飯。","Let's compare timetables and find a time for lunch.","mix"],["notes","借 notes","ze3 notes","借课堂笔记","借課堂筆記","borrow class notes","可唔可以借你份 notes 畀我睇下？","可以借你的课堂笔记给我看看吗？","可以借你的課堂筆記給我看看嗎？","Could I have a look at your notes?","mix"],["group chat","入 group chat","jap6 group chat","加入群聊","加入羣聊","join a group chat","你入咗我哋班個 group chat 未呀？","你加入班级群聊了吗？","你加入班級羣聊了嗎？","Have you joined the class group chat yet?","mix"],["hall","住 hall","zyu6 hall","住学生宿舍","住學生宿舍","live in a residence hall","你住 hall 定係返屋企住呀？","你住宿舍还是回家住？","你住宿舍還是回家住？","Do you live in halls or at home?","mix"],["roommate","我個 roommate","ngo5 go3 roommate","我的室友","我的室友","my roommate","我個 roommate 今晚先返嚟。","我的室友今晚才回来。","我的室友今晚纔回來。","My roommate won't be back until tonight.","mix"],["check in","去 check in","heoi3 check in","去办入住","去辦入住","go and check in","攞住張學生證去 check in。","拿着学生证去办入住。","拿着學生證去辦入住。","Take your student ID with you to check in.","mix"],["key card","唔見咗張 key card","m4 gin3 zo2 zoeng1 key card","门卡丢了","門卡丟了","have lost a key card","我唔見咗張 key card，入唔到房。","我的门卡丢了，进不了房间。","我的門卡丟了，進不了房間。","I lost my key card and can't get into my room.","mix"],["common room","去 common room","heoi3 common room","去公共活动室","去公共活動室","go to the common room","落去 common room 坐陣啦。","下楼去公共活动室坐一会儿吧。","下樓去公共活動室坐一會兒吧。","Let's sit in the common room downstairs for a bit.","mix"],["pantry","喺 pantry","hai2 pantry","在茶水间","在茶水間","in the pantry","我喺 pantry 煲緊水。","我在茶水间烧水。","我在茶水間燒水。","I'm boiling water in the pantry.","mix"],["Wi-Fi","連 Wi-Fi","lin4 Wi-Fi","连接无线网","連接無線網","connect to Wi-Fi","我部電腦連唔到宿舍個 Wi-Fi。","我的电脑连不上宿舍的无线网。","我的電腦連不上宿舍的無線網。","My laptop won't connect to the hall Wi-Fi.","mix"],["password","個 password","go3 password","密码","密碼","the password","你知唔知個 password 係咩？","你知道密码是什么吗？","你知道密碼是什麼嗎？","Do you know the password?","mix"],["charger","借個 charger","ze3 go3 charger","借个充电器","借個充電器","borrow a charger","可唔可以借個 charger 畀我呀？","可以借个充电器给我吗？","可以借個充電器給我嗎？","Could I borrow a charger?","mix"],["laundry room","落 laundry room","lok6 laundry room","下楼去洗衣房","下樓去洗衣房","go down to the laundry room","我落 laundry room 收衫先。","我先下楼去洗衣房收衣服。","我先下樓去洗衣房收衣服。","I'm heading down to the laundry room to collect my clothes.","mix"],["security","搵 security","wan2 security","找保安","找保安","ask security for help","有事可以落樓下搵 security。","有事可以下楼找保安。","有事可以下樓找保安。","If there's a problem, you can speak to security downstairs.","mix"],["check out","幾時 check out","gei2 si4 check out","什么时候退宿","什麼時候退宿","when to check out","學期尾要幾時 check out 呀？","学期末什么时候要退宿？","學期末什麼時候要退宿？","When do we have to check out at the end of term?","mix"],["book","book 間房","book gaan1 fong2","预约一个房间","預約一個房間","reserve a room","我 book 咗間房溫書。","我预约了一个房间复习。","我預約了一個房間複習。","I've booked a room to study in.","mix"],["study room","搵 study room","wan2 study room","找自习室","找自習室","find a study room","上樓搵間 study room 啦。","上楼找间自习室吧。","上樓找間自習室吧。","Let's look for a study room upstairs.","mix"],["renew","renew 本書","renew bun2 syu1","续借这本书","續借這本書","renew a book","我想上網 renew 本書。","我想在网上续借这本书。","我想在網上續借這本書。","I'd like to renew my book online.","mix"],["due date","睇下 due date","tai2 haa5 due date","查看归还日期","查看歸還日期","check the due date","記得睇下 due date 呀。","记得看看还书日期。","記得看看還書日期。","Remember to check the due date.","mix"],["hold","落個 hold","lok6 go3 hold","预约已借出的书","預約已借出的書","place a hold on a book","本書借咗出去，可唔可以落個 hold 呀？","这本书借出去了，可以预约吗？","這本書借出去了，可以預約嗎？","The book is on loan. Can I place a hold on it?","mix"],["printer","用 printer","jung6 printer","用打印机","用打印機","use a printer","邊部 printer 可以印彩色㗎？","哪台打印机能打印彩色？","哪臺打印機能打印彩色？","Which printer can print in colour?","mix"],["print","print 兩份","print loeng5 fan6","打印两份","打印兩份","print two copies","唔該幫我 print 兩份。","麻烦帮我打印两份。","麻煩幫我打印兩份。","Could you print two copies for me?","mix"],["scan","scan 幾頁","scan gei2 jip6","扫描几页","掃描幾頁","scan a few pages","我想 scan 幾頁筆記。","我想扫描几页笔记。","我想掃描幾頁筆記。","I'd like to scan a few pages of notes.","mix"],["PDF","存做 PDF","cyun4 zou6 PDF","保存为 PDF 文件","保存爲 PDF 文件","save as a PDF","呢份文件可唔可以存做 PDF？","这份文件能保存为 PDF 吗？","這份文件能保存爲 PDF 嗎？","Can I save this document as a PDF?","mix"],["database","查 database","caa4 database","查数据库","查數據庫","search a database","搵期刊文章可以查邊個 database？","找期刊文章可以查哪个数据库？","找期刊文章可以查哪個數據庫？","Which database can I use to find journal articles?","mix"],["journal","搵 journal","wan2 journal","找学术期刊","找學術期刊","look for a journal","你搵緊邊本 journal 呀？","你在找哪本学术期刊？","你在找哪本學術期刊？","Which journal are you looking for?","mix"],["reference","搵 reference","wan2 reference","找参考文献","找參考文獻","look for references","我去圖書館搵多幾篇 reference。","我去图书馆再找几篇参考文献。","我去圖書館再找幾篇參考文獻。","I'm going to the library to find a few more references.","mix"],["soc","入 soc","jap6 soc","加入学生社团","加入學生社團","join a student society","你今年想入邊個 soc？","你今年想加入哪个社团？","你今年想加入哪個社團？","Which society do you want to join this year?","mix"],["booth","擺 booth","baai2 booth","摆摊位","擺攤位","run a booth","我哋聽日會喺廣場擺 booth。","我们明天会在广场摆摊。","我們明天會在廣場擺攤。","We're running a booth in the square tomorrow.","mix"],["recruitment","搞 recruitment","gaau2 recruitment","组织招新","組織招新","recruit new members","我哋下星期開始搞 recruitment。","我们下周开始招新。","我們下週開始招新。","We're recruiting new members next week.","mix"],["committee","入 committee","jap6 committee","加入干事会","加入幹事會","join the committee","你有冇興趣入 committee 呀？","你有兴趣加入干事会吗？","你有興趣加入幹事會嗎？","Would you like to join the committee?","mix"],["audition","去 audition","heoi3 audition","去试镜或试唱","去試鏡或試唱","go for an audition","想入合唱團要去 audition 㗎。","想加入合唱团需要去试唱。","想加入合唱團需要去試唱。","You need to audition to join the choir.","mix"],["membership fee","交 membership fee","gaau1 membership fee","交会费","交會費","pay the membership fee","喺邊度交 membership fee 呀？","在哪里交会费？","在哪裏交會費？","Where do I pay the membership fee?","mix"],["workshop","搞 workshop","gaau2 workshop","办工作坊","辦工作坊","run a workshop","攝影學會會搞個影相 workshop。","摄影社将举办一场摄影工作坊。","攝影社將舉辦一場攝影工作坊。","The photography society is running a photography workshop.","mix"],["camp","去 camp","heoi3 camp","参加营会","參加營會","go to camp","今個週末你去唔去 camp？","这个周末你去参加营会吗？","這個週末你去參加營會嗎？","Are you going to camp this weekend?","mix"],["team","入 team","jap6 team","加入队伍","加入隊伍","join the team","想入 team 係咪要先試下？","想加入队伍是不是得先试一下？","想加入隊伍是不是得先試一下？","Do I need to try out to join the team?","mix"],["practice","有 practice","jau5 practice","有训练","有訓練","have practice","逢星期三夜晚都有 practice。","每周三晚上都有训练。","每週三晚上都有訓練。","We have practice every Wednesday night.","mix"],["show","出 show","ceot1 show","登台演出","登臺演出","perform in a show","我哋隊樂隊下個月出 show。","我们的乐队下个月演出。","我們的樂隊下個月演出。","Our band has a gig next month.","mix"],["sponsor","搵 sponsor","wan2 sponsor","找赞助商","找贊助商","find a sponsor","搞比賽要搵 sponsor。","办比赛需要找赞助商。","辦比賽需要找贊助商。","We need a sponsor for the competition.","mix"],["intern","做 intern","zou6 intern","当实习生","當實習生","work as an intern","我上年暑假喺銀行做 intern。","我去年暑假在银行实习。","我去年暑假在銀行實習。","I interned at a bank last summer.","mix"],["internship","搵 internship","wan2 internship","找实习机会","找實習機會","look for an internship","你開始搵暑期 internship 未呀？","你开始找暑期实习了吗？","你開始找暑期實習了嗎？","Have you started looking for a summer internship yet?","mix"],["CV","改 CV","goi2 CV","修改简历","修改簡歷","revise a CV","我想搵人幫我改下份 CV。","我想找人帮我改改简历。","我想找人幫我改改簡歷。","I'd like someone to help me revise my CV.","mix"],["cover letter","寫 cover letter","se2 cover letter","写求职信","寫求職信","write a cover letter","申請呢份工要唔要寫 cover letter？","申请这份工作要写求职信吗？","申請這份工作要寫求職信嗎？","Do I need a cover letter for this job?","mix"],["portfolio","帶 portfolio","daai3 portfolio","带作品集","帶作品集","bring a portfolio","聽日見工記得帶埋 portfolio。","明天面试记得带上作品集。","明天面試記得帶上作品集。","Remember to bring your portfolio to the interview tomorrow.","mix"],["apply","apply 份工","apply fan6 gung1","申请一份工作","申請一份工作","apply for a job","你有冇 apply 嗰份工呀？","你申请那份工作了吗？","你申請那份工作了嗎？","Did you apply for that job?","mix"],["mock interview","做 mock interview","zou6 mock interview","做模拟面试","做模擬面試","do a mock interview","你可唔可以陪我做次 mock interview？","你能陪我做一次模拟面试吗？","你能陪我做一次模擬面試嗎？","Could you do a mock interview with me?","mix"],["HR","問下 HR","man6 haa5 HR","问问人力资源部","問問人力資源部","ask HR","返工時間可以問下 HR。","上班时间可以问问人力资源部。","上班時間可以問問人力資源部。","You can ask HR about working hours.","mix"],["offer","收到 offer","sau1 dou2 offer","收到录用通知","收到錄用通知","get a job offer","我啱啱收到間公司嘅 offer！","我刚刚收到那家公司的录用通知！","我剛剛收到那家公司的錄用通知！","I've just had an offer from that company!","mix"],["contract","簽 contract","cim1 contract","签合同","籤合同","sign a contract","我星期一去公司簽 contract。","我周一去公司签合同。","我週一去公司籤合同。","I'm going to the office on Monday to sign my contract.","mix"],["part-time","做 part-time","zou6 part-time","做兼职","做兼職","work part-time","我上堂之餘都有做 part-time。","我平时除了上课也做兼职。","我平時除了上課也做兼職。","I work part-time alongside my studies.","mix"],["full-time","轉 full-time","zyun2 full-time","转为全职","轉爲全職","switch to full-time work","畢業之後有冇機會轉 full-time？","毕业后有机会转全职吗？","畢業後有機會轉全職嗎？","Could I go full-time after graduation?","mix"],["clinic","去 clinic","heoi3 clinic","去诊所","去診所","go to the clinic","學校間 clinic 今日開唔開呀？","学校的诊所今天开门吗？","學校的診所今天開門嗎？","Is the campus clinic open today?","mix"],["booking","取消 booking","ceoi2 siu1 booking","取消预约","取消預約","cancel a booking","我想取消聽朝睇牙嗰個 booking。","我想取消明早看牙的预约。","我想取消明早看牙的預約。","I'd like to cancel my dental appointment for tomorrow morning.","mix"],["walk-in","收唔收 walk-in","sau1 m4 sau1 walk-in","是否接待未预约患者","是否接待未預約患者","accept walk-ins","請問今日仲收唔收 walk-in 呀？","请问今天还接待没预约的患者吗？","請問今天還接待沒預約的患者嗎？","Are you still taking walk-ins today?","mix"],["reception","去 reception","heoi3 reception","去接待处","去接待處","go to reception","我係咪要先去 reception 登記？","我是不是要先到接待处登记？","我是不是要先到接待處登記？","Do I need to register at reception first?","mix"],["student ID","帶 student ID","daai3 student ID","带学生证","帶學生證","bring a student ID","睇醫生要唔要帶 student ID 呀？","看医生要带学生证吗？","看醫生要帶學生證嗎？","Do I need to bring my student ID to see the doctor?","mix"],["check-up","做 check-up","zou6 check-up","做身体检查","做身體檢查","have a check-up","我想約個時間做 check-up。","我想约个时间做体检。","我想約個時間做體檢。","I'd like to book a check-up.","mix"],["blood test","做 blood test","zou6 blood test","验血","驗血","have a blood test","做 blood test 要去邊間房呀？","验血要去哪个房间？","驗血要去哪個房間？","Which room do I go to for a blood test?","mix"],["referral letter","攞封 referral letter","lo2 fung1 referral letter","领取转诊信","領取轉診信","pick up a referral letter","我嚟攞醫生寫嗰封 referral letter。","我来拿医生写的转诊信。","我來拿醫生寫的轉診信。","I'm here to pick up the doctor's referral letter.","mix"],["follow-up","約 follow-up","joek3 follow-up","预约复诊","預約複診","book a follow-up","我想約下星期嘅 follow-up。","我想预约下周复诊。","我想預約下週複診。","I'd like to book a follow-up for next week.","mix"],["medical certificate","開 medical certificate","hoi1 medical certificate","开具医生证明","開具醫生證明","issue a medical certificate","醫生，可唔可以幫我開張 medical certificate？","医生，可以给我开一张证明吗？","醫生，可以給我開一張證明嗎？","Doctor, could I have a medical certificate?","mix"],["receipt","攞張 receipt","lo2 zoeng1 receipt","拿张收据","拿張收據","get a receipt","唔該，我想攞張 receipt。","麻烦给我一张收据。","麻煩給我一張收據。","Could I have a receipt, please?","mix"],["claim","claim 醫藥費","claim ji1 joek6 fai3","申请报销医药费","申請報銷醫藥費","claim medical expenses","想 claim 醫藥費要交咩文件呀？","报销医药费需要提交哪些文件？","報銷醫藥費需要提交哪些文件？","What documents do I need to claim medical expenses?","mix"],["free","free 唔 free","free m4 free","有没有空","有沒有空","be free","你今晚 free 唔 free 呀？","你今晚有空吗？","你今晚有空嗎？","Are you free tonight?","mix"],["join","join 唔 join","join m4 join","要不要一起参加","要不要一起參加","want to join","我哋去行山，你 join 唔 join？","我们去爬山，你来不来？","我們去爬山，你來不來？","We're going hiking. Want to join us?","mix"],["chill","出去 chill 下","ceot1 heoi3 chill haa5","出去放松一下","出去放鬆一下","go out and unwind","考完試出去 chill 下啦。","考完试出去放松一下吧。","考完試出去放鬆一下吧。","Let's go out and unwind after the exams.","mix"],["hang out","出去 hang out","ceot1 heoi3 hang out","出去聚一聚","出去聚一聚","go out and spend time together","放學一齊出去 hang out 啦！","放学一起出去聚聚吧！","放學一起出去聚聚吧！","Let's hang out after class!","mix"],["date","約個 date","joek3 go3 date","约个日期","約個日期","set a date","不如約個 date 一齊食飯？","要不定个日子一起吃饭？","要不定個日子一起喫飯？","Shall we pick a date for dinner?","mix"],["message","留個 message","lau4 go3 message","留个言","留個言","leave a message","搵唔到我就留個 message 啦。","找不到我就给我留言吧。","找不到我就給我留言吧。","Leave me a message if you can't reach me.","mix"],["call","一陣 call 你","jat1 zan6 call nei5","待会儿给你打电话","待會兒給你打電話","call you in a bit","我而家搭緊車，一陣 call 你。","我现在在车上，待会儿给你打电话。","我現在在車上，待會兒給你打電話。","I'm on my way. I'll call you in a bit.","mix"],["voice message","錄個 voice message","luk6 go3 voice message","录一条语音消息","錄一條語音消息","record a voice message","打字講唔清楚，我錄個 voice message 畀你。","打字说不清楚，我给你录条语音。","打字說不清楚，我給你錄條語音。","It's hard to explain by text. I'll send you a voice message.","mix"],["IG","加你 IG","gaa1 nei5 IG","加你的 Instagram","加你的 Instagram","add you on Instagram","可唔可以加你 IG 呀？","可以加你的 Instagram 吗？","可以加你的 Instagram 嗎？","Can I add you on Instagram?","mix"],["tag","tag 返我","tag faan1 ngo5","记得标记我","記得標記我","tag me too","你出相嗰陣記得 tag 返我呀。","你发照片时记得标记我。","你發照片時記得標記我。","Remember to tag me when you post the photos.","mix"],["share","share 畀你","share bei2 nei5","分享给你","分享給你","share it with you","我搵到條片就 share 畀你。","我找到那段视频就分享给你。","我找到那段視頻就分享給你。","I'll share the video with you when I find it.","mix"],["sorry","講聲 sorry","gong2 seng1 sorry","说声对不起","說聲對不起","say sorry","我想當面同佢講聲 sorry。","我想当面跟他说声对不起。","我想當面跟他說聲對不起。","I want to say sorry in person.","mix"],["vet","睇 vet","tai2 vet","看兽医","看獸醫","see a vet","我帶隻貓去睇 vet。","我带猫去看兽医。","我帶貓去看獸醫。","I'm taking my cat to the vet.","mix"],["grooming","做 grooming","zou6 grooming","给宠物做美容","給寵物做美容","get a pet groomed","隻狗聽日去做 grooming。","狗狗明天去做美容。","狗狗明天去做美容。","The dog's getting groomed tomorrow.","mix"],["chip","打 chip","daa2 chip","植入宠物芯片","植入寵物芯片","implant a microchip","隻狗有冇打 chip？","这只狗植入芯片了吗？","這隻狗植入芯片了嗎？","Has the dog been microchipped?","mix"],["pet friendly","好 pet friendly","hou2 pet friendly","很欢迎宠物","很歡迎寵物","very pet-friendly","呢間餐廳好 pet friendly，仲有水兜。","这家餐厅欢迎宠物，还备有水碗。","這家餐廳歡迎寵物，還備有水碗。","This restaurant is pet-friendly. They even have water bowls.","mix"],["cat cafe","去 cat cafe","heoi3 cat cafe","去猫咪咖啡馆","去貓咪咖啡館","visit a cat cafe","我哋去 cat cafe 睇貓啦。","我们去猫咪咖啡馆看猫吧。","我們去貓咪咖啡館看貓吧。","Let's go see the cats at a cat cafe.","mix"],["workshop","盆栽 workshop","pun4 zoi1 workshop","盆栽体验课","盆栽體驗課","potted plant workshop","我報咗個盆栽 workshop。","我报名参加了盆栽体验课。","我報名參加了盆栽體驗課。","I've signed up for a potted plant workshop.","mix"],["charger","電話 charger","din6 waa2 charger","手机充电器","手機充電器","phone charger","我個電話 charger 擺咗喺床頭。","我的手机充电器放在床头。","我的手機充電器放在牀頭。","My phone charger is by the bed.","mix"],["cable","充電 cable","cung1 din6 cable","充电线","充電線","charging cable","我唔記得帶充電 cable。","我忘了带充电线。","我忘了帶充電線。","I forgot my charging cable.","mix"],["adapter","帶個 adapter","daai3 go3 adapter","转换插头","轉換插頭","plug adapter","去旅行要帶個 adapter。","旅行要带个转换插头。","旅行要帶個轉換插頭。","Pack a plug adapter for the trip.","mix"],["power bank","帶個 power bank","daai3 go3 power bank","带个充电宝","帶個充電寶","bring a power bank","出街成日，帶個 power bank 啦。","要出门一整天，带个充电宝吧。","要出門一整天，帶個充電寶吧。","You'll be out all day. Bring a power bank.","mix"],["remote","搵個 remote","wan2 go3 remote","找遥控器","找遙控器","look for the remote","我搵唔到個電視 remote。","我找不到电视遥控器。","我找不到電視遙控器。","I can't find the TV remote.","mix"],["marker","用 marker","jung6 marker","用记号笔","用記號筆","use a marker","用 marker 喺箱面寫個名。","用记号笔在箱子上写个名字。","用記號筆在箱子上寫個名字。","Write your name on the box with a marker.","mix"],["lobby","酒店 lobby","zau2 dim3 lobby","酒店大堂","酒店大堂","hotel lobby","酒店 lobby 有張梳化。","酒店大堂有一张沙发。","酒店大堂有一張沙發。","There's a sofa in the hotel lobby.","mix"],["floor plan","睇 floor plan","tai2 floor plan","看平面图","看平面圖","look at the floor plan","睇吓張 floor plan 先。","先看看平面图。","先看看平面圖。","Let's look at the floor plan first.","mix"],["studio","租個 studio","zou1 go3 studio","租开间公寓","租開間公寓","rent a studio flat","我想租個 studio 自己住。","我想租个开间公寓自己住。","我想租個開間公寓自己住。","I'd like to rent a studio flat on my own.","mix"],["Wi-Fi","Wi-Fi 密碼","Wi-Fi mat6 maa5","无线网络密码","無線網絡密碼","Wi-Fi password","唔該，Wi-Fi 密碼係咩呀？","请问无线网密码是什么？","請問無線網密碼是什麼？","What's the Wi-Fi password, please?","mix"],["router","換個 router","wun6 go3 router","换路由器","換路由器","replace the router","屋企個 router 壞咗。","家里的路由器坏了。","家裏的路由器壞了。","Our router at home has stopped working.","mix"],["sensor","門口個 sensor","mun4 hau2 go3 sensor","门口的感应器","門口的感應器","sensor by the door","門口個 sensor 一感應到人就著燈。","门口的感应器一感应到人就亮灯。","門口的感應器一感應到人就亮燈。","The sensor by the door switches the light on when someone approaches.","mix"],["show","睇 show","tai2 show","看演出","看演出","see a show","星期六一齊去睇 show 丫。","星期六一起去看演出吧。","星期六一起去看演出吧。","Let's catch a show on Saturday.","mix"],["band","夾 band","gaap3 band","组乐队一起玩音乐","組樂隊一起玩音樂","play in a band together","我中學嗰陣同朋友夾 band。","我中学时和朋友一起玩乐队。","我中學時和朋友一起玩樂隊。","I played in a band with friends in secondary school.","mix"],["live","聽 live","teng1 live","听现场演出","聽現場演出","hear a live performance","呢隊樂隊要聽 live 先夠過癮。","这支乐队要听现场才够过瘾。","這支樂隊要聽現場纔夠過癮。","You really have to hear this band live.","mix"],["solo","結他 solo","git3 taa1 solo","吉他独奏","吉他獨奏","guitar solo","我最鍾意中間段結他 solo。","我最喜欢中间那段吉他独奏。","我最喜歡中間那段吉他獨奏。","I love the guitar solo in the middle.","mix"],["encore","嗌 encore","aai3 encore","喊安可","喊安可","call for an encore","全場一齊嗌 encore。","全场一起喊安可。","全場一起喊安可。","The whole audience called for an encore.","mix"],["poster","電影 poster","din6 jing2 poster","电影海报","電影海報","film poster","我間房貼咗張電影 poster。","我房间里贴着一张电影海报。","我房間裏貼着一張電影海報。","I've got a film poster up in my room.","mix"],["hotline","打 hotline","daa2 hotline","打热线电话","打熱線電話","call a hotline","我打咗 hotline 問開放時間。","我打热线问了开放时间。","我打熱線問了開放時間。","I called the hotline to ask about opening hours.","mix"],["form","填 form","tin4 form","填表格","填表格","fill in a form","攞張證之前要填 form。","领证前要填表。","領證前要填表。","You need to fill in a form before collecting your card.","mix"],["counter","去 counter","heoi3 counter","去柜台","去櫃檯","go to the counter","麻煩你去三號 counter 辦手續。","请去三号柜台办理手续。","請去三號櫃檯辦理手續。","Please go to counter three to complete the paperwork.","mix"],["ID","帶 ID","daai3 ID","带身份证件","帶身份證件","bring ID","入場記得帶 ID。","入场记得带身份证件。","入場記得帶身份證件。","Remember to bring ID for entry.","mix"],["online","online 申請","online san1 cing2","网上申请","網上申請","apply online","呢張證可唔可以 online 申請？","这个证可以网上申请吗？","這個證可以網上申請嗎？","Can I apply for this card online?","mix"],["service","有接送 service","jau5 zip3 sung3 service","提供接送服务","提供接送服務","offer a pick-up and drop-off service","中心有冇接送 service？","中心提供接送服务吗？","中心提供接送服務嗎？","Does the centre offer transport to and from the venue?","mix"],["time slot","揀個 time slot","gaan2 go3 time slot","选个时段","選個時段","choose a time slot","你揀個方便嘅 time slot 啦。","你选个方便的时段吧。","你選個方便的時段吧。","Pick a time slot that suits you.","mix"],["last minute","去到 last minute","heoi3 dou3 last minute","到了最后一刻","到了最後一刻","at the last minute","唔好去到 last minute 先同我講。","别等到最后一刻才告诉我。","別等到最後一刻才告訴我。","Don't wait until the last minute to tell me.","mix"],["on time","好 on time","hou2 on time","很准时","很準時","right on time","今日班船好 on time。","今天这班船很准时。","今天這班船很準時。","The ferry was right on time today.","mix"],["round","多一個 round","do1 jat1 go3 round","再来一轮","再來一輪","one more round","仲有時間，玩多個 round 啦。","还有时间，再玩一轮吧。","還有時間，再玩一輪吧。","There's still time for one more round.","mix"],["batch","第一 batch","dai6 jat1 batch","第一批","第一批","the first batch","第一 batch 貨到咗喇。","第一批货到了。","第一批貨到了。","The first batch of goods has arrived.","mix"],["quota","仲有 quota","zung6 jau5 quota","还有名额","還有名額","places still available","呢班仲有冇 quota？","这个班还有名额吗？","這個班還有名額嗎？","Are there any places left in this class?","mix"],["status","睇吓個 status","tai2 haa5 go3 status","查看状态","查看狀態","check the status","上網睇吓個申請 status。","上网查看申请状态。","上網查看申請狀態。","Check your application status online.","mix"],["pending","仲係 pending","zung6 hai6 pending","仍待处理","仍待處理","still pending","我份申請仲係 pending。","我的申请还在处理中。","我的申請還在處理中。","My application is still pending.","mix"],["hold","hold 住先","hold zyu6 sin1","先暂停一下","先暫停一下","put it on hold for now","呢件事 hold 住先，等佢覆。","这件事先放一放，等他回复。","這件事先放一放，等他回覆。","Let's put this on hold until he replies.","mix"],["full","已經 full 咗","ji5 ging1 full zo2","已经满了","已經滿了","already fully booked","星期六已經 full 咗。","星期六已经订满了。","星期六已經訂滿了。","Saturday is already fully booked.","mix"],["normal","normal 返","normal faan1","恢复正常","恢復正常","back to normal","部機依家 normal 返喇。","这台机器现在恢复正常了。","這臺機器現在恢復正常了。","The machine's back to normal now.","mix"],["upgrade","免費 upgrade","min5 fai3 upgrade","免费升级","免費升級","free upgrade","酒店幫我哋免費 upgrade 咗間房。","酒店免费给我们升级了房间。","酒店免費給我們升級了房間。","The hotel upgraded our room for free.","mix"],["sharp","隻色好 sharp","zek3 sik1 hou2 sharp","颜色很抢眼","顏色很搶眼","a striking colour","呢件衫隻色好 sharp。","这件衣服的颜色很抢眼。","這件衣服的顏色很搶眼。","The colour of this top really stands out.","mix"],["cute","好 cute","hou2 cute","很可爱","很可愛","really cute","呢個公仔好 cute。","这个玩偶很可爱。","這個玩偶很可愛。","This little doll is so cute.","mix"],["cool","好 cool","hou2 cool","很酷","很酷","really cool","你戴呢副眼鏡好 cool。","你戴这副眼镜很酷。","你戴這副眼鏡很酷。","You look really cool in those glasses.","mix"],["match","好 match","hou2 match","很搭配","很搭配","go well together","對鞋同條裙好 match。","这双鞋和这条裙子很搭。","這雙鞋和這條裙子很搭。","The shoes go really well with the skirt.","mix"],["casual","著得 casual 啲","zoek3 dak1 casual di1","穿得休闲一点","穿得休閒一點","dress more casually","聽日可以著得 casual 啲。","明天可以穿得休闲一点。","明天可以穿得休閒一點。","You can dress more casually tomorrow.","mix"],["oversize","oversize 恤衫","oversize seot1 saam1","宽松款衬衫","寬鬆款襯衫","oversized shirt","我鍾意着 oversize 恤衫。","我喜欢穿宽松衬衫。","我喜歡穿寬鬆襯衫。","I like wearing oversized shirts.","mix"],["bus","搭巴士","daap3 baa1 si2","坐公交车","坐公交車","take the bus","我朝朝搭巴士返工。","我每天早上坐公交车上班。","我每天早上坐公交車上班。","I take the bus to work every morning.","loan"],["taxi","截的士","zit6 dik1 si2","拦出租车","攔出租車","hail a taxi","喺呢度截的士方便啲。","在这里拦出租车方便些。","在這裏攔出租車方便些。","It's easier to hail a taxi here.","loan"],["lift","搭𨋢","daap3 lip1","坐电梯","坐電梯","take the lift","搭𨋢上六樓啦。","坐电梯上六楼吧。","坐電梯上六樓吧。","Let's take the lift to the sixth floor.","loan"],["sandwich","三文治","saam1 man4 zi6","三明治","三明治","sandwich","唔該，我想要個火腿三文治。","麻烦给我一个火腿三明治。","麻煩給我一個火腿三明治。","Could I have a ham sandwich, please?","loan"],["salad","沙律","saa1 leot2","沙拉","沙拉","salad","個餐包唔包沙律㗎？","这份套餐包含沙拉吗？","這份套餐包含沙拉嗎？","Does the set come with a salad?","loan"],["toast","多士","do1 si2","烤面包片","烤麪包片","toast","份多士唔該搽少啲牛油。","烤面包请少抹点黄油。","烤麪包請少抹點黃油。","A little less butter on the toast, please.","loan"],["pudding","布甸","bou3 din1","布丁","布丁","pudding","今日有冇芒果布甸呀？","今天有芒果布丁吗？","今天有芒果布丁嗎？","Is there mango pudding today?","loan"],["chocolate","朱古力","zyu1 gu1 lik1","巧克力","巧克力","chocolate","我想飲杯熱朱古力。","我想喝杯热巧克力。","我想喝杯熱巧克力。","I'd love a hot chocolate.","loan"],["sofa","梳化","so1 faa2","沙发","沙發","sofa","鎖匙跌咗落張梳化底。","钥匙掉到沙发底下了。","鑰匙掉到沙發底下了。","The keys fell under the sofa.","loan"],["number","冧巴","lam1 baa2","号码（口语）","號碼（口語）","number, in casual speech","你記唔記得佢個電話冧巴？","你记得他的电话号码吗？","你記得他的電話號碼嗎？","Do you remember his phone number?","loan"],["microphone","咪高峰","mai1 gou1 fung1","麦克风","麥克風","microphone","支咪高峰好似冇聲喎。","麦克风好像没声音。","麥克風好像沒聲音。","The microphone seems to be off.","loan"],["guitar","結他","git3 taa1","吉他","吉他","guitar","佢喺樂隊度彈結他。","他在乐队里弹吉他。","他在樂隊裏彈吉他。","He plays guitar in a band.","loan"],["boss","波士","bo1 si2","老板（口语）","老闆（口語）","boss, in casual speech","等我問吓波士先。","我先问问老板。","我先問問老闆。","Let me check with my boss first.","loan"],["party","派對","paai3 deoi3","聚会","聚會","party","你去唔去佢個生日派對呀？","你去参加他的生日聚会吗？","你去參加他的生日聚會嗎？","Are you going to his birthday party?","loan"],["film","菲林","fei1 lam2","相机胶卷","相機膠捲","camera film","呢間舖頭仲有冇菲林賣？","这家店还卖胶卷吗？","這家店還賣膠捲嗎？","Does this shop still sell film?","loan"],["pear","啤梨","be1 lei2","西洋梨","西洋梨","pear","呢啲啤梨幾錢一個？","这些西洋梨多少钱一个？","這些西洋梨多少錢一個？","How much are these pears each?","loan"]]};
;
// Supplementary reading only. No lesson or scoring writes.
;(()=>{
 'use strict'
 const {rows,groups}=window.CGMixData
 window.expand37(rows,groups)
 const translations={
 cn:['港式粤英','全部表达','场景','香港粤语词选','搜粤语、英文或释义','粤英夹用','英语借词','短语','例句','慢速','关闭','更多','没有找到相关表达','例句和合成语音待复核，不计分。','英语原词','按主题阅读'],
 tw:['港式粵英','全部表達','場景','香港粵語詞選','搜尋粵語、英文或釋義','粵英夾用','英語借詞','短語','例句','慢速','關閉','更多','找不到相關表達','例句及合成語音待覆核，不計分。','英語原詞','按主題閱讀'],
 en:['Hong Kong Cantonese & English','All phrases','Themes','Wordbooks','Search in Cantonese or English','Code-switching','Loanword','Phrase','Example','Slow','Close','More','No matches','Examples and speech are drafts. No scoring.','English term','Browse by theme'],
 kk:['Кантон және ағылшын','Барлық тіркес','Тақырыптар','Сөздіктер','Кантонша не ағылшынша іздеу','Аралас сөз','Кірме сөз','Тіркес','Мысал','Баяу','Жабу','Тағы','Сәйкестік жоқ','Түсіндірмелер ағылшынша. Мысалдар мен дыбыс тексеріледі. Ұпай берілмейді.','Ағылшынша','Тақырыппен қарау'],
 fil:['Cantonese at English','Lahat ng parirala','Mga tema','Mga talasalitaan','Maghanap sa Cantonese o English','Halong wika','Hiram na salita','Parirala','Halimbawa','Mabagal','Isara','Higit pa','Walang resulta','Nasa English ang kahulugan. Sinusuri pa ang mga halimbawa at audio. Walang puntos.','Salita sa English','Pumili ng tema'],
 ko:['광둥어와 영어','전체 표현','주제','단어장','광둥어나 영어로 검색','혼용 표현','차용어','표현','예문','느리게','닫기','더 보기','검색 결과 없음','영어로 뜻을 표시해요. 예문과 합성 음성은 검토 중이며 점수에 반영되지 않아요.','영어 원어','주제별 보기'],
 ru:['Кантонский и английский','Все выражения','Темы','Словари','Поиск на кантонском или английском','Смешанная речь','Заимствование','Фраза','Пример','Медленно','Закрыть','Показать ещё','Совпадений нет','Значения на английском. Примеры и озвучка на проверке, без начисления баллов.','По-английски','По темам']
 }
 const el=(tag,cls='',str='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=str;return n}
 const btn=(cls,label,run)=>{const n=el('button',cls,label);n.type='button';n.onclick=run;return n}
 const speaker='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8m4-11a10 10 0 0 1 0 14"/></svg>'
 const idx=l=>l==='cn'?0:l==='tw'?1:2
 const get=l=>translations[l]||translations.en
 let once=false
 const ui={
  cn:['返回','正常','全部','每个主题 300 个词，搭配例句一起练。','个表达','搜粤语、英文或释义','清空搜索','试试英文原词，或换个场景。','播放语速','换个场景','加载更多'],
  tw:['返回','正常','全部','每個主題 300 個詞，配搭例句一齊練。','個表達','搜尋粵語、英文或釋義','清除搜尋','試試英文原詞，或換個場景。','播放速度','換個場景','顯示更多'],
  en:['Back','Normal','All','Explore 300 words and phrases per theme in context.','phrases','Search words or meanings','Clear search','Try another word or choose a different theme.','Playback speed','Choose a theme','Show more'],
  kk:['Артқа','Қалыпты','Бәрі','Ағылшын сөздерін кантонша сөйлемдерден тыңдаңыз.','тіркес','Сөз не мағына','Тазалау','Басқа сөзді не тақырыпты көріңіз.','Оқу жылдамдығы','Тақырып','Тағы көрсету'],
  fil:['Bumalik','Normal','Lahat','Pakinggan ang halong English at Cantonese.','parirala','Maghanap ng salita','Burahin','Subukan ang ibang salita o tema.','Bilis','Tema','Ipakita pa'],
  ko:['뒤로','보통','전체','일상 광둥어에 섞인 영어 표현을 들어 보세요.','개 표현','단어나 뜻 검색','지우기','다른 단어나 주제를 선택해 보세요.','재생 속도','주제','더 보기'],
  ru:['Назад','Обычно','Все','Как звучат английские слова в кантонской речи.','выражений','Слово или значение','Очистить','Попробуйте другое слово или тему.','Скорость','Выбрать тему','Показать ещё']
 }
 const icons={
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  mix:'<path d="M11 16H8l-4 3v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M6 8h6m-6 3h3"/><path d="M14 11h6a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2v2l-3-2h-3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z"/>',
  arrow:'<path d="m9 6 6 6-6 6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  voice:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
  clear:'<path d="m6 6 12 12M18 6 6 18"/>'
 }
 const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'
 const addIcon=(b,k)=>b.insertAdjacentHTML('afterbegin',icon(k))
 const cover="<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mix-art\" viewBox=\"0 0 530 180\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\n<defs>\n <pattern id=\"mxWindows\" width=\"12\" height=\"16\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"9\" rx=\"1\" fill=\"#58AA88\"/></pattern>\n <pattern id=\"mxShade\" width=\"46\" height=\"54\" patternUnits=\"userSpaceOnUse\" patternTransform=\"skewX(-19)\"><path fill=\"#FFF8DB\" d=\"M0 0h46v54H0z\"/><path fill=\"#FF8351\" d=\"M0 0h23v54H0z\"/></pattern>\n</defs>\n<circle cx=\"185\" cy=\"94\" r=\"68\" fill=\"#FFEA91\"/>\n<path fill=\"#FFFAE3\" d=\"M83 64a14 14 0 0 1 14-13 22 22 0 0 1 43-2 17 17 0 0 1 21 15zM207 49a10 10 0 0 1 12-10 15 15 0 0 1 30-1 13 13 0 0 1 16 11z\"/>\n<g fill=\"#A4DCC1\"><path d=\"M10 178v-52h40V78h10V67h20v11h10v45h24v-19h9V93h22v11h8V71h30v44h54V81h42v40h27v59z\"/><path d=\"M168 75V55l11 16zm34 86V82l18-29 17 29v80z\"/></g>\n<path d=\"M56 84h28v58H56zm65 32h25v53h-25zm122-26h31v43h-31zm-85-7h21v69h-21z\" fill=\"url(#mxWindows)\" opacity=\".55\"/>\n<path d=\"M0 180q27-38 78-31 16-22 60-13 39-41 98-18 25-35 87-49v113\" fill=\"#78CFA2\"/>\n<path d=\"M99 35q8 0 12 6 3-9 12-11m125 41q5 1 8 4 3-6 10-7\" stroke=\"#358466\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<g stroke=\"#15513F\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n <path fill=\"#78C5A3\" d=\"M326-5h214v190H326z\"/>\n <path fill=\"#246553\" d=\"M338-6h197v47H338z\"/>\n <path d=\"M352 14h66m36 0h59\" stroke=\"#66AA87\"/>\n <path fill=\"#FFF2C8\" d=\"M344 61h194v126H344z\"/>\n <path fill=\"#2C7762\" d=\"M355 73h83v107h-83zm94 0h69v107h-69z\"/>\n <path fill=\"#A6D7B5\" d=\"M364 82h65v73h-65zm94 0h51v73h-51z\"/>\n <path d=\"m368 116 25-30m-23 51 41-50m52 19 16-20m-16 42 32-41\" stroke=\"#FFF9D1\" opacity=\".52\" stroke-width=\"7\"/>\n <path d=\"M275 41V19h47M290 41V19\" fill=\"none\"/>\n <rect x=\"257\" y=\"34\" width=\"52\" height=\"82\" rx=\"12\" fill=\"#F87548\"/><rect x=\"264\" y=\"41\" width=\"38\" height=\"68\" rx=\"8\" stroke=\"#FFE99A\" stroke-width=\"2\"/>\n <g stroke=\"#FFF6CE\" stroke-width=\"3.5\"><path d=\"M271 60h24m-17-5v10m10-10v10m-17 13 12-11 12 11m-20 1h16m-8-4v18m-6-9-6 6m18-6 6 6\"/></g>\n <path fill=\"url(#mxShade)\" d=\"M337 26h209v35H322z\"/>\n <path d=\"M322 61h224v7c0 11-16 15-22 4-6 10-18 10-23 0-5 10-17 10-23 0-6 10-17 10-23 0-5 10-17 10-23 0-5 10-17 10-23 0-5 10-17 10-23 0-5 10-17 10-23 0-6 9-17 10-22 0-6 9-19 6-19-4z\" fill=\"#FFF2CE\"/>\n <path d=\"M351 61v8c0 9 10 9 12 3 6 10 18 10 23 0l1-11m22 0v11c6 10 18 10 23 0V61m23 0v11c6 10 17 10 23 0V61m23 0v11c5 10 17 10 23 0V61\" fill=\"#FF8555\"/>\n <path d=\"m479 87-29 21m29-21 27 19\" stroke-width=\"2.5\"/><g transform=\"rotate(-6 477 116)\"><rect x=\"440\" y=\"102\" width=\"74\" height=\"30\" rx=\"6\" fill=\"#FDE877\"/><text x=\"477\" y=\"123\" text-anchor=\"middle\" stroke=\"none\" fill=\"#14513E\" font-weight=\"900\" font-size=\"17\" font-family=\"system-ui,sans-serif\" letter-spacing=\"1.2\">OPEN</text></g>\n <path d=\"M31 180q-5-25 16-28 0-24 27-19 11-29 38-17 19-4 23 16 21-1 23 22 26-9 37 26\" fill=\"#41956C\" stroke=\"none\"/>\n <path d=\"M59 177q20-11 32-38m-13 21 20-5m-26 12-4-15\" stroke=\"#ABE781\"/>\n <path d=\"M109 182h436v-23H160q-17 0-51 23z\" fill=\"#FFEFC2\"/>\n <g transform=\"rotate(-7 200 118)\">\n  <path d=\"m205 101 7-64 19-15\" stroke-width=\"10\"/><path d=\"m205 101 7-64 19-15\" stroke=\"#FF8756\" stroke-width=\"4\"/>\n  <path d=\"M169 76h64l-7 90q-24 8-49 0z\" fill=\"#FFF8DE\"/>\n  <path d=\"m174 91 56 1-7 71q-22 6-43 0z\" stroke=\"none\" fill=\"#FFA660\"/>\n  <rect x=\"166\" y=\"69\" width=\"70\" height=\"12\" rx=\"6\" fill=\"#FCF8DB\"/>\n  <path d=\"m182 99 4 45\" stroke=\"#FFF8D6\" stroke-width=\"5\"/>\n  <path d=\"M196 117q11 6 18-3\" stroke-width=\"3\"/><path d=\"m194 109 1-2m19-1v-2\"/>\n </g>\n <path d=\"M224 159q7 25 100 19 23-3 31-19z\" fill=\"#A6DABD\"/>\n <path d=\"M231 157q-6-40 50-42 57-3 64 42-38 14-114 0z\" fill=\"#FFBD51\"/>\n <path d=\"m249 127 36 34m-13-43 40 42m-11-40 34 31m-82 5 38-39m-6 44 33-33m-6 31 19-19m-91 8 27-26\" stroke=\"#FF844D\" stroke-width=\"3.6\"/>\n <path d=\"M254 131q8-7 21-8\" stroke=\"#FFEA92\"/>\n</g>\n<g fill=\"#FFFCE7\"><path d=\"m113 83 4 10 10 3-10 4-4 10-4-10-10-4 10-3zM28 103l3 7 8 4-8 3-3 8-3-8-8-3 8-4zM242 103l3 7 7 3-7 3-3 7-3-7-7-3 7-3z\"/></g>\n</svg>"
 const featured=['開 meeting','搭𨋢','落 order','趕 deadline','好 chill','梳化','畀 cash','一齊 join','咪高峰','幫手 follow up','借個 charger','食 lunch']
 const order=rows.map((r,n)=>({n,pos:featured.indexOf(r[1])})).sort((a,b)=>(a.pos<0?Infinity:a.pos)-(b.pos<0?Infinity:b.pos)).map(v=>v.n)
 const searchKey=s=>s.normalize('NFKC').trim().toLowerCase().replace(/\s+/gu,'')
 let lookup
 const short=l=>({en:'Canto-English',ko:'광둥어와 영어',ru:'Канто-английский',fil:'Canto-English',kk:'Кантон-ағылшын'})[l]||get(l)[0]
 function open(key,back,l){
  if(document.querySelector('dialog.cg-mix:not(.eb-reader):not(.cg-film)'))return
  window.CGVoice.stop()
  const t=get(l),u=ui[l]||ui.en,i=idx(l),d=el('dialog','cg-mix')
  d.setAttribute('aria-labelledby','cg-mix-title')
  const top=el('div','mix-top'),bar=el('div','mix-bar'),close=btn('mix-close','',()=>d.close())
  addIcon(close,'back');close.title=u[0];close.setAttribute('aria-label',u[0]);close.append(el('span','','CantoGo'))
  const speed=el('div','mix-speed'),voice=el('div','mix-voice')
  speed.setAttribute('role','group');speed.setAttribute('aria-label',u[8])
  let slow=false
  for(const [index,text] of [u[1],t[9]].entries()){
   const b=btn('mix-rate',text,()=>{
    if(slow===!!index)return
    window.CGVoice.stop();slow=!!index
    for(const a of speed.children)a.setAttribute('aria-pressed',String(a===b))
   })
   b.setAttribute('aria-pressed',String(!index));speed.append(b)
  }
  const picker=window.CGVoicePicker.mount(voice,l,true)
  const showName=()=>{picker.parentElement.dataset.short=picker.selectedOptions[0].textContent.split(' · ')[0]}
  showName()
  window.addEventListener('cg-voice-change',showName)
  window.addEventListener('storage',showName)
  d.addEventListener('close',()=>{
   window.removeEventListener('cg-voice-change',showName)
   window.removeEventListener('storage',showName)
  },{once:true})
  addIcon(voice,'voice')
  bar.append(close,voice,speed);top.append(bar)
  const page=el('div','mix-inner'),banner=el('div','mix-banner'),intro=el('div','mix-intro')
  const h=el('h2','',short(l))
  h.id='cg-mix-title'
  const first=el('div','mix-kicker','CANTO MIX')
  intro.append(first,h,el('p','',u[3]));banner.append(intro);banner.insertAdjacentHTML('beforeend',cover)
  const controls=el('div','mix-controls'),sel=el('select','mix-topic'),q=el('input','mix-search')
  const cats=el('label','mix-facet'),search=el('div','mix-find')
  sel.setAttribute('aria-label',t[15]);sel.add(new Option(({cn:'全部主题',tw:'全部主題',en:'All themes',kk:'Тақырыптар',fil:'Lahat',ko:'전체 주제',ru:'Все темы'})[l]||t[1],'all'))
  for(const [prefix,title] of [['topic:',t[2]],['book:',t[3]]]){
   const g=el('optgroup');g.label=title
   for(const [code,x] of Object.entries(groups))if(code.startsWith(prefix))g.append(new Option(x[i]+' · '+x[3].length,code))
   sel.append(g)
  }
  sel.value=key;q.type='search';q.placeholder=({en:'Search phrases',ko:'표현 검색',kk:'Іздеу',fil:'Maghanap',ru:'Поиск'})[l]||u[5];q.setAttribute('aria-label',u[5]);q.autocomplete='off'
  const clear=btn('mix-clear','',()=>{q.value='';paint();q.focus()})
  addIcon(clear,'clear');clear.setAttribute('aria-label',u[6])
  addIcon(search,'search');search.append(q,clear)
  addIcon(cats,'grid');cats.append(sel);cats.insertAdjacentHTML('beforeend',icon('chevron'))
  const tabs=el('div','mix-tabs'),list=el('div','mix-rows')
  const types=['all','mix','loan']
  let kind='all',matches=[],offset=0
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label',t[0])
  for(const [n,title] of [u[2],t[5],t[6]].entries()){
   const f=btn('mix-filter','',()=>{kind=types[n];paint()})
   f.append(el('span','',title),el('small','mix-tally'));tabs.append(f)
  }
  controls.append(tabs,cats,search)
  const note=el('p','mix-note',t[13])
  const more=btn('mix-more',u[10],()=>paint(true));more.insertAdjacentHTML('beforeend',icon('chevron'))
  const live=el('div','mix-live');live.setAttribute('role','status')
  page.append(banner,controls,live,list,more,note);d.append(top,page)
  function rich(node,txt,mark){
   const at=txt.toLowerCase().indexOf(mark.toLowerCase())
   if(at<0){node.textContent=txt;return}
   const part=el('em','',txt.slice(at,at+mark.length))
   if(/[a-z]/i.test(mark))part.lang='en'
   node.append(txt.slice(0,at),part,txt.slice(at+mark.length))
  }
  function card(row){
   const [term,yue,jp,,,,ex]=row
   const c=el('article','mix-entry'),status=el('div','mix-state')
   status.setAttribute('role','status')
   function line(text,jyutping,meaning,example){
    const b=el('div','mix-line'),info=el('div','mix-info'),word=el(example?'p':'h3',example?'mix-example':'mix-headword')
    word.lang='yue-HK'
    rich(word,text,row[10]==='loan'?yue:term)
    if(!example&&row[10]==='loan'){
     const equivalent=el('span','mix-loan',term);equivalent.lang='en';word.append(' ',equivalent)
    }
    info.append(word)
    if(!example)info.append(el('div','mix-jp',jp))
    const tr=el('p','mix-gloss',meaning);tr.lang=['zh-Hans','zh-Hant','en'][i];info.append(tr)
    const actions=el('div','mix-actions'),caption=t[example?8:7]+' · '+text
    const a=btn('mix-sound','',()=>window.CGVoice.playLine({cantonese:text,jyutping},slow,a,status))
    a.insertAdjacentHTML('afterbegin',speaker)
    a.setAttribute('aria-label',caption);a.title=caption
    new MutationObserver(()=>{
     const action=a.dataset.cgSpeaking?a.textContent:''
     a.setAttribute('aria-label',action?action+' · '+caption:caption)
    }).observe(a,{childList:true})
    actions.append(a);b.append(info,actions);return b
   }
   c.append(line(yue,jp,row[3+i],false),line(ex,'',row[7+i],true),status);return c
  }
  function paint(add=false){
   if(!add){
    window.CGVoice.stop();offset=0;list.replaceChildren()
    const ids=groups[sel.value]?.[3]||order,s=searchKey(q.value)
    if(s&&!lookup)lookup=rows.map(row=>row.slice(0,10).map(searchKey));const pool=ids.filter(k=>!s||lookup[k].some(v=>v.includes(s))).map(k=>rows[k])
    const loan=pool.filter(x=>x[10]==='loan').length
    clear.hidden=!q.value
    Array.from(tabs.children).forEach((a,n)=>{
     a.lastChild.textContent=String([pool.length,pool.length-loan,loan][n])
     a.setAttribute('aria-pressed',String(types[n]===kind))
    })
    matches=pool.filter(x=>kind==='all'||x[10]===kind)
    live.textContent=matches.length+' '+u[4]
    if(!matches.length){
     const stub=el('div','mix-empty');addIcon(stub,'search')
     const reset=btn('mix-reset',t[1],()=>{sel.value='all';q.value='';kind='all';paint();q.focus()})
     stub.append(el('strong','',t[12]),el('p','',u[7]),reset);list.append(stub)
    }
    if(d.scrollTop>controls.offsetTop-70)d.scrollTop=Math.max(0,controls.offsetTop-70)
   }
   const next=matches.slice(offset,offset+12),prev=list.lastElementChild
   for(const row of next)list.append(card(row))
   offset+=next.length;more.hidden=offset>=matches.length
   if(add)prev?.nextElementSibling?.querySelector('button')?.focus()
  }
  sel.onchange=()=>{kind='all';q.value='';paint()};q.oninput=()=>paint()
  d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();d.close()}})
  d.addEventListener('click',e=>e.stopPropagation())
  d.onclose=()=>{window.CGVoice.stop();d.remove();if(back?.isConnected && document.activeElement===document.body)back.focus({preventScroll:true})}
  if(!back.matches(':focus-visible')){
   d.classList.add('mx-initial')
   d.addEventListener('keydown',()=>d.classList.remove('mx-initial'),{once:true})
  }
  document.body.append(d);paint();d.showModal();close.focus({preventScroll:true})
 }
 function append(target,key,l){
  if(!target||target.querySelector('.cg-mix-open')||key!=='all'&&!groups[key])return
  const t=get(l),u=ui[l]||ui.en,g=groups[key],label=short(l)
  const a=btn('cg-mix-open','',()=>open(key,a,l))
  a.dataset.mix=key;a.setAttribute('aria-haspopup','dialog')
  if(g){
   a.setAttribute('aria-label',g[idx(l)]+' · '+label+' · '+g[3].length)
   addIcon(a,'mix');a.append(el('span','',label),el('small','',g[3].length));a.insertAdjacentHTML('beforeend',icon('arrow'))
  }else{
   addIcon(a,'mix')
   const text=el('span')
   text.append(el('strong','',label),el('small','',rows.length+' '+u[4]))
   a.append(text)
  }
  target.append(a)
  return a
 }
 function enhance(main,page,l){
  if(page==='home'){
   const nav=main.querySelector('.home-discover')
   const a=append(nav,'all',l)
   if(a){
    for(const other of nav.querySelectorAll('button:not(.cg-mix-open)')){
     const meta=other.querySelector('small')
     if(!meta)continue
     const fields=meta.textContent.split(' · ')
     if(fields.length===2){
      
      const title=other.querySelector('strong').textContent
      other.setAttribute('aria-label',title+' · '+meta.textContent)
      other.title=meta.textContent
      meta.textContent=fields[0].replace(/^(\d+)(本)/,'$1 $2')
     }
    }
   }
   if(!once&&a&&location.hash==='#mix'){once=true;requestAnimationFrame(()=>{if(a.isConnected&&!document.querySelector('dialog[open]'))a.click()})}
  }
  if(page==='themes')for(const c of main.querySelectorAll('.scene-card[data-topic]'))append(c,'topic:'+c.dataset.topic,l)
  window.CGHome35.enhance(main,page,l)
  window.CGPath36.attach(main,page,l);window.sparkRoute37(page)
 }
 window.CGMix=Object.freeze({append,enhance})
})();
(()=>{
 const i18n={
  cn:['主题词卡','今天也来讲两句粤语吧。','换一句'],
  tw:['主題詞卡','今天也來講兩句粵語吧。','換一句'],
  en:['Flashcards','Ready for a little Cantonese?','Next excerpt'],
  ko:['단어 카드','오늘도 광둥어 한마디 어때요?','다음 구절'],
  fil:['Flashcards','Mag-Cantonese tayo ngayon!','Susunod na sipi'],
  kk:['Сөздер','Бүгін кантонша сөйлесейік!','Келесі үзінді'],
  ru:['Карточки','Поговорим на кантонском?','Другой отрывок']
 }
 const art="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 340\" fill=\"none\" aria-hidden=\"true\">\n<defs>\n <linearGradient id=\"harbour35-sea\"><stop stop-color=\"#29bb9b\" stop-opacity=\"0\"/><stop offset=\".38\" stop-color=\"#29bb9b\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#47d2ae\"/></linearGradient>\n <g id=\"harbour35-window\" stroke=\"#123e36\" stroke-width=\"2.5\"><rect width=\"19\" height=\"22\" rx=\"3\" fill=\"#20594e\"/><path d=\"M3 17 13 2h4v3L7 20H3\" fill=\"#6bb99f\" stroke=\"none\"/></g>\n <g id=\"harbour35-rail\"><path d=\"M0 0v22m22-22v22M44 0v22M66 0v22M88 0v22M110 0v22M132 0v22M154 0v22M176 0v22M198 0v22M220 0v22M242 0v22\" stroke=\"#fff1c9\" stroke-width=\"3\"/></g>\n <g id=\"harbour35-buoy\"><circle r=\"10\" fill=\"#fff5cc\" stroke=\"#124538\" stroke-width=\"2\"/><circle r=\"7\" stroke=\"#ff7944\" stroke-width=\"5\" stroke-dasharray=\"6 5\"/><circle r=\"4\" fill=\"#16493d\"/></g>\n</defs>\n<circle cx=\"335\" cy=\"118\" r=\"82\" fill=\"#ffd678\"/>\n<path fill=\"#86d7a8\" d=\"M65 212q65-94 98-72l27 10q97-85 142-47l54 28 22-6q38-32 72-37v169H55z\" opacity=\".38\"/>\n<path fill=\"#62ad89\" d=\"M93 218q94-98 171-56t146-15l70-32v132H70Z\"/>\n<g fill=\"#a6d9ba\">\n<path d=\"M124 211v-31h18v-12h12v43m8 0v-65h19v65m5 0v-89h10v-7h9v7h6v92m21 0v-64h31v61m15 0v-96h24v100m8 0v-55h24v59m76 0V107h13v-8h7v8h13v112m5 0v-86h24v84\"/>\n<path d=\"M356 197 365 51l13-12h14l11 20 5 140Z\" fill=\"#b7e2be\"/>\n</g>\n<g stroke=\"#609f85\" stroke-width=\"4\"><path d=\"m371 63-6 119m14-125-3 119m12-119 4 127m5-119 4 115M418 117v53m10-53v53m8-53v53M454 143h16m-16 9h16m-16 9h16M192 135v30m9-30v30\"/></g>\n<path d=\"M235 178V78l18 18v58M235 86V51m9 41V60\" stroke=\"#a9d8af\" stroke-width=\"3\"/>\n<path d=\"M215 195v-67l20-16V79l37 48v68\" fill=\"#64af98\"/>\n<path d=\"m216 132 19-15V79l34 49-34 26 34 25m-53-44 19 19v-37l34 11m-54 50 20-24\" stroke=\"#c5ebbe\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path fill=\"#348c70\" d=\"M74 225q70-50 137-31t133-3l55-16q51-19 81 9v58H70z\"/>\n<g fill=\"#fff9dc\"><path d=\"M119 103q0-9 11-9 3-17 19-17t20 17q10-2 14 9Z\"/><path d=\"M316 91q0-7 9-7 3-14 16-14t18 14q9-1 11 7Z\"/>\n<path d=\"M182 34q2 10 12 12-10 1-12 12-2-10-12-12 10-2 12-12m-80 99q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M436 41q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9\"/>\n</g>\n<path d=\"M260 46q11 0 15 9 6-12 20-13m4 22q8-1 11 6 3-8 13-9\" stroke=\"#fff9dc\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<path d=\"M0 220h480v120H0z\" fill=\"url(#harbour35-sea)\"/>\n<g stroke-linecap=\"round\" stroke-width=\"5\"><path d=\"M125 242H66m-23 0H30m49 42h57m236 23h82m-41-70h59M132 321h37\" stroke=\"#87dcc0\" opacity=\".65\"/>\n<path d=\"M211 314h97m-51 13h29m132-76h21m13 0h9M87 262h40m265 61h-60\" stroke=\"#ffefaa\" opacity=\".8\"/></g>\n<g stroke=\"#113d32\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"4\" transform=\"translate(37 1) rotate(-3 250 212)\">\n<path d=\"M137 177v-56m193 43v-38\" stroke=\"#143c37\"/><path fill=\"#ff845a\" d=\"M138 122v20l-30-10z\" stroke-width=\"3\"/>\n<path fill=\"#fff6da\" d=\"M216 167v-36h29v36M292 170l6-24h29l7 24\"/><path d=\"M215 131h31v10h-31z\" fill=\"#2e6c56\"/>\n<path d=\"M88 222v-26l19-24q4-5 12-5h236q8 0 13 9l10 29v15\" fill=\"#fff7db\"/>\n<path d=\"M108 167q3-5 11-5h238q8 0 11 11H103Z\" fill=\"#fc8a54\"/>\n<g transform=\"translate(116 181)\">\n<use href=\"#harbour35-window\"/><use href=\"#harbour35-window\" x=\"26\"/><use href=\"#harbour35-window\" x=\"52\"/><use href=\"#harbour35-window\" x=\"78\"/><use href=\"#harbour35-window\" x=\"104\"/><use href=\"#harbour35-window\" x=\"130\"/><use href=\"#harbour35-window\" x=\"156\"/><use href=\"#harbour35-window\" x=\"182\"/><use href=\"#harbour35-window\" x=\"208\"/><use href=\"#harbour35-window\" x=\"234\"/>\n</g>\n<path d=\"M83 210h298v10H83z\" fill=\"#359675\"/>\n<path d=\"M87 220h286v28H87z\" fill=\"#1b5547\"/>\n<use href=\"#harbour35-rail\" x=\"108\" y=\"221\"/>\n<path d=\"M68 236q162 22 331 0l-26 39q-5 9-20 9H115q-17 0-26-14Z\" fill=\"#19885d\"/>\n<path d=\"M77 249q156 22 312 0\" fill=\"none\" stroke=\"#ffedbb\" stroke-width=\"5\"/>\n<path fill=\"#174d43\" d=\"M91 273h283l-12 16H105Z\"/>\n<use href=\"#harbour35-buoy\" x=\"147\" y=\"236\"/><use href=\"#harbour35-buoy\" x=\"314\" y=\"236\"/>\n<path d=\"m237 227 4 9 10 1-8 7 2 10-8-5-9 5 2-10-8-7 11-1Z\" fill=\"#ffdc75\" stroke-width=\"2.5\"/>\n</g>\n<path d=\"M93 298q11-19 30-10 8-20 25-3 14-8 33 3l197-11q20-17 34-7 23-18 38 5l-9 2q-204 25-348 21Z\" fill=\"#ecffe2\"/>\n<path d=\"M103 299q108-7 157-6t182-13\" stroke=\"#4cc5a0\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n</svg>"
 const svg=(v,content)=>`<svg aria-hidden="true" viewBox="0 0 ${v} ${v}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
 const book=svg(24,'<path d="M12 6C9 4 6 3 2 4v15c3-1 7 0 10 2 3-2 7-3 10-2V4c-4-1-7 0-10 2v15"/>')
 const artCards=[
 svg(76,'<g transform="translate(1 -1) rotate(-8 38 38)" stroke-width="2.7"><path d="M11 28h53v30q0 6-6 6H17q-6 0-6-6Z" fill="#ff8f62"/><path fill="#fff8e1" d="M11 27h53v10H11z"/><path d="m22 27-6 10m21-10-6 10m21-10-6 10m15-10-6 10"/><path fill="#ffffff" d="M11 27 8 17 59 8l2 10z"/><path d="m21 16-4 9m19-12-5 10m20-13-5 11"/><path d="m32 44 13 7-13 7z" fill="#fff"/></g>'),
 svg(76,'<g stroke-width="2.7"><path d="m8 48 40-11 18 13v7L27 69 8 56q-4-4 0-8Z" fill="#9c8eea"/><path d="m28 61 38-11M28 62v6"/><path d="m14 33 32-9 20 11v7L33 53 14 41q-5-4 0-8Z" fill="#fffced"/><path d="m33 46 32-11m-32 11v6"/><path d="M9 18 43 8l18 12v8L28 39 9 26q-4-4 0-8Z" fill="#84ddae"/><path d="m28 31 33-11m-33 11v7m-12-18 22-6"/><path d="m40 27 7-2v13l-4-2-3 4z" fill="#ff916e"/></g>'),
 svg(76,'<g stroke-width="2.7"><path d="M16 12h28q9 0 9 9v15q0 9-9 9H31L17 56V45h-1q-9 0-9-9V21q0-9 9-9Z" fill="#86e1a8"/><path d="M17 24h24M17 32h11"/><path d="M40 33h20q9 0 9 9v8q0 9-9 9h-1v8l-11-8h-8q-9 0-9-9v-8q0-9 9-9Z" fill="#fffdf0"/><path d="M42 46h.3m7.6 0h.3m7.6 0h.3" stroke-width="4"/></g>')]
 const node=(tag,cl,t)=>{
  const x=document.createElement(tag);x.className=cl
  if(t!=null)x.textContent=t
  return x
 }
 function scenes(main,t){
  for(const c of main.querySelectorAll('.scene-card[data-topic]')){
   const a=c.querySelector(':scope > .scene-open'),b=c.querySelector(':scope > .cg-mix-open')
   if(!a||!b)continue
   const row=node('div','h35-choices'),n=c.dataset.total
   a.innerHTML=book
   a.append(node('span','',t[0]),node('small','',n))
   a.setAttribute('aria-label',[c.querySelector('.scene-title').textContent,t[0],n].join(' · '))
   b.querySelector('svg:last-child')?.remove()
   row.append(a,b);c.append(row)
  }
 }
 function readings(home,t,l){
  const strip=home.querySelector('.home-boost'),q=home.querySelector('.home-quote'),cite=home.querySelector('.quote-credit cite')
  if(!strip||!q||!cite)return
  const prev=strip.querySelector('p'),line=node('p','h35-reading',Array.from(q.children,e=>e.textContent).join(['cn','tw'].includes(l)?'':' '))
  line.append(cite)
  q.remove();home.querySelector('.quote-credit').remove()
  const holder=node('div','h35-lines'),next=node('button','h35-next')
  holder.setAttribute('aria-live','polite')
  holder.append(line)
  next.type='button';next.title=t[2];next.setAttribute('aria-label',t[2])
  next.innerHTML=svg(24,'<path d="M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6"/>')
  next.addEventListener('click',()=>holder.replaceChildren(holder.contains(line)?prev:line))
  prev.replaceWith(holder,next)
 }
 function homePage(main,t,l){
  const home=main.querySelector('.learning-home:not(.h35)')
  if(!home)return
  const hero=home.querySelector('.home-hero'),nav=home.querySelector('.home-discover'),top=home.querySelector('.home-top')
  if(!hero||!nav||!top)return
  home.classList.add('h35')
  readings(home,t,l)
  const date=hero.querySelector('.home-greeting'),label=date.querySelector('span')
  const title=node('h1','h35-title',label.textContent)
  label.textContent=new Intl.DateTimeFormat(({cn:'zh-CN',tw:'zh-TW',kk:'kk-KZ',fil:'fil-PH',ko:'ko-KR',ru:'ru-RU'})[l]||'en-GB',{month:'long',day:'numeric',weekday:'long'}).format(new Date())
  if(l==='cn'||l==='tw')label.textContent=label.textContent.replace('星期',' · 星期')
  if(l==='kk'){
   const now=new Date(),mn='қаңтар ақпан наурыз сәуір мамыр маусым шілде тамыз қыркүйек қазан қараша желтоқсан'.split(' ')
   label.textContent=now.getDate()+' '+mn[now.getMonth()]+' · '+'жексенбі дүйсенбі сейсенбі сәрсенбі бейсенбі жұма сенбі'.split(' ')[now.getDay()]
  }
  date.after(title)
  if(!hero.querySelector('.home-context'))title.after(node('div','home-context',t[1]))
  const ferry=node('div','h35-art')
  ferry.setAttribute('aria-hidden','true');ferry.append(hero.querySelector('.home-tram svg'))
  hero.querySelector('.home-tram')?.replaceWith(ferry)
  const mainButton=hero.querySelector('.go-study')
  if(mainButton){
   mainButton.querySelector('svg:first-child')?.remove()
   const play=node('span','h35-play')
   play.innerHTML=svg(24,'<path d="M8 5v14l11-7z" fill="currentColor"/>')
   mainButton.prepend(play)
  }
  for(const a of nav.querySelectorAll('button')){
   const picture=node('span','h35-tile')
   picture.innerHTML=artCards[a.matches('[data-a=film]')?0:a.matches('[data-books29]')?1:2]
   a.querySelector(':scope > svg')?.remove()
   a.prepend(picture)
  }
  // DOM order tracks the compact screen reading order, including tab navigation.
  top.append(nav)
  top.querySelector('.home-stage')?.replaceWith(hero)
 }
 window.CGHome35=Object.freeze({enhance(main,page,l){
  const t=i18n[l]||i18n.en
  if(page==='themes')scenes(main,t)
  if(page==='home')homePage(main,t,l)
 }})
})()
;(() => {
 'use strict'
 // Manual exclusions stay independent of historical answer accuracy and levels.
 const labels={
 cn:['从喜欢的主题开始','选主题','看词卡','做练习','已掌握','不再安排练习','恢复练习','这组词已全部标记为掌握。','本组练习','换个主题','只练刚看过的词','上次停在这里','继续上次的进度','手动标记的词不再自动安排。','移出自动练习','点此恢复','已加入练习'],
 tw:['從喜歡的主題開始','選主題','看詞卡','做練習','已掌握','不再安排練習','恢復練習','這組詞已全部標記為掌握。','本組練習','換個主題','只練剛看過的詞','上次停在這裡','繼續上次的進度','手動標記的詞不再自動安排。','移出自動練習','點此恢復','已加入練習'],
 en:['Pick a topic you like','Choose','Read','Practise','Known','Skip in practice','Practise again','You’ve marked every word in this set as known.','Practise this set','More topics','Practise the words you just saw','Your last stop','Pick up where you left off','Words you mark as known are left out of automatic practice.','Skip in future practice','Undo','Back in practice'],
 fil:['Pumili ng paksa','Pumili','Basahin','Sanayin','Alam ko na','Laktawan sa pagsasanay','Sanayin muli','Alam mo na ang lahat ng salita rito.','Sanayin ang set','Ibang paksa','Sanayin ang mga salitang nakita mo','Huling salita','Ituloy kung saan ka huminto','Hindi awtomatikong isasama ang mga minarkahan mong alam mo na.','Laktawan sa pagsasanay','Isama uli sa pagsasanay','Kasali na muli'],
 ko:['관심 있는 주제부터','주제 선택','단어 카드','연습','아는 단어','연습에서 제외','다시 연습','모든 단어를 아는 단어로 표시했어요.','이번 단어 연습','다른 주제','방금 본 단어만 연습해요','마지막 단어','이어서 해 볼까요?','아는 단어로 표시하면 자동 연습에서 빠져요.','연습에서 빼기','연습에 다시 넣기','연습에 추가했어요'],
 ru:['Выберите тему','Тема','Слова','Практика','Уже знаю','Пропускать','Вернуть','Все слова отмечены как знакомые.','К практике','Другие темы','Только что просмотренные слова','Где остановились','Продолжим с того же места','Знакомые слова не включаются в автоматические задания.','Исключить из занятий','Вернуть в занятия','Слово возвращено'],
 kk:['Тақырып таңдаңыз','Тақырып','Сөздер','Жаттығу','Білемін','Өткізіп жіберу','Қайталау','Барлық сөзді таныс деп белгіледіңіз.','Жаттығу','Басқа тақырып','Жаңа көрген сөздерді қайталаңыз','Соңғы сөз','Тоқтаған жерден жалғастыру','Таныс сөздер жаттығуға автоматты түрде кірмейді.','Жаттығудан шығару','Жаттығуға қайтару','Жаттығуға қосылды']
 }
 const text=i=>(labels[uiLocale]||labels.en)[i]
 function excluded(){
  if(!window.POLYU_LOCAL)return new Set()
  let rows
  try{rows=LocalLesson.flags()}catch(error){LocalLesson.failure(error);return new Set()}
  return new Set(Object.keys(rows).filter(id=>rows[id].known&&Object.hasOwn(by,id)))
 }
 function studied(){
  const omit=excluded()
  return new Set([...seen].filter(id=>!omit.has(id)))
 }
 function theme(id){
  const saved=savedLearning(),omit=excluded()
  if(saved.active?.route===id&&saved.active.backPage==='themes')return startLearning()
  const source=group(id).filter(w=>!omit.has(w.id))
  if(!source.length&&group(id).length)return list(id)
  const visited=new Set(saved.covered)
  const ordered=[...source.filter(w=>!visited.has(w.id)),...source.filter(w=>visited.has(w.id))]
  return begin(ordered,0,id)
 }
 function start(){
  if(!window.POLYU_LOCAL)return startLearning()
  const state=learningHomeState(studyData())
  if(state.resumeWord)return LocalLesson.start()
  return go('themes')
 }
 function home(main){
  const hero=main.querySelector('.h36 .home-hero')
  if(!hero)return
  const strip=main.querySelector('.home-boost')
  const holder=strip?.querySelector('.h35-lines'),next=strip?.querySelector('.h35-next')
  const heading=hero.querySelector('h1')
  if(!holder||!next||!heading||!holder.querySelector('cite'))return
  hero.classList.add('cg38-lit')
  hero.querySelector('.p36-route')?.remove()
  const credit=document.createElement('cite')
  credit.className='cg38-credit'
  heading.after(credit)
  const put=()=>{
   const line=holder.querySelector('p')
   heading.textContent=line.firstChild.textContent
   const source=line.querySelector('cite').textContent
   const book=source.indexOf('《')
   if(book>0&&source.length-book<=14){
    const work=document.createElement('span')
    work.textContent=source.slice(book)
    credit.replaceChildren(source.slice(0,book),work)
   }else credit.textContent=source
  }
  heading.setAttribute('aria-live','polite')
  next.addEventListener('click',put)
  next.classList.add('cg38-switch')
  hero.querySelector('.home-greeting').append(next)
  put()
  strip.remove()
 }
 function badge(n){
  return n?btn('knownList',text(4)+' · '+displayNumber(n),'','growth-saved cg38-known'):''
 }
 function list(scope=''){
  const known=excluded(),ids=scope?(Book39.isBook(scope)?Book39.idsFor(scope):group(scope).map(w=>w.id)).filter(k=>known.has(k)):[...known]
  if(!ids.length){if(dlg.open)dlg.close();return}
  const label=esc(text(6))
  modal(`<section class="cg38-restore" data-scope="${esc(scope)}"><h2 id="cg38-known-title">${text(4)} · ${ids.length}</h2><p>${text(13)}</p><div>${ids.map(id=>{
    const w=by[id]
    return `<div class="cg38-item"><span><b lang="yue-HK">${esc(w.yue)}</b> ${esc(w.jp)}<small>${esc(gloss(w))}</small></span><button type="button" data-a="resumeWord" data-id="${esc(id)}" aria-label="${label} · ${esc(w.yue)}">${label}</button></div>`
  }).join('')}</div></section>`)
  dlg.setAttribute('aria-labelledby','cg38-known-title')
  dlg.querySelector('[data-a=close]').setAttribute('aria-label',L('关闭','關閉','Close'))
  dlg.addEventListener('close',()=>{dlg.removeAttribute('aria-labelledby');main.querySelector('.cg38-known')?.focus({preventScroll:true})},{once:true})
 }
 function restore(id){
  const box=dlg.querySelector('.cg38-restore')
  if(!box||!dlg.open||!Object.hasOwn(by,id))return
  const row=Array.from(box.querySelectorAll('[data-a=resumeWord]')).find(el=>el.dataset.id===id)
  if(!row)return
  const next=row.parentElement.nextElementSibling||row.parentElement.previousElementSibling
  if(excluded().has(id))LocalLesson.flag(id,'known')
  if(excluded().has(id))return
  row.parentElement.remove()
  if(!next){dlg.close();say(text(16));return}
  box.querySelector('h2').textContent=text(4)+' · '+box.querySelectorAll('.cg38-item').length
  next.querySelector('button').focus()
 }
 window.CGStudy38=Object.freeze({text,excluded,studied,theme,start,home,badge,list,restore})
})();

;(()=>{
 'use strict'
 // Keep CGVoicePicker's select as the source of truth, including storage sync.
 const selector='select.cg-voice-select'
 const fields=new WeakMap()
 let active=null
 const sync=s=>{
  const b=fields.get(s)
  if(!b)return
  const text=s.selectedOptions[0]?.textContent||''
  const name=s.getAttribute('aria-label')||''
  const label=name+' · '+text
  if(b.getAttribute('aria-label')!==label)b.setAttribute('aria-label',label)
  b.title=label
  b.setAttribute('aria-disabled',String(s.disabled))
  b.tabIndex=s.disabled?-1:0
  if(s.tabIndex!==-1)s.tabIndex=-1
  if(active?.select===s)active.close(false)
 }
 function open(select,button){
  if(select.disabled||!select.options.length)return
  active?.close(false)
  const scope=select.closest('dialog[open]')||document.body
  const popup=document.createElement('div')
  popup.className='cg38-voice-list';popup.id='cg38-voice-menu'
  popup.setAttribute('role','listbox')
  popup.setAttribute('aria-label',select.getAttribute('aria-label')||'')
  const ctl=new AbortController()
  const on=(el,type,fn,capture=false)=>el?.addEventListener(type,fn,{capture,signal:ctl.signal})
  function close(focus=true){
   if(active?.button!==button)return
   active=null;ctl.abort();popup.remove()
   button.setAttribute('aria-expanded','false')
   button.removeAttribute('aria-controls')
   button.removeAttribute('aria-activedescendant')
   button.parentElement?.classList.remove('cg38-open')
   if(focus&&button.isConnected)button.focus({preventScroll:true})
  }
  function position(){
   if(!button.isConnected||!button.getClientRects().length||!popup.isConnected)return close(false)
   const box=button.getBoundingClientRect(),v=window.visualViewport
   const left=v?.offsetLeft||0,top=v?.offsetTop||0,w=v?.width||innerWidth,h=v?.height||innerHeight
   if(box.bottom<top||box.top>top+h)return close(false)
   popup.style.width=Math.min(w-20,Math.max(210,box.width))+'px'
   const below=top+h-box.bottom-18,above=box.top-top-18
   const up=below<Math.min(285,popup.scrollHeight+2)&&above>below
   const limit=Math.min(h-20,Math.max(105,up?above:below))
   popup.style.maxHeight=limit+'px'
   const x=Math.max(left+10,Math.min(left+w-popup.offsetWidth-10,box.right-popup.offsetWidth))
   const y=Math.max(top+10,Math.min(top+h-popup.offsetHeight-10,up?box.top-popup.offsetHeight-8:box.bottom+8))
   popup.style.left=Math.round(x)+'px';popup.style.top=Math.round(y)+'px'
  }
  let cursor=select.selectedIndex
  function mark(index,keyboard){
   cursor=index
   for(const node of popup.children)node.classList.toggle('cg38-highlight',keyboard&&node===popup.children[index])
   const node=popup.children[index]
   if(!node)return
   button.setAttribute('aria-activedescendant',node.id)
   if(node.offsetTop<popup.scrollTop+6)popup.scrollTop=node.offsetTop-6
   if(node.offsetTop+node.offsetHeight>popup.scrollTop+popup.clientHeight-6)popup.scrollTop=node.offsetTop+node.offsetHeight-popup.clientHeight+6
  }
  function choose(i){
   if(!select.options[i]||select.options[i].disabled)return
   close()
   if(select.selectedIndex===i)return
   select.selectedIndex=i
   select.dispatchEvent(new Event('change',{bubbles:true}))
   sync(select)
  }
  for(const option of select.options){
   const i=option.index
   const row=document.createElement('div')
   row.id=popup.id+'-'+i
   row.setAttribute('role','option')
   row.setAttribute('aria-selected',String(option.selected))
   if(option.disabled)row.setAttribute('aria-disabled','true')
   const label=document.createElement('span')
   label.textContent=option.text
   const sign=document.createElement('span')
   sign.className='cg38-check';sign.setAttribute('aria-hidden','true')
   row.append(label,sign);popup.append(row)
   on(row,'mousedown',e=>e.preventDefault())
   on(row,'click',e=>{e.preventDefault();e.stopPropagation();choose(i)})
  }
  active={select,button,close,mark,choose,get index(){return cursor}}
  if(typeof popup.showPopover==='function')popup.setAttribute('popover','manual')
  scope.append(popup)
  if(popup.hasAttribute('popover'))try{popup.showPopover()}catch{popup.removeAttribute('popover')}
  button.setAttribute('aria-expanded','true')
  button.setAttribute('aria-controls',popup.id)
  button.parentElement.classList.add('cg38-open')
  button.focus({preventScroll:true})
  position();mark(cursor,false)
  const outside=e=>{if(!button.contains(e.target)&&!popup.contains(e.target))close(false)}
  on(document,'pointerdown',outside,true);on(document,'focusin',outside,true)
  on(window,'resize',position);on(window.visualViewport,'resize',position);on(window.visualViewport,'scroll',position)
  on(document,'scroll',e=>{if(!popup.contains(e.target))position()},true)
  if(scope!==document.body)on(scope,'close',()=>close(false))
 }
 function mount(s){
  if(fields.has(s))return sync(s)
  const field=s.closest('.cg-voice-field')
  if(!field)return
  const b=document.createElement('span')
  fields.set(s,b)
  // Transparent, focusable hit area over the actual styled text: the select
  // remains measurable for the compact movie and expression headers.
  b.className='cg38-voice-trigger'
  b.setAttribute('role','combobox');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false')
  s.setAttribute('aria-hidden','true');field.classList.add('cg38-field')
  field.append(b)
  const label=field.closest('label.cg-voice-choice')
  if(label&&!label.closest('.pref-panel')){
   const row=label.closest('.cg32-row'),root=row?.closest('main')||row?.closest('.tr-page')
   if(row){
    const anchor=root?.querySelector('.learnInfo')||root?.querySelector('.tr-head')
    const save=anchor?.querySelector('.study-save')
    if(anchor){
     anchor.classList.add('cg38-tools')
     anchor.insertBefore(label,save||null)
    }
    row.classList.add('cg38-status-row')
    const notice=row.querySelector('.v36-synthetic')
    if(notice)label.title=notice.title
   }
   label.classList.add('cg38-corner')
   const ns='http://www.w3.org/2000/svg'
   const wave=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'path')
   wave.setAttribute('aria-hidden','true');wave.setAttribute('viewBox','0 0 24 24')
   line.setAttribute('d','M3 10v4m4.5-8v12M12 3v18m4.5-15v12M21 10v4')
   wave.append(line);b.append(wave)
  }
  function click(e){
   e.preventDefault();e.stopPropagation()
   if(active?.button===b)active.close()
   else open(s,b)
  }
  ;(label||field).addEventListener('click',click)
  b.addEventListener('keydown',e=>{
   const here=active?.button===b
   if(e.key==='Tab'){if(here)active.close(false);return}
   if(e.key==='Escape'&&!here)return
   if(!['Escape','Enter',' ','ArrowDown','ArrowUp','Home','End'].includes(e.key))return
   e.preventDefault();e.stopPropagation()
   if(e.key==='Escape')return active.close()
   if(!here){open(s,b);if(e.key!=='Home'&&e.key!=='End')return}
   if(!active)return
   if(e.key===' '||e.key==='Enter')return active.choose(active.index)
   const n=s.options.length
   active.mark(e.key==='Home'?0:e.key==='End'?n-1:(active.index+(e.key==='ArrowUp'?-1:1)+n)%n,true)
  })
  s.addEventListener('change',()=>sync(s))
  sync(s)
 }
 const observe=new MutationObserver(mutations=>{
  if(active&&!active.button.isConnected)active.close(false)
  for(const m of mutations){
   if(m.target.matches?.(selector)){sync(m.target);continue}
   if(m.target.tagName==='OPTION'&&m.target.parentElement?.matches(selector)){sync(m.target.parentElement);continue}
   for(const node of m.addedNodes)if(node.nodeType===1){
    if(node.matches(selector))mount(node)
    else node.querySelectorAll(selector).forEach(mount)
   }
  }
 })
 observe.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','data-locale']})
 document.querySelectorAll(selector).forEach(mount)
 window.addEventListener('cg-voice-change',()=>document.querySelectorAll(selector).forEach(sync))
})()
;(() => {
  'use strict'
  // Keep the original buttons, labels, counts, saved positions and click handlers.
  // The two collection covers and new book subjects share the scene artists' 160 × 128 grid.
  const custom = {
    street: `
      <path d="M7 109V60h22V39h19v70m62 0V52h17V31h16v27h10v51" stroke="none" fill="#83CFAC"/>
      <path d="M14 70v24m130-26v24" stroke="#FFFDE8" stroke-width="5" stroke-dasharray="4 8"/>
      <path d="M20 113h117M63 20l27-13h23" fill="none"/>
      <rect x="43" y="93" width="18" height="21" rx="6" fill="#1E5143"/>
      <rect x="98" y="93" width="18" height="21" rx="6" fill="#1E5143"/>
      <rect x="36" y="19" width="87" height="87" rx="13" fill="#FF855B"/>
      <path d="M36 51h87v36H36z" fill="#FFFBEF"/>
      <path d="M45 32h69v20H45zM45 62h69v19H45z" fill="#A5ECE9"/>
      <path d="M68 33v18m23-18v18M79 63v17M50 44l6-6m42 37 6-6" fill="none" stroke-width="3"/>
      <circle cx="51" cy="94" r="5" fill="#FFF880"/><circle cx="108" cy="94" r="5" fill="#FFF880"/>
      <rect x="66" y="90" width="27" height="8" rx="3" fill="#FFF9C7"/>
      <path d="M16 20q2 9 10 10-8 1-10 10-2-9-10-10 8-1 10-10Z" fill="#FFF76B" stroke-width="2.5"/>`,
    campus: `
      <path d="M32 111q-13-15 6-24h88v24Z" fill="#FFFDF5"/>
      <path d="M128 87H39a12 12 0 0 0 0 25h89" fill="none" stroke-width="6"/>
      <path d="M125 87H39a12 12 0 0 0 0 25h86" fill="none" stroke="#42CA99" stroke-width="3"/>
      <path d="M43 98h64M52 104h44" stroke="#C1DDCC" stroke-width="2.5"/>
      <path d="M92 91h14v27l-7-5-7 5Z" fill="#FF795D"/>
      <path d="M39 43v24q35 23 73 0V43Z" fill="#9684F6"/>
      <path d="m12 39 63-24 66 24-66 25Z" fill="#BBA7FF"/>
      <path d="m77 37 54 10v21" fill="none"/>
      <path d="M128 61h6l4 16q-7 5-14 0Z" fill="#FFE945"/>
      <circle cx="131" cy="61" r="5" fill="#FFF16A"/><circle cx="77" cy="37" r="5" fill="#FFF16A"/>
      <path d="M25 12q2 8 9 9-7 1-9 9-2-8-9-9 7-1 9-9Z" fill="#FFFB86" stroke-width="2.5"/>`,
    action: `
      <path d="M14 49h28M7 64h24m-11 15h15" fill="none"/>
      <path d="M37 75 53 28q28 20 41 0l19 34 23 10q9 4 8 19H37Z" fill="#FF815D"/>
      <path d="M33 82h111v13q0 10-17 10H44q-11 0-11-10Z" fill="#FFFDF5"/>
      <path d="m45 55 20 15q7 5 16-1l16-10M104 51l-17 8m10-20-16 9" stroke="#FFFDF5" stroke-width="7" fill="none"/>
      <path d="M54 111h60" stroke="#C68A54" opacity=".45"/>`,
    sky: `
      <circle cx="110" cy="42" r="25" fill="#FFE960"/>
      <path d="M71 100 105 51l42 57H20l46-77 27 42" fill="#69D8A5"/>
      <path d="m47 62 19-31 20 31-12-3-8 8-8-9Z" fill="#FFFEF9"/>
      <path d="M16 49q-7-12 8-13 2-15 16-11 8 2 9 11 14 0 10 13Z" fill="#FFFFF6"/>
      <path d="M28 116h68m7 0h18" stroke="#348C72" stroke-width="3"/>`,
    tools: `
      <path d="m25 26 16-13 84 83-15 15Z" fill="#FFE55A"/>
      <path d="m45 29 6-6m4 16 6-6m4 16 6-6m4 16 6-6m4 16 6-6m4 16 6-6m4 16 6-6" fill="none"/>
      <path d="m33 81 67-66q8-7 19 4t3 19L56 104l-31 8Z" fill="#59D7AE"/>
      <path d="m92 23 8-8q8-7 19 4t3 19l-8 8Z" fill="#FF8896"/>
      <path d="m84 31 8-8 22 23-8 8Z"/>
      <path d="m33 81 23 23-31 8Z" fill="#FFF3D7"/>
      <path d="m30 100 7 8-12 4Z" fill="#173F33"/>
      <path d="m46 84 47-47" stroke="#FFF" stroke-width="4"/>`,
    culture: `
      <path d="M66 112c-29 0-51-18-51-47C15 17 77 1 110 27c31 25 10 47-13 47-24 0-26 8-20 17 8 13 2 21-11 21Z" fill="#FFFDF5"/>
      <circle cx="42" cy="52" r="10" fill="#FF7669"/><circle cx="68" cy="36" r="10" fill="#FFEA57"/><circle cx="97" cy="46" r="10" fill="#74E0AA"/>
      <circle cx="47" cy="83" r="9" fill="#DECAFF"/>
      <path d="M108 87q18-61 36-73 7 9-22 79Z" fill="#FFA865"/>
      <path d="m104 75 22 8-7 16-21-9Z" fill="#83EDD1"/>
      <path d="M101 87q-9-1-14 12l-7 11q38 12 39-15Z" fill="#AA89FB"/>`,
    state: `
      <circle cx="97" cy="52" r="25" fill="#FFEA51"/>
      <path d="M97 12v7m33-1-8 10m16 18h-7m10 28-13-5M67 17l7 9" fill="none"/>
      <path d="M34 89C6 89 8 57 31 55c2-27 43-35 52-5 14-5 26 4 25 13 23-1 24 26 4 26Z" fill="#FFFDF4"/>
      <path d="M41 101l-5 10m30-10-6 14m32-14-4 9" stroke="#3B8CC2" stroke-width="7" fill="none"/>`,
    quality: `
      <path d="m21 52 25-29h62l28 29-58 61Z" fill="#C9ACFF"/>
      <path d="m21 52 25-29h62l28 29Z" fill="#FFFCF4"/>
      <path d="m46 23 8 29 24 61 24-61 6-29M54 52l24-29 24 29" fill="#89F0DA"/>
      <path d="M21 52h115M78 113 54 52" fill="none"/>
      <path d="M131 11q1 11 12 12-11 1-12 12-1-11-12-12 11-1 12-12ZM27 76q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z" fill="#FFF369"/>`,
    mic: `
      <rect x="56" y="14" width="48" height="69" rx="24" fill="#FFFDF2"/>
      <path d="M56 47h48v12a24 24 0 0 1-48 0Z" fill="#52DAB1"/>
      <path d="M44 57a36 36 0 0 0 72 0M80 94v16m-21 1h42M71 27h18m-22 9h26" fill="none" stroke-width="5"/>
      <path d="M24 36v20m10-27v32m92-32v32m10-25v20" stroke="#268C65" stroke-width="6"/>`
  }
  const themes = {
    daily:['street','leaf'], campus:['campus','lilac'],
    talk:['social','leaf'], food:['canteen','peach'], motion:['travel','sky'],
    trade:['shop','lemon'], action:['action','orange'], people:['classmates','pink'],
    society:['family','pink'], body:['health','mint'], mood:['feelings','coral'],
    nature:['sky','sky'], life:['nature','leaf'], place:['directions','sky'],
    tools:['tools','lemon'], mind:['library','leaf'], built:['teamwork','lilac'],
    culture:['culture','pink'], public:['clubs','lemon'], time:['daily','orange'],
    state:['state','sky'], quality:['quality','lilac'], spoken32:['mic','mint']
  }
  const bookIds = Object.keys(themes).slice(2)
  const picture = id => {
    const cfg=themes[id]
    if(!cfg)return
    const [key,colour]=cfg
    const html=custom[key]
      ? `<svg viewBox="0 0 160 128" aria-hidden="true" focusable="false"><g fill="#FFFDF8" stroke="#163B31" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${custom[key]}</g></svg>`
      : typeof sceneArt==='function' ? sceneArt(key) : ''
    if(!html)return
    const art=document.createElement('span')
    art.className='cover38 c38-'+colour
    art.setAttribute('aria-hidden','true')
    art.innerHTML=html
    art.firstElementChild.removeAttribute('class')
    return art
  }
  function decorate(target){
    if(target.querySelector(':scope > .cover38'))return
    if(target.dataset.a==='collection'){
      const art=picture(target.dataset.id)
      const count=target.querySelector('span')
      if(!art||!count)return
      const name=document.createElement('span')
      name.className='c38-label'
      for(const child of Array.from(target.childNodes))if(child.nodeType===3)name.append(child)
      count.classList.add('c38-total')
      target.prepend(art,name)
      target.classList.add('c38-group')
      return
    }
    const old=target.querySelector('svg.eb-cover')
    if(!old)return
    const books=window.CantoBooks29?.books
    const i=Number(target.dataset.book)
    const id=books?.[i]?.id||bookIds[i]
    const art=picture(id)
    if(!art)return
    old.replaceWith(art)
  }
  const selector='.scene-collections button[data-a="collection"],.eb-reader .eb-grid [data-eb="book"]'
  function find(root){
    if(root.matches?.(selector))decorate(root)
    else root.querySelectorAll(selector).forEach(decorate)
  }
  new MutationObserver(mutations=>{
    for(const change of mutations)for(const n of change.addedNodes)
      if(n.nodeType===1&&!n.matches('.cover38,.c38-label'))find(n)
  }).observe(document.body,{subtree:true,childList:true})
  find(document)
})()

;(() => {
  // The reader loads just before the app. Finish on the first real render,
  // even if the browser is still waiting for unrelated resources.
  const splash = document.getElementById('cg39-boot')
  if (!splash) return
  const main = document.querySelector('main')
  let watch
  function done() {
    watch?.disconnect()
    document.removeEventListener('DOMContentLoaded', done)
    splash.remove()
  }
  if (!main || main.firstElementChild || document.readyState !== 'loading') return done()
  watch = new MutationObserver(done)
  watch.observe(main, {childList: true})
  document.addEventListener('DOMContentLoaded', done, {once: true})
})();
;(() => {
 'use strict'
 // Books share the app's answer log, flags, learning session, progress and backup.
 // Keys are derived from the original headword, never a row offset or an ambiguous seed sense.
 const prefix='book:',names=new Map(), data=new Map(), shelves=new Map()
 const tx={
 cn:['开始学习','继续学习','本书练习','已看','已掌握','从这个词开始','看词选粤拼','看粤拼选词','选出这个词的粤拼','选出对应的粤语词','简体字形','英文释义','词书资料待复核。翻卡不计分，答错的词会进入错题本。','返回词书','恢复练习','本书已全部标记为掌握','粤拼','收藏','已收藏','查阅至','题'],
 tw:['開始學習','繼續學習','本書練習','已看','已掌握','從這個詞開始','看詞選粵拼','看粵拼選詞','選出這個詞的粵拼','選出對應的粵語詞','簡體字形','英文釋義','詞書資料待覆核。翻卡不計分，答錯的詞會進入錯題本。','返回詞書','恢復練習','本書已全部標記為掌握','粵拼','收藏','已收藏','查閱至','題'],
 en:['Start learning','Continue learning','Practise','Seen','Known','Start here','Word to Jyutping','Jyutping to word','Choose the reading for this word','Choose the word for this reading','Simplified form','English definition','Entries await review. Cards are unscored. Missed words go to Mistakes.','Back to book','Practise again','All words marked as known','Jyutping','Save','Saved','Last read','questions'],
 ko:['학습 시작','이어 하기','연습','본 단어','아는 단어','여기서 시작','단어 → 월병','월병 → 단어','이 단어의 월병을 고르세요','해당하는 단어를 고르세요','간체자','영어 뜻','검토 중인 자료입니다. 카드는 채점하지 않으며 틀린 단어는 오답에 기록됩니다.','단어장으로','다시 연습','모두 아는 단어예요','월병','저장','저장됨','최근 본 단어','문항'],
 ru:['Начать','Продолжить','Практика','Просмотрено','Знаю','Начать отсюда','Слово → ютпхин','Ютпхин → слово','Выберите чтение','Выберите слово','Упрощённая форма','Значение на английском','Материал на проверке. Карточки без оценки. Ошибки попадут в список.','К словарю','Повторить','Все слова знакомы','Ютпхин','Сохранить','Сохранено','Закладка','заданий'],
 kk:['Бастау','Жалғастыру','Жаттығу','Қаралғаны','Білемін','Осыдан бастау','Сөз → Jyutping','Jyutping → сөз','Оқылуын таңдаңыз','Сөзді таңдаңыз','Жеңілдетілген жазу','Ағылшынша мағынасы','Материал тексерілуде. Карточкалар бағаланбайды. Қателер сақталады.','Сөздікке','Қайталау','Барлық сөз таныс','Jyutping','Сақтау','Сақталды','Соңғы сөз','сұрақ'],
 fil:['Simulan','Magpatuloy','Magsanay','Nakita','Alam ko','Dito magsimula','Salita sa Jyutping','Jyutping sa salita','Piliin ang tamang bigkas','Piliin ang salita','Payak na anyo','Kahulugan sa Ingles','Sinusuri pa ang mga salita. Walang marka ang mga card. Nakatala ang mga mali.','Balik sa aklat','Sanayin muli','Alam mo na ang lahat','Jyutping','I-save','Nai-save','Huling binasa','tanong']
 }
 const t=n=>(tx[uiLocale]||tx.en)[n]
 const isBook=k=>shelves.has(k)
 const key=row=>'bk39-'+Array.from(row[0],x=>x.codePointAt(0).toString(36)).join('-')
 function attach(base){
  const all=Object.assign(Object.create(null),base)
  for(const book of window.CantoBooks29?.books||[]){
   const k=prefix+book.id
   const ids=[]
   book.words.forEach((row,index)=>{
    const id=key(row)
    if(Object.hasOwn(all,id))throw Error('Book key collision')
    ids.push(id)
    // Keep the 20k reference rows in their existing table until actually needed.
    Object.defineProperty(all,id,{enumerable:false,configurable:true,get(){
     const [yue,jp,form,en,source]=row
     const value={id,book:k,index,yue,jp,form:form||yue,en,topic:k,cn:'',tw:'',example:'',status:'questionable',freq:0,
      source:source===0?'CC-Canto · Pleco · CC BY-SA 3.0':'CC-CEDICT · CC BY-SA 4.0 / Pleco · CC BY-SA 3.0'}
     Object.defineProperty(all,id,{value,configurable:false})
     return value
    }})
   })
   shelves.set(k,ids);data.set(k,book)
  }
  return all
 }
 function title(k){
  const b=data.get(k)
  return b?(window.ExtraBooks.titleFor?.(b)||b.en||b.zh):''
 }
 function state(k){
  const ids=shelves.get(k),viewed=readViews().ids,omit=CGStudy38.excluded()
  const fresh=[],prior=[]
  let count=0,known=0
  for(const id of ids){
   if(viewed.has(id))count++
   if(omit.has(id)){known++;continue}
   ;(viewed.has(id)?prior:fresh).push(id)
  }
  return {ids,known,count,remaining:fresh.concat(prior)}
 }
 function render(book,word){
  const k=prefix+book.id,{ids,count,known,remaining}=state(k)
  const hasSave=savedLearning().active?.route===k
  const button=(a,txt,primary=false)=>`<button type="button" data-eb="${a}" class="bk39-btn ${primary?'bk39-primary':''}">${txt}</button>`
  const info=`<p>${t(3)} ${count} / ${ids.length} <span>·</span> ${t(4)} ${known}</p>`
  if(word){
   const id=key(word),f=LocalLesson.cardFlags(id)
   return `<div class="bk39-row">${button(f.known?'restore':'beginHere',t(f.known?14:5),true)}<button data-eb="favorite" class="bk39-btn" type="button" aria-pressed="${!!f.fav}">${icon('star')}<span>${t(f.fav?18:17)}</span></button></div>`
  }
  return `<section class="bk39-plan">${info}<div class="bk39-row">${remaining.length?button('learn',t(hasSave||count?1:0),true)+button('drill',t(2)):button('manage',t(14))}</div></section>`
 }
 function launch(book,action,row,close,button){
  const k=prefix+book.id
  if(!shelves.has(k)||pending)return
  return run(()=>withStudyLock(async()=>{
   if(!button.isConnected)return
   if(action==='favorite'||action==='restore'){
    const id=key(row),f=LocalLesson.cardFlags(id)
    if(action==='favorite'){
     const on=button.getAttribute('aria-pressed')==='true'
     if(!!f.fav===on)LocalLesson.flag(id,'fav')
     const now=!!LocalLesson.cardFlags(id).fav
     button.setAttribute('aria-pressed',String(now))
     button.querySelector('span').textContent=t(now?18:17)
     return
    }
    if(f.known)LocalLesson.flag(id,'known')
    if(LocalLesson.cardFlags(id).known)return
    button.dataset.eb='beginHere';button.textContent=t(5)
    return
   }
   const {remaining}=state(k),saved=savedLearning()
   if(saved.blocked)return say(saveProblem())
   stop();close()
   if(!remaining.length)return CGStudy38.list(k)
   if(action==='learn'&&saved.active?.route===k)return startLearning()
   if(action==='drill'){
    const p=LocalLesson.progress()
    const rank=id=>p[id]?.wrong&&p[id].weak?0:p[id]?.seen?2:1
    const viewed=readViews().ids
    const eligible=remaining.filter(id=>viewed.has(id)||p[id]?.seen)
    const tasks=(eligible.length?eligible:remaining).sort((a,b)=>rank(a)-rank(b)||(p[a]?.lastSeenAt||0)-(p[b]?.lastSeenAt||0)).slice(0,5)
    // Standalone practice does not overwrite a partially read card session.
    route='drill:'+k;backPage=page;mode='meaning';seen=new Set(tasks)
    LocalLesson.clock();await startQuiz('',seen);draw();scrollTo(0,0)
    return
   }
   const i=row?remaining.indexOf(key(row)):0
   const ids=i>0?[...remaining.slice(i),...remaining.slice(0,i)]:remaining
   return begin(ids.map(id=>by[id]),0,k)
  }))
 }
 function question(w,i){
  const ids=shelves.get(w.book)
  const match=i%2===0
  const choices=[w],sounds=new Set([w.jp]),heads=new Set([w.yue])
  const start=Math.floor(Math.random()*ids.length)
  for(let j=0;j<ids.length&&choices.length<3;j++){
   const v=by[ids[(start+j)%ids.length]]
   if(heads.has(v.yue)||sounds.has(v.jp))continue
   choices.push(v);sounds.add(v.jp);heads.add(v.yue)
  }
  const list=PolyQuiz.shuffle(choices)
  if(list.length!==3)throw Error('Not enough distinct choices')
  return {guest:true,book:true,mode:match?'meaning':'recall',prompt:match?w.yue:w.jp,
   choices:list.map(v=>match?v.jp:v.yue),choiceIds:list.map(v=>v.id),correct:list.indexOf(w),why:''}
 }
 function details(w){
  const form=w.yue!==w.form&&uiLocale==='cn'?`<p class="bk39-form">${t(10)} · ${esc(w.form)}</p>`:''
  return `<div class="bk39-notes">${form}${uiLocale==='en'?'':`<details><summary>${t(11)}</summary><p lang="en">${esc(w.en)}</p></details>`}</div>`
 }
 function prompt(w,kind){
  const forward=kind==='meaning',value=forward?w.yue:w.jp
  return `<p>${t(forward?8:9)}</p><h2 lang="${forward?'yue-HK':'yue-Latn'}" class="${trSize(value)}">${esc(value)}</h2>`
 }
 function allSaved(flags){
  return [...words.filter(w=>flags[w.id]?.fav),...Object.keys(flags).filter(id=>flags[id].fav&&by[id]?.book).map(id=>by[id])]
 }
 function openBook(k){window.ExtraBooks.open(data.get(k)?.id)}
 const drill=k=>k.startsWith('drill:')&&isBook(k.slice(6))
 const idsFor=k=>shelves.get(k)||[]
 window.Book39=Object.freeze({total:()=>Array.from(shelves.values()).reduce((n,x)=>n+x.length,0),attach,title,isBook,drill,t,idsFor,question,prompt,details,render,launch,openBook,allSaved})
})();
