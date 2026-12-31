NibiHints.register(()=>{
 const names={D:'彼女の庇護を求める',A:'彼女の流儀を受け入れる',I:'自分の力で帰る'}
 const top=s=>Object.keys(names).filter(k=>s[k]===Math.max(s.D,s.A,s.I))
 const list=s=>tale.story[s.i]?.choices??top(s).map(route=>({route,label:names[route],affection:0}))
 return {name:'フィルネア',caption:'調査手記',color:'#a9e8ff',portrait:'Filnea_Sprites/Filnea_F01.png',
 items:[
 ['D+','LOVE 1','寒かったら『くっついていい？』って甘えてみてよ。助けてもらってうれしかったら、それもちゃんと口に出してね。','彼女の庇護を求め、助けてもらうたびに親しみを伝える。','信頼して身を預けた。彼女には、もう離す理由がない。'],
 ['A+','LOVE 2','私が遊ぼうって言ったら、今度はあんたも乗ってきてよ。楽しかったらさ、あんたからも誘ってくれる？','彼女の流儀を受け止めつつ、好意も積極的に示す。','互いの好意と受容が、二人だけの習慣になった。'],
 ['I+','LOVE 3','自分で帰れるってとこ、私に見せてよ。……で、帰ったらまた会いに来るって、何度でも言って。','自分で帰る道を探しながら、また会いたい気持ちを伝える。','帰る意志と親愛の両方が、再会の約束につながった。'],
 ['D-','BAD 1','困るたびに私を呼んでみたら？　助けてもらって当然って顔でさ。たまには文句までつけちゃったりして。','冷たい態度を織り交ぜつつ、生き延びる手段は彼女に頼る。','頼り続けた一方で、対等な関係を築けなかった。'],
 ['A-','BAD 2','私の遊びには付き合ってよ。でも、私がまじめな話をしだしたら、適当にあしらってみて。……できる？','彼女の遊びに付き合っても、心の距離は縮めない。','遊び相手としての関係がそのまま定着した。'],
 ['I-','BAD 3','じゃあ今度は、手を貸そうかって聞かれても『一人で帰れる』って突っぱねてみなよ。ちょっと意地悪なくらいにね。','好意を示さず、自力での帰還を優先し続ける。','助けを求める絆が育たないまま、独りでの帰還を選んだ。']],
 rule:'好感度'+tale.threshold+'以上でLOVE。依存・受容・自立の最多票で分岐し、同票なら最後に選びます。',
 initial:()=>({i:0,D:0,A:0,I:0,love:0}),opts:s=>list(s).map(c=>c.label),
 next(s,k){const c=list(s)[k],a={...s,i:s.i+1,love:s.love+c.affection};if(c.route)a[c.route]++;return a},
 end:s=>s.i>=tale.story.length&&top(s).length===1?top(s)[0]+(s.love>=tale.threshold?'+':'-'):null,
 blocked:(s,id)=>s[id[0]]+tale.story.length-s.i<Math.max(s.D,s.A,s.I),
 order(s,id,keys){const rank=c=>Number(c.route===id[0])*3+c.affection*(id[1]==='+'?1:-1);return keys.sort((a,b)=>rank(list(s)[b])-rank(list(s)[a]))},
 review(s,p,id){
  const tie=s.i>tale.story.length,before=tie?NibiHints.walk(p.slice(0,-1)):s
  const cap=tale.story.reduce((n,c)=>n+Math.max(...c.choices.map(x=>x.affection)),0)
  return [{title:'道中の好感度　／　'+(s.love>=tale.threshold?'LOVE':'BAD'),rows:[['好感度',s.love,cap,tale.threshold]]},
   {title:'系統の判定',legend:tie?['道中の投票','同点時の決選']:['道中の投票'],rows:['D','A','I'].map((k,i)=>[['依存','受容','自立'][i],[before[k],s[k]-before[k]],tale.story.length,null,id[0]===k?(tie?'決選で確定':'最多票'):''])}]
 }}
})
