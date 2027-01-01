const stage=q('figure')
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
  let img=new Image();img.alt=s;img.className=k?(s.startsWith('P')?'prop '+s:'actor '+s):'scene'
  img.src=src(s);return img
 })
 return Promise.all(layers.map(el=>el.naturalWidth?null:el.decode().catch(()=>{}))).then(()=>{
  if(seq!==ticket)return
  for(let el of [...stage.children])if(!layers.includes(el))el.remove()
  layers.forEach((el,k)=>{if(stage.children[k]!==el)stage.insertBefore(el,stage.children[k]||null)})
 })
}

let replaying=false
function leaveReplay(){home();if(!window.nerevasPreview)gallery()}
function replayEnding(i){
 const code=Object.keys(sets)[i]
 if(!i||!data.clear[code])return
 const sample=Array.from((code.startsWith('LOVE')?'111111211':'111132214')+({LOVE1:'1',LOVE2:'2',LOVE3:'3',BAD1:'1',BAD2:'3',BAD3:'2'})[code].repeat(4),v=>v-1)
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
 const pics=Object.values(sets)[i].split(' ').filter(p=>i||data.pictures?.['E'+p])
 if(!pics.length)return gallery()
 modal.innerHTML='<img style="object-fit:contain" alt="回想" src="'+src('E'+pics[j])+'"><nav>'+btn('◀','viewCG('+i+','+((j+pics.length-1)%pics.length)+')')+btn((j+1)+' / '+pics.length+'　一覧','gallery()')+btn('▶','viewCG('+i+','+((j+1)%pics.length)+')')+'</nav>'
}
function home(){replaying=false;showHaze(false);
 resetGas();prev='';stop();closeBox();playing=false;ui.hidden=false;main.className='home';showArt('E18');mixScene(null)
 if(window.nerevasPreview)return previewMenu()
 ui.innerHTML='<section><a class="library" href="../../index.html">← 作品一覧</a><small>N E R E V A S</small><h1 style="font-size:2.48cqw;line-height:1.18">水神様の<br>生贄になる話<br><em style="font-size:.72em;font-style:normal">（おなら有り）</em></h1>'+btn('はじめから','start()')+btn('つづきから','loadSlot(0)',!data.slots[0])+btn('ロード','slots(false)')+btn('回想・ヒント','gallery()')+btn('設定・操作','settings()')+'<div class="note">生贄・束縛・死別・放屁の描写を含みます</div><div class="musicHint">画面をクリックで音楽を再生</div></section>'
}
// Older saves use absolute line offsets. Replay the revised seventh day from the
// investigation if saved there, retaining decisions for every completed chapter.
function restorePrevious(s){
 const a=frames.findIndex(r=>r.key==='C07')
 const old=frames.filter(r=>!r.extra9&&!r.extra8&&!r.added)
 if(a>=0){
  const before=old.findIndex(r=>r.key==='C07')
  const length=[29,14,29,17][path[6]]??8
  if(s.pos>=before&&s.pos<before+length){
   path.length=6;frames=timeline();pos=a;return
  }
  if(s.pos>=before+length){
   const tail=old.filter(r=>r.i>6)
   pos=frames.indexOf(tail[s.pos-before-length]);if(pos<0)pos=frames.length-1
   return
  }
 }
 pos=Math.max(0,frames.indexOf(old[s.pos]))
}
function start(s={path:[],pos:0}){replaying=false;
 resetGas();prev='';stop();closeBox();playing=true;main.className='';path=s.path.slice();pos=s.pos;frames=timeline();if(s.v===9)restorePrevious(s);if(s.v===15)pos=Math.max(0,frames.indexOf(frames.filter(r=>!r.extra9)[s.pos]));if(s.v===14)pos=Math.max(0,frames.indexOf(frames.filter(r=>!r.extra9&&!r.extra8)[s.pos]));if(s.v===13)pos=Math.max(0,frames.indexOf(frames.filter(r=>!r.extra9&&!r.extra8&&!r.reaction)[s.pos]));if(s.v===12)pos=Math.max(0,frames.indexOf(frames.filter(r=>!r.extra9&&!r.extra8&&!r.closeup)[s.pos]));if(s.v===10||s.v===11)pos=Math.max(0,frames.indexOf(frames.filter(r=>!r.extra9&&!r.extra8&&!r.vigil&&(s.v===11||!r.marsh))[s.pos]));draw(false)
}
function draw(sound=true){
 ui.hidden=false
 const r=frames[pos]
 if(!r.text||!data.seen[id(r)])stop()
 if(r.art.startsWith('E')&&!replaying)(data.pictures??={})[r.art]=true
 if(timer||r.end||r.vent||prev!==r.room)resetGas()
 prev=r.room;showHaze(r.haze,sound&&!timer&&r.gas)
 mixScene(r)

 showArt(r.art)
 if(sound&&!timer){
  if(r.gas){
   let [i,x,y,dx,dy,span,kind]=r.gas
   plume={kind,x,y,dx,dy,span}
   burst(i,false,r)
  }
  if(r.fx==='flood'||r.fx==='storm'){tone(58,.88);tone(43,.94,.15)}
  if(r.bell){tone(1175,.85);tone(1760,.65,.08)}
  if(r.muffled)GasLibrary.start({...data,vol:data.vol*.15},2,false)
  if(r.frog){tone(330,.085);tone(238,.1,.08)}
  if(r.bubbles)for(let j=0;j<14;j++)tone(110+Math.random()*260,.1,j*.071)
  if(r.shake&&data.shake!==false&&!matchMedia('(prefers-reduced-motion:reduce)').matches)main.animate([{translate:'0'},{translate:'-.35cqw .2cqw'},{translate:'.3cqw 0'},{translate:'0'}],{duration:160,iterations:3})
 }
 const bar='<nav>'+btn('履歴','logView()')+btn('戻る','back()',!pos)+(replaying?btn(window.nerevasPreview?'開発一覧':'回想に戻る','leaveReplay()'):btn('セーブ','slots(true)')+btn('ロード','slots(false)'))+'<button id="readSkip" class="'+(timer?'active':'')+'">'+(timer?(data.toggleSkip?'停止':'送り中'):'既読送り')+'</button>'+btn('設定','settings()')+btn('隠す','hideUI()')+btn('タイトル','home()')+'</nav>'
 const foot='<article style="height:4.3cqw">'+bar+'</article>'
 if(r.end){
  if(!replaying){data.clear[r.end]=true;(data.replayPaths??={})[r.end]=path.slice()}
  let [e,name]=r.title.split('　')
  ui.innerHTML='<section class="finish"><small>'+e+'</small><h2>'+name+'</h2>'+NibiHints.reviewButton(r.end)+btn('結末と回想','gallery()')+btn('タイトルへ','home()')+'</section>'
 }else if(r.opts){
  ui.innerHTML='<header>'+r.title+'</header><section class="options">'+NibiHints.choices(path,r.opts,nerevasChoiceOrder(r.key,r.opts.length))+'</section>'+foot
 }else ui.innerHTML='<header>'+(replaying?'再演　／　':'')+r.title+'</header><article><b>'+(r.who||'◇')+'</b><p>'+r.text+'</p>'+bar+'</article>'
 fitText()
 if(!replaying){data.slots[0]=snap();write()}
}
function fitText(){
 const paragraph=ui.querySelector('article p')
 if(paragraph){
  paragraph.style.fontSize=''
  let size=data.size
  while(size>1.25&&paragraph.getBoundingClientRect().bottom>ui.querySelector('nav').getBoundingClientRect().top){
   size-=.05;paragraph.style.fontSize=size+'cqw'
  }
 }
}
let crossing=null
function turnPage(){
 const upcoming=frames[pos+1]
 if(upcoming?.pause&&!timer){
  const done=()=>{if(crossing!==done)return;clearTimeout(t);crossing=null;pos++;draw()}
  const t=setTimeout(done,upcoming.pause);crossing=done;ui.querySelector('article p').textContent='……';return
 }
 const passage=upcoming?.passage
 if(!passage||timer||matchMedia('(prefers-reduced-motion: reduce)').matches){pos++;draw();return}
 const [style,label]=passage
 const layer=document.createElement('div')
 layer.className='passage '+style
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
 else return
 turnPage()
}
function back(){
 resetGas();stop();if(!pos)return
 pos--;let r=frames[pos]
 if(!replaying&&r.opts){path.length=r.i;frames=timeline()}
 draw(false)
}
function choose(k){
 const r=frames[pos];if(!r.opts?.[k])return
 path.push(nerevasChoiceOrder(r.key,r.opts.length)[k]);frames=timeline();pos++;draw()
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
function persistPrefs(values){if(window.nerevasPreview)return;
 try{localStorage.setItem(sharedKey,JSON.stringify(values))}catch{stored=false}
}
function usePrefs(values){
 if(data.toggleSkip!==values.toggleSkip&&timer)stop()
 Object.assign(data,values)
 if(currentScene!==undefined)mixScene(currentScene)
 main.style.setProperty('--size',data.size+'cqw');fitText()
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



