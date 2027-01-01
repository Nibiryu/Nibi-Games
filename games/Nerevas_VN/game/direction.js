// 台本のイベント番号 → 背景、立ち絵、スチル、小物。指定のない行は前の絵を保つ。
// 「:」の後は選択肢ごとの返答。/ で次の台詞へ、- はそのまま。
const cues={
 C01:'1B01+05_1 5B01 7E01 15E02 17B01F03 18F04 20F05 22F09 25F04 28B04 29F01 31F08 32B04:F05 F04/- -/F12',
 C02:'1B06F01+07_1 2F02+12_1 5F08 6E03 8F06 9F05 11F08 13B05:-/F12 F11/-/F08 F04/-/F12',
 C03:'1B06F01 2F07 4F08 5F05 7B09F05 8E04 9F09 12B10 19E05 24E06 34E06b 38E07 43E07b 45B11F15 47B10:F08 F12/- F09/- F10/-',
 C04:'1B06F02+07_2 4F01 6E08 7F07 9F12 11F08 13F04:F09/- F07/F08+07b_3 F07/-/F08 F10/-',
 C05:'1B14F05 2E09 6F11 8F05 10F08 12F01 15F04:-/F05 F11/-/F08 F09 F10/-',
 C06:'1B16F11 2B31 5E10 6E10b 7E10c 14B17F13 15E11:E10c/- - -/-',
 C07:'1B22:- - - -',
 C08:'1B07F01+08_3 2F08+08_1 4F08+02_1 6F11+02_1 8F11 11F08 13F10 14F11+10_1 17F04 19F09 21B10F08+02_1 22F10 26B08F02+12_1 27F05 28B08:F01+02_1/F13/E13/F13+02_1 F04+02_1 E13/-',
 C09:'1B19+08_4 2F09+09_1 3F06 5F08 7F04 9F12 11F09 13F08 15F06+09_2 17F10 18F04 20E14 21E14b:F12 F11/- F08/- F10/-/-',
 L10:'1B20F01 3F07 5F08 6B20 7E15 10F23 12F08 13F23 16F04:F08 F12 F23/-',
 L11:'1B08F13+03_2 3F16 5F15 8E16:F17/F18/-/F19 B18F13/F18/-/F14/- F15/F20',
 L12:'1B22F05+09_4 2E17 4F11 6F04 8F12+10_2:-/F05 -/F11 F07/-/F08',
 L13:'1B24+11_1 2F04 3E18 7F14 9F21:F16 F13 F21/-',
 B10:'1B20F01 2F24 4F24+06_1 7F08+06_2 8E19 10B20:F05 F11 F10',
 B11:'1B14F05+05_3 3F11 5F09 7F27 8F05+05_4 10E20:F24 F09 F10',
 B12:'1B05 9E21:- - -/-',
 B13:'1B07F24+04_1 2F05+10_4 4E22 6F24:F08 F10 F25',
 LOVE1:'1B23F05+09_3 4F01 6F08 8F11 9F12 11B25F02 12B26 16B28+01_3 17F01+01_3 19F14+03_2 21F13 23E23 25E23b',
 LOVE2:'1B23F05+09_3 3F08 5F09 7F04 10B25F02 12B16+04_2 14B27F13 15F14 17F15 18B27 20E24 21E24b 23F13 25F14',
 LOVE3:'1B11F16+02_1 3F21 5F15 7F14 9B25+10_2 10E25 12E25b 14B11F20 15F21 17E26 23F22 24E26',
 BAD1:'1B04F24+04_2 2F01+04_3 4F08 5F24 7B02F02 10B02 12B11F13 14E31 21B12+01_2 23E27',
 BAD2:'1B21F25+04_2 2F04 4F25 5F25+06_4 6E28 9F25+05_3 11F10 12F25 14E32 15E32b 23B21+04_2 25B21+11_3 27E29',
 BAD3:'1B15+03_3 2F26 6F28 9F26 11B22 12B22+10_3 13F28 15B25 17B03 18B13 20E30'
}
const lowBox=['F05/-','-/F12','F10/-/F08']
const cuts={C01:{28:''},C02:{13:''},C03:{7:'',12:'夜半'},C06:{14:''},C08:{26:''},
 LOVE1:{11:'十五日目',16:'ひと月後'},LOVE2:{10:'十五日目',14:'翌年'},LOVE3:{14:'七日後'},BAD1:{7:'十五日目',12:'その夜',21:''},BAD2:{14:'',23:'十五日目'},BAD3:{11:'十五日目',17:'',18:''}}
const S=NerevasStory, pad=n=>String(n).padStart(2,'0')
const sets={'共通':'01 02 03 04 05 06 53 54 06b 07 07b 08 09 10 10b 10c 11 33 34 36 36b 56 67 68 69 13 14 14b 15 12 12b 12c 57 37 37b 62 37c 61 16 17 18 19 20 21 22',LOVE1:'41 42 58 42b 43 43b 44 38 38b 23 23b',LOVE2:'39 63 39b 45 46 64 46b 24 24b 47',LOVE3:'48 49 49b 40 65 40b 66 25 25b 26',BAD1:'50 31 59 27',BAD2:'28 32 60 32b 51 52 29',BAD3:'30'}
const codes=Object.keys(sets).slice(1)
const tale={ends:Object.fromEntries(codes.map(k=>[k,{title:k+'　'+S.scenes[k].title}]))}
function src(id){
 if(id.startsWith('E10'))id='E35'+id.slice(3)
 const dir={E:'EventCG',B:'Backgrounds',F:'Sprites',P:'Props/Parts'}[id[0]]
 return dir+'/Nerevas_'+id+'.png'
}
// 第7稿。範囲は両端を含む。reply は選択肢の返答配列、その他は章のイベント番号。
// スチルを重ねても元の部屋と立ち絵の進行は保ち、換気まで煙を持続させる。
const closeScenes={
 C07:[[0,7,'E36','reply'],[8,14,'E36b','reply'],[62,65,'E36']],
 L11:[[26,31,'E37','reply'],[32,44,'E37b','reply'],[50,56,'E37c','reply']],
 LOVE1:[[32,32,'E38'],[33,34,'E38b']],
 LOVE2:[[16,18,'E39'],[19,22,'E39b']],
 LOVE3:[[14,22,'E40'],[24,27,'E40b']]
}
function closeScene(k,option,index,replyIndex){
 if((k==='C07'&&option!==2)||(k==='L11'&&option!==0))return
 for(const [from,to,id,reply] of closeScenes[k]||[]){
  const pos=reply?replyIndex:index
  if(pos>=from&&pos<=to)return id
 }
}
// Normalized source point, drift and width on the 960x540 effects canvas.
// Absolute chapter event positions, except L11 which uses the selected reply.
const inserts=[
 ["C03",27,29,53],
 ["C03",31,32,54],
 ["C07",62,65,56,0],
 ["C07",74,78,67,0],
 ["C07",62,65,56,2],
 ["C07",74,78,68,2],
 ["C07",88,92,69,2],
 ["L11",4,7,57,0],
 ["L11",12,13,57,0],
 ["L11",18,19,57,0],
 ["L11",40,44,62,0],
 ["L11",2,5,61,1],
 ["L11",12,13,61,1],
 ["L11",18,19,61,1],
 ["L11",25,26,61,1],
 ["LOVE1",21,22,58],
 ["LOVE2",17,18,39],
 ["LOVE2",19,22,63],
 ["LOVE2",46,53,64],
 ["LOVE3",35,37,65],
 ["LOVE3",46,47,66],
 ["BAD1",23,26,59],
 ["BAD2",28,28,60]
]
function insertArt(key,event,option,reply){
 const pos=key==="L11"?reply:event
 const shot=inserts.find(([k,a,b,,o])=>key===k&&(o===undefined||o===option)&&pos>=a&&pos<=b)
 return shot&&"E"+shot[3]
}
const cgJets={
 E53:[0.637,0.726,-97,35,176,"front"],
 E54:[0.697,0.682,-92,56,190,"front"],
 E56:[0.653,0.608,-97,86,240,"front"],
 E67:[0.674,0.526,125,74,184,"front"],
 E68:[0.638,0.746,-109,63,227,"front"],
 E69:[0.505,0.426,-37,105,287,"front"],
 E57:[0.555,0.587,109,70,206,"front"],
 E59:[0.237,0.576,124,57,199,"front"],
 E61:[0.5,0.21,35,105,195,"front"],
 E62:[0.65,0.667,-115,46,226,"front"],
 E63:[0.588,0.56,28,116,170,"front"],
 E64:[0.595,0.759,-52,-138,240,"rise"],
 E65:[0.64,0.434,110,84,166,"front"],
 E66:[0.646,0.611,-63,72,203,"front"],
 E36:[.735,.435,-165,108,274,'front'],
 E37b:[.18,.96,95,-154,210,'rise'],
 E37c:[.095,.758,159,-18,175,'front'],
 E38:[.882,.504,-92,48,155,'front'],
 E38b:[.885,.50,-82,44,141,'front'],
 E39:[.225,.478,171,43,137,'front'],
 E39b:[.233,.499,186,32,150,'front'],
 E40:[.185,.558,97,40,147,'front'],
 E40b:[.18,.561,84,27,133,'front'],
 // 石畳の桶の奥、湯船の水面、掛け布団の縁。顔に重なる方向を避ける。
 E42b:[.655,.61,129,44,148,'front'],
 E43:[.416,.697,-35,-151,196,'rise'],
 E46:[.236,.86,108,-124,240,'rise']
}
// Use the story's own filtering and scoring. Anchors refer to unfiltered event positions.
function timeline(){
 const s=S.initial(),rows=[]
 let art='',bg='',haze=0,room='',slot=0
 function set(token){
  if(!token||token==='-')return
  const [pic,p]=token.split('+')
  if(pic.startsWith('B'))bg=pic.slice(0,3)
  art=(pic.startsWith('E')?pic:bg+(pic.includes('F')?' '+pic.slice(-3):''))+(p?' P'+p:'')
 }
 for(;;){
  const k=S.scene(s),chapter=S.scenes[k],i=s.day-1,route=i===13?k:''
  const [plan,answers]=cues[k].split(':'),map={}
  for(const a of plan.split(' ')){const [,n,p]=a.match(/^(\d+)(.*)$/);map[n]=p}
  let title=route?'十四日目　／　祭明けの前夜':s.day+'日目　／　'+chapter.title
  let first=true,option=-1
  function emit(e,token,replyIndex=-1){
   const index=e.origin??(e.extra8?-8:chapter.events.indexOf(e)), n=e.anchor??(index>=0&&['C03','C06','C08'].includes(k)?-2:index)
   if(e.openOnly&&option===1)return
   if(e.only!==undefined&&e.only!==option)return
   if(e.type==='gas'){slot=e.slot;return}
   if(e.type==='stage'||e.type==='trial')return
   let pic=e.art??token??map[n]
   if(k==='C08'&&option===0&&s.box&&n>=8&&n<20&&pic)pic=({8:'F13',11:'F15',13:'F16',14:'F13+10_1',17:'F16',19:'F15'})[n]
   set(pic)
   const zone=k+'/'+bg,change=zone!==room
   if(change)haze=0
   if(e.fx==='box')haze=.48
   room=zone
   const cut=({fade:'',shelter:'',night:'その夜',dawn:'十五日目'})[e.fx]??cuts[k]?.[n],passage=first&&i?['days',s.day+'日目　'+(route?'':chapter.title)]:cut!==undefined?[cut?'days':'fade',cut]:null
   first=false
   if(route&&cut)title=cut+'　／　水還しの儀'
   const r={art:insertArt(k,chapter.events.indexOf(e),option,replyIndex)||e.still||closeScene(k,option,index,replyIndex)||art,i,route,title,room,passage,key:k,n,extra8:e.extra8,extra9:e.extra9,fx:e.fx,index,added:e.added,marsh:e.marsh,vigil:e.vigil,closeup:e.closeup,reaction:e.reaction}
   if(e.type==='choice'){
    rows.push({...r,opts:e.options.map(o=>o.label),haze})
    option=path[i]
    if(option==null)return false
    const reply=S.choose(s,e.options[option])
    const seq=(k==='C08'&&!s.box?lowBox:answers.split(' '))[option].split('/')
    let j=0
    for(const t of reply)emit(t,t.type==='text'&&!chapter.events.includes(t)?seq[j++]:undefined,e.options[option].reply.indexOf(t))
    return
   }
   if(e.type!=='text')throw Error(e.type)
   if(slot){
    // Source in stage coordinates, drift in 960x540 pixels. Indoor exposure accumulates.
    let jet
    if(k==='C03'){jet=[.80,.69,-174,-54,300,'front'];haze+=.25}
    if(k==='C07'){const near=s.trial==='近く';jet=near?[.57,.54,-85,118,375,'front']:[.57,.54,146,-72,206,'front'];haze=Math.min(.95,haze+(near?.31:.26))}
    if(k==='L11'){jet=[.565,.53,165,-40,260,'front'];haze=bg==='B08'?Math.min(.82,haze+.22):.08}
    if(k.startsWith('LOVE')){jet=[.565,.53,154,-40,290,'front'];haze=Math.min(.96,haze+.24)}
    if(k==='BAD1'){jet=[.68,.715,-140,-38,315,'front'];haze+=.45}
    if(k==='BAD2'){jet=[.54,1.04,-42,-248,620,'rise'];haze=1}
    r.gas=[slot,...(cgJets[r.art]||jet)];slot=0
   }
   if(e.fx==='vent'||(k==='L11'&&n===8)||(k==='BAD1'&&n===21)){
    r.vent=true;haze=0
   }
   if(e.fx==='wait'||e.fx==='frog')r.pause=e.fx==='wait'?1200:800
   if(e.bubble||(k==='LOVE2'&&n===18))r.bubbles=true
   if(k==='C02'&&n===14)r.muffled=true
   if(e.fx==='flood'||(k==='C03'&&n===34))r.shake=true
   if(e.fx==='frog'||(k==='L11'&&e.text.includes('蛙が先')))r.frog=true
   if((k==='C02'&&n===2)||(k==='C08'&&n===26)||(route&&cut==='十五日目'))r.bell=true
   rows.push({...r,haze,who:e.speaker,text:e.otherwise&&s.trial!=="近く"?e.otherwise:option===1&&e.closedText?e.closedText:e.text})
  }
  for(const e of S.events(s))if(emit(e)===false)return rows
  if(route){rows.push({title:tale.ends[k].title,end:k,art,route,i,room});return rows}
  S.advance(s)
 }
}

