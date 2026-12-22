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
const sets=[['一瞬','居間・二夜目'],['短い二連','梨の木'],['ひと息','星空'],['三連','居間・初夜'],['膨らむ低音','窓辺'],['長い連発','宝物庫']]
function setOption(k,v){data[k]=v;apply()}
function slider(k,label,max=100,min=0,step=1){return '<label>'+label+'<input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+data[k]+'" oninput="setOption(&quot;'+k+'&quot;,+this.value);this.nextElementSibling.textContent=this.value"><output>'+data[k]+'</output></label>'}
function modes(){return '<span class="modes">'+[['deep','重厚'],['cute','コミカル'],['off','消音']].map(([k,l])=>'<button class="'+(data.mode===k?'active':'')+'" onclick="switchMode(&quot;'+k+'&quot;)">'+l+'</button>').join('')+'</span>'}
function samples(){return sets.map(([,s],j)=>{let i=j+1,c=clip(i);return btn(s+'　'+(data.mode==='off'?'煙のみ':c.name)+'　'+c.len.toFixed(2)+' 秒','burst('+i+',true)')}).join('')}
function switchMode(k){sound.clear('gas');clearSmoke();setOption('mode',k);q('.modes').outerHTML=modes();if(q('.lab'))q('.lab').innerHTML=samples()}
function settings(){
 box('設定','<div class="mix">'+[['master','全体'],['bgm','音楽'],['env','環境音'],['fx','演出音'],['ui','操作音'],['gas','オナラ音'],['smoke','煙の濃さ']].map(([k,l])=>slider(k,l)).join('')+slider('size','文字サイズ',2.1,1.45,.05)+'</div>'+modes()+'<small>煙は 0 で非表示　／　'+(stored?'このブラウザに保存':'一時保存のみ')+'</small>'+btn('音と煙を試す','studio()')+btn('操作方法','help()'))
}
function help(){box('操作方法','<div>クリック・Enter・→　次へ　／　←　戻る<br>数字キー　選択　／　H　表示切替　／　Esc　閉じる<br>既読送りは未読と選択で止まります。自動保存は「つづきから」で再開できます。<br>一部の結末には捕食を暗示する描写があります。</div>')}
let audition=false
function studio(){
 box('音の試聴室',modes()+'<div class="lab">'+samples()+'</div>'+slider('smoke','煙の濃さ')+'<span>'+btn('音楽・環境音・効果音','jukebox()')+btn('停止','silence()')+'</span>'+btn('設定へ','settings()'))
 audition=true;sound.scene(null,null)
}
function silence(){clearSmoke();sound.clear();sound.scene(null,null)}
function sample(k){silence();if(k.startsWith('bgm')||k.startsWith('env'))sound.loop(k.slice(0,3),k);else sound.play(k)}
function jukebox(){
 let list=''
 for(let [name,prefix,items] of [['音楽','bgm_',trackNames],['環境音','env_',envNames],['演出音','',namesSE],['操作音','',{move:'移動',accept:'決定',cancel:'取消',page:'送り',load:'読込',save:'保存',finish:'完結'}]]){
 list+='<b>'+name+'</b><br>'+Object.entries(items).map(([k,v])=>btn(v,'sample(&quot;'+prefix+k+'&quot;)')).join('')+'<br>'}
 box('サウンド一覧','<div class="tracks">'+list+'</div><span>'+btn('停止','silence()')+btn('試聴室へ','studio()')+'</span>')
 audition=true;silence()
}

