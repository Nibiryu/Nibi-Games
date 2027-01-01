function btn(label,fn,off=false){return '<button '+(off?'disabled':'')+' onclick="'+fn+'">'+label+'</button>'}
function slots(save){box(save?'セーブ':'ロード',[0,1,2,3,4].map(i=>{let s=data.slots[i];return btn((i?'0'+i:'自動')+'　'+(s?s.title+'　'+s.date:'空き'),save?'saveSlot('+i+')':'loadSlot('+i+')',save?!i:!s)}).join(''))}
const q=s=>document.querySelector(s),ui=q('#ui'),modal=q('aside'),main=q('main')
let path=[],frames=[],pos=0,timer,playing=false,stored=true
let data={slots:{},seen:{},clear:{},size:1.85}
try{Object.assign(data,JSON.parse(localStorage.getItem('nerevas.v1')||'{}'))}catch{stored=false}
function write(){if(window.nerevasPreview)return;try{localStorage.setItem('nerevas.v1',JSON.stringify(data))}catch{stored=false}}
let held=null,ignoreRelease=false
function stop(){
 clearInterval(timer);timer=null;held=null
 const b=q('#readSkip')
 if(b){b.textContent='既読送り';b.classList.remove('active')}
}
function beginSkip(key){
 if(timer){stop();return}
 if(!frames[pos]?.text||!data.seen[id(frames[pos])])return box('既読送り','未読の文章または選択肢で停止します。')
 held=key
 timer=setInterval(next,135)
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

function closeBox(){cancelPreview();modal.replaceChildren()}
function box(title,body){stop();modal.innerHTML='<h2>'+title+'</h2>'+body+btn('閉じる','closeBox()')}
function snap(){return {v:16,pos,path:path.slice(),title:frames[pos].title,date:new Date().toLocaleString('ja-JP')}}
function loadSlot(i){start(data.slots[i])}
function saveSlot(i){if(replaying)return;if(data.slots[i]&&!confirm('上書きしますか？'))return;data.slots[i]=snap();write();if(stored)closeBox();else box('一時保存','この画面を閉じると消えます。')}

function apply(){main.style.setProperty('--size',data.size+'cqw');write()}
function logView(){box('履歴','<div>'+frames.slice(0,pos+1).filter(r=>r.text).map(r=>(r.who?r.who+'　':'')+r.text).join('<br>')+'</div>');let d=q('aside div');d.scrollTop=d.scrollHeight}
function id(r){return r.title+'|'+r.text}
function hideUI(){stop();ui.hidden=!ui.hidden}
main.onclick=e=>{if(crossing){crossing();return}if(!e.target.closest('button,aside,nav,section,input,a'))next()}
document.onkeydown=e=>{
 if(crossing){e.preventDefault();if(!e.repeat)crossing();return}
 if(modal.childElementCount){if(e.key==='Escape')closeBox();return}
 if(!playing||e.repeat||e.defaultPrevented)return
 if(e.key.toLowerCase()==='h')hideUI()
 else if(e.key==='ArrowLeft')back()
 else if(['Enter',' ','ArrowRight'].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();next()}
 else if(!ui.hidden&&/^[1234]$/.test(e.key))choose(+e.key-1)
}


