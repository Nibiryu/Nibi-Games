const codes=Object.keys(tale.ends), stage=q('figure')
function src(id){
 if(id==='T')return 'game/title.png'
 return (id[0]==='C'?'Filnea_Stills/'+(+id.slice(1,3)>=16?'Endings/':''):id[0]==='B'?'Filnea_Backgrounds/':'Filnea_Sprites/')+'Filnea_'+id+'.png'
}
const scenes=[
 "01 - - - 02 - 05 - c01 - - 05f06 p08 - - - c02 - - 05f06 f01 -",
 "~05f07 04 03p03 f12 - p04 c03 - - 03f05 f01",
 "~05 ~05p03 05p07 c04 - - - c04B - 05f02",
 "04 - ~03p03 ~03f07 ~f02 ~03p08 c05 - - - 04f07 f02",
 "06p02 p05 f07 07p02 06 - ~- ~07f09 ~f06 ~f07 ~f05 ~f01 07p05 c06 07f02 p07",
 "05 - - c07 - c07B - ~05f04 05f12 f15",
 "03f06 ~03f08 ~f05 ~03 f03 08 09 - f06 f07",
 "10 - 11 f02 c08 - c08B - 11f10",
 "~12 12 f07 f11 c09 13 - 13f04",
 "12 f09 - f10 c10 -",
 "~12 12f01 f05 - f02 f10 p07 - p07b c11 c11B -",
 "c12 - - - c12B -",
 "12f01 c13 ~12 13 - 12f04 f12 f13",
 "~05 c14 - - - - - -",
 "~12 12f04 12 - - c15 -"
]
const replies=[
 [
  "f12 f05 f01",
  "f06 f08 f09",
  "f01 f05 f12"
 ],
 [
  "03f06 f03 p09",
  "03f06 f02 p08",
  "03f01 f11 f15"
 ],
 [
  "f07 f01 f03",
  "f09 f02 f07",
  "f05 f07 f03"
 ],
 [
  "f06 f02 f07",
  "f07 f10 p04",
  "p06 p06 f20"
 ],
 [
  "07p07d f10 f02 ~f07 +f06 +f03 +- +f02 +p04 +f02 +07",
  "07f02 c06 ~f07",
  "f09 f01 f04",
  "07f08 f10 p02"
 ],
 [
  "05p08 f12 ~f04",
  "05f01 f20",
  "05f12 f13 p06"
 ],
 [
  "f01 f04 f15",
  "f07 f05 p06",
  "p01 f06 f03"
 ],
 [
  "09f08 f09 f01 f03",
  "11f02 f06 f07",
  "11p06 f02 f09",
  "11f08 f10 11"
 ],
 [
  "f04 f15 f11",
  "f06 f03",
  "f04 f11 f15"
 ],
 [
  "12f06 f11 f03",
  "12f01 f06 f15",
  "12f04 f13 12"
 ],
 [
  "12f12 f06 f11",
  "12f04 f12 08",
  "12f06 f03 f15"
 ],
 [
  "05f04 f15",
  "05p08 f12",
  "05f13 c12",
  "05f08 f13 05"
 ],
 [
  "f04 f06 f12",
  "f01 f04 ~f11",
  "f17 f04 f13"
 ],
 [
  "04f15 f03",
  "04p06 f09 f02",
  "04f13 f04",
  "04f08 f13 04"
 ],
 [
  "12p06",
  "12f04 f15",
  "12f06 f04 ~f15"
 ]
]
const finales={
 "D+": "13f04 ~13f08 ~13f04 c16 - - - - - c16B - 15f15 - f05 c17 - - - -",
 "D-": "12f18 f01 f05 f07 p01 05p03 c18 - - - 05f06 f01 - c19 - -",
 "A+": "~12f04 12f15 - f11 12f05 f04 f06 f15 c20 c20C - - - c20B - 05p08 f15 f03 04 c21 - -",
 "A-": "12f02 f03 09 03p08 f02 c22A c22 03f01 p09 c23A - 05p07b c23 - -",
 "I+": "~12f04 ~12f16 12f04 f16 13 13f12 f11 f15 c24 - - 05p03 f01 f09 f07 f01 f05 f10 +p06 f10 f04 c25B - - - 05f04 c25 +c25C c25D - - c26A c27A 16p07c c27A c27 - - - - 16f16 p11 c28 - - -",
 "I-": "12f04 ~12 12 f12 p10 - f14 - f18 p04 - 17 - 17f18 - f19 c29 black - 17 - 12 c30 -"
}
const reports=[
['上陸四日目','気圧計の針が、また下がった。','班長に相談する。今日は早めに引き上げたい。'],
['遭難九日目','洞窟の中なら、杖がなくても歩ける。','そろそろ、自分で寝床を選びたい。'],
['遭難十一日目','携帯無線機は壊れたまま。港との連絡手段を探している。','昨夜、日誌の六人目に自分の名前を書いた。'],
['七号局に通い始めて','受信機が直ってから、毎朝、彼女の背で氷河を渡る。','あの四つの音を聞くたびに、家の台所の時計を思い出す。'],
['遭難二十六日目　極夜明け','次の作業は、屋根のアンテナを起こすこと。','送信できるようになったら、まず五人の名前を伝えよう。']]
// Clip selection follows the script; origin and direction follow the visible art.
const clips={
 '0:13':9,'2:3':1,'3:4':2,'4:9':1,'5:3':3,'7:5':2,'10:6':3,'13:3':7,
 'D-:7':3,'A+:8':1,'A+:18':8,'A-:5':1,'A-:10':9,
 'I+:24':9,'I+:27':2,'I+:28':3,'I+:30':6
}
// Normalised source, horizontal and vertical travel at 960x540, spread, mode.
const jets={
 P08:[.315,.71,-94,72,345],
 P07:[.51,.555,75,44,350],
 C04:[.52,.545,119,60,344],C05:[.765,.735,-112,10,370],
 C07:[.26,1.04,64,-226,390,'rise'],
 C08:[.608,.686,247,-225,156,'vent'],
 C14:[.815,.732,-124,12,345],
 C18:[.504,.49,130,108,310],C20C:[.695,.434,-142,115,375],
 C21:[.421,.756,-74,26,290],C22A:[.685,.47,-104,130,360],C23A:[.395,.632,-38,94,456],
 C25D:[.35,.382,-84,218,206],C26A:[.732,.636,-143,165,238],
 C27A:[.343,.421,128,93,320]
}
function emission(id,art){
 if(art==='C27A'&&id===6)return [id,.343,.421,54,147,425,'front']
 if(!id)return
 const [x,y,dx,dy,span,kind='front']=jets[art.split(' ').at(-1)]
 return [id,x,y,dx,dy,span,kind]
}
// Scene and line numbers refer to the authored script, before choices are expanded.
const passages={
 '0:6':['fade',''], '1:1':['fade',''], '2:0':['fade',''],
 '3:2':['fade',''], '3:6':['morning','翌朝'], '4:0':['fade',''], '4:3':['fade',''],
 '5:0':['fade',''], '6:4':['fade',''],
 '8:0':['fade',''], '8:1':['fade',''], '8:5':['fade',''],
 '10:0':['fade',''], '11:0':['fade',''],
 '13:0':['fade',''], '13:1':['fade',''], '14:0':['fade',''],
 'D+:11':['fade',''], 'D+:14':['fade',''],
 'D-:5':['fade',''], 'D-:13':['fade',''],
 'A+:15':['fade',''], 'A+:18':['fade',''],
 'A-:3':['days','それからの日々'], 'A-:9':['fade',''],
 'I+:11':['fade',''], 'I+:31':['fade',''], 'I+:32':['fade',''],
 'I-:19':['fade',''], 'I-:22':['fade','']
}
function timeline(){
 const rows=buildTimeline()
 let last='',haze=false
 for(const r of rows){
  const pic=r.art.split(' ')[0]
  const place=/^(B0[126789]|B1[67]|C0[6]|C2[78]A?|black)$/.test(pic)?'outside':
    /^(B1[01]|C08B?)$/.test(pic)?'fan':
    /^(B1[234]|C09|C1[01356]B?|C20[BC]?|C24)$/.test(pic)?'station':'cave'
  r.room=(r.route||r.i)+'/'+place
  if(r.room!==last||r.report||r.end||r.passage)haze=false
  if(r.gas&&(place==='station'||place==='cave'))haze=true
  r.haze=haze
  r.vent=pic==='C08B'
  last=r.room
 }
 return rows
}
function buildTimeline(){
 let list=[],votes={D:0,A:0,I:0},love=0,art='',bg='',route='',i=0,title=''
 function setArt(token){
  if(!token||token==='-')return
  if(token==='black'){art='black';return}
  if(token[0]==='c'){art=token.toUpperCase();return}
  if(/^\d/.test(token)){bg='B'+token.slice(0,2);token=token.slice(2)}
  art=bg+(token?' '+token.toUpperCase():'')
 }
 function line(str,token,cue,extra){
  if(typeof str!=='string'){
   const k=path[str.recall-1]
   token=({4:['06p05','06p04','06p06'],3:['03f03','03p01','03f09'],7:['10','10f05','10p04'],6:['c10','c10','c10'],10:['12f11','12p02','12f13'],11:['12f15','12f04','12f09'],9:['12f13','12f04','12f11'],13:['12f04','12f15','12f09']})[str.recall][k]
   str=str.lines[k]
  }
  setArt(token)
  let who='',text=str
  const match=str.match(/^(僕|フィルネア)?「([^」]*)」$/)
  if(match){who=match[1]||(i===0&&cue===3?'僕':i===0||i===1&&cue<=8?'白銀の龍':'フィルネア');text=match[2]}
  if(str.startsWith('『'))who=i===5?'班長のメモ':'無線'
  list.push({extra,title,text,who,art,route,i,gas:emission(clips[(route||i)+':'+cue],art)})
 }
 function add(lines,tokens,branch=false){
  let a=tokens.split(' ')
  if(a.length!==lines.length)throw Error(title+' '+a.length+'/'+lines.length)
  let oldCue=0
  lines.forEach((l,k)=>{
   const extra=a[k].startsWith('+')?9:a[k].startsWith('~')
   const cue=extra?-2:oldCue++
   line(l,extra?a[k].slice(1):a[k],branch?-1:cue,extra)
   if(!branch)list.at(-1).passage=passages[(route||i)+':'+k]
  })
 }
 function ask(opts){
  list.push({title,i,art,opts})
  return path[i]
 }
 for(let chapter of tale.story){
  title=chapter.chapter+'　／　'+chapter.title
  if(i%3===0)list.push({title:chapter.chapter,report:reports[i/3],i,art:['B01','B04','B08','B12','B14'][i/3]})
  let tail=chapter.after?.length||0
  let lines=chapter.lines.concat(chapter.after||[]), plan=scenes[i].split(' '),cut=lines.length-tail
  add(lines.slice(0,cut),plan.slice(0,cut).join(' '))
  let k=ask(chapter.choices.map(c=>c.label))
  if(k==null)return list
  let c=chapter.choices[k];if(c.route)votes[c.route]++;love+=c.affection
  add(c.lines,replies[i][k],true)
  if(tail)add(lines.slice(cut),plan.slice(cut).join(' '),true)
  i++
 }
 let top=Object.keys(votes).filter(x=>votes[x]===Math.max(...Object.values(votes)))
 let winner=top[0]
 if(top.length>1){
  title='送信する前に　／　僕が選びたい明日は'
  let k=ask(top.map(t=>({D:'彼女の庇護を求める',A:'彼女の流儀を受け入れる',I:'自分の力で帰る'})[t]))
  if(k==null)return list
  winner=top[k]
 }
 route=winner+(love>=tale.threshold?'+':'-')
 const e=tale.ends[route];title='第五章　極夜の終わり'
 add(e.lines,finales[route])
 list.push({title:e.title,end:route,route,art,i})
 return list
}

let preparedScene=null
let ticket=0,prev='',ctx
function tone(freq,len=.08,delay=0){
 if(!ctx||!data.vol)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay
 o.frequency.value=freq;g.gain.setValueAtTime(data.vol*.00085,t);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len)
}
document.addEventListener('click',e=>{if(e.target.closest('button'))tone(840)},true)
function showArt(code){
 const seq=++ticket
 const layers=code==='black'?[]:code.split(' ').map((s,k)=>{
  let old=Array.from(stage.children).find(el=>el.alt===s)
  if(old)return old
  if(!k&&preparedScene?.alt===s)return preparedScene
  let img=new Image();img.alt=s;img.className=k?'actor '+s:'scene';if(layout[s]){
   const [width,height,left,top]=layout[s]
   img.style.cssText='width:'+width+'%;height:'+height+'%;left:'+left+'%;top:'+top+'%'
  }
  img.src=src(s);return img
 })
 return Promise.all(layers.map(el=>el.naturalWidth?null:el.decode().catch(()=>{}))).then(()=>{
  if(seq!==ticket)return
  for(let el of [...stage.children])if(!layers.includes(el))el.remove()
  layers.forEach((el,k)=>{if(stage.children[k]!==el)stage.insertBefore(el,stage.children[k]||null)})
 })
}
const sets={'共通':'01 02 03 04 04B 05 06 07 07B 08 08B 09 10 11 11B 12 12B 13 14 15','D+':'16 16B 17','D-':'18 19','A+':'20 20C 20B 21','A-':'22A 22 23A 23','I+':'24 25B 25 25C 25D 26A 26 27A 27 28','I-':'29 30'}
let replaying=false
function leaveReplay(){home();gallery()}
function replayEnding(i){
 const code=Object.keys(sets)[i]
 if(!i||!data.clear[code])return
 const sample=Array.from(tale.examples[code],v=>v-1)
 const previous=path
 for(const choices of [data.replayPaths?.[code],sample]){
  if(!Array.isArray(choices))continue
  path=choices.slice()
  const full=timeline()
  const at=full.findIndex(r=>r.route===code)
  path=previous
  if(at<0||full.at(-1)?.end!==code)continue
  stop();closeBox();resetGas();prev=''
  frames=full.slice(at);path=[];pos=0
  playing=true;replaying=true;ui.hidden=false;main.className=''
  draw();return
 }
}
function gallery(){
 const keys=Object.keys(sets)
 const count=keys.filter(c=>data.clear[c]).length
 const rows=keys.map((c,k)=>{
  const i=k,open=i?data.clear[c]:count
  const title=i?tale.ends[c].title:'共通ルート'
  if(i&&!open&&count)return NibiHints.row(c,false,title,count)
  return (i?NibiHints.row(c,open,title,count):'<span>'+title+'</span>')+btn('スチル閲覧','viewCG('+i+')',!open)+(i?btn('再演','replayEnding('+i+')',!open):'<span></span>')
 }).join('')
 box('結末と回想　'+count+' / '+6,'<div style="display:grid;grid-template-columns:1fr 19cqw 19cqw;align-items:center;gap:.5cqw 1.5cqw;width:76cqw;text-align:left">'+rows+'</div>')
}
function viewCG(i,j=0){
 if(i?!data.clear[Object.keys(sets)[i]]:!codes.some(c=>data.clear[c]))return
 const pics=Object.values(sets)[i].split(' ')
 modal.innerHTML='<img style="object-fit:contain" alt="回想" src="'+src('C'+pics[j])+'"><nav>'+btn('◀','viewCG('+i+','+((j+pics.length-1)%pics.length)+')')+btn((j+1)+' / '+pics.length+'　一覧','gallery()')+btn('▶','viewCG('+i+','+((j+1)%pics.length)+')')+'</nav>'
}
function home(){replaying=false;showHaze(false);
 resetGas();prev='';stop();closeBox();playing=false;ui.hidden=false;main.className='home';showArt('T');mixScene(null)
 ui.innerHTML='<section><a class="library" href="../../index.html">← 作品一覧</a><small>F I L N E A</small><h1 style="font-size:2.48cqw;line-height:1.18">極地で遭難して氷龍に<br>助けてもらうお話<br><em style="font-size:.72em;font-style:normal">（おなら有り）</em></h1>'+btn('はじめから','start()')+btn('つづきから','loadSlot(0)',!data.slots[0])+btn('ロード','slots(false)')+btn('回想・ヒント','gallery()')+btn('設定・操作','settings()')+'<div class="note">遭難・死別・束縛・捕食・放屁の描写を含みます</div><div class="musicHint">画面をクリックで音楽を再生</div></section>'
}
function start(s={path:[],pos:0}){replaying=false;
 resetGas();prev='';stop();closeBox();playing=true;main.className='';path=s.path.slice();pos=s.pos;frames=timeline();if(s.v===7||s.v===8){const anchor=frames.filter(f=>s.v===7?!f.extra:f.extra!==9)[s.pos];pos=anchor?frames.indexOf(anchor):0}draw(false)
}
function draw(sound=true){
 ui.hidden=false
 const r=frames[pos]
 if(!r.text||!data.seen[id(r)])stop()
 if(timer||r.end||r.report||r.vent||prev!==r.room)resetGas()
 prev=r.room;showHaze(r.haze,sound&&!timer&&r.gas)
 mixScene(r)
 showArt(r.art)
 if(sound&&!timer){
  if(r.gas){
   let [i,x,y,dx,dy,span,kind]=r.gas
   plume={kind,x,y,dx,dy,span}
   burst(i)
  }
  if(r.text?.includes('時報が聞こえた'))[440,440,440,880].forEach((f,k)=>tone(f,k===3?.55:.16,k*.45))
  if(r.text?.startsWith('班長が撤収')&&data.shake!==false&&!matchMedia('(prefers-reduced-motion:reduce)').matches)main.animate([{translate:'0'},{translate:'-.35cqw .2cqw'},{translate:'.3cqw 0'},{translate:'0'}],{duration:160,iterations:3})
 }
 const bar='<nav>'+btn('履歴','logView()')+btn('戻る','back()',!pos)+(replaying?btn('回想に戻る','leaveReplay()'):btn('セーブ','slots(true)')+btn('ロード','slots(false)'))+'<button id="readSkip" class="'+(timer?'active':'')+'">'+(timer?(data.toggleSkip?'停止':'送り中'):'既読送り')+'</button>'+btn('設定','settings()')+btn('隠す','hideUI()')+btn('タイトル','home()')+'</nav>'
 const foot='<article style="height:4.3cqw">'+bar+'</article>'
 if(r.end){
  if(!replaying){data.clear[r.end]=true;(data.replayPaths??={})[r.end]=path.slice()}
  let [e,name]=r.title.split('　')
  ui.innerHTML='<section class="finish"><small>'+e+'</small><h2>'+name+'</h2>'+NibiHints.reviewButton(r.end)+btn('結末と回想','gallery()')+btn('タイトルへ','home()')+'</section>'
 }else if(r.report){
  let [date,x,y]=r.report
  ui.innerHTML='<div class="journal"><div class="leaf"><small>第七観測班　｜　野外手帳<span>北緯 81°　　No. 0'+(1+r.i/3)+'</span></small><h2>'+r.title+'</h2><b>'+date+'</b><p>'+x+'<br>'+y+'</p><footer>ページをめくる　›</footer></div></div>'+foot
 }else if(r.opts){
  ui.innerHTML='<header>'+r.title+'</header><section class="options">'+NibiHints.choices(path,r.opts)+'</section>'+foot
 }else ui.innerHTML='<header>'+(replaying?'再演　／　':'')+r.title+'</header><article><b>'+(r.who||'◇')+'</b><p>'+r.text+'</p>'+bar+'</article>'
 if(!replaying){data.slots[0]=snap();write()}
}
let crossing=null
function turnPage(){
 const passage=frames[pos+1]?.passage
 if(!passage||timer||matchMedia('(prefers-reduced-motion: reduce)').matches){pos++;draw();return}
 const [style,label]=passage
 const layer=document.createElement('div')
 layer.className='passage '+style+(frames[pos+1].i<12?' polar':'')
 const scene=frames[pos+1].art.split(' ')[0]
 if(scene!=='black'){preparedScene=new Image();preparedScene.className='scene';preparedScene.alt=scene;preparedScene.src=src(scene)}
 layer.textContent=label
 const duration=label?1340:500
 layer.style.setProperty('--duration',duration+'ms')
 main.append(layer)
 resetGas()
 const finish=()=>{
  if(crossing!==finish)return
  crossing=null;clearTimeout(timeout);pos++;draw()
  layer.classList.add('reveal')
  setTimeout(()=>layer.remove(),350)
 }
 const timeout=setTimeout(finish,duration)
 crossing=finish
}
function next(){
 if(crossing){crossing();return}
 if(!playing||modal.childElementCount)return
 if(ui.hidden){ui.hidden=false;return}
 let r=frames[pos]
 if(r.text){if(!replaying)data.seen[id(r)]=true}
 else if(!r.report)return
 turnPage()
}
function back(){
 resetGas();stop();if(!pos)return
 pos--;let r=frames[pos]
 if(r.opts){path.length=r.i;frames=timeline()}
 draw(false)
}
function choose(k){
 const r=frames[pos];if(!r.opts?.[k])return
 path.push(k);frames=timeline();pos++;draw()
}
data.vol??=45
const sharedKey='nibi.common.v1'
function readPrefs(key){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
function sharedPrefs(){
 const old=readPrefs(sharedKey),l=readPrefs('lucia.ui3'),v=readPrefs('velsia.v5'),f=readPrefs('filnea.v1')
 const result={}
 for(const [k,vk,val] of [['music','bgm',32],['ambient','env',16],['vol','fx',45],['size','size',1.85],['toggleSkip','toggleSkip',true]]){
  result[k]=[old[k],l[k],v[vk],f[k],val].find(x=>k==='toggleSkip'?typeof x==='boolean':Number.isFinite(x)&&(k==='size'?x>=1.45&&x<=2.1:x>=0&&x<=100))
 }
 return result
}
function persistPrefs(values){
 try{localStorage.setItem(sharedKey,JSON.stringify(values))}catch{stored=false}
}
function usePrefs(values){
 if(data.toggleSkip!==values.toggleSkip&&timer)stop()
 Object.assign(data,values)
 if(currentScene!==undefined)mixScene(currentScene)
 main.style.setProperty('--size',data.size+'cqw')
}
function changePref(input){
 const key=input.dataset.pref,value=key==='toggleSkip'?input.value==='toggle':+input.value
 const prefs=sharedPrefs();prefs[key]=value
 usePrefs(prefs);persistPrefs(prefs);window.write()
}
function syncPrefs(){
 const prefs=sharedPrefs()
 usePrefs(prefs)
 for(const input of document.querySelectorAll('[data-pref]')){
 const k=input.dataset.pref
 input.value=k==='toggleSkip'?(prefs[k]?'toggle':'hold'):prefs[k]
 }
}
window.addEventListener('storage',event=>{if(event.key===sharedKey)syncPrefs()})
window.addEventListener('pageshow',event=>{if(event.persisted)syncPrefs()})
let testingGas=false
function cancelPreview(){
 if(!testingGas)return
 testingGas=false;resetGas()
}
function testGas(){
 cancelPreview();testingGas=true
 
 burst(GasLibrary.random(data.mode),true)
}
function commonRange(k,label){
 return '<label>'+label+'（共通）<input type="range" '+(k==='size'?'min="1.45" max="2.1" step=".05"':'min="0" max="100"')+' value="'+data[k]+'" data-pref="'+k+'" oninput="changePref(this)"></label>'
}
function settings(){
 box('設定・操作','<label>既読送り（共通）<select data-pref="toggleSkip" onchange="changePref(this)"><option value="hold">押している間だけ</option><option value="toggle" '+(data.toggleSkip?'selected':'')+'>トグル（クリックで開始・停止）</option></select></label>'+
 commonRange('music','BGM')+commonRange('ambient','環境音')+commonRange('vol','効果音量')+
 '<label>放屁音<select onchange="cancelPreview();data.mode=this.value;window.write()">'+GasLibrary.options.map(([k,l])=>'<option value="'+k+'" '+(data.mode===k?'selected':'')+'>'+l+'</option>').join('')+'</select><button type="button" style="min-width:7cqw;padding:.24cqw 1cqw" onclick="event.preventDefault();testGas()">試聴</button></label>'+
 smokeOptions()+'<label>煙の濃さ<input type="range" min="0" max="100" value="'+data.smoke+'" oninput="data.smoke=+this.value;showHaze(playing&&frames[pos]?.haze); window.write()"></label>'+
 '<label>画面の振動<input type="checkbox" '+(data.shake===false?'':'checked')+' onchange="data.shake=this.checked;window.write()"></label>'+
 commonRange('size','文字サイズ')+'<div style="font-size:1.3cqw;line-height:1.65">クリック・Enter・→ で進む　／　← で一コマ戻る<br>数字キーで選択　／　H で表示切替　／　Esc で閉じる<br>試聴で音と煙を確認できます。煙の濃さ 0 で非表示。</div>')
}
const initialPrefs=sharedPrefs()
persistPrefs(initialPrefs);usePrefs(initialPrefs)

apply();home()



