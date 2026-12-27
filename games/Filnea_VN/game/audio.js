const loops=new Map()
data.music??=32;data.ambient??=16
let unlocked=false,currentScene=null
const finalesMusic={'D+':'cage','A+':'tango','I+':'bond','D-':'keeper','A-':'clockwork'}
function soundscape(r){
 if(!r)return {sugar:.72,ridge:.2}
 const {route,i}=r,art=r.art.split(' ')[0],n=Number(art.slice(1,3))
 const tune=finalesMusic[route]||['rift','rift','den','den','den','rift','radio','radio','radio','radio','choice','choice','choice','choice','choice'][Math.min(i,14)]
 const out={}
 if(art==='black')return out
 if(route!=='I-')out[tune]=r.end? .81:r.report? .47:.65
 const loc=art[0]==='B'?n:([0,5,5,3,5,4,7,5,11,12,12,12,5,13,5,12,13,15,5,5,12,4,3,5,13,5,5,16,16,17,5][n])
 if(loc===1||loc===17)out.storm=loc===1? .83:.7
 else if(loc===2)out.buried=.52
 else if([6,7,8,9,16].includes(loc))out.ridge=loc===8? .7:.49
 else if(loc>=10&&loc<=14){
  if(loc!==10)out.motor=.37
  if(loc===10||loc===13)out.ridge=.16
  if(loc>=12&&(i!==8||loc===13))out.staticAir=route==='I-'&&r.who==='無線'? .64:.22
 }else{
  out.spring=loc===5? .33:.49
  if(loc===4||loc===3)out.ridge=.13
  if(route==='I-')out.storm=.31
 }
 if(route==='I-'&&r.who==='無線'){out.staticAir=.56}
 if(route==='D+'&&art==='C17'){out.spring=.55;out.cage=.49}
 return out
}
const beds=new Set(['ridge','buried','spring','staticAir','motor','storm'])
function mixScene(r,instant=false){
 currentScene=r
 if(!unlocked)return
 const targets=soundscape(r)
 for(const key in targets)if(!loops.has(key)){
  const audio=new Audio('game/audio/filnea/'+key+'.mp3')
  audio.loop=true;audio.volume=0;loops.set(key,audio)
 }
 for(const [key,audio] of loops){
  const ambient=beds.has(key),goal=(targets[key]||0)*(ambient?data.ambient:data.music)/100
  if(goal&&audio.paused)audio.play().catch(()=>{})
  if(audio.goal===goal)continue
  audio.goal=goal;cancelAnimationFrame(audio.fade)
  const start=performance.now(),from=audio.volume
  const ms=instant?120:r?.route==='I-'&&!ambient?320:r?.art==='black'?260:ambient?1650:from&&goal?600:goal?1750:1250
  function fade(t){
   let u=Math.max(0,Math.min(1,(t-start)/ms))
   u=u*u*(3-2*u)
   audio.volume=from*(1-u)+goal*u
   if(u<1)audio.fade=requestAnimationFrame(fade)
   else if(!goal){audio.pause();audio.currentTime=0}
  }
  audio.fade=requestAnimationFrame(fade)
 }
}
function unlockMusic(){
 if(!unlocked){
  unlocked=true;document.body.classList.add('soundOn')
  if(window.AudioContext)ctx=new AudioContext()
  mixScene(currentScene)
 }
 if(ctx?.state==='suspended')ctx.resume().catch(()=>{})
}
for(const ev of ['pointerdown','keydown','click'])document.addEventListener(ev,unlockMusic,{capture:true})


function mixControl(k,label){return '<label>'+label+'<input type=range min=0 max=100 value="'+data[k]+'" oninput="data.'+k+'=+this.value;mixScene(currentScene,true);write()"></label>'}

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
 return '<label style="display:flex;align-items:center;justify-content:center;gap:1cqw;font-size:1.45cqw">煙の色<select style="font-size:1.35cqw;padding:.2cqw .6cqw;color:#fff;background:#19243c" onchange="chooseSmoke(this)"><option value="original">オリジナル</option>'+groups+'</select><span style="display:inline-block;width:3cqw;height:1.5cqw;border:1px solid #fffa;border-radius:.35cqw;background:'+(smokeTint()||'#a99316')+'"></span></label>'
}
function chooseSmoke(el){
 data.smokeColor=el.value
 el.nextElementSibling.style.background=smokeTint()||'#a99316'
 if(mistSource.naturalWidth){mistSource.onload();paintVeil()}
 window.write()
}
function tintMist(base,index){
 const hex=smokeTint()
 if(!hex)return base
 const factor=[1,.81,1.12,.91][index%4]
 return 'rgb('+hex.slice(1).match(/../g).map(c=>Math.min(255,Math.round(parseInt(c,16)*factor))).join(',')+')'
}
const mistSource=new Image(),mistTiles=[],greyTiles=[]
mistSource.onload=()=>{
 mistTiles.length=0;greyTiles.length=0;let tintIndex=0
 for(const color of ['#af9617','#807019','#cfb635','#998410','#35373c','#202328','#505359','#303238']){
  const tile=document.createElement('canvas')
  tile.width=mistSource.naturalWidth;tile.height=mistSource.naturalHeight
  const brush=tile.getContext('2d')
  if(!brush)return
  brush.drawImage(mistSource,0,0)
  brush.globalCompositeOperation='source-in'
  brush.fillStyle=tintMist(color,tintIndex++);brush.fillRect(0,0,tile.width,tile.height)
  ;(mistTiles.length<4?mistTiles:greyTiles).push(tile)
 }
}
mistSource.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHcAAABuCAYAAAAd4IzZAAAABGdBTUEAALGPC/xhBQAACjdpQ0NQc1JHQiBJRUM2MTk2Ni0yLjEAAEiJnZZ3VFPZFofPvTe9UJIQipTQa2hSAkgNvUiRLioxCRBKwJAAIjZEVHBEUZGmCDIo4ICjQ5GxIoqFAVGx6wQZRNRxcBQblklkrRnfvHnvzZvfH/d+a5+9z91n733WugCQ/IMFwkxYCYAMoVgU4efFiI2LZ2AHAQzwAANsAOBws7NCFvhGApkCfNiMbJkT+Be9ug4g+fsq0z+MwQD/n5S5WSIxAFCYjOfy+NlcGRfJOD1XnCW3T8mYtjRNzjBKziJZgjJWk3PyLFt89pllDznzMoQ8GctzzuJl8OTcJ+ONORK+jJFgGRfnCPi5Mr4mY4N0SYZAxm/ksRl8TjYAKJLcLuZzU2RsLWOSKDKCLeN5AOBIyV/w0i9YzM8Tyw/FzsxaLhIkp4gZJlxTho2TE4vhz89N54vFzDAON40j4jHYmRlZHOFyAGbP/FkUeW0ZsiI72Dg5ODBtLW2+KNR/Xfybkvd2ll6Ef+4ZRB/4w/ZXfpkNALCmZbXZ+odtaRUAXesBULv9h81gLwCKsr51Dn1xHrp8XlLE4ixnK6vc3FxLAZ9rKS/o7/qfDn9DX3zPUr7d7+VhePOTOJJ0MUNeN25meqZExMjO4nD5DOafh/gfB/51HhYR/CS+iC+URUTLpkwgTJa1W8gTiAWZQoZA+J+a+A/D/qTZuZaJ2vgR0JZYAqUhGkB+HgAoKhEgCXtkK9DvfQvGRwP5zYvRmZid+8+C/n1XuEz+yBYkf45jR0QyuBJRzuya/FoCNCAARUAD6kAb6AMTwAS2wBG4AA/gAwJBKIgEcWAx4IIUkAFEIBcUgLWgGJSCrWAnqAZ1oBE0gzZwGHSBY+A0OAcugctgBNwBUjAOnoAp8ArMQBCEhcgQFVKHdCBDyByyhViQG+QDBUMRUByUCCVDQkgCFUDroFKoHKqG6qFm6FvoKHQaugANQ7egUWgS+hV6ByMwCabBWrARbAWzYE84CI6EF8HJ8DI4Hy6Ct8CVcAN8EO6ET8OX4BFYCj+BpxGAEBE6ooswERbCRkKReCQJESGrkBKkAmlA2pAepB+5ikiRp8hbFAZFRTFQTJQLyh8VheKilqFWoTajqlEHUJ2oPtRV1ChqCvURTUZros3RzugAdCw6GZ2LLkZXoJvQHeiz6BH0OPoVBoOhY4wxjhh/TBwmFbMCsxmzG9OOOYUZxoxhprFYrDrWHOuKDcVysGJsMbYKexB7EnsFO459gyPidHC2OF9cPE6IK8RV4FpwJ3BXcBO4GbwS3hDvjA/F8/DL8WX4RnwPfgg/jp8hKBOMCa6ESEIqYS2hktBGOEu4S3hBJBL1iE7EcKKAuIZYSTxEPE8cJb4lUUhmJDYpgSQhbSHtJ50i3SK9IJPJRmQPcjxZTN5CbiafId8nv1GgKlgqBCjwFFYr1Ch0KlxReKaIVzRU9FRcrJivWKF4RHFI8akSXslIia3EUVqlVKN0VOmG0rQyVdlGOVQ5Q3mzcovyBeVHFCzFiOJD4VGKKPsoZyhjVISqT2VTudR11EbqWeo4DUMzpgXQUmmltG9og7QpFYqKnUq0Sp5KjcpxFSkdoRvRA+jp9DL6Yfp1+jtVLVVPVb7qJtU21Suqr9XmqHmo8dVK1NrVRtTeqTPUfdTT1Lepd6nf00BpmGmEa+Rq7NE4q/F0Dm2OyxzunJI5h+fc1oQ1zTQjNFdo7tMc0JzW0tby08rSqtI6o/VUm67toZ2qvUP7hPakDlXHTUegs0PnpM5jhgrDk5HOqGT0MaZ0NXX9dSW69bqDujN6xnpReoV67Xr39An6LP0k/R36vfpTBjoGIQYFBq0Gtw3xhizDFMNdhv2Gr42MjWKMNhh1GT0yVjMOMM43bjW+a0I2cTdZZtJgcs0UY8oyTTPdbXrZDDazN0sxqzEbMofNHcwF5rvNhy3QFk4WQosGixtMEtOTmcNsZY5a0i2DLQstuyyfWRlYxVtts+q3+mhtb51u3Wh9x4ZiE2hTaNNj86utmS3Xtsb22lzyXN+5q+d2z31uZ27Ht9tjd9Oeah9iv8G+1/6Dg6ODyKHNYdLRwDHRsdbxBovGCmNtZp13Qjt5Oa12Oub01tnBWex82PkXF6ZLmkuLy6N5xvP48xrnjbnquXJc612lbgy3RLe9blJ3XXeOe4P7Aw99D55Hk8eEp6lnqudBz2de1l4irw6v12xn9kr2KW/E28+7xHvQh+IT5VPtc99XzzfZt9V3ys/eb4XfKX+0f5D/Nv8bAVoB3IDmgKlAx8CVgX1BpKAFQdVBD4LNgkXBPSFwSGDI9pC78w3nC+d3hYLQgNDtoffCjMOWhX0fjgkPC68JfxhhE1EQ0b+AumDJgpYFryK9Issi70SZREmieqMVoxOim6Nfx3jHlMdIY61iV8ZeitOIE8R1x2Pjo+Ob4qcX+izcuXA8wT6hOOH6IuNFeYsuLNZYnL74+BLFJZwlRxLRiTGJLYnvOaGcBs700oCltUunuGzuLu4TngdvB2+S78ov508kuSaVJz1Kdk3enjyZ4p5SkfJUwBZUC56n+qfWpb5OC03bn/YpPSa9PQOXkZhxVEgRpgn7MrUz8zKHs8yzirOky5yX7Vw2JQoSNWVD2Yuyu8U02c/UgMREsl4ymuOWU5PzJjc690iecp4wb2C52fJNyyfyffO/XoFawV3RW6BbsLZgdKXnyvpV0Kqlq3pX668uWj2+xm/NgbWEtWlrfyi0LiwvfLkuZl1PkVbRmqKx9X7rW4sVikXFNza4bKjbiNoo2Di4ae6mqk0fS3glF0utSytK32/mbr74lc1XlV992pK0ZbDMoWzPVsxW4dbr29y3HShXLs8vH9sesr1zB2NHyY6XO5fsvFBhV1G3i7BLsktaGVzZXWVQtbXqfXVK9UiNV017rWbtptrXu3m7r+zx2NNWp1VXWvdur2DvzXq/+s4Go4aKfZh9OfseNkY39n/N+rq5SaOptOnDfuF+6YGIA33Njs3NLZotZa1wq6R18mDCwcvfeH/T3cZsq2+nt5ceAockhx5/m/jt9cNBh3uPsI60fWf4XW0HtaOkE+pc3jnVldIl7Y7rHj4aeLS3x6Wn43vL7/cf0z1Wc1zleNkJwomiE59O5p+cPpV16unp5NNjvUt675yJPXOtL7xv8GzQ2fPnfM+d6ffsP3ne9fyxC84Xjl5kXey65HCpc8B+oOMH+x86Bh0GO4cch7ovO13uGZ43fOKK+5XTV72vnrsWcO3SyPyR4etR12/eSLghvcm7+ehW+q3nt3Nuz9xZcxd9t+Se0r2K+5r3G340/bFd6iA9Puo9OvBgwYM7Y9yxJz9l//R+vOgh+WHFhM5E8yPbR8cmfScvP174ePxJ1pOZp8U/K/9c+8zk2Xe/ePwyMBU7Nf5c9PzTr5tfqL/Y/9LuZe902PT9VxmvZl6XvFF/c+At623/u5h3EzO577HvKz+Yfuj5GPTx7qeMT59+A/eE8/vH0Tt4AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAJcEhZcwAANdMAADXTAQwhQ3cAAAAbdEVYdFNvZnR3YXJlAENlbHN5cyBTdHVkaW8gVG9vbMGn4XwAABkUSURBVHic7Z1pcxvHkkUvwEWr7YmZ//8P34u3SLYkmiTmA3BUpy8KFEWCImg5IzoaQG9A3crtZnZjtdls8sJkpdebyfu/ZSerFwbuavK+P7vN3yAneTngrrRGW1nWu/XtbkkGuL3+qeQlgGsQkbPd+7MMwAF3c+D9TyenDi5aCYjrDFANboO6SfLnbtnkJwX4lME1mOsk57UAbjLM8W2SmyTXSa6yBfcmPynApwwu2rnKFsyLJJe79bm2JwM4A/slW3Cvs9Ton0ZOFVxMMQCuk7zJAPZC222Wb3bL5wyAr7L0vz+NnDK4AIhJfpPkld6f7dYIWnudrcYa4Ov8De7JCFqJf71M8k7vO8BaZQnudZLfM0zz1e68mOfo/V9WThFcTPJlBpjvk7zefWbSgkmAz23N/ZwBMJrb4Pr9X0pOFVyAXO9ev8vWLBMlk9u2zyX9uc4WVABucE1u/GU1+RTBPcsA9zLJ22zBJVJ2rpuMQOo2W1DRVvwtmtvkRrJktP5y6dIpgkvw9FZr0qDLDFM8i5TbHF9l5Ls23eS+iFOpv0zgdWrgEiW/yVZbAZigCu0FXI5Ba+1vrbWOlpu5Spbgsm/ywkE+BXBdFFhnC+Cb3fI622AKzXWOu9axMFObzDUWbfUEgL1KhrlGc2+17cUGXM8J7rrWgHuRLagEUu+zzW9Jjbw2QwUof2bktjdaDDDpkcG81ndbZX9CvDh5DnBn5bpkWSRAe3/N1jS/ytBYgLX2Ej0DJNExJtkg3ehzAOY7XOtcaC8WACvwYuRHg2sgDYxBBri3SX7ZrYmeG1gHVvafAIjpRTOvsgQYanKd/TTJ5/hTxybLaz12LB57nsMXeAZwm1magXyZrbYSVF1mGS0b5PMsJ02y9KsESAb0Wtso/rsJAKCvknzKksJ0pD0jRr5nHJAZCI8G5jnMsuuxDXT7XQKriyzToVn5z8C0fzV79TlLE22rwfFrbb/KIEI8WRx4zVKrb43B6h77PSrvfk5wV3rtAgAM1asMDcbn8priAWA7KOuBxzTzmmiaaJhrmxRJBmBmuRpgT57o+FkqxWvHHDOxJXlx4HY5D+271TYDalBtmi+zDLSS/W6MjpJd502G1jPJmszwpADk24yKU+fFtgBOp2ZArWptabP/IHkuzcVPnmUJjsF9nQG8gaWme7nbB0oSYeZbc21i0TanUmi/CRGbW0fNf2RUnGyik333cFtLkyYz39v7PBjgHwlut81AWFzutndLDYCaZ4bEsEmmUmQfNmOt2lcSIfM9eA+LZT+Khn7ONsAC4Bvt799gs2orgnWaAX3odfPh95YfBW77VwYBAG2mGXBoSLTYZprz4H9t4njtVKb5ZE8G14d7UnRqROTM+ioD3NbGBte5c/d19WKfPatm3Ut+BLjdC+WA6E2WfDEz2+BDQ2KCL7PMcw2oTZyjZV57kiUDDAd1bc75ToAIqJ+zNNe3Ol+DyntH6a5MNYBdrXpQm+5Tgeu0BgCSkeJATLA4oEn2Ox5Ji6Ahm1uOjvNgmH7k3LNjuf4sxSEogpJksgDwZ33WZMqMFOm2nxmv3QHYzG9/U44NrsP8bnAD7HdJ/jdbzphyHlq9zvih1igiY3xja2yyz1B15Dtjw5q8SJYDe6Pt5qChNj/tFpv9jnRZiNbdPOCJ5Nd3gXtv33tMcH1XgNkjg0HLzP9lSy26o5EImkH1wJMK2V+31qIB9FO1aUPW9drbeW+/6coT3w3NdW+0o+xkP4ADWE+GmZVoFqwBbsLkoBwTXEe7aKxrr7x/n+S3jKIAKQ+Twz8mGXSkfS2fIzaBaJmDmmjdkbW3nWm9qm2I06QGxkFctB1zjqajvZsD50Kz+/vZcnxTjgnuWS0U3l1/fZVREHif0fhmcA2wTbOBZVuyD6y3NVNkDW3wO01rsVVhnSzBnmkkJvwq2xSqe7u8P/v6c6Sj7W/KsTUXMAHL4BLpvskWXBcF2Mem3bnwfdkcH2+/hTb7vOvax1Wm/l29r/3vIZO60Xb8Lab594x06s8sJ8JNlvXoDtDuHTkfC1w0zGSDwQbcbp8xC9XFhPbbSP+o1ljAmKUT+H1PAoPe13K80INrbaW65MWgdfsPWvwhyzzc+zoV69/tQPEggMcE1wySb/uAfIBtIpB6pf06sja49n/8MJsrV3JWWYLR/tsAep9ZdJ/suwLnqS4emENm3TVlm2Ze/57BU1/p/L3M4oVZmreQY4CLFvRNWhAWzmffZt5Z0XcSGFQvnWb4O7SWtyZF2891nE2ygU+WJtpaiHYBbl/Lgw/4mGD3eB3q1GRt0+xAcpPld+nYYrvjI8H1IEBQGCgYpl6c1pzlMLhcoyk9a8hmcvyhfW3qDRzf39dK9idKN9jZVybLQbZmcZxvb2FN9MxnBFzNkHXVypo99cHHAteFdLTXdOEM3LWOtfY2s9UEQ68b3JbOcV2J4tz2+TbZ5qmdy3aHx4z/ddrS/VufdZ4GmOWPjLYe/y4mGdru1p8FwI8B11HtIf8Ks4RZRpNtFt2u2sGVr8EPSJaaYu13oOT9uVbXkPmswe4J1cX5TnlmUewhcK357s/6osU+eFZEuMlyMqDdi/z3oeCaxnPKA/dLPguzhLlGm+3b2uca7Jl5TP2IWSck39EBk1tyZkTLefbBtTm2H2xAZ2lQExMdEXuiAPDsnmLYsE633EBg4B+tuc0XuzOiwbUWG1izV9ZaJorBakYp2ddaT4DmnT1xmhg5r32iYz3ADDqAIO1fm6ZsUFqTXYFyUMUEto92g5/376LDbZLNY8DtPqj2ueSxgPsqSzCcD1t7W7Nn4FqjbWLZ1kxWN7NznT7G6w5eZqS/899ZMaDN96a2txY7ZbIVsLl2sGXT7vPf5JHgOq+EWnS9Ff/Kmo4LfFznw+1vZ6Y2WQLuKNfHRJ9hJc5r3y4+rLKcGA0CZrCpQTNRBtc5avviBt9Rb7fd2moQSVtj+8EuXyfSQ8D1bO9oEzDRYmsuppaUpM31XYRG046eAP18DIPEZFvr3GzrvLQDqeaIZ/kn+13Xvg6mOrJ3sHWIFHEk7sgYgP/I8MsOvpJHmuVDWoQpfpcBJj7Y/PF1hma/r/36lpGuAFljbQGayWpXgZk3YdGaZJAZFGsXOSifNVExez8bXBcIrLX2zQb5i9aA/CkD0Pa7X6/7mGgZMVX3NttyHtExmmOGZa19Kfm9zRIwR7Vcz4SJiwpYhPPa3010DpyspQ5+MLNmhZq0aODsaxscU4bJUoNvdL42zz63b0X9lGE9uo/6KpMJdQwSwymN78ojoLrIGChMpVMk3wcEQPjvvgavbWJnptxmedb+muybyGZ+8GfONzufnZlSJsmq1m2WD6VIAEL9lwI/4PqeY6dQexzzMcBloSjgig8Da3OaDCLD/cdNhjjfbf9rP2yt7e34f08GD7DBtTZZS22Ok/3AxT7ZGtsupanJvr6DIs5H/dcg05jnKL5bcbcXPlJV6CxbgP4noxhvrtna5lzW0asjbd+j6+qRKUG/5jskywjegZpTnGQJEprg/NEAm0TYaM252If0qIOz1P62FrO8lwjZWst713rbZSzkmCW/txmNb79mcMqdX6JNmNTsvhgMFuDji9u8WxPs4zif06J+39RkkwhN8HdE27lka679eWuuzfIsbbKJJir+fbfMqkWeiKYpv8r3gtspiam9d9mC+i6jRwriou/5eb07zqZkle3EwFyzn/uszEK1ObPGthnvbaYVSSecvzZZYDCSOQnBd+gg0OB27tzvnU9/ybaY7/pvB2Iu6u8BeV9wO9+0iQE4OizQ4F+yZK0A17ktAHV0y75ov/0m38ORIg1pTVB08b/NpIFtOhAz6ECptc9azzghM7PcdOSMqvQtKx8ytNguotOlPX+b3A9cR6R8SRa3z+Bnf9staJyDowvt/2p3PrShmavLWsw3ky/7h290nui1UzD7XAbV0aYBNrj2sZ0GmdBobe3rOb/1Z859/8i4F+ljBiPVxEcHdA8C11FsMzqYz3cZmkrEzFPfGpyLjKKC/aFNp6PoQ8UEOFfnmQxodG72daSMS7Bpsy8z89PaluynTR3czQIpuxFvS5Z5NcB+yPC5Zqw8QRzB78m3wDXFR7TKAomA1ppHNkHR9wOhuc0rW8Ne1Xa0EX/MwHTa0sQB/vW21rNc04828qRxLtuBEJ/7mp58NuEd+BxyERTq/5vkX7vXfV2nXRudcyF3gWtivm9wZuBIV95nAGZgKf05r+2ivkFvov9QxAtoTT40M9SRaQc1DbA1+ErHW8utZZu63oyNYgJAHUbb+C323dCLH5P8M1twe0I5LTsM4B3g2jx68Pkhjn6tne+zjIrhmt0d6Xt/zA2T97q+u9b12p81Y+Qf3WmLTZgnwyxabTKjwTWwTn++jmud2+Da9DOe/owC/MeM7si+g+FOUL9+iQPgoiXOTbscB1gm5/G/3VbDDV8mKMwedb21acWu+iAGF212t0Rr6sxXch6nQ5i99sOundos2q9Hn3OcCQgHYZ4kvAdcJoIfTOp07JtyCFx3N5gO7MUpijXybbYa7OY474dW269agzFXBr1ru/Y1JjKsaan317XN4LpmOqvY2Oc6iDJjxfvWWt8EZuCshZ5g3CyW7E/We8shcJvEx3x2FQZt8j42xdZgm1rzzj15nJfOCgKdZgCUNTVZAopGN03nycDAWsO8fwMMmAY7GRprvtp5MyBfZan9DuB4sMptXe+7ZAauB9LPo3BQZDNJ1Pxa+7nzcWZ+3aXRT6Xp9p1D4M40xwOcjCDJOaLTGYAwcdHaZVNo84g0ydFp1Betuy/Zddgbnc/B3IOATe4G1zzw7C4B11f93Ap3YpidcgTMJHATnStAd4Gb7OeVDI7TkGTftFrLOcZlPdIQtHeW23ZaNTuni+kuzXWzm2/l5Bydck1z2PvIDFwGFDDhd7t7kYGkA8O0YTNM9t/42L61BHM/44e9WDvt4xzcZLf2QHUTGcBgJrs/Cb/nyWK6dMY1YwncFoMmu6OCtScQ15k12j1IZuA6wJk9cAQAsvtC3QvlNKcfpeuJ8zr7vnfW69Rri/1em2Wb3ab5WNBQfCG9SQx8Ew5tptlmILqAfq33bl3lGu2vZ0TJ0cyyyYa3WWrYzP9hvm2OmRSeDDbpr+oY13JtjpN9gJtORAzojLRIljSigyeazj5maUbRRpMm1rJkntN2rnylz/vma0++XneQ+F1yyOcCAClN37xlgtzpjckLTLXB6sKAzfe3uh9tbltsNnv2IyY43ItEEEUlxhUYTORZlpGrv886w1w7cHMKZcDx6/002P4Nvf5uucvnXmYLLGkNvrGrLA2u+6Jch50FVQZ6RmZ0u+qMnLc5tvbMImgzTb4By2sHV9bU1HtXnOxzsQpdcLCfpTjwOcsgra3Pg7U22QcXM8va4OIb7W/dHmMf3SmOTb3zXdORh8Dt5jikZ2X7vdmgJctBhuYDVBcM3Kvka/DesYe1y9Sm0xw0mIn0IUvCZAbwvWjGQ3LILK8yiu/NHcPxJoOQMIHhQkED2Z+1Btt8t2mO1k3QJ3Nwmy2CtLC2Ulbzo3rbd97WdezzPdlNJZpS7OqTr+mGAGvto+UuhoqHkrj3FyD5MWid77slunZttpvkrJ32tz0JZn531uEw05ouaDN4Jis+ZTvIzm3tM10rtlnPge/UaZPzVk+Wj1k2wDn9OZocArfrtGho/+Xa2e4zGtFnHYdN/jsidgnQdeNuqcEkm8hIlnlusjSDzhk9eJhfymoENs0cfZmcLxlgucngPEtfHH0vA8vkcVcjPVIPNr+HZAYuGkmkDKi00biY4KpPd/Y3+WBN9ud+Oty3wG2/2yRG87Guk7IAHM1nJi/8NNYu1ncVpwsb/s1Im3jz15+0uDvjaHIoz73M8pFCdDI6daFAAKg2r1/Pn6XWdZ4ML+0cuQsIDe7MNDsydoTaNVhXZz5k+F0A7TZSjonOx7XsatxoYPPsYwAYF+D/9/0h4FIsADhyXfqQAd4PMjHgzORO8GfAGlxbgi5OJHcD3EGMA5jOO93lwIO+0N4/67XvNOgiQzKyCli6WU5uK3Kb0YtM6wwm+sEU413S4K4zzKwjX0wyAw+4fgqczRNivtfaOsuRPUGaZ3aRYqa5HbxYw5zbutH7Y4bPZRtr04Q2xfaNnqyMHd/PRAriKN3gdjR+NGlw/bgD0p/2t+5M/C3jNkw3uUVfGH84KwiYx+4KUleIDkXN1txZV6BNox9h/+9swSWgsXY3uGa+bJUAk/dO0boVx4FUt9IePZhKluCitV2P7bwVU8rtmiYtMMkeCLSq22iabzbA9rvev8FNXc98cKdBbMcs/ytbgNEi+2V3Q5pkADAoR7NUpiOb/GfidF7LNZ9EABe/Yc1FgzC73U7zJuOB2OaRkZta1jqPA6zzybm7iNB5r/NJa627/9nWUTOa+58k/8gWbPY7xAc3X+ziRWuuv1vfyeCnz7QPP7qsNpsNwFKXhYBwvmp/6EK721cBBOlaqkmPQzmvrzFjrKwpyRIUfKdTI7TI2khA8yFLCjBZatyMqTJYNs+2In7t423y26o8iaw2m41NYt/P2hwwa6dJZqUwV8myfcXpQ3d0tAZ3F4fJDYNrVorc0R2MHS37aTAfMqJU0p5bndc+1vt8ydIKJPtsGTKbIH0r6IMrPvcRwPVgugmuAXDK8i4DZN9kjfb4hzl96GJCT6JZ0b+JjWTfl87qpGaZXOajKJ/Mqb/OUa25bssxx+w4w9G1x8Gp0dE45EOy2mw2+ELKc9bcLp5faF/uBXIhv8tdm3rtp8k1I3VR77vCNDPJtg7+py5MdJP2RMxdanMxADGoDbBTJPbtoKtTM2cPT6qxCD63y3bNEjmiNc/c/1EAd5rs1yZXOtbXsF/3exf9O9Xquqm7FgHZFKL3tUb7e7Z5dcTcrx1PpD7r9Mtlwk2tn1SIlh1Aufepif+eBICU3dpa6moNQUeTFU05mgGjhGhwOZeLAd1RMaP2ZnyzfazNa7I09/aXTWzYNTii7qpU6vw/RJwKYZ49uK251uCL2udGr5Px4y/q/J3PtjnG7M/uEDT7A3gedDeUeztaSz3XA+8g0CDbtzbxbxPs4GsGruVZwEUYXGty56LkmU0Truo1psi5LQUGcmKbY7/2s5m9PRmBSj/awED6r9j8vMZOdUxIdKTrEl2nRE1SdI5scGeNBT9EZtyyi+mz4jksFOC4cW6tbZzPuS1MkwG3ibavJWjzBEMgBFxcd8uoX/ufrq1ZLJy3U6Evtb810/60GwGasnw2mVWFmrDHZJq87yBrrX0wbZ23mvTv9hqnQLMOSnPNybIuy0D7FskuwPfDQrqthQkJCeNctgOkQ+Dan7sB/tnkULG+qzgGJlkW3u2PDSyF+G5m96TBv6OxHUz1rZ72uR25mgt2n1I/u4ljnabhjx2Rd8Q7016nUk1bPmkOex+5z2MTzOU24M6Fu5TnnqvL2rf5ZP9PrnPp/mNkF8E7eGnTDMVIWtRUYGtjT+ToWr5mM2AzcGfB1A+X+z7Nxjlgl966yuPP0MAZ82Vz7ltW3OnhdtnzLImANpeu6pAW/Tf7zW99d7vNZ1uoZF5UMLBtATj3s5rk5H7gJssf6/dos7XRPtq5sf1sB2z2sZzDdw7yJLquBjUL5HTF4LpXaeYTnZM3C5YcNsVdWjT4Lwbc5O6Q3mA5/2XbWZac8qyG241yXYJ0RH5X5YWiOGYZxqpv34jOwdqkw6Y+ayB7u1OiZzfJyfeB+y3p1Kmb4mZmGdBMapia9D9edxEfgSpEIz9roVfqY8b/5pk18zlsXg+BeWidLLX3JOTYf47chXUXIJw2mQ3rhnRTnW71cQGhS39dDMfHuleK5rdkOTk4h60AAJmTbuLfwLoy9OzmGDn235oDjv1tEyOHCvQdgfM5jQAUKVy8T8ZAuyUVs4zGOudN9mMIztO+tSlF9jsZAO+Sp9Bc+0UHV9bsjrhtstc6Dg33v2SbZ6aIAKMEGNwD9O8MP4vPTZYRMedwUNalwhcDqOXYmtuNbF1gd5rkgMvRdnQsvpbGAJcLGxSbVe4B+k+WxAb7zRrsnMde6dwnERw9RI4NbrJkuBxQuWOw0xqARish3ImW/RetAM5xTeZDRUJgmHKc/djuunCe+uTdEk8pTwGuxabXYAOuUwr2O88AAXB/yZKevMyYHGiaNfdLxuNsXZJzJLuppelGR8EvUp4a3GSf3QJc106twZ4MMFw8usHPwmJyOAhyvstzizkf25N9UP2+wX2x8iPAbTEJkYzB92dEws57f81gquzXrbHulKCzf0ZGdA6LvHhTbHkOcJN9cLvR3HkoEbLvhHDKlSyDIcwyJUDOabPcZtfW48VrLPJc4LbMGrtZMM34WjfkcSx5LgC7ztsdGFyjeeWTGIhjyqmAOxOX4FxcMNOVDM1DYwmw2GZakIlgOdkBeKycMrjJMo0yF91mHLPsBrbmfH86OXVwHT2jsaYdbc77GRbISf/Ap5RTB9d+1eyXc2PIkVkKc9I/7qnl1MFFALmrOeaXOyh6ET/sKeUlgbup9/15l99+evl/0KPQFzRMFXEAAAAASUVORK5CYII='
function clearSmoke(){
 GasLibrary.stop()
 cancelAnimationFrame(flight)
 const canvas=q('#cloud')
 canvas.classList.remove('over')
 canvas.getContext('2d')?.clearRect(0,0,960,540)
}
// Positions are normalized to the CG on the sound cue, before the reaction cut.


data.smoke??=62
data.mode??='default'
const splitClips={"7": {"file": "leak_1.wav", "len": 0.9590022675736961, "cdf": [0.0, 0.00402, 0.018358, 0.046662, 0.074356, 0.101201, 0.127304, 0.155346, 0.182686, 0.208312, 0.233341, 0.258844, 0.286729, 0.314003, 0.342017, 0.367323, 0.393587, 0.420766, 0.447334, 0.472513, 0.497294, 0.522363, 0.549735, 0.574976, 0.601055, 0.625911, 0.652024, 0.676933, 0.702174, 0.726863, 0.752508, 0.778545, 0.803166, 0.828406, 0.85313, 0.877162, 0.900197, 0.923318, 0.948772, 0.974189, 0.995766, 0.999666, 0.999977, 0.999999, 1.0, 1.0, 1.0, 1.0]}, "8": {"file": "leak_2.wav", "len": 0.8490022675736961, "cdf": [0.0, 0.011163, 0.042915, 0.067676, 0.098654, 0.126193, 0.156772, 0.188229, 0.220394, 0.251414, 0.28243, 0.314223, 0.346471, 0.377291, 0.408104, 0.438534, 0.470658, 0.501746, 0.532435, 0.561881, 0.592117, 0.624255, 0.655963, 0.686577, 0.717688, 0.749918, 0.781568, 0.811642, 0.842902, 0.875581, 0.905105, 0.935126, 0.965842, 0.99298, 0.999066, 0.999771, 0.99994, 0.99997, 0.99997, 0.999983, 1.0, 1.0]}, "9": {"file": "leak_3.wav", "len": 2.0350113378684807, "cdf": [0.0, 0.005378, 0.020224, 0.03247, 0.047585, 0.061675, 0.077599, 0.092887, 0.107907, 0.12272, 0.138748, 0.154146, 0.169087, 0.185844, 0.200159, 0.215169, 0.231097, 0.246175, 0.260954, 0.275673, 0.291654, 0.306076, 0.320533, 0.33457, 0.35032, 0.364629, 0.379467, 0.393617, 0.409009, 0.423134, 0.437893, 0.452358, 0.467412, 0.481906, 0.496001, 0.51082, 0.525682, 0.540331, 0.553886, 0.569009, 0.583083, 0.596927, 0.609703, 0.623892, 0.636378, 0.649217, 0.660897, 0.672487, 0.685199, 0.69627, 0.707938, 0.718934, 0.730409, 0.742042, 0.75313, 0.763725, 0.77415, 0.784335, 0.794856, 0.804274, 0.813834, 0.822657, 0.832855, 0.841637, 0.850194, 0.859177, 0.867123, 0.874732, 0.883208, 0.890874, 0.898704, 0.905476, 0.912562, 0.919445, 0.92605, 0.932592, 0.938572, 0.944534, 0.950648, 0.956232, 0.961952, 0.966871, 0.972, 0.976533, 0.981423, 0.986427, 0.990543, 0.995082, 0.999141, 0.999832, 0.99999, 0.999992, 0.999993, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]}}


function resetGas(){clearSmoke()}
let plume;
function burst(i,preview=false){
 resetGas();const tiles=mistTiles
 const shot=GasLibrary.start(data,i,preview,splitClips)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(!data.smoke)return
 const {kind,x,y,dx,dy,span}=preview?{kind:'front',x:.5,y:.52,dx:0,dy:-55,span:420}:plume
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
 if(kind!=='vent' && !indoorHaze && elapsed>0 && elapsed<5.4 && tiles.length===4 && data.smoke){
  const fade=Math.min(1,elapsed/.85)*(1-Math.max(0,(elapsed-1.65)/3.75))**1.6
  const strength=data.smoke/100*fade
  c.save()
  c.globalAlpha=strength*.19
  c.fillStyle=smokeTint()||('#a99316');c.fillRect(0,0,960,540)
  for(let k=0;k<9;k++){
   const dx=(k%3)*410+70+65*Math.sin(k*7+elapsed*.42)
   const dy=Math.floor(k/3)*260+60-16*elapsed+34*Math.cos(k+elapsed*.51)
   c.save();c.translate(dx,dy)
   c.rotate(k*1.91+elapsed*(k%2?.06:-.08))
   c.globalAlpha=strength*.32
   c.drawImage(tiles[k%4],-410,-380,820,760)
   c.restore()
  }
  c.restore()
 }
 // A floor layer covers the gaps between the long sound's pulses.
 if(len>=3.5 && tiles.length===4){
  const lift=1-Math.exp(-Math.max(0,age)*1.45)
  c.save()
  c.globalAlpha=data.smoke/100*.49*lift*Math.max(0,1-Math.max(0,elapsed)/2.6)
  for(let k=0;k<4;k++){
   const left=x*960-425+134*k+age*dx*.12
   const top=y*540-100-110*lift+26*Math.sin(age+k)
   c.drawImage(tiles[k],left,top,448,428)
  }
  c.restore()
 }
 for(let p of clouds){
 let u=age-p.birth;if(u<0||u>p.life)continue
 const a=u/p.life
 const dist=1-Math.exp(-u*(rising?1.04:front?2.25:3.6))
 let X=x*960+dx*dist*(kind==='vent'?1:p.v)+Math.sin(p.spin+u)*u*14
 let Y=y*540+dy*dist*(kind==='vent'?1:p.v)+Math.cos(p.spin+u)*u*9
 let r
 if(rising){
  // Stagger a broad bank along the bottom edge, below the dialogue box.
  X+=p.spread*span*(1+.32*dist)
  Y-=u*20
  r=(.75*p.size+20)*(.68+dist*1.18+a*.4)
 }else if(front){
  X+=dist*p.spread*span
  Y+=dist*Math.sin(p.spin)*span*.18-u*24
  r=p.size*(.18+dist*1.52+a)
 }else{
  X+=dist*p.spread*64
  Y+=dist*p.spread*112-u*24
  r=p.size*(.18+dist*.91+a)*(1-.77*dist)
 }
 const tile=tiles[p.shade]
 if(!tile)continue
 c.save()
 c.translate(X,Y);c.rotate(p.spin+p.turn*u)
 c.scale(p.shade%2?-1:1,1)
 c.globalAlpha=data.smoke/100*(rising ? .54 : .82)*Math.min(1,u*(rising?2.5:10))*(1-a)**1.38
 let width=r*(2.18+.15*Math.cos(u*2+p.spin)),height=width*tile.height/tile.width
 c.drawImage(tile,-width/2,-height/2,width,height)
 c.globalAlpha*=.65;c.rotate(p.spin+u*.28);c.drawImage(tiles[(p.shade+1)%4],width*.08,-height*.46,width*.48,height*.46);c.restore()}
 if(age<len+5.5)flight=requestAnimationFrame(tick);else canvas.classList.remove('over')
 }
 flight=requestAnimationFrame(tick)
}

let indoorHaze=false
const veil=document.createElement('canvas')
veil.width=960;veil.height=540
veil.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0'
q('#cloud').before(veil)
function showHaze(active,build=false){
 indoorHaze=!!active
 const opacity=active?Math.min(.88,data.smoke*.009):0
 if(veil.style.opacity===String(opacity))return
 veil.style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':build?'opacity 1.65s ease-in':'opacity .25s'
 veil.style.opacity=opacity
}
function paintVeil(){
 const c=veil.getContext('2d')
 c.clearRect(0,0,960,540);c.globalAlpha=1;c.fillStyle=smokeTint()?smokeTint()+'73':'rgba(163,140,12,.45)';c.fillRect(0,0,960,540)
 c.globalAlpha=.65
 for(let k=0;k<12;k++){
  c.save();c.translate(k%4*315,Math.floor(k/4)*260+60*Math.sin(k*5))
  c.rotate(k*2.4);c.drawImage(mistTiles[k%4],-365,-325,730,650);c.restore()
 }
}
mistSource.addEventListener('load',paintVeil)
