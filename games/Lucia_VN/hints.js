NibiHints.register(()=>({
 name:'ルシア',caption:'診断レポート',color:'#dfbdff',portrait:'Lucia_art_01/lucia_F01.png',
 items:[
 [1,'END 01','私が失敗したら『一緒にやろう』って誘ってください。……あ、無理なお願いには、ちゃんと嫌だって言ってくださいね。','失敗を一緒に乗り越え、二人で暮らす日常を大切に。最後に特別なお願いをされても、全面的に任せない。','二人で暮らす中で、ルシアは自分の願いを言葉にした。'],
 [2,'END 02','今度は『ルシアはどうしたい？』って、私に決めさせてみてください。私からお願いしたときも……できれば、うなずいてほしいです。','信頼を築きながら彼女の判断に任せる。最後に特別なお願いがあれば受け入れる。','判断を委ねたことで、彼女が自分で未来を選んだ。'],
 [3,'END 03','次回は、私が何かするたびに改善点だけをお伝えください。……雑談ですか？　ええ、それも省略で。','効率や管理を優先し、気持ちに踏み込まない返答を重ねる。','効率を求め続けた結果、彼女は役割に忠実な答えを返した。']],
 rule:'16回の応答から判定。信頼60・親密80・共感50・自律58以上で追加の問いへ。管理寄り９回以上かつ共感30未満で03。',
 initial:()=>[],opts:s=>book[s.length].slice(2,5).map(x=>x.split('|')[0]),
 display:s=>[[0,2,1],[1,0,2],[2,1,0]][s.length%3],next:(s,k)=>s.concat(k),
 end:s=>s.length<16||s.length===16&&score(s).extra?null:score(s).end+1,
 order(s,id){
  if(s.length===16)return id===2?[0]:[1]
  // The third response minimizes S. For 01 maximize S, for 02 discard dominated responses.
  if(id===3)return [2]
  if(id===1)return [Number(rows[s.length][1][1][2]>rows[s.length][0][1][2])]
  return [1,0]
 },
 blocked(s,id){
  if(id!==2||s.length>=16)return false
  const a=score(s)
  return a.A+rows.slice(s.length,16).reduce((sum,r)=>sum+r[1][1][3],0)<58
 },
 review(s){
  const a=score(s),cap=[30,40,0,0].map((v,j)=>rows.slice(0,16).reduce((n,r)=>n+Math.max(...r.map(x=>x[1][j])),v))
  const labels=['信頼','親密','共感','自律']
  return [{title:'第四章の終わり　／　'+(a.extra?'特別なお願いへ':'追加の問いなし'),
   rows:[a.T,a.L,a.S,a.A].map((v,j)=>[labels[j],v,cap[j],[60,80,50,58][j]])},
   {title:'結末の判定　／　'+(a.extra?(a.end===1?'お願いを受け入れた':'お願いを断った'):a.end===2?'役割を優先':'日常を選んだ'),
    rows:[['管理寄り',a.n,16,9],['共感',a.S,cap[2],30]]}]
 }
}))
