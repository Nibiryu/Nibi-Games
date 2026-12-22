const q=s=>document.querySelector(s),ui=q('#ui'),panel=q('aside'),main=q('main')
let data={...defaults,seen:{},clear:{},slots:{},size:1.85,},path=[],pos=0,book=[],playing=false,hiddenUI=false,timer,stored=true
try{Object.assign(data,JSON.parse(localStorage.getItem('velsia.v5')))}catch{stored=false}
function write(){try{localStorage.setItem('velsia.v5',JSON.stringify(data))}catch{stored=false}}
function btn(label,fn,off=false){return '<button '+(off?'disabled':'')+' onclick="'+fn+'">'+label+'</button>'}
function pic(el,file){el.hidden=!file;if(file&&el.getAttribute('src')!==file){el.src=file;el.classList.remove('fade');void el.offsetWidth;el.classList.add('fade')}}
function closeBox(){panel.innerHTML='';if(audition){audition=false;silence();sound.scene(...music(playing?book[pos]:{bg:'title'}))}}
function stop(){clearInterval(timer);timer=null}
function home(){stop();closeBox();playing=false;main.className='home';ui.hidden=false;hiddenUI=false;clearSmoke();sound.clear('gas');sound.clear('fx');art({bg:'title'})
 ui.innerHTML='<section><a class="library" href="../../index.html">← 作品一覧</a><small>V E L S I A</small><h1>高貴な雌龍の家に<br>泊めてもらう話<br><em>（おなら有り）</em></h1>'+btn('はじめから','beginStory()')+btn('つづきから','loadSlot(0)',!data.slots[0])+btn('ロード','slots(false)')+btn('結末と回想','gallery()')+btn('設定・操作','settings()')+btn('音の試聴室','studio()')+'</section><button class=musicSwitch>♪　タイトル曲を再生</button>';let sw=q('.musicSwitch');sw.hidden=!!sound.ac;sw.onclick=()=>{audio();sw.hidden=true}}
function beginStory(){start()}
function start(s={path:[],pos:0}){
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
 const r=book[pos];if(book[pos-1]?.bg!==r.bg&&!r.puff&&r.bg!=='end3')clearSmoke();art(r)
 if(r.end){stop();clearSmoke();sound.scene(...music(r));if(r.end!==5)sound.play('finish','ui');data.clear[r.end]=true;write();ui.innerHTML='<section class="'+(r.end===5?'lost':'complete')+'"><small>'+(r.end===5?'GAME OVER':'END　0'+r.end)+'</small><h2>'+ends[r.end-1]+'</h2>'+btn('結末と回想','gallery()')+btn('タイトルへ','home()')+'</section>';return}
 data.slots[0]=snap();write()
 if(r.opts){stop();sound.scene(...music(r))}const bar='<nav>'+btn('履歴','logView()')+btn('戻る','back()',!pos)+btn('セーブ','slots(true)')+btn('ロード','slots(false)')+btn(timer?'停止':'既読送り','skip()')+btn('設定','settings()')+btn('隠す','hideUI()')+btn('タイトル','home()')+'</nav>'
 if(r.opts){stop();ui.innerHTML='<section class="options">'+r.opts.map((s,i)=>btn(s,'choose('+i+')')).join('')+'</section><article style="height:4.3cqw">'+bar+'</article>';return}
 ui.innerHTML='<header>'+r.title+'</header><article><b>'+(r.who||'◇')+'</b><p>'+r.text+'</p>'+bar+'</article>'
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
 if(!timer)sound.play('page','ui',.25);data.seen[key(r)]=1
 if(book[pos+1]?.dawn&&!timer){morning(book[pos+1].dawn);return}
 pos++;draw()}
function choose(i){path.push(i);book=setup(story(path));pos++;draw()}
function back(){stop();clearSmoke();sound.clear('gas');if(!pos)return
 let j=pos-1
 if(book[j].who==='私'&&path.length&&story(path.slice(0,-1)).length===j+1){path.pop();book=setup(story(path))}
 pos=j;draw()}
function hideUI(){stop();hiddenUI=!hiddenUI;ui.hidden=hiddenUI}
function skip(){if(timer){stop();draw();return}
 if(!data.seen[key(book[pos])]){box('既読送り','未読の文章または選択肢で停止します。');return}
 clearSmoke();sound.clear('gas');sound.clear('fx');timer=setInterval(()=>{if(!data.seen[key(book[pos])]){stop();draw()}else next()},110);draw()}
function box(title,body){if(audition)closeBox();if(timer){stop();draw()}panel.innerHTML='<h2>'+title+'</h2>'+body+btn('閉じる','closeBox()')}
function slots(save){box(save?'セーブ':'ロード',[0,1,2,3,4].map(i=>{let s=data.slots[i];return btn((i?'0'+i:'自動')+'　'+(s?s.title+'　'+s.date:'空き'),save?'saveSlot('+i+')':'loadSlot('+i+')',save?!i:!s)}).join(''))}
function saveSlot(i){if(data.slots[i]&&!confirm('上書きしますか？'))return;sound.play('save','ui');data.slots[i]=snap();write();if(stored)closeBox();else box('一時保存','この画面を閉じると消えます。')}
function loadSlot(i){audio();sound.play('load','ui');start(data.slots[i])}
function gallery(){box('結末と回想',ends.map((s,i)=>btn('0'+(i+1)+'　'+(data.clear[i+1]?s:'未到達'),'viewCG('+(i+1)+')',!data.clear[i+1])).join(''))}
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
apply();home()





