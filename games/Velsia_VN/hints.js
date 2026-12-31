NibiHints.register(()=>{
 const table=[]
 story([2,2,0,0,2,0,0,0,0,0,0,0,0],table)
 const next=(s,k)=>{
  const a={...s,i:s.i+1},v=table[s.i][k][1]
  for(const [,key,n] of v.matchAll(/([A-Z])(-?\d+)/g))if(key in a)a[key]+=Number(n)
  if(v.includes('A-'))a.bad++
  if(a.i===10&&a.A<12)a.i++
  if(a.i===12&&a.bad>=4&&a.A<7)a.i++
  return a
 }
 return {name:'ヴェルシア',caption:'彼女からの手紙',color:'#ffd28c',portrait:'assets/exp/velsia_exp_02_smile.png',
 items:[
 [1,'END 01','今度はもう少し私を頼ってごらんなさい。怖いときは素直に『そばで守って』って。遠慮はいらないわ。','彼女に助けを求め、そばで守ってほしいと伝える。','守ってほしいという願いが、彼女に居場所を決める理由を与えた。'],
 [2,'END 02','私が粗相をしたら、慌てずに『そのままでいいよ』って笑ってくださる？　何度でも、よ。','彼女に身を委ね、失敗も癖もそのまま受け止める。','あなたの寛容さを、彼女はすべてを許す約束として受け取った。'],
 [3,'END 03','次はあなたが私をエスコートしてね。行き先もあなたが決めて。……星の見えるところなんて素敵ね。','自分でできることを引き受け、二人の時間をロマンチックに演出する。','自分から彼女を誘い、二人で過ごす特別な夜を望んだ。'],
 [4,'END 04','今度はあなたの得意なことで私を驚かせてみて。贈り物に迷ったら、私の宝物をよく見てごらんなさい。','対等に振る舞い、贈り物や彼女が大切にしてきた物に心を寄せる。','あなたの気遣いが、不器用な贈り物に結びついた。'],
 [5,'END 05','そんなに私を怒らせてみたいの？　なら、もてなすたびに嫌味のひとつも返してごらんなさい。謝ってはだめよ。','何度も礼を欠き、その後も関係を修復しない。','度重なる無礼で、客人としての信頼を失った。']],
 rule:'無礼が４回以上かつ好感度７未満で05。ほかは自立６未満なら庇護と受容（同点は01）、６以上ならロマンと贈り物（同点は03）で決まります。',
 initial:()=>({i:0,A:0,R:0,P:0,T:0,D:0,S:0,bad:0}),opts:s=>table[s.i].map(r=>r[0]),next,
 end:s=>s.i===table.length?(s.bad>=4&&s.A<7?5:s.R<6?s.P>=s.T?1:2:s.D>=s.S?3:4):null,
 key:s=>[s.i,s.A,s.R,s.P-s.T,s.D-s.S,s.bad],
 blocked:(s,id)=>id===5&&(s.bad+table.slice(s.i).filter(r=>r.some(x=>x[1].includes('A-'))).length<4),
 order(s,id,keys){
  const rank=a=>[0,a.P-a.T-a.R,a.T-a.P-a.R,a.R+a.D-a.S,a.R+a.S-a.D,a.bad*6-a.A][id]
  return keys.sort((a,b)=>rank(next(s,b))-rank(next(s,a)))
 },
 review(s,p,id){
  const early=NibiHints.walk(p.slice(0,10))
  const limit=k=>table.reduce((sum,r)=>sum+Math.max(0,...r.map(x=>Number(x[1].match(new RegExp(k+'(-?[0-9]+)'))?.[1]||0))),0)
  const groups=[
   {title:'二日目の夜　／　'+(early.A>=12?'彼女からのお願いあり':'お願いなし'),rows:[['好感度',early.A,limit('A'),12]]},
   {title:'最後のデート前　／　'+(id===5?'招待はここまで':'デートへ'),rows:[['好感度',s.A,limit('A'),7],['無礼',s.bad,table.filter(r=>r.some(x=>x[1].includes('A-'))).length,4]]}]
  if(id!==5){
   const pair=s.R<6?['P','T']:['D','S'],names={P:'庇護',T:'受容',D:'ロマン',S:'贈り物'}
   const max=Math.max(...pair.map(limit))
   groups.push({title:'デート後　／　'+(s.R<6?'彼女に身を委ねる':'対等な関係'),rows:[['自立',s.R,limit('R'),6],...pair.map(k=>[names[k],s[k],max,null,k===' PTDS'[id]?'結末を決定':''])]})
  }
  return groups
 }}
})
