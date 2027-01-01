// Display slot -> original choice index. Saves always use the original order.
function nerevasChoiceOrder(key,count){
 const slots={
  C01:'120',C02:'021',C03:'201',C04:'012',C05:'210',C06:'102',C07:'201',C08:'120',C09:'012',
  L10:'102',L11:'210',L12:'021',L13:'201',
  B10:'210',B11:'102',B12:'021',B13:'120'
 }
 const indices=Array.from({length:count},(_,i)=>i)
 if(slots[key]&&count>=3)indices.splice(0,3,...Array.from(slots[key],Number))
 return indices
}
NibiHints.register(()=>{
 const axis={LOVE1:'D',LOVE2:'M',LOVE3:'F',BAD1:'D',BAD2:'F',BAD3:'M'}
 const list=s=>S.events(s).find(e=>e.type==='choice').options
 return {name:'ネレヴァス',caption:'儀の記録',color:'#a1e3ce',portrait:'Sprites/Nerevas_F01.png',
 items:[
 ['LOVE1','LOVE 1','まずは私の話を聞いてくれるかい？　打ち解けた頃に『今日のお勤めは僕も一緒に』と誘ってくれたら、心強いな。','信頼を得て、神の責務を一緒に担う。','神としての務めを理解し、傍で支える関係を選んだ。'],
 ['LOVE2','LOVE 2','私が秘密を打ち明けても、どうか最後まで聞いておくれ。それから、あの沼へ一緒に帰ろうと誘ってほしい。','彼の素顔に寄り添い、沼に帰りたいという願いを大切にする。','本来の姿に戻れる場所が、二人の居場所になった。'],
 ['LOVE3','LOVE 3','私が言いよどんだら、待っていてくれるかい？　そのうえで、君自身が私のどこを好きか、聞かせてほしいんだ。','信頼を積み、神という肩書を離れて彼自身を認める。','あなたの肯定が彼にとってかけがえのないものになった。'],
 ['BAD1','BAD 1','私が内緒話を始めたら、つれなく遮ってごらん。その後も、村のために働くのが神の務めだと、私に言い聞かせてほしい。','序盤に信頼を損ねた後も、水神の務めを優先する。','心の距離が残り、彼は水神の役割に戻った。'],
 ['BAD2','BAD 2','初めのうちは私を冷たくあしらってみてくれ。十日目からは一転して、私のすることを何でも褒めてみるんだ。','信頼が低いまま、後半は彼自身を認める言葉を選ぶ。','信頼が育たず、認められたい願いが一方的な執着に変わった。'],
 ['BAD3','BAD 3','しばらくは私と親しくなるのを避けておくれ。十日目からは、もう沼へ帰っていいと背中を押してくれるかい？','序盤は彼を遠ざけ、後半は元の沼への回帰を後押しする。','絆を結べないまま、彼の回帰を後押しした。']],
 rule:'10日目の朝に信頼９以上でLOVE、未満でBADに確定。序盤の最多系統だけ１点を引き継ぎ、以降は責務・回帰・承認の最多点で判定。同点は直近の系統を優先。',
 display:s=>nerevasChoiceOrder(S.scene(s),list(s).length),
 initial:S.initial,opts:s=>list(s).map(o=>o.label),
 next(s,k){const a={...s,recent:s.recent.slice()};S.choose(a,list(s)[k]);S.advance(a);return a},
 end:s=>s.day===14?S.scene(s):null,
 blocked:(s,id)=>s.branch&&s.branch!==id[0],
 key:s=>[s.day,s.trust,s.D,s.M,s.F,s.recent.join(''),s.branch],
 order(s,id,keys){const rank=o=>Number(o.axis===axis[id])*3+o.trust*(id[0]==='L'?1:-1);return keys.sort((a,b)=>rank(list(s)[b])-rank(list(s)[a]))},
 review(s,p,id){
  const carry=NibiHints.walk(p.slice(0,9)),late=NibiHints.walk(p.slice(0,12))
  return [{title:'十日目の朝　／　'+(s.branch==='L'?'LOVE':'BAD')+'確定',rows:[['信頼',s.trust,18,9]]},
   {title:'系統の判定',legend:['十日目の引き継ぎ','十〜十二日目','十三日目の決断'],
   rows:['D','M','F'].map((k,i)=>[['責務','回帰','承認'][i],[carry[k],late[k]-carry[k],s[k]-late[k]],7,null,axis[id]===k?'結末を決定':''])}]
 }}
})
