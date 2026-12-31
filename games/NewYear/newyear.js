'use strict'
const el=id=>document.getElementById(id)
const prefs=key=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const mix=prefs('nibi.common.v1'),saveKey='nibi.newyear.2027'
const tracks={title:new Audio('sunrise-gate.mp3'),play:new Audio('first-light.mp3?v=15'),finish:new Audio('afterglow.mp3')}
const level=Math.min(1,Math.max(0,(mix.music??32)/100))
const gains={title:.60,play:.57,finish:.62}
for(const a of Object.values(tracks)){a.loop=true;a.volume=0}
let activeTrack='',generation=0
const wind=new Audio('../Lucia_VN/Lucia_audio/breeze.mp3')
wind.loop=true
wind.volume=Math.min(1,(mix.ambient??16)/100)
const main=document.querySelector('main')
main.style.setProperty('--size',Math.max(1.8,Math.min(2.1,mix.size||1.95))+'cqw')
let mute=!!prefs(saveKey).mute,part='title',i=0,answer=-1,trail=[],timer=0
const start=[
'元旦、午前六時四十七分。海の見える丘に、僕のほかには、呼び出し主がひとり。',
'にびりぅ|あっ、来た来た！　あけましておめでとう！　今年もよろしくねー！',
'僕|おめでとう。……昨日の夜中のメッセージ、あれ何？',
'午前二時。枕元のスマホに届いたのは、寝転がって夜食を頬張るにびりぅの写真。そのすぐあとに、もう一通。',
'にびりぅ|『一生忘れられない初日の出、見たくない？』',
'僕|おかげで一睡もできなかったよ。',
'にびりぅ|奇遇だね。僕も。こっちは夜中からずーっと、いい具合に仕上がるのを待ってたんだけど。',
'僕|……日の出って、仕上がるものなんだ。',
'にびりぅ|うん。年越し油そば、ニンニク増し増し！……ん？　このりんご飴は朝ごはん！',
'にびりぅはりんご飴をくわえたまま、くるっと海の方へ向き直った。尻尾の先で、ちょいちょいと僕を手招きする。',
'にびりぅ|キミ、カメラ構えて。……そこ、ちょっと惜しいな。もう半歩、右。……そう！　今、僕の真後ろ？',
'僕|うん。でも、そこに立たれると見えないんだけど。',
'にびりぅ|大丈夫、絶対わかるから。あ、風もこっち向き。ちょうどいいじゃんね。',
'にびりぅ|今年最初のお願いごと、決めた？'
]
const paths=[
['今年も健康でいられますように','にびりぅ|健康第一！　僕のお腹も今、ものすごく元気だよ。','僕|……ごめん、お願い、ちょっと変えてもいい？','健やかに過ごせる一年になりますように。\n深呼吸は風上でね！'],
['一生忘れない思い出がほしい','にびりぅ|よーし、任された。目、つぶってても思い出せるやつにしてあげる。','僕|目をつぶったら初日の出が見えないよ！','思い出いっぱいの一年になりますように。\n今日のこと、たまには思い出してね。'],
['にびりぅと、また来年もここに来たい','にびりぅ|……え。ふふっ。そういうこと言うんだ。','にびりぅ|じゃあ、来年の僕もこれくらい頑張らなきゃね。','来年もここで、ふたりで初日の出。\n次は僕が飲み物も持ってくるね。']
]
const last=[
'そのとき、すぐ目の前で、低く、長く、お腹が鳴った。',
'にびりぅ|あっ、待って。もう出る。出る出る出る……！',
'にびりぅが両足を踏ん張った。ぐっと力が入って、尻尾の先までぴんと伸びる。',
'にびりぅ|ふんぅっ…！　あっ…///',
'カメラの画面いっぱいに、にびりぅのお尻が迫った。次の瞬間、ぶぼぼぼぼっ……！',
'シャッターを押す指に、ぎゅっと力が入った。強烈なガスに涙がにじんで、視界がかすむ。',
'僕|くっっっさ！！　何これ、どんだけ出るの！？',
'腐った卵の臭いに、油そばに山ほどのせた刻みニンニクの臭いが重なる。鼻をつまむのが遅かった。口で息をしたら、今度は舌の奥までニンニクだ。',
'にびりぅ|あはははっ！　おめでとうございまーす！　今年の、初・屁・の・出！',
'僕|一文字違うだけで、なんでこんなにひどい目に……！',
'にびりぅ|ね、どう？　僕の初屁、去年の分まで溜めといたんだけど。ご利益ありそう？',
'僕|あるよ。眠気がきれいさっぱり吹き飛んだ。あと、今、風上にいるカモメが本気で羨ましい。',
'にびりぅ|ふふーん、けっこういいのが出たと思うけど、どれどれ…あ～濃いね！　くっさ♡　キミ、こんなの嗅いでよく立ってられるね～。すごいすごい！',
'僕|鼻をつまみながら拍手するの、やめてくれる？',
'にびりぅ|ふふっ。だって、キミがまだ僕の真後ろにいるんだもん。',
'僕|初日の出を見に来たんだから、まだ帰れないだろ。',
'にびりぅ|へえ～？　初日の出だけが目当てだったんだ？',
'にびりぅ|お正月にこんなおならゲーやってるなんて、キミ、相当なオナラ好きだね？',
'にびりぅ|「おなら有り」って書いてあるの、ちゃんと見てから来たんでしょ？',
'にびりぅ|……ふふっ。ヘンタイ。',
'ひと言だけ、やけに小さな声で言って、にびりぅはいたずらっぽく笑った。',
'にびりぅ|……よし、僕からキミにお年玉！　今日は特別に、たっぷり嗅がせてあげるね。',
'僕|さっきしたばっかりじゃん！　もう出るの！？',
'にびりぅ|あれは去年の分。こっちが今年の分だよ。……はいっ、あけましてーっ！',
'ぶるるるるっ……！　ようやく海が見えてきたのに、また強烈なガスで視界がかすんだ。',
'僕|うっ、げほっ……！　さっきより臭い！',
'鼻の奥に居座っていたにんにくに、生ごみの袋を開けたときの、むっと酸っぱい臭いが重なった。',
'にびりぅ|あははっ、逃げ足はやっ！　おーい、そっちは風下だよー！',
'慌てて向きを変えたとたん、目の前に大きな両手が広がった。',
'にびりぅ|つーかまえた♡',
'両腕にすっぽり抱き込まれた。目の前に、にびりぅの顔。僕がちょっとでも動いたら、鼻先が触れそうだ。',
'僕|ち、近いって。……にびりぅ？',
'にびりぅ|……あ。……めっちゃ臭いげっぷしていい？',
'僕|この距離で！？',
'思わず両手で口元を押さえた。僕のじゃない。にびりぅのだ。',
'にびりぅ|んむっ……！　冗談！　冗談だって！！',
'手を離すと、にびりぅは顔を引っ込めた。僕を抱えたまま、肩を震わせている。',
'にびりぅ|あ～、やっぱりあの距離だったら「食べちゃうぞ～」って言った方がよかったかな？',
'にびりぅ|なんか、みんな丸呑みとか好きだもんね～。あっはははっ！',
'僕|笑うなよ……。さっきの二発のあとで、冗談だなんて思えないだろ。',
'笑うたびに、ふわっと甘い匂いがする。にびりぅの手に、つやつやした赤い飴が見えた。',
'僕|……あ、いい匂い。やっと、まともに息ができる……。',
'にびりぅ|それ、僕のりんご飴。ちょっと食べかけだけど……いいよ、キミにあげる。',
'りんご飴を受け取ると、にびりぅはふっと腕を緩めた。僕の肩越しに、じっと海を見ている。',
'にびりぅ|……ね。今度こそ、あっち。',
'振り返ると、水平線に金色の線が一本。見る間にまあるく膨らんで、海に長い光の道ができた。',
'にびりぅ|ほら、ちゃんと間に合ったでしょ？',
'僕|……うん。すごく綺麗だ。',
'さっきまでの大騒ぎが嘘みたいに、しばらく二人で黙っていた。今度はカメラを構えるのを忘れていた。',
'にびりぅ|写真、撮れた？',
'僕|ええと……連写で四十二枚。どれを見ても、画面中真っ黄色だ。',
'にびりぅ|ぷっ……ね、もう一枚だけ撮ろうよ。今度はキミも一緒に。ほら、もっとこっち！',
'スマホのカメラを内側に切り替える。肩にふわっと重みがかかって、画面の端からにびりぅが顔をのぞかせた。',
'にびりぅ|ちょっと待った！　その枠、僕の顔にかぶってるってば！　上にずらしてくれない？',
'にびりぅ|あ、そこそこ！　これで僕の顔、ちゃんと見える？',
'僕|うん。……じゃあ撮るよ。こっち向いて！',
'にびりぅ|今年もよろしくね、キミ。……はい、ちーず！',
'カシャッ。四十三枚目にして、ようやくふたりの笑顔と初日の出が一枚に収まった。',
'にびりぅ|じゃ、そろそろあったかいとこ行こっか。ホテルに行って、年賀状にする写真、選ぼうよ。',
'僕|……ホテル？　どこのホテル？',
'にびりぅ|えへへ、安くて広いところだよ？'
]
const question=start.length,blast=question+3+last.findIndex(t=>t.includes('ぶぼ')),sunrise=question+3+last.findIndex(t=>t.startsWith('振り返ると'))
const encore=question+3+last.findIndex(t=>t.startsWith('ぶるる'))
function line(){
 if(i<question)return start[i]
 if(i===question)return '僕の願いごとは……'
 if(i<=question+2)return paths[answer][i-question]
 return last[i-question-3]
}
// Artwork is kept intact. The stage and photo viewer share the same transparent PNGs.
const stills={lookout:'250910',turn:'250906',closeup:'261013_2',caught:'250907',smile:'250829'}
const caught=question+3+last.findIndex(t=>t.includes('つーかまえた'))
const pullBack=question+3+last.findIndex(t=>t.startsWith('手を離すと'))
const portrait=question+3+last.findIndex(t=>t.startsWith('スマホのカメラ'))
function pose(id){
 const actor=el('actor')
 actor.hidden=!id
 if(!id||actor.className===id)return
 actor.className=id
 actor.src=stills[id]?'art/'+stills[id]+'.png':'motion/'+id+'.webp?v=10'
}
let motionTimer=0,expression='normal'
const pet=el('pet'),hearts=el('hearts')
const patFrames=Array.from({length:13},(_,n)=>{
 const img=document.createElement('img')
 img.src='motion/pat'+String(n).padStart(2,'0')+'.webp'
 return img
})
let patting=false
function cancelMotion(){
 clearTimeout(motionTimer)
 pet.hidden=true;patting=false;hearts.replaceChildren()
}
function idle(){
 pose(expression+'-idle')
 pet.hidden=false
 patting=false
}
function direct(){
 cancelMotion()
 const actor=el('actor')
 // Restart a speaking animation even when two consecutive lines use the same pose.
 if(actor.className.endsWith('-talk'))actor.className=''
 el('dialog').className=i>=portrait+2?'above':''
 scene()
 if(actor.hidden||stills[actor.className])return
 if(actor.className.endsWith('-idle'))idle()
 else motionTimer=setTimeout(idle,1000)
}
function scatter(){
 const count=5+Math.floor(Math.random()*6)
 for(let k=0;k<count;k++){
  const heart=document.createElement('i')
  const angle=(k+Math.random())*Math.PI*2/count
  const radius=7+Math.random()*12
  heart.textContent='♥'
  heart.style.cssText='--dx:'+Math.cos(angle)*radius+'cqmin;--dy:'+(Math.sin(angle)*radius-6)+'cqmin;--tilt:'+(Math.random()*80-40)+'deg;--life:'+(550+Math.random()*480)+'ms;color:'+['#ff4788','#ff99b6','#fff0f2','#ff645e'][k%4]+';font-size:'+(2.4+Math.random()*3.6)+'cqmin'
  heart.onanimationend=()=>heart.remove()
  hearts.append(heart)
 }
}
function patFrame(n){
 el('actor').src=patFrames[n].src
 motionTimer=setTimeout(n===12?idle:()=>patFrame(n+1),n===0?160:60)
}
pet.onclick=e=>{
 e.stopPropagation()
 if(part!=='play'||pet.hidden)return
 clearTimeout(motionTimer)
 patting=true
 el('actor').className='pat'
 patFrame(0)
 scatter()
}
function scene(){
 const talk=line().startsWith('にびりぅ|')
 el('snack').hidden=i!==3
 if(i===3)return pose()
 if(i<=1)return pose('lookout')
 if(i===question||i===sunrise||i===sunrise+3)return pose()
 if(i===9||i===10||(i>question+2&&i<blast)||i===encore-1)return pose('turn')
 if((i>=blast&&i<blast+5)||(i>=encore&&i<encore+3))return pose('closeup')
 if(i>=caught&&i<pullBack)return pose('caught')
 if(i>=portrait)return pose('smile')
 expression='normal'
 if(i===6||i===7||i===12||i===13||
    (i>=blast+5&&i<=blast+7)||(i>=blast+12&&i<encore-3)||i===pullBack+1)expression='half'
 if(i===8||(i>question&&i<=question+2&&answer!==2)||
    (i>=blast+8&&i<=blast+10)||i===encore-3||i===encore+3||
    i===pullBack||(i>=pullBack+2&&i<=pullBack+4)||i===sunrise+1||i===portrait-1)expression='happy'
 pose(expression+(talk?'-talk':'-idle'))
}
function frame(value){
 const n=Math.min(43,Math.max(1,Number(value)))
 const clean=n===43
 el('roll').value=n
 el('number').textContent=clean?'記念写真　43枚目':'連写　'+String(n).padStart(2,'0')+' / 42'
 const art=clean?'smile':n<9?'turn':'closeup'
 const photo=el('photo')
 photo.className=art
 const src='art/'+stills[art]+'.png'
 if(photo.getAttribute('src')!==src)photo.src=src
 photo.style.transform=clean?'none':'translate('+Math.sin(n*.54)*2+'%,'+Math.cos(n*.21)*2+'%) scale('+(1.02+.14*Math.sin(n*.083))+')'
 const mist=el('mist')
 mist.hidden=clean
 mist.style.opacity=.24+.74*Math.sin(n/43*Math.PI)
 mist.style.backgroundPosition=(n*2.5)+'% '+(n*4)+'%, '+(100-n*2)+'% 60%'
 el('comment').textContent=clean?'「ふたりとも、いい顔してるね！」':n<9?'「あっ、もう押してたの？」':n<17?'「近すぎて何だかわかんないね」':n<31?'「すごい。僕、どこ？」':n<38?'「あははっ、出てきた出てきた！」':'「まって！！描画範囲外が見えちゃってるよ！！！」'
}
function editing(on){
 el('edit').hidden=!on
 el('signed').hidden=on
 el('salute').textContent=on?'年賀状の写真を選んでね':'謹賀新年'
}
el('roll').oninput=()=>frame(el('roll').value)
el('prev').onclick=()=>frame(+el('roll').value-1)
el('next').onclick=()=>frame(+el('roll').value+1)
el('retake').onclick=()=>frame(43)
el('pick').onclick=()=>editing(false)
el('change').onclick=()=>editing(true)

const puffs=[new Audio('first-puff.mp3'),new Audio('bonus-puff.mp3')]
function stopPuff(){
 for(const audio of puffs)audio.pause()
 GasLibrary.stop()
}
function quiet(){
 generation++
 stopPuff()
 wind.pause()
 for(const a of Object.values(tracks)){a.pause();a.volume=0}
}
function playMusic(){
 const name=part,a=tracks[name],token=++generation
 if(activeTrack!==name){a.currentTime=0;activeTrack=name}
 if(a.volume===0)a.volume=level*.01
 const initial=Object.values(tracks).map(t=>t.volume)
 const start=performance.now()
 function fade(){
  if(token!==generation)return
  const p=Math.min(1,(performance.now()-start)/420)
  Object.values(tracks).forEach((track,n)=>{
   const goal=track===a?level*gains[name]:0
   track.volume=initial[n]*(1-p)+goal*p
   if(p===1&&track!==a)track.pause()
  })
  if(p<1)requestAnimationFrame(fade)
 }
 a.play().then(()=>{
  if(token!==generation)return
  el('listenTitle').hidden=true
 }).catch(()=>{
  if(token===generation&&name==='title')el('listenTitle').hidden=false
 })
 fade()
}
function sound(){
 el('sound').textContent=mute?'音なし':'音あり'
 el('menuSound').textContent=mute?'音なし　／　音を出す':'音あり　／　消音'
 el('menuSound').setAttribute('aria-pressed',String(!mute))
 el('sound').setAttribute('aria-pressed',String(!mute))
 el('listenTitle').hidden=true
 if(mute||document.hidden){quiet();return}
 if(part==='play'&&wind.volume>0)wind.play().catch(()=>{})
 else wind.pause()
 if(level>0)playMusic()
}
el('listenTitle').onclick=sound
function save(){
 try{
 const data=prefs(saveKey)
 data.mute=mute
 if(part==='finish')data.clear={1:true}
 localStorage.setItem(saveKey,JSON.stringify(data))
 }catch{}
}
function clearEffect(){clearTimeout(timer);stopPuff();el('clouds').replaceChildren()}
function puff(){
 clearEffect()
 const bonus=i===encore
 const duration=bonus?2.83:2.08
 const audio=puffs[Number(bonus)]
 audio.volume=Math.min(1,Math.max(0,(mix.vol??45)/100))
 if(!mute&&audio.volume>0){
  audio.currentTime=0
  audio.play().catch(()=>{})
 }
 // Smoke follows the individual bursts in the edited recordings.
 const offsets=bonus?[.05,.10,.15,.21,.60,.65,1.03,1.14,1.24,1.57,1.72,1.86,2.04,2.16,2.29,2.42,2.56,2.68]:null
 for(let n=0;n<18;n++){
  const cloud=document.createElement('img');cloud.alt='';cloud.src='../Velsia_VN/assets/ui/cloud.png'
  const x=41+Math.sin(n*2.4)*Math.min(33,4*n)
  cloud.style.cssText='--x:'+x+'%;--y:'+(49+15*Math.sin(n*3.9))+'%;--shot-y:'+((49+15*Math.sin(n*3.9))*.5625)+'cqw;--delay:'+(offsets?offsets[n]:.05+n*1.93/17)+'s;--time:'+(duration*.72+1.1)+'s'
  el('clouds').append(cloud)
 }
 timer=setTimeout(()=>el('clouds').replaceChildren(),(duration*1.65+1.2)*1000)
}
function screen(name){
 cancelMotion()
 part=name
 main.classList.toggle("album",name==="finish")
 main.classList.toggle("home",name==="title")
 if(name==='title'){pose('lookout');el('actor').className='titlePose'}
 if(name==='finish'){pose();frame(21);editing(true)}
 for(const id of ['title','play','finish'])el(id).hidden=id!==part
 el('reset').hidden=part==='title'
 if(part!=='play'){clearEffect();main.classList.remove('waiting')}
 sound()
}
function draw(forward=true){
 if(i>=question+3+last.length){
  screen('finish');el('wish').textContent=paths[answer][3];save();return
 }
 if(i===sunrise||!forward)clearEffect()
 main.classList.toggle('waiting',i<sunrise)
 el('moment').textContent=i===blast+4?'初　屁　の　出':i===sunrise?'元旦　初日の出':''
 direct()
 const pieces=line().split('|')
 el('who').textContent=pieces.length===2?pieces[0]:''
 el('words').textContent=pieces.length===2?'「'+pieces[1]+'」':pieces[0]
 el('answers').replaceChildren()
 el('back').hidden=!trail.length
 if(i===question)paths.forEach(([label],k)=>{
   const b=document.createElement('button')
   b.textContent=label;b.onclick=e=>{e.stopPropagation();advance(k)}
   el('answers').append(b)
 })
 if((i===blast||i===encore)&&forward)puff()
}
function advance(k){
 if(part!=='play'||patting||(i===question&&!paths[k]))return
 trail.push([i,answer])
 if(i===question)answer=k
 i++;draw()
}
function begin(){
 i=0;answer=-1;trail=[];clearEffect()
 screen('play');draw()
}
function back(){
 if(!trail.length||part!=='play')return
 ;[i,answer]=trail.pop();draw(false)
}
el('play').onclick=e=>{if(!e.target.closest('#back,#answers'))advance()}
el('menuSound').onclick=el('sound').onclick=()=>{mute=!mute;sound();save()}
el('reset').onclick=()=>screen('title')
el('start').onclick=el('again').onclick=begin
el('back').onclick=back
document.addEventListener('keydown',e=>{
 if(e.repeat||part!=='play'||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft')back()
 if(e.key==='ArrowRight')advance()
 if(i===question&&/^[123]$/.test(e.key))advance(+e.key-1)
 if([' ','Enter'].includes(e.key)&&!e.target.closest('button,a')){e.preventDefault();advance()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet();else sound()})
screen('title')
