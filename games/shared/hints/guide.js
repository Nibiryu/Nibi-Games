// Shared route hints. A guide is session-only. Never persist simulated choices.
window.NibiHints=(()=>{
 let factory,model,target=null,refresh,fromChoice=false
 const get=()=>model??=factory(), memo=new Map()
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const unlocked=()=>get().items.some(([id])=>data.clear[id])
 function walk(path){
  const m=get()
  let s=m.initial()
  for(const k of path){
   if(m.end(s)||!Number.isInteger(k)||m.opts(s)[k]==null)return null
   s=m.next(s,k)
  }
  return s
 }
 function solve(s,id){
  const m=get(),end=m.end(s)
  if(end)return end===id?[]:null
  if(m.blocked?.(s,id))return null
  const key=id+'|'+(m.key?.(s)??JSON.stringify(s))
  if(memo.has(key))return memo.get(key)
  const keys=m.opts(s).map((_,i)=>i)
  let result=null
  for(const k of m.order?.(s,id,keys)??keys){
   const rest=solve(m.next(s,k),id)
   if(rest){result=[k,...rest];break}
  }
  if(memo.size>48000)memo.clear()
  memo.set(key,result)
  return result
 }
 function plan(id,path=[]){
  const s=walk(path)
  return s&&solve(s,id)
 }
 function choices(history,opts,order=opts.map((_,k)=>k)){
  const make=()=>{
   const active=unlocked()&&!replaying
   const id=active&&target,p=history.slice(),route=id&&plan(id,p)
   let head='',warn=''
   if(active){
    if(id&&!route)warn='この先からは到達できません。戻るか、以前のセーブをロードしてください。'
    head='<div class="nhNav">'+(warn?'<b>'+warn+'</b>':'')+btn(id?get().items.find(x=>x[0]===id)[1]+'　◆ おすすめ　◇ 到達可　／　変更・解除':'攻略ヒント','NibiHints.menu()')+'</div>'
   }
   return head+order.map((k,j)=>{
    const mark=!route?'':k===route[0]?'<strong style="color:#ffda76">◆ </strong>':plan(id,p.concat(k))?'◇ ':''
    return btn(mark+esc(opts[k]),'choose('+j+')')
   }).join('')
  }
  refresh=make
  return make()
 }
 const link=(text,call)=>btn(text,'NibiHints.'+call)
 function panel(title,body,extra=''){
  document.querySelector('aside').innerHTML='<div id="nhPanel" style="--nh:'+get().color+'"><h2>'+esc(title)+'</h2><div class="nhBody">'+body+'</div><div class="nhLinks">'+extra+link(fromChoice?'選択に戻る':'閉じる','close()')+'</div></div>'
 }
 function close(){
  closeBox()
  const el=document.querySelector('#ui section.options')
  if(el&&refresh)el.innerHTML=refresh()
  fromChoice=false
 }
 function menu(){
  if(!unlocked())return
  fromChoice=true
  panel('攻略ヒント', '<p>見たい結末を選んでください。第３段階でガイドを開始できます。</p>'+get().items.map(([id,label],i)=>link(label+(data.clear[id]?'　読了':'　未到達'),'show('+i+',1)')).join(''),off())
 }
 const off=()=>target?link('ガイド解除','set(-1)'):''
 function chart(groups){
  const palette=['#7bdacc','#ffca82','#c0adff','#ffa1bc']
  return '<div class="nhChart">'+groups.map(({title,rows,legend},phase)=>{
   const color=palette[phase%palette.length]
   return '<h3 style="color:'+color+'">'+esc(title)+(legend?legend.map((t,i)=>'<span style="color:'+palette[i]+'">　■ '+esc(t)+'</span>').join(''):'')+'</h3>'+rows.map(([label,values,max,threshold,result])=>{
    const parts=Array.isArray(values)?values:[values],total=parts.reduce((a,b)=>a+b,0)
    max=Math.max(max,Math.abs(total),1)
    const min=total<0?-max:0,at=n=>100*(n-min)/(max-min)+'%'
    const marker=(v,cls)=>'<i class="'+cls+'" style="left:'+at(v)+'"></i>'
    let start=Math.min(0,total)
    const bars=parts.map((v,j)=>{
     const left=at(start),width=100*Math.abs(v)/(max-min)+'%'
     start+=Math.abs(v)
     return '<b style="left:'+left+';width:'+width+';background:'+(Array.isArray(values)?palette[j]:color)+'"></b>'
    }).join('')
    const status=result||(total<0?'マイナス':threshold!=null?(total>=threshold?'基準以上':'基準未満'):total===0?'なし':'')
    return '<div class="nhMetric"><span>'+esc(label)+'</span><span class="nhTrack" role="img" aria-label="'+esc(label+' '+total+(threshold==null?'':'、基準 '+threshold))+'">'+bars+(min?marker(0,'origin'):'')+(threshold==null?'':marker(threshold,'gate'))+'</span><span>'+esc(status)+'</span></div>'
   }).join('')
  }).join('')+'<small>白い縦線は判定基準。棒の色は選択が反映された時期を示します。</small></div>'
 }
 function show(i,level){
  if(!unlocked())return
  const m=get(),[id,label,line,tip,note]=m.items[i]
  let body='',extra=fromChoice?link('一覧','menu()'):btn('回想一覧','gallery()')
  if(level===0&&data.clear[id]){
   const p=data.replayPaths?.[id],s=Array.isArray(p)&&walk(p)
   const record=s&&m.end(s)===id?m.review(s,p,id):null
   body='<p>'+esc(note)+'</p>'+(record?(Array.isArray(record)?chart(record):'<p>'+esc(record)+'</p>'):'<p>この結末の選択履歴が残っていないため、詳しい記録を表示できません。</p>')
   extra+=link('ヒントを見る','show('+i+',1)')
  }else if(level===1){
   body='<div class="nhQuote"><img src="'+m.portrait+'" alt=""><p>'+m.name+'<br>「'+esc(line)+'」</p></div>'
   extra+=link('② 選び方を見る','show('+i+',2)')
  }else if(level===2){
   body='<p>'+esc(tip)+'</p><p>'+esc(m.rule)+'</p><small>この先はネタバレを含みます。具体的な選択肢と順番を表示しますか？</small>'
   extra+=link('③ 攻略手順を表示する','show('+i+',3)')
  }else{
   let s=m.initial()
   const rest=fromChoice?plan(id,path):null
   if(rest)s=walk(path)
   body='<small>'+(rest?'現在の選択から':fromChoice?'ここからは到達できません。最初からの手順':'はじめからの手順')+' ／ ◆ おすすめ　◇ 他の到達可能な選択　（案内はページの再読み込みで解除）</small><ol start="'+(rest?path.length+1:1)+'">'+(rest||plan(id)).map(k=>{
    const a=m.opts(s),j=m.display?.(s).indexOf(k)??k
    s=m.next(s,k)
    return '<li>'+(j+1)+'番　'+esc(a[k])+'</li>'
   }).join('')+'</ol>'
   extra+=link('この結末へ案内','set('+i+')')
  }
  panel(label+'　'+(level===0?m.caption:['','① ひとこと','② 分岐の傾向','③ 攻略手順'][level]),body,extra+off())
 }
 function row(id,open,title,count){
  fromChoice=false
  if(!count||!id)return '<span>'+(open?title:'未到達')+'</span>'
  const i=get().items.findIndex(x=>x[0]===id)
  return open?link(esc(title)+'　› 記録','show('+i+',0)'):'<span>'+get().items[i][1]+'　未到達</span>'+link('ヒントを見る','show('+i+',1)')+'<span></span>'
 }
 return {register:f=>factory=f,choices,row,plan,walk,menu,show,close,get,
 set(i){target=get().items[i]?.[0]??null;close()},
 reviewButton(id){fromChoice=false;return unlocked()&&data.clear[id]?link(get().caption,'show('+get().items.findIndex(x=>x[0]===id)+',0)'):''}}
})()

