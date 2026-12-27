const frames=["","assets/exp/velsia_exp_01_neutral.png","assets/exp/velsia_exp_02_smile.png","assets/exp/velsia_exp_03_joy.png","assets/exp/velsia_exp_04_proud.png","assets/exp/velsia_exp_05_superior.png","assets/exp/velsia_exp_06_curious.png","assets/exp/velsia_exp_07_teasing.png","assets/exp/velsia_exp_08_content.png","assets/exp/velsia_exp_09_displeased.png","assets/exp/velsia_exp_10_angry.png","assets/exp/velsia_exp_11_confused.png","assets/exp/velsia_exp_12_surprised.png","assets/exp/velsia_exp_13_shy.png","assets/exp/velsia_exp_14_loving.png","assets/exp/velsia_exp_15_embarrassed.png","assets/exp/velsia_exp_16_flustered.png","assets/exp/velsia_exp_17_composed.png","assets/exp/velsia_exp_18_relieved.png","assets/exp/velsia_exp_19_lonely.png","assets/exp/velsia_exp_20_sleepy.png","assets/exp/velsia_exp_21_predatory.png","assets/exp/velsia_exp_22_cold_smile.png","assets/exp/velsia_base_talk_small.png","assets/exp/velsia_base_talk_open.png","assets/exp/velsia_base_blink.png","assets/exp/velsia_base_listen.png"]
const seqFace={base:1,warm:2,proud:4,rest:8,shy:13,cold:21}
const expressions=[
 [/正直ね|いい匂い|どこを見て|二度目は惜し|おなら、出そう|もう一発/,7],[/名前も呼んで|朝までしか|このままでも/,13],[/亡くなった|二人ぶんのお茶|言葉を選ぶ/,19],[/ここへ戻って|私の隣に|触れ|膝で眠れ/,14],
 [/あと五年/,20],[/分よ。今の|いま私/,17],[/声を|好きよ|同じだわ|あなたも来て/,14],[/笑わないで|寝癖の件/,15],[/そ、そう|慌てないで/,16],[/五年|今、そこ|それ、私|あら。人間/,12],[/ありが|どういたしまして|よくぞ/,3],[/私だけが|帰れるわ|残り|寂し|私が使って/,19],[/やめ|強いかしら|家主が|言葉の選び/,9],[/そんな|買い物|どんな感じ/,6],[/……分|いつでも。|まさか/,11],[/ずいぶん威勢|森を歩く/,5],[/ここでは骨|値をつける/,10],[/そこまで|言ったわね|あなたごと|跳ぶこと/,7],[/息が合|そうね。|よかった/,18],[/今夜は分け/,22],[/餌|その木/,21],[/見る目|覚えてる/,13]]
function setup(book){
 let f=0,art='',prev=''
 for(const r of book){
 let t=r.text||'',h=r.title||''
 if(h.startsWith('二日目')&&prev.startsWith('一日目'))r.dawn=2
 if(h.startsWith('三日目')&&prev.startsWith('二日目'))r.dawn=3
 if(h!==prev){art='';f=0;prev=h}
 if(art==='E04_fire_B'&&r.who==='私')art='';if(r.who==='ヴェルシア')f=expressions.find(([re])=>re.test(t))?.[1]||seqFace[r.face]||1
 if(t.includes('その薪、朝まで'))art='E04_fire_A'
 if(t.includes('火の前で彼女'))r.puff=4
 if(art==='E04_fire_A'&&t.includes('あら。人間'))art='E04_fire_B'
 if(t.includes('彼女は笑いながら、上の留め金'))art='E13_latch_A'
 if(t.includes('小さく、ぷす'))r.puff=1
 if(art&&t.includes('息が合い'))art='E13_latch_B'
 if(t.includes('暖炉の炭')||r.opts&&art==='E04_fire_B')art=''
 if(r.edArt)art=r.edArt
 if(t.includes('小さいほうはあなた'))art='END2_window_A'
 if(t.includes('ぷう、と聞き'))r.puff=5
 if(t.includes('竜のままの'))art='END2_window_B'
 if(t.includes('あの星、あと少し'))art='END3_stars_A'
 if(t.includes('息を吸った拍子'))r.puff=3
 if(t.includes('頬まで真っ赤'))art='END3_stars_B'
 if(t.includes('胸を張り直し'))r.puff=2
 if(t.includes('風向きまで'))art='END4_pear_A'
 if(t.includes('こっちへ。風上'))art='END4_pear_B'
 if(t.includes('赤い糸を出す'))art=''
 if(t.includes('金色の瞳に映った私'))art='END5_jaws_A'
 r.still=art;r.expression=f
 }
 return book
}
let animID
function art(r){
 clearTimeout(animID)
 let file=r.still||r.bg
 if(file==='black'){q('#land').hidden=true}else pic(q('#land'),'assets/bg/'+file+'.png')
 let f=r.expression
 if(file==='gate'||!f||r.still||r.bg.startsWith('end')||file==='black'||file==='title')q('#dragon').hidden=true
 else{
 let el=q('#dragon');el.hidden=false
 const change=i=>{if(el.getAttribute('src')!==frames[i])el.src=frames[i]}
 change(f)
 if(!timer&&f===1){
 let seq=r.who==='ヴェルシア'?[23,24,23,1,23,24,23,1]:[]
 if(r.who==='私')seq=[26,26,26,26,26,1]
 function blink(){change(25);animID=setTimeout(()=>{change(1);animID=setTimeout(blink,2800+Math.random()*2700)},125)}
 function say(){if(seq.length){change(seq.shift());animID=setTimeout(say,145)}else animID=setTimeout(blink,1900)}
 animID=setTimeout(say,150)
 }}
 if(!timer)sound.scene(...music(r))
}
