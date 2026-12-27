

const defaults={master:65,bgm:47,env:31,fx:62,ui:39,gas:69,smoke:62,mode:'default'}
const sound={cache:{},buses:{},loops:{},wanted:{},shots:new Set(),
 init(){
 if(!this.ac){
 this.ac=new AudioContext()
 let ac=this.ac,lim=ac.createDynamicsCompressor()
 lim.threshold.value=-9;lim.ratio.value=8;lim.connect(ac.destination)
 for(let k of ['master','bgm','env','fx','ui','gas']){
 const g=ac.createGain();this.buses[k]=g;g.connect(k==='master'?lim:this.buses.master)
 }
 this.levels()
 for(let [k,v] of Object.entries(this.wanted))this.loop(k,v)
 }
 if(this.ac.state==='suspended')this.ac.resume()
 },
 levels(){if(this.ac)for(let k in this.buses)this.buses[k].gain.setTargetAtTime(data[k]/100,this.ac.currentTime,.025)},
 buffer(name){
 if(this.cache[name])return this.cache[name]
 const str=atob(bank[name]),bytes=new Uint8Array(str.length),v=new DataView(bytes.buffer);for(let j=0;j<str.length;j++)bytes[j]=str.charCodeAt(j)
 const ch=v.getUint16(22,true),raw=new Int16Array(bytes.buffer,44),b=this.ac.createBuffer(ch,raw.length/ch,v.getUint32(24,true))
 for(let c=0;c<ch;c++){let a=b.getChannelData(c);for(let i=0;i<a.length;i++)a[i]=raw[i*ch+c]/32768}
 return this.cache[name]=b
 },
 play(name,bus='fx',amp=1,loop=false){
 if(!this.ac||!name)return
 const ac=this.ac,s=ac.createBufferSource(),g=ac.createGain()
 s.buffer=this.buffer(name);s.loop=loop;s.connect(g);g.connect(this.buses[bus])
 g.gain.value=loop?0:amp;if(loop)g.gain.linearRampToValueAtTime(amp,ac.currentTime+.8)
 const item={name,s,g,bus}
 if(!loop)this.shots.add(item)
 s.onended=()=>{s.disconnect();g.disconnect();this.shots.delete(item)}
 s.start();return item
 },
 fade(item,d=.09){if(!item)return;let t=this.ac.currentTime;let v=item.g.gain
 if(typeof v.cancelAndHoldAtTime==='function')v.cancelAndHoldAtTime(t)
 else{const current=v.value;v.cancelScheduledValues(t);v.setValueAtTime(current,t)}
 item.g.gain.linearRampToValueAtTime(0,t+d);item.s.stop(t+d+.02)},
 clear(bus){for(let item of this.shots)if(!bus||item.bus===bus)this.fade(item)},
 loop(k,name){this.wanted[k]=name;if(!this.ac||this.loops[k]?.name===name)return
 this.fade(this.loops[k],.85);this.loops[k]=this.play(name,k,1,true)},
 scene(m,a){this.loop('bgm',m?'bgm_'+m:null);this.loop('env',a?'env_'+a:null)}
}
// Audio is optional. Never interrupt a scene change when a device or codec fails.
for(const method of ['init','levels','play','fade','scene','clear','loop']){
 const run=sound[method]
 sound[method]=function(...args){
  try{return run.apply(this,args)}
  catch(err){console.warn('Audio '+method,err)}
 }
}
document.addEventListener('visibilitychange',()=>{if(sound.ac)document.hidden?sound.ac.suspend():sound.ac.resume()})
function audio(){sound.init()}
const trackNames={crown:'竜の威厳',mist:'霧の山道',home:'ふたり分の梨',bloom:'翼の下で',joke:'小さな騒動',vow:'尖塔を過ぎても',hunter:'客の時間'}
const envNames={rain:'雨',fire:'暖炉',garden:'小鳥',night:'夜の虫',wind:'風',hall:'広間'}
const namesSE={bell:'鈴',latch:'留め金',chain:'鎖',plate:'食器',star:'星',door:'扉',wing:'翼',cloth:'衣擦れ',thump:'足音・重',steps:'足音',thunder:'雷',breath:'吐息',snap:'留め具',drop:'水滴',roar:'竜の唸り'}
function music(r){
 let b=r.bg,n=r.title||''
 if(b==='title')return ['crown','wind']
 if(b==='black')return [null,null]
 if(b==='end5')return ['hunter','hall']
 if(b.startsWith('end'))return [b==='end1'||b==='end2'?'joke':'vow',({end1:'hall',end2:'fire',end3:'wind',end4:'garden'})[b]]
 if(/日暮れ/.test(n))return ['hunter','hall']
 if(b==='forest'||b==='gate')return ['mist','rain']
 if(b==='salon')return [n.includes('二日目')?'bloom':'joke','fire']
 if(b==='garden')return ['bloom',n.includes('翼')?'rain':'garden']
 if(b==='room')return ['bloom',n.includes('一日目')?'rain':'night']
 if(b==='balcony')return ['vow','wind']
 if(b==='vault')return ['crown','hall']
 return [n.includes('朝の呼び鈴')?'joke':'home','hall']
}
const cues=[
 [/杉の幹/,'thunder'],[/地図を広げ/,'cloth'],[/急に雨音|翼にくるま|翼の隙間/,'wing'],[/ちりん|鈴を二度|鈴がひとつ/,'bell'],[/留め金/,'latch'],[/閂|重い扉が開いて/,'door'],[/爪と指|鎖を爪|赤いリボンを通した/,'chain'],[/星が散|星が尖塔/,'star'],[/食器棚|銀の皿には/,'plate'],[/床を打った|槌の音/,'thump'],[/階段を下り|歩いていた/,'steps'],[/葉を叩く/,'drop'],[/深呼吸|顎の先/,'breath'],[/鍵を握る/,'snap'],[/金色の瞳に映った私/,'roar']]
function cue(r){
 let id=cues.find(([re])=>re.test(r.text))?.[1];if(id){sound.clear('fx');sound.play(id)}
 if(r.puff)burst(r.puff)
}
let flight=0
const paletteRows=[
 ['黄色','ffed9b','eabc26','aa903e','946200'],
 ['黄緑','dbf7a2','9bd332','899953','507900'],
 ['紫','e1c7ff','a05de0','896e9e','582080'],
 ['ピンク','ffd0e6','f672aa','b8768d','a82159'],
 ['無彩色','dddddd','999999','666666','292929']
]
function smokeTint(){
 const k=data.smokeColor
 if(!/^[0-4][1-4]$/.test(k))return ''
 return '#'+paletteRows[k[0]][k[1]]
}
function smokeOptions(){
 const groups=paletteRows.map(([name,...colors],i)=>'<optgroup label="'+name+'">'+colors.map((_,j)=>{
  const key=''+i+(j+1)
  return '<option value="'+key+'" '+(data.smokeColor===key?'selected':'')+'>'+name+'・'+['薄色','基本色','くすんだ色','濃色'][j]+'</option>'
 }).join('')+'</optgroup>').join('')
 return '<label style="display:flex;align-items:center;justify-content:center;gap:1cqw;font-size:1.45cqw">煙の色<select style="font-size:1.35cqw;padding:.2cqw .6cqw;color:#fff;background:#19243c" onchange="chooseSmoke(this)"><option value="original">オリジナル</option>'+groups+'</select><span style="display:inline-block;width:3cqw;height:1.5cqw;border:1px solid #fffa;border-radius:.35cqw;background:'+(smokeTint()||'#ae821d')+'"></span></label>'
}
function chooseSmoke(el){
 data.smokeColor=el.value
 el.nextElementSibling.style.background=smokeTint()||'#ae821d'
 if(mistSource.naturalWidth){mistSource.onload();}
 window.write()
}
function tintMist(base,index){
 const hex=smokeTint()
 if(!hex)return base
 const factor=[1,.81,1.12,.91][index%4]
 return 'rgb('+hex.slice(1).match(/../g).map(c=>Math.min(255,Math.round(parseInt(c,16)*factor))).join(',')+')'
}
const mistSource=new Image(),mistTiles=[]
mistSource.onload=()=>{
 mistTiles.length=0;let tintIndex=0
 for(const color of ['#ae7715','#886515','#c59628','#9a791d']){
  const tile=document.createElement('canvas')
  tile.width=mistSource.naturalWidth;tile.height=mistSource.naturalHeight
  const brush=tile.getContext('2d')
  if(!brush)return
  brush.drawImage(mistSource,0,0)
  brush.globalCompositeOperation='source-in'
  brush.fillStyle=tintMist(color,tintIndex++);brush.fillRect(0,0,tile.width,tile.height)
  mistTiles.push(tile)
 }
}
document.addEventListener('DOMContentLoaded',()=>{mistSource.src='assets/ui/cloud.png'},{once:true})
function clearSmoke(){
 GasLibrary.stop()
 cancelAnimationFrame(flight)
 const canvas=q('#cloud')
 canvas.classList.remove('over')
 canvas.getContext('2d')?.clearRect(0,0,960,540)
}
// Positions are normalized to the CG on the sound cue, before the reaction cut.
const gasScenes={
 1:{kind:'side',x:.875,y:.694,dx:108,dy:-35}, // E13_latch_A
 2:{kind:'rise',x:.20,y:1.035,dx:305,dy:-244,span:390}, // end4, gust returning
 3:{kind:'rise',x:.125,y:1.035,dx:210,dy:-220,span:380}, // END3_stars_A
 4:{kind:'side',x:.845,y:.625,dx:142,dy:-27}, // E04_fire_A
 5:{kind:'rise',x:.245,y:1.04,dx:90,dy:-230,span:550}, // END2_window_A
 6:{kind:'front',x:.582,y:.47,dx:-52,dy:92} // END1_prank_A
}
function burst(i,preview=false){
 clearSmoke();sound.clear('gas')
 const shot=GasLibrary.start(data,i,preview)
 if(!data.smoke)return
 const {kind,x,y,dx,dy,span}=preview?{kind:'front',x:.5,y:.52,dx:0,dy:-55,span:420}:gasScenes[i]
 const rising=kind==='rise',front=kind==='front'
 const canvas=q('#cloud'),c=canvas.getContext('2d'),len=shot.len,curve=shot.cdf
 if(!c)return
 canvas.classList.toggle('over',preview)
 const count=Math.floor(14+len*10+(rising?len*5:0))
 let clouds=Array.from({length:count},(_,j)=>({birth:len*(curve.findIndex(v=>v>=(j+.5)/count)+Math.random())/curve.length,spin:Math.random()*6,spread:Math.random()-.5,v:.55+Math.random()*.7,size:33+Math.random()*60,life:2.8+Math.random()*2.6,shade:j%4,turn:(Math.random()-.5)*.64}))
 function tick(t){
 c.clearRect(0,0,960,540)
 let age=shot.age(t)
 // The plume spreads across the scene and settles behind the text.
 const elapsed=age-len
 if(elapsed>0 && elapsed<5.4 && mistTiles.length===4 && data.smoke){
  const fade=Math.min(1,elapsed/.85)*(1-Math.max(0,(elapsed-1.65)/3.75))**1.6
  const strength=data.smoke/100*fade
  c.save()
  c.globalAlpha=strength*.19
  c.fillStyle=smokeTint()||('#ae821d');c.fillRect(0,0,960,540)
  for(let k=0;k<9;k++){
   const dx=(k%3)*410+70+65*Math.sin(k*7+elapsed*.42)
   const dy=Math.floor(k/3)*260+60-16*elapsed+34*Math.cos(k+elapsed*.51)
   c.save();c.translate(dx,dy)
   c.rotate(k*1.91+elapsed*(k%2?.06:-.08))
   c.globalAlpha=strength*.32
   c.drawImage(mistTiles[k%4],-410,-380,820,760)
   c.restore()
  }
  c.restore()
 }
 // A floor layer covers the gaps between the long sound's pulses.
 if(len>=3.5 && mistTiles.length===4){
  const lift=1-Math.exp(-Math.max(0,age)*1.45)
  c.save()
  c.globalAlpha=data.smoke/100*.49*lift*Math.max(0,1-Math.max(0,elapsed)/2.6)
  for(let k=0;k<4;k++){
   const left=-245+134*k+age*22
   const top=440-245*lift+26*Math.sin(age+k)
   c.drawImage(mistTiles[k],left,top,448,428)
  }
  c.restore()
 }
 for(let p of clouds){
 let u=age-p.birth;if(u<0||u>p.life)continue
 const a=u/p.life
 const dist=1-Math.exp(-u*(rising?1.04:front?2.25:3.6))
 let X=x*960+dx*dist*p.v+Math.sin(p.spin+u)*u*14
 let Y=y*540+dy*dist*p.v+Math.cos(p.spin+u)*u*9
 let r
 if(rising){
  // Stagger a broad bank along the bottom edge, below the dialogue box.
  X+=p.spread*span*(1+.32*dist)
  Y-=u*20
  r=(.75*p.size+20)*(.68+dist*1.18+a*.4)
 }else if(front){
  X+=dist*p.spread*548
  Y+=dist*Math.sin(p.spin)*84-u*24
  r=p.size*(.18+dist*1.52+a)
 }else{
  X+=dist*p.spread*64
  Y+=dist*p.spread*112-u*24
  r=p.size*(.18+dist*.91+a)
 }
 const tile=mistTiles[p.shade]
 if(!tile)continue
 c.save()
 c.translate(X,Y);c.rotate(p.spin+p.turn*u)
 c.scale(p.shade%2?-1:1,1)
 c.globalAlpha=data.smoke/100*(rising ? .54 : .82)*Math.min(1,u*(rising?2.5:10))*(1-a)**1.38
 let width=r*(2.18+.15*Math.cos(u*2+p.spin)),height=width*tile.height/tile.width
 c.drawImage(tile,-width/2,-height/2,width,height)
 c.globalAlpha*=.65;c.rotate(p.spin+u*.28);c.drawImage(mistTiles[(p.shade+1)%4],width*.08,-height*.46,width*.48,height*.46);c.restore()}
 if(age<len+5.5)flight=requestAnimationFrame(tick);else canvas.classList.remove('over')
 }
 flight=requestAnimationFrame(tick)
}



