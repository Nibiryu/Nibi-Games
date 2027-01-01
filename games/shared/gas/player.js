window.GasLibrary=(()=>{
 const root=new URL('.',document.currentScript.src),packs=window.gasCatalog
 const options=Object.entries(packs).sort((a,b)=>a[1].priority-b[1].priority).map(([id,p])=>[id,p.label])
 const pack=id=>Object.hasOwn(packs,id)?packs[id]:packs.default
 const random=id=>1+Math.floor(Math.random()*pack(id).clips.length)
 let active
 function stop(){if(active){active.pause();active=null}}
 function start(data,i,preview,extra,variantSrc){
  stop()
  const id=data.mode,p=pack(id)
  // Keep scene identifiers independent of the file order used in auditions.
  const n=preview?i:(p.order?.[i-1]??i)
  let clip=p.clips[(n-1)%p.clips.length]
  let src=new URL(clip.file,root).href
  if(!preview&&i>6){
   if(id==='deep'&&extra?.[i]){
    clip=extra[i];src='game/audio/filnea/'+clip.file
   }else if(id==='cute')clip=p.clips[4]
   else clip=[...p.clips].sort((a,b)=>a.len-b.len)[(i-7)%p.clips.length]
   if(clip.file.includes('/'))src=new URL(clip.file,root).href
  }
  const vol=id==='off'?0:(data.vol??45)/100
  const gain=id==='deep'?[1,1,1,1,.9174,.91][n-1]??1:1
  const variant=!preview&&variantSrc
  const audio=vol>0?new Audio(variant||src):null
  let tail=null,failed=false
  if(audio){
   active=audio;audio.volume=Math.min(1,vol*gain)
   audio.play().catch(()=>{
    if(!variant||active!==audio){failed=true;return}
    audio.src=src
    audio.play().catch(()=>{failed=true})
   })
  }
  const init=performance.now()
  function age(now){
   if(!audio||failed||audio.error)return (now-init)/1000
   if(!audio.ended)return audio.currentTime
   tail??=now
   return clip.len+(now-tail)/1000
  }
  return {...clip,age}
 }
 return {options,random,start,stop}
})()
