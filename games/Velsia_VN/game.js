const q=s=>document.querySelector(s),ui=q('#ui'),panel=q('aside'),main=q('main')
let data={...defaults,seen:{},clear:{},slots:{},size:1.85,},path=[],pos=0,book=[],playing=false,hiddenUI=false,timer,stored=true
try{Object.assign(data,JSON.parse(localStorage.getItem('velsia.v5')))}catch{stored=false}
function write(){try{localStorage.setItem('velsia.v5',JSON.stringify(data))}catch{stored=false}}
function btn(label,fn,off=false){return '<button '+(off?'disabled':'')+' onclick="'+fn+'">'+label+'</button>'}
function pic(el,file){el.hidden=!file;if(file&&el.getAttribute('src')!==file){el.src=file;el.classList.remove('fade');void el.offsetWidth;el.classList.add('fade')}}
let held=null,ignoreRelease=false
function stop(){
 clearInterval(timer);timer=null;held=null
 const b=q('#readSkip')
 if(b){b.textContent='既読送り';b.classList.remove('active')}
}
function beginSkip(holdKey){
 if(timer){stop();return}
 if(!book[pos]?.text||!data.seen[key(book[pos])])return box('既読送り','未読の文章または選択肢で停止します。')
 held=holdKey
 clearSmoke();sound.clear('gas');sound.clear('fx');timer=setInterval(next,135)
 const b=q('#readSkip');b.classList.add('active');b.textContent=data.toggleSkip?'停止':'送り中'
}
document.addEventListener('pointerdown',e=>{
 ignoreRelease=false
 if(data.toggleSkip||e.target.id!=='readSkip'||e.button!==0||!e.isPrimary)return
 e.preventDefault();ignoreRelease=true
 if(ui.setPointerCapture&&e.pointerId>=0&&e.isTrusted)ui.setPointerCapture(e.pointerId)
 beginSkip(e.pointerId)
},true)
for(const ev of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(ev,e=>{
 if(held===e.pointerId)stop()
},true)
document.addEventListener('click',e=>{
 if(ignoreRelease&&e.detail){ignoreRelease=false;e.stopPropagation();e.preventDefault();return}
 if(e.target.id==='readSkip'&&data.toggleSkip)beginSkip(null)
},true)
document.addEventListener('keydown',e=>{
 if(held==='key'&&e.repeat){e.preventDefault();return}
 if(e.target.id==='readSkip'&&!data.toggleSkip&&['Enter',' '].includes(e.key)){
 e.preventDefault();if(!e.repeat)beginSkip('key')
 }
},true)
document.addEventListener('keyup',e=>{if(held==='key'&&['Enter',' '].includes(e.key))stop()})
window.addEventListener('blur',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})


function closeBox(){cancelPreview();panel.innerHTML=''}
function home(){replaying=false;stop();closeBox();playing=false;main.className='home';ui.hidden=false;hiddenUI=false;clearSmoke();sound.clear('gas');sound.clear('fx');art({bg:'title'})
 ui.innerHTML='<section><a class="library" href="../../index.html">← 作品一覧</a><small>V E L S I A</small><h1>高貴な雌龍の家に<br>泊めてもらう話<br><em>（おなら有り）</em></h1>'+btn('はじめから','beginStory()')+btn('つづきから','loadSlot(0)',!data.slots[0])+btn('ロード','slots(false)')+btn('回想・ヒント','gallery()')+btn('設定・操作','settings()')+'</section><button class=musicSwitch>♪　タイトル曲を再生</button>';let sw=q('.musicSwitch');sw.hidden=!!sound.ac;sw.onclick=()=>{audio();sw.hidden=true}}
function beginStory(){start()}
function start(s={path:[],pos:0}){replaying=false;
 const nextPath=s.path.slice(),nextBook=setup(story(nextPath))
 stop();closeBox()
 ui.replaceChildren();main.classList.remove('home')
 playing=true;pos=s.pos;path=nextPath;book=nextBook
 clearSmoke();sound.clear('gas');draw()
 audio()
}
function key(r){return r.title+'|'+r.who+'|'+r.text}
function snap(){return {pos,path:path.slice(),title:book[pos].title,date:new Date().toLocaleString('ja-JP')}}
function draw(){
 hiddenUI=false;ui.hidden=false
 const r=book[pos];if(timer&&(!r.text||!data.seen[key(r)]))stop();if(book[pos-1]?.bg!==r.bg&&!r.puff&&r.bg!=='end3')clearSmoke();art(r)
 if(r.end){stop();clearSmoke();sound.scene(...music(r));if(r.end!==5)sound.play('finish','ui');if(!replaying){data.clear[r.end]=true;(data.replayPaths??={})[r.end]=path.slice()};write();ui.innerHTML='<section class="'+(r.end===5?'lost':'complete')+'"><small>'+(r.end===5?'GAME OVER':'END　0'+r.end)+'</small><h2>'+ends[r.end-1]+'</h2>'+NibiHints.reviewButton(r.end)+btn('結末と回想','gallery()')+btn('タイトルへ','home()')+'</section>';return}
 if(!replaying){data.slots[0]=snap();write()}
 if(r.opts){stop();sound.scene(...music(r))}const bar='<nav>'+btn('履歴','logView()')+btn('戻る','back()',!pos)+(replaying?btn('回想に戻る','leaveReplay()'):btn('セーブ','slots(true)')+btn('ロード','slots(false)'))+'<button id="readSkip" class="'+(timer?'active':'')+'">'+(timer?(data.toggleSkip?'停止':'送り中'):'既読送り')+'</button>'+btn('設定','settings()')+btn('隠す','hideUI()')+btn('タイトル','home()')+'</nav>'
 if(r.opts){stop();ui.innerHTML='<section class="options">'+NibiHints.choices(path,r.opts)+'</section><article style="height:4.3cqw">'+bar+'</article>';return}
 ui.innerHTML='<header>'+(replaying?'再演　／　':'')+r.title+'</header><article><b>'+(r.who||'◇')+'</b><p>'+r.text+'</p>'+bar+'</article>'
 if(!timer)cue(r)
}
let sunrise=null
function morning(day){
 stop();clearSmoke();sound.clear('fx');sound.clear('gas');sound.scene(null,'garden')
 const node=document.createElement('div')
 node.id='dawn'
 node.innerHTML='<div class="glow"></div><div class="sun"></div><div class="ridge"></div><div class="haze"></div><div class="near"></div><div class="date"><small>V E L S I A</small><h2>'+(day===2?'二日目':'三日目')+'</h2>'+(day===2?'雨上がりの光':'晴れた朝')+'</div>'
 main.append(node)
 const done=()=>{if(sunrise!==done)return;sunrise=null;pos++;draw();node.style.pointerEvents="none";node.animate([{opacity:1},{opacity:0}],{duration:300,fill:"forwards"}).onfinish=()=>node.remove()}
 sunrise=done
 setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?750:2850)
}
function next(){if(sunrise){sunrise();return}
if(!playing||panel.innerHTML)return
 if(hiddenUI){hideUI();return}
 const r=book[pos];if(r.opts||r.end)return
 if(!timer)sound.play('page','ui',.25);if(!replaying)data.seen[key(r)]=1
 if(book[pos+1]?.dawn&&!timer){morning(book[pos+1].dawn);return}
 pos++;draw()}
function choose(i){path.push(i);book=setup(story(path));pos++;draw()}
function back(){stop();clearSmoke();sound.clear('gas');if(!pos)return
 let j=pos-1
 if(book[j].who==='私'&&path.length&&story(path.slice(0,-1)).length===j+1){path.pop();book=setup(story(path))}
 pos=j;draw()}
function hideUI(){stop();hiddenUI=!hiddenUI;ui.hidden=hiddenUI}
function box(title,body){if(timer){stop();draw()}panel.innerHTML='<h2>'+title+'</h2>'+body+btn('閉じる','closeBox()')}
function slots(save){box(save?'セーブ':'ロード',[0,1,2,3,4].map(i=>{let s=data.slots[i];return btn((i?'0'+i:'自動')+'　'+(s?s.title+'　'+s.date:'空き'),save?'saveSlot('+i+')':'loadSlot('+i+')',save?!i:!s)}).join(''))}
function saveSlot(i){if(replaying)return;if(data.slots[i]&&!confirm('上書きしますか？'))return;sound.play('save','ui');data.slots[i]=snap();write();if(stored)closeBox();else box('一時保存','この画面を閉じると消えます。')}
function loadSlot(i){audio();sound.play('load','ui');start(data.slots[i])}
let replaying=false
function leaveReplay(){home();gallery()}
function replayEnding(i){
 const code=i
 if(!i||!data.clear[code])return
 const sample=Array.from(['','301120102330','023230101310','123103021012','213200100100','20333210033'][i],Number)
 const previous=path
 for(const choices of [data.replayPaths?.[code],sample]){
  if(!Array.isArray(choices))continue
  path=choices.slice()
  const full=setup(story(path))
  const at=full.findIndex(r=>r.replayStart)
  path=previous
  if(at<0||full.at(-1)?.end!==code)continue
  stop();closeBox();clearSmoke();sound.clear('gas');sound.clear('fx');audio()
  book=full.slice(at);path=[];pos=0
  playing=true;replaying=true;ui.hidden=false;main.className=''
  draw();return
 }
}
function gallery(){
 const keys=ends.map((_,k)=>k+1)
 const count=keys.filter(c=>data.clear[c]).length
 const rows=keys.map((c,k)=>{
  const i=c,open=i?data.clear[c]:count
  const title='0'+i+'　'+ends[k]
  if(i&&!open&&count)return NibiHints.row(c,false,title,count)
  return (i?NibiHints.row(c,open,title,count):'<span>'+title+'</span>')+btn('スチル閲覧','viewCG('+i+')',!open)+(i?btn('再演','replayEnding('+i+')',!open):'<span></span>')
 }).join('')
 box('結末と回想　'+count+' / '+ends.length,'<div style="display:grid;grid-template-columns:1fr 19cqw 19cqw;align-items:center;gap:.5cqw 1.5cqw;width:76cqw;text-align:left">'+rows+'</div>')
}
function viewCG(i,j=0){
 const frames=['end'+i,...[[],['END1_key_A','END1_prank_A','END1_key_B'],['END2_window_A','END2_window_B'],['END3_stars_A','END3_stars_B'],['END4_pear_A','END4_pear_B'],['END5_jaws_A','END5_jaws_B','END5_inside_A']][i]]
 panel.innerHTML='<img style="object-fit:contain" src="assets/bg/'+frames[j]+'.png"><nav>'+btn('◀','viewCG('+i+','+((j+frames.length-1)%frames.length)+')')+btn((j+1)+' / '+frames.length+'　一覧','gallery()')+btn('▶','viewCG('+i+','+((j+1)%frames.length)+')')+'</nav>'
}
function logView(){box('履歴','<div>'+book.slice(0,pos+1).filter(r=>r.text).map(r=>(r.who||'')+r.text).join('<br>')+'</div>');let d=q('aside div');d.scrollTop=d.scrollHeight}
function apply(){sound.levels();main.style.setProperty('--size',data.size+'cqw');write()}
main.addEventListener('click',e=>{if(!e.target.closest('button,aside,nav,section,input,select,label,output,center')&&main.contains(e.target))next()})
let lastMove=0
main.addEventListener('pointerover',e=>{if(e.target.closest('button')&&performance.now()-lastMove>130){sound.play('move','ui',.33);lastMove=performance.now()}})
document.addEventListener('pointerdown',e=>{audio();if(q('.musicSwitch')&&!e.target.closest('.musicSwitch'))q('.musicSwitch').hidden=true;let b=e.target.closest('button');if(b)sound.play(b.textContent==='閉じる'?'cancel':'accept','ui')})
onkeydown=e=>{if(sunrise){e.preventDefault();if(!e.repeat&&['Enter',' ','ArrowRight','Escape'].includes(e.key))sunrise();return}if(!e.repeat)audio();if(e.key==='Escape'){closeBox();return}if(!playing||panel.innerHTML||book[pos].end)return
 if(e.key==='h'||e.key==='H'){hideUI();return}
 if(e.key==='ArrowLeft'){back();return}
 if(book[pos].opts?.[+e.key-1]&&!hiddenUI){choose(+e.key-1);return}
 if(['Enter',' ','ArrowRight'].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();audio();next()}}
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
 Object.assign(data,{bgm:data.music,env:data.ambient,fx:data.vol,ui:data.vol,gas:data.vol,master:100});sound.levels()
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
 testingGas=false;clearSmoke();sound.clear('gas')
}
function testGas(){
 cancelPreview();testingGas=true
 audio()
 burst(GasLibrary.random(data.mode),true)
}
function commonRange(k,label){
 return '<label>'+label+'（共通）<input type="range" '+(k==='size'?'min="1.45" max="2.1" step=".05"':'min="0" max="100"')+' value="'+data[k]+'" data-pref="'+k+'" oninput="changePref(this)"></label>'
}
function settings(){
 box('設定・操作','<label>既読送り（共通）<select data-pref="toggleSkip" onchange="changePref(this)"><option value="hold">押している間だけ</option><option value="toggle" '+(data.toggleSkip?'selected':'')+'>トグル（クリックで開始・停止）</option></select></label>'+
 commonRange('music','BGM')+commonRange('ambient','環境音')+commonRange('vol','効果音量')+
 '<label>放屁音<select onchange="cancelPreview();data.mode=this.value;window.write()">'+GasLibrary.options.concat([['off','消音']]).map(([k,l])=>'<option value="'+k+'" '+(data.mode===k?'selected':'')+'>'+l+'</option>').join('')+'</select><button type="button" style="min-width:7cqw;padding:.24cqw 1cqw" onclick="event.preventDefault();testGas()">試聴</button></label>'+
 smokeOptions()+'<label>煙の濃さ<input type="range" min="0" max="100" value="'+data.smoke+'" oninput="data.smoke=+this.value; window.write()"></label>'+
 
 commonRange('size','文字サイズ')+'<div style="font-size:1.3cqw;line-height:1.65">クリック・Enter・→ で進む　／　← で一コマ戻る<br>数字キーで選択　／　H で表示切替　／　Esc で閉じる<br>試聴で音と煙を確認できます。煙の濃さ 0 で非表示。</div>')
}
const initialPrefs=sharedPrefs()
persistPrefs(initialPrefs);usePrefs(initialPrefs)

apply();home()





