// 新規プレイは initial()。各日 scene() で台本IDを決定し、表示中の選択肢だけを choose() に渡す。
// その日の全イベント終了時に advance()。14日目以降は個別エンド台本内で完結。
const NerevasStory=(()=>{
const scenes={
  "C01": {
    "day": 1,
    "title": "水還しの儀",
    "events": [
      {
        "type": "stage",
        "value": "水上の祭壇・夕／長雨、遠ざかる櫂",
        "anchor": 0,
        "origin": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "村の石段を百八段、いちばん上まで登ると、小さな社がある。子供の頃は、あんな小さな家に、どうやって龍が住むのか不思議だった。",
        "art": "B01",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "あそこは水神様に声を届けるための口だ。本当のお住まいは、鳥居の向こう、湖の底にある。そう教えてくれたのは兄だった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "昔、山が崩れて川がせき止められた晩、青い龍が角で山を割り、村を呑むはずの水を湖へ逃がした。田植えのたびに、子供たちが社で演じる芝居だ。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は二年続けて龍の尾をやった。幕が下りると、兄がいつも、尾の先から僕を引っ張り出してくれた。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ただ、その晩に村が龍に何を差し出したかは、芝居には出てこない。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長雨で堤が危うくなると、村は一人を選び、沖の祭壇に捧げる。それが水還しの儀だ。祭りは十五日。最後の鐘まで、家族も湖に舟を出せない。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "祭壇で何をするのか、祭文の続きを知るのは神官だけだ。村の者はみんな、きっと龍に食われるんだろう、と声をひそめる。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "今朝、帳場の僕の席には、もう別の男が座っていた。夕暮れの今、雨の中で僕の耳に残ったのは、神官が去り際に読み上げた、最後の一節だった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "神官",
        "text": "お受けになった御供の行く末を、人の身にて問うべからず",
        "anchor": 1,
        "origin": 1
      },
      {
        "type": "text",
        "speaker": "",
        "text": "船の上で最後までこっちを見ていたのは、僕の足に縄をかけた兄だった。",
        "anchor": 2,
        "origin": 2
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ほんの数刻前、その手で僕の草履の鼻緒をすげ替えてくれた。祭壇までなら古いので十分だと言ったら、ひどく怒った。",
        "anchor": 3,
        "origin": 3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は二十六にもなって、兄が泣くのを初めて見た。",
        "anchor": 4,
        "origin": 4
      },
      {
        "type": "text",
        "speaker": "",
        "text": "船が霞に消える。板の継ぎ目から水が盛り上がった。",
        "anchor": 5,
        "origin": 5
      },
      {
        "type": "stage",
        "value": "祭壇／水面を割る角、神具の鈴",
        "anchor": 6,
        "origin": 6
      },
      {
        "type": "text",
        "speaker": "龍",
        "text": "……またか",
        "anchor": 7,
        "origin": 7
      },
      {
        "type": "text",
        "speaker": "",
        "text": "山の稜線かと思ったものが背鰭だった。大きな口から、白い息と一緒にため息が落ちてきた。",
        "anchor": 8,
        "origin": 8
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "あの、僕を、お召し上がりに……？",
        "anchor": 9,
        "origin": 9
      },
      {
        "type": "text",
        "speaker": "龍",
        "text": "いや。結構だ",
        "anchor": 10,
        "origin": 10
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "結構って",
        "anchor": 11,
        "origin": 11
      },
      {
        "type": "text",
        "speaker": "龍",
        "text": "昨日も猪を三頭もらった。毎日毎日、肉ばっかり。もう匂いだけで腹いっぱいだよ",
        "anchor": 12,
        "origin": 12
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、明日ですか",
        "anchor": 13,
        "origin": 13
      },
      {
        "type": "text",
        "speaker": "龍",
        "text": "……君、明日の朝までそんな顔で待つ気かい？",
        "anchor": 14,
        "origin": 14
      },
      {
        "type": "text",
        "speaker": "",
        "text": "爪が一本、足首と縄の間に滑り込んだ。ぷつん。濡れた縄がほどける。",
        "anchor": 15,
        "origin": 15
      },
      {
        "type": "text",
        "speaker": "龍",
        "text": "食べられるよ、ひと口で。だからって、これから名前を聞こうって相手を食べたくはないな",
        "anchor": 16,
        "origin": 16
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私はネレヴァス。君の村じゃ、澄み渡るなんとか大明神。長いから、名前でいい",
        "anchor": 17,
        "origin": 17
      },
      {
        "type": "text",
        "speaker": "",
        "text": "名乗り返すと、彼は一度で僕の名を覚えた。",
        "anchor": 18,
        "origin": 18
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "僕が村へ帰れば、もう誰も生贄にならずに済みますか？",
            "axis": "D",
            "trust": 2,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "次の人のことまで心配してくれるのか。……それがね、帰すにも順序があるんだ"
              }
            ]
          },
          {
            "label": "湖の底って……僕、そんなに長く潜れませんよ",
            "axis": "M",
            "trust": 1,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "私なら葦の茂った浅瀬で寝たいところだけど、君には乾いた部屋があるよ。息を止めるのは、潜るときのひと息だけでいい"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "泊まるって、何日もですか？"
              }
            ]
          },
          {
            "label": "……僕の名前を聞いてくれて、ありがとうございます",
            "axis": "F",
            "trust": 2,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "今朝から誰も、僕のことを名前で呼んでくれなかったんです"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……そうか。じゃあ、今のうちに私の名前も覚えておくれ。少し長い付き合いになるからね"
              }
            ]
          }
        ],
        "anchor": 19,
        "origin": 19
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "まず、君がいつ帰れるかだね。今日を一日目に数えて、十五日目の朝。祭り明けの鐘が鳴ったら、ようやく私に君を帰す権利ができる",
        "anchor": 20,
        "origin": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帰れる、と聞いたのに、胸につかえたものが下りなかった。……権利？",
        "anchor": 21,
        "origin": 21
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "十五日たてば、僕を帰さなきゃいけないんじゃ……？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "帰してもいい、だよ。御供をどうするかは、受け取った神の好きにしていい。そこは昔も今も変わらない",
        "art": "F04",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……たとえば？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "このまま神殿に閉じ込めて、一生、下働きをさせてもいい。腹が減ったら食べてしまっても、村からは誰も文句を言えない",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ほんのさっきまで、あの口に入らずに済んだのは、昨日の猪が三頭もいたおかげだと思っていた。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、食べる気がないなら、どうして今すぐ帰してくれないんですか？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "一度、すぐに送り返したんだ。次の朝には、ここに二人いたよ",
        "anchor": 22,
        "origin": 22
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "最初の人は？",
        "anchor": 23,
        "origin": 23
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長い髭から雨の粒が落ちた。次の雫が落ちても、返事はなかった。",
        "anchor": 24,
        "origin": 24
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "鐘が鳴る前に戻ると、神に突き返された、縁起の悪い供物になる。村の手で始末して、代わりを寄越す。……もう、あんな朝はごめんだ",
        "art": "F10",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "初めの神官とは、夜を徹して言い争ったよ。私が要らないと言えば言うほど、もっと立派な御供を探しますって、土下座するんだ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "次の代には、私が堤を直すたび、人手を一人ずつ減らせば誰がこの先、土を運ぶんだって、勘定までしてみせた",
        "art": "F05",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……僕なら、帳場の人足帳を見せます。一人減れば、来年の春までに延べ何人足りなくなるか、一目でわかりますよ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "そう！　その帳面をひっくり返してくれたのが、三代目だよ。君にもう少し早く生まれてきてほしかったねえ",
        "art": "F08",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "結局、祭りの十五日目まで私のそばに置けば、御供は確かに受け取ったことにする。鐘のあと、私が神印を持たせて帰した者は『水神が命を還した』ものとして迎える。……一筆書いてもらうのに、三代だ",
        "anchor": 25,
        "origin": 25
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "それで、僕のことは、どうなさるおつもりですか",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は濡れた縄を拾った。切れ端を小さな祭具の舟に載せ、岸へ押しやった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "さっき切ったのを、また結びたいように見えるかい？",
        "art": "F04",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕にはわかりません。あなたの気が変わったら、それでおしまいだ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は初めて僕と目の高さを揃えた。雨粒が、大きな金色の瞳のすぐ下を伝っていった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そうだね。だから、これは私が君にする約束だ。十五日目、君が帰りたいと言ったら、必ず私が送り届ける。ここにいる間は、私の客だよ",
        "anchor": 26,
        "origin": 26
      },
      {
        "type": "stage",
        "value": "湖底神殿・客間／水音が天井へ移る",
        "anchor": 27,
        "origin": 27
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼の背で水の膜を抜けると、畳の匂いがした。天井の上を魚の腹が白く通り過ぎる。息もできるし、火鉢まである。",
        "anchor": 28,
        "origin": 28
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "夜は好きに過ごしてくれ。ただ、隣の私室だけは、夜更けに訪ねないでもらえると助かる",
        "anchor": 29,
        "origin": 29
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "神様にも、寝顔を見られたくないとか？",
        "anchor": 30,
        "origin": 30
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……まあ、そんなところだ",
        "anchor": 31,
        "origin": 31
      },
      {
        "type": "text",
        "speaker": "",
        "text": "廊下へ出た彼が、小声で「十四晩かあ」と言った。数え直してみた。残念ながら僕も同じ答えだった。",
        "anchor": 32,
        "origin": 32
      }
    ]
  },
  "C02": {
    "day": 2,
    "title": "水路の具合",
    "events": [
      {
        "type": "stage",
        "value": "談話室・朝／祈願の鈴",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朝飯の膳に猪の味噌漬け。台所を覗けば、昼の弁当にも猪の味噌漬け。せめて夕飯は魚に、と相談しようにも、朝から鈴が鳴りやまない。",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "村人の声",
        "text": "西の堤がまた削られております。どうか、お力添えを",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "承った。子供たちを川べりに近づけないようにね",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "村人の声",
        "text": "それと、うちの嫁がそろそろ産み月で……",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。そちらは産婆を呼ぼうね",
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鈴が静まった途端、額がごとんと卓に落ちた。僕の汁椀が跳ねた。",
        "anchor": 6
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "僕が願い事を書き留めておきましょうか？",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "帳場で働いてたんです。聞いた順に札にしておきますよ"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "助かる。急ぎの札は赤い紐で……いや、産婆は急ぎだけど私の札にはしないでね"
              }
            ]
          },
          {
            "label": "神様にも、ゆっくり休める場所はあるんですか？",
            "trust": 1,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "昔はあったよ。泥の中でね、鼻先だけ出して寝るんだ"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……水神様が？"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "ほら、そういう顔をする"
              }
            ]
          },
          {
            "label": "僕しかいませんよ。少しくらい愚痴をこぼしたって",
            "axis": "F",
            "trust": 1,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "じゃあ、一つだけ。……安産のお礼に、また猪が来ると思う"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "それは僕もちょっと困りますね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "顔を見合わせた。彼が先に噴き出した。"
              }
            ]
          }
        ],
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕を迎えに来たときも、こんなに忙しかったんですか",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "堤の泥を固めてる最中にね。生贄の船が出たって魚が知らせに来た",
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕のせいで、すみません",
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "そこは『魚が間に合ってよかった』でいい。……私も、そう思ってる",
        "anchor": 11
      },
      {
        "type": "stage",
        "value": "客間・深夜／壁の向こうにくぐもった低音",
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "",
        "text": "我慢できずにあくびをした僕を、彼は客間まで送ってくれた。枕元の床下で、ちょろちょろと水の流れる音がする。",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "下を流れてるのは庭の池に水を引く水路だよ。うるさかったら、枕を反対側へ移すといい",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F04"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "いえ。うちでも枕元で川の音がするんです。このままがいいです",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "おやすみ、と戸が閉まった。久しぶりに、家で眠るような気がした。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "B05"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "うとうとしかけた頃、低い音が畳を震わせた。ぶうう、と長く伸びて、終わりに二度、ぼっ、ぼっとつっかえた。",
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "",
        "text": "床下の水路に枯れ葉でも詰まったんだろうか。枕から頭を上げると、今度はすぐ耳の横で、誰かが小さく笑った。",
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "壁の裾に、指が一本入るほどの格子があった。隙間から生ぬるい風が頬に当たる。壁の向こうは、たしか彼の寝室だ。",
        "added": true,
        "marsh": true,
        "anchor": -3
      }
    ]
  },
  "C03": {
    "day": 3,
    "title": "水路ではなかった",
    "events": [
      {
        "type": "stage",
        "value": "談話室・朝",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "客間の下の水路、何か詰まってませんか？",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……水路？",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "夜中に、ぶうって長い音がして。最後に、ぼっ、ぼって二回。今朝は普通に流れてましたけど",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ああ！　水路か。そうだね、水路だ。……君の枕、やっぱり反対側に移そうか",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "",
        "text": "昼前、彼が古い布をくわえて寝室へ入るのを見た。水路を掃除するなら、庭から回ったほうが早いのに。",
        "anchor": 5
      },
      {
        "type": "stage",
        "value": "西の堤・夕／強い雨",
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "",
        "text": "午後は水門の目盛りを読み上げる手伝いをした。帳場の仕事よりよほど簡単で、よほど怖かった。",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "",
        "text": "水を押し返していた太い脚が折れかけたのだ。岸にいた僕の足元まで波が来た。",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……大丈夫。ちょっと、立ちくらみだ",
        "anchor": 9
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "水があと一尺引いたら、今日はもう切り上げましょう",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "君もなかなか人使いが……ああ、引き際を決めてくれたのか。ありがとう"
              }
            ]
          },
          {
            "label": "そのまま泥に足を浸けて、ひと息つきませんか？",
            "trust": 1,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……いいのかい？　実を言うと、こうして泥に脚を預けていると、ずいぶん楽なんだ"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は一度だけ、指の間で泥を握った。"
              }
            ]
          },
          {
            "label": "僕の前でまで、大丈夫って言わなくていいですよ",
            "axis": "F",
            "trust": 2,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……実はね、しばらく立てそうにない。そこに座って、潮が引くまで話し相手になってくれるかい？"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "僕は腰を下ろした。彼もやっと肩の力を抜いた。"
              }
            ]
          },
          {
            "label": "この程度でへばるなんて、頼りない神様ですね",
            "trust": -4,
            "axis": null,
            "points": 0,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "守るとも。そのためにいるんだから"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "それきり彼は、僕の方を見なかった。"
              }
            ]
          }
        ],
        "anchor": 10
      },
      {
        "type": "stage",
        "value": "私室前・深夜／何かが倒れる音",
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "",
        "text": "夜半、隣の寝室で、どん、と床に何かが落ちた。格子を覗くと、向こうから布がぎっしり詰めてある。呼んでも返事がない。堤で膝をついた彼の姿が頭をよぎり、僕は廊下に飛び出した。",
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ネレヴァスさん？　……起きてますか？",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "戸の前でもう一度呼んだ。湿気で膨らんだ戸が、指二本ぶん開いたところで敷居に引っ掛かっていた。",
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "今日はね、朝のうちに西を直したら、昼には東の田が乾いたって。私の尾は一本しかないんだよ",
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "なんだ、倒れたわけじゃない。誰かと話してるのか。引き返しかけた僕の耳に、聞き捨てならない一言が飛び込んだ。",
        "anchor": 16
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "猪の次は生贄だ。……十五日目まで、あの子が夜中に起きるたび、私は行儀よくしてなきゃならないのかい？",
        "anchor": 17
      },
      {
        "type": "stage",
        "value": "CG 私室・神具なし／前脚の間に小さな布の龍",
        "anchor": 18
      },
      {
        "type": "text",
        "speaker": "",
        "text": "返事はない。前脚の間にいたのは、片角だけ新しい糸で繕った、龍のぬいぐるみだった。",
        "anchor": 19
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そうだよなあ。今夜くらい、いいよなあ",
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕のことを、僕より先にあいつに相談するのか。",
        "anchor": 21
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は丁寧に小さな耳を広げた。くるりと背を向け、後ろ脚の間に置き直す。",
        "anchor": 22
      },
      {
        "type": "stage",
        "value": "CG 私室・振り向き／畳の軋み",
        "anchor": 23
      },
      {
        "type": "text",
        "speaker": "",
        "text": "どすん。尻の下で胴がぺしゃんこになり、顔と二本の前脚がはみ出した。畳を掻いて逃げようとしているみたいだった。",
        "anchor": 24
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "さあ、今日はずいぶん溜まってるぞ",
        "anchor": 25
      },
      {
        "type": "gas",
        "slot": 2,
        "anchor": 26
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長く伸びて、最後に二回。……昨夜の音だ。詰まっていたのは水路じゃない。神様が、ぬいぐるみにおならをしていた。",
        "anchor": 27
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ふふっ。臭いだろう？",
        "anchor": 28
      },
      {
        "type": "text",
        "speaker": "",
        "text": "人形の鼻先を自分の方へ向ける。返事を待つみたいに、首を傾けた。",
        "anchor": 29
      },
      {
        "type": "gas",
        "slot": 4,
        "anchor": 30
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "臭いだろう？　……うん、今日はなかなか強烈だ。どうだい、参ったかい？",
        "anchor": 31
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼自身も鼻を鳴らし、満足そうに目を細めた。戸の隙間から沼底を掻き回したような、腐った水草の臭いが流れてくる。袖で鼻を覆っても舌の奥に残る。",
        "anchor": 32
      },
      {
        "type": "gas",
        "slot": 5,
        "anchor": 33
      },
      {
        "type": "text",
        "speaker": "",
        "text": "畳が震え、小さな前脚がぴょこんと跳ねた。",
        "anchor": 34
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あっはは、そんなにか！　そうか、そんなに臭いかあ……！",
        "anchor": 35
      },
      {
        "type": "text",
        "speaker": "",
        "text": "堤で何十人に褒められたときより、よっぽど得意そうな顔をしていた。",
        "anchor": 36
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朝から神様が引き受けてきたものが、今、あの薄っぺらな一匹の上に全部のしかかっている。",
        "anchor": 37
      },
      {
        "type": "text",
        "speaker": "",
        "text": "やがて彼は腰を上げ、小さな龍をすくった。何度ほぐしても腹の綿は丸く戻らなかった。",
        "anchor": 38
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今のは、ほんとうにいい出来だったんだけどな",
        "anchor": 39
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "一度くらい、君の声で『臭い』って聞いてみたいよ",
        "anchor": 40
      },
      {
        "type": "text",
        "speaker": "",
        "text": "袖の中で咳が出た。",
        "anchor": 41
      },
      {
        "type": "stage",
        "value": "CG 私室・硬直",
        "anchor": 42
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そこに、誰かいるのかい？",
        "anchor": 43
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は僕を見た。手元の龍を見た。もう一度、僕を見た。",
        "anchor": 44
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……君か。そこ、すきま風がひどいだろう。戸を……いや、今は開けないほうがいいか",
        "anchor": 45
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "倒れたのかと思って。堤で、脚が震えてたから。……すみません、すぐ戻ります",
        "anchor": 46
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "anchor": 47,
        "text": "待って。……明日の朝まで待ったら、きっと私、また水路のせいにするから",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "戸を半分だけ引いた。隙間から長い髭が一本出て、僕の足袋の先で止まった。",
        "art": "B10"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "君の村じゃ、私を何て呼ぶ？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "清らかな水をお恵みくださる、澄み渡る……"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "うん。そこまででいいよ。……今夜の私は、ずいぶん臭かったろう？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……はい"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "一瞬、髭の先が跳ねた。僕の返事を喜んでしまったことに、彼自身がひどく驚いたようだった。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "私はもともと、腐敗と循環を司る沼の神なんだ。枯れた葦も、死んだ魚も、底に沈んで腐って、春には蓮の花になる。そこまで見届けるのが、私の仕事だった",
        "art": "B11F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "夏の夕方、風がやむとね。底の泥からぷつ、ぷつって泡が上がる。あれが弾けたときの、鼻の奥にいつまでも残る、甘ったるい臭いが……大好きでさ",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "それで、自分のも？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……そこ、察してくれると助かったんだけどなあ",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "人形の折れた耳を、爪の腹で何度も伸ばしている。こっちを見たのは、耳がようやく立ったときだった。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……幻滅したかい？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "ちょっと。明日から、村でお祈りするときに困りそうです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕の声がかすれた。奥へ引っ込みかけた髭を、思わず指でつまんだ。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "でも、倒れてなくてよかった。……それだけは、今夜のうちに言っておきたくて"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……そうか。心配して、来てくれたのか",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "戸が閉じて、つまんでいた髭がするりと抜けた。あの子の代わりに、一度だけ僕が「臭い」と答えた。あのときの髭の跳ね方が、どうにも気になった。",
        "art": "B10",
        "fx": "vent"
      }
    ]
  },
  "C04": {
    "day": 4,
    "title": "朝の取り引き",
    "events": [
      {
        "type": "stage",
        "value": "談話室・朝／鯛の塩焼き、炊きたての飯",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "猪がない。これはただ事じゃない。",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨夜、君を預かるのが面倒だって愚痴まで聞かせたね。君だって、好きでここへ来たわけじゃないのに。すまなかった",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ちょっと、ほっとしました。僕ばっかり帰りたいのかと思ってたから",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "十五日目、君が帰りたいなら必ず神印を渡す。あの約束は変わらないよ。食事も寝床も心配しなくていい。……これで、仲直りできるかい？",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "はい。……ところで、あの小さい龍の耳、また倒れてませんか？",
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "",
        "text": "箸代わりに器用に使っていた二本の爪から、鯛の頭が落ちた。",
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そこまで見えてたのか。あれを抱いて寝てること、村じゃ内緒にしてくれるかい？",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "誰にも言いません",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ありがとう。……いや、もう一つ。君はどう思った？",
        "anchor": 9
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "堤であれだけ働いたんです。家でくらい、気を抜いてもいいでしょう",
            "axis": "D",
            "trust": 1,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……堤でふらついたの、まだ気にしてくれてたのか"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "ええ。だからあんな時間に、隣まで見に行ったんです"
              }
            ]
          },
          {
            "label": "僕が「臭い」って言ったとき、どうしてあんなに嬉しそうだったんですか？",
            "trust": 1,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "嬉しそう……だったかい。自分じゃ見えないからなあ"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は湯呑みに顔を映し、ちょっと笑ってみせた。"
              }
            ]
          },
          {
            "label": "臭かったですよ。……でも、こうして一緒に朝ご飯を食べたいです",
            "trust": 2,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "臭かった、か。……そうか"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "そこだけ拾います？"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "口元がほんの少し緩んだ。昨夜と同じ顔だった。"
              }
            ]
          },
          {
            "label": "あんな姿を見たら、もう手を合わせる気にもなれません",
            "trust": -4,
            "axis": null,
            "points": 0,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……西の堤を直したのは本当だよ"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "冷めた鯛をほぐす音ばかりがした。"
              }
            ]
          }
        ],
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ひとつ、頼みがあるんだ。今夜だけ、枕を壁から離してくれるかい。私の部屋と君の部屋、足元の格子ひとつでつながっててね",
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、あの布は水路の掃除じゃなくて……",
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "音も匂いも、あれで塞げると思ったんだよ。そしたら昨夜は部屋にこもって、たまらず戸を開けた。……そこへ君が来た",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "廊下まで匂ってましたよ。……僕の部屋を通さずに、寝室から直接、庭へ風を逃がせませんか？",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あそこには昔、風を通す小窓があったよ。客間を作ったときに板を打ちつけたんだ",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F05"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "だったら、今の格子をそっちへ移しましょう。僕の枕元の穴は、その板で塞げばいい",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……明日、手を貸してくれるかい？　私の爪じゃ、あの小さな釘はどうにもならなくて",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F08"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "釘打ちなら得意ですよ。これでやっと、例の「水路の詰まり」が直りますね",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……君、案外、根に持つね",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F12"
      }
    ]
  },
  "C05": {
    "day": 5,
    "title": "水の行き先",
    "events": [
      {
        "type": "stage",
        "value": "私室・朝／通風用の格子を庭側の小窓へ移す",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "翌朝、二人で庭側の小窓から板を外し、客間との間にあった格子と入れ替えた。小窓に糸くずを垂らすと、すっと庭のほうへなびいた。客間に戻って板に頬を寄せても、もう風は来ない。",
        "art": "B12F05",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "これで、夜中に僕が飛び起きる心配はありません。……あれ、留め釘が一本足りない",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "さっきそっちへ転がったよ。廊下の突き当たり。……ああ、そこは、昔の祭祀室でね",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F08"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "戸を開けた拍子に釘が足の甲に当たった。拾って顔を上げると、暗がりに、見覚えのある金色の目があった。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "B14",
        "fx": "fade"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "壁いっぱいの絵。魚の骨、沈んだ鹿、黒い泥。そこから伸びる蓮の根に、青緑の龍が寝そべっている。",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "これが、あの晩に話してくれた沼ですか？　……あ、この龍、角の先が欠けてる",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "絵師に直してくれと頼んだのにね。見たまま描くのが仕事だって",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "",
        "text": "金環の下を見せてもらう。ほんとうに、同じところが欠けていた。",
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "この魚の骨のところ、よく見て。骨の隙間に根が通ってるだろう。泥に還った魚が、翌年の蓮を咲かせるんだ",
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "村じゃ、水が淀むとまっ先にあなたにお祈りします。どうか川をきれいにしてくださいって",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。泥を溜めて、次の春までじっくり寝かせるのが仕事だったのにね。今は溜まるそばから掻き出してる",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……転職ですか",
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "兼業だよ。ひどいことにね。東の水門ができてからは、蓮の咲く頃にも、あそこへ帰れやしない",
        "anchor": 10
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "東の水門、人の手でも動かせませんか？",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "古い帳簿に、水番の手当と歯車の修理代が載ってました。あの歯車がまだあれば……"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "東岸の小屋にある。……誰か、回し方を覚えてくれるかな"
              }
            ]
          },
          {
            "label": "この絵の沼、今も残ってるんですか？",
            "trust": 2,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "奥宮だよ。今じゃ、私が行っても門の蔓に引っ掛かる"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "神様の顔を忘れちゃったんですね"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……私の方が先に忘れたからね"
              }
            ]
          },
          {
            "label": "神官も知らない頃の話、もう少し僕に聞かせてください",
            "trust": 1,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "君だけに、か。……内緒話にしちゃ、壁一面に描いてあるけど"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "わざわざ耳に鼻先を寄せて囁くから、くすぐったくて笑った。"
              }
            ]
          }
        ],
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……この絵にも、ひとつだけ、絵師に頼んで描かずにおいてもらったものがあるんだ",
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "欠けた角は直してもらえなかったのに？",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は笑って、絵の端の葦を爪でかき分ける真似をした。",
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ここから奥へ入る道だよ。……明日、私が案内したら、君は地図に描かずにいてくれるかい？",
        "anchor": 15
      }
    ]
  },
  "C06": {
    "day": 6,
    "title": "蓮の下",
    "events": [
      {
        "type": "stage",
        "value": "沼沢の奥宮・昼／虫、葦の擦れる音",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "葦の間を抜けると、白い蓮の咲く、よく澄んだ池に出た。水の底まで見える。村の神官が絵に描かせたら、きっとこういう眺めになるだろう。",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "こんなにきれいなのに、どうして隠してるんです？",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ここまでは神官も来るよ。……足元、私が踏んだところだけ踏んで。そこから先は深いから",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F08"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "首の鈴を僕に預けると、彼は石の鳥居を横からくぐり、垂れた柳を持ち上げた。途端に、僕の喉の奥がきゅっと縮んだ。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "B31",
        "fx": "fade"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "腐った魚の生臭さに、夏じゅう水に漬けた藁の、甘くむせるような臭い。黒い泥の膜がぷくりと膨らみ、破れるたびに、もっと濃いのが鼻を突いた。",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……っ、ここ、息をするだけで、舌にまで味がします",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。……いいだろう？",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F13"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕の返事を待つ前に、彼は目を細めて、胸いっぱいに吸い込んでいた。見たこともないほど、気持ちよさそうな顔だった。",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昔は村の桟橋まで、ずっとこんなだった。田を作るから水を抜いてくれ、井戸を掘るから泥をさらってくれって。私がひとつずつ、きれいにしたんだよ",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F13"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "最後にここを残してね。神官には、崖が崩れてもう入れないと嘘をついた。年に一度、誰も見てないうちに、入口の葦を植え直してる",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F13"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "さっきの鳥居の前だけ、やけにびっしり生えてたの、あなたが？",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。清らかな水神様が、せっせとね",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F15"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朽ちた葦の下から、白い花が一輪、僕の膝の高さまで伸びていた。花びらに、黒い泥が一滴だけついている。",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "神官なら、穢れてるって言うだろうなあ。……私の好きだった沼は、もうここしかないんだ",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F13"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "帳場の地図には、ここから先は崖だって書いておきます",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……君も、なかなか罰当たりだね",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "F14"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鈴が鳴らないよう両手で包んだ。彼も足音を忍ばせて、水際に近づいた。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "B31"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼が鼻先で浮草を押し分けた。ずぶり、と音がして、大きな背中が黒いヘドロの中へ沈んだ。",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "えっ。……ネレヴァスさん！",
        "anchor": 3
      },
      {
        "type": "stage",
        "value": "CG 奥宮／鼻先と角だけが水面に出る",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……あと少し。背中の、おっきな鱗の隙間に、ちょうど泥が入ってきたところでね",
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鼻先で蓮の葉を吹き飛ばす。飛んできた泥が僕の頬についた。拭った指は真っ黒で、洗う水を探しても、見渡す限り同じ色だった。",
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "泥の下に手を入れるとね、まだ少し温かいんだ。冬のあいだ、ここで寝てると、春が来るより先に、蓮の芽が腹をこつこつ叩くんだよ",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……鼻をつまんでてもわかります。僕、この臭い、前にも嗅ぎました",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……三日目の晩かい？",
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "",
        "text": "頷くと、耳鰭が水に沈んだ。",
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私の腹の中でも、食べたものが少しずつ腐っていく。そこだけ、昔の沼が残ってるみたいでさ。……妙に懐かしいんだ",
        "anchor": 11
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "月に何日か、ここで休む日を決めたらどうです？",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "月に一度……いや、二度はどうかな"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "僕の許可はいりませんよ"
              }
            ]
          },
          {
            "label": "この臭いは苦手ですけど、ここにいるあなたは好きですよ",
            "trust": 1,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……今、えらくいいことを言ってくれたね。耳まで水につけてる場合じゃなかった"
              }
            ]
          },
          {
            "label": "僕は、今みたいに気を抜いて話してくれるのが嬉しいです",
            "trust": 2,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……それは困った。気を抜こうと思うと、どこに力を入れてたか、急にわからなくなるね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "そう言いながらもう、彼は泥に顎まで浸かっていた。"
              }
            ]
          }
        ],
        "anchor": 12
      },
      {
        "type": "stage",
        "value": "水浴び場・夕",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帰り際、彼は背中についた浮草を一枚残らず沼へ返し、倒した葦を一本ずつ起こした。神殿の水浴び場でも、泥を落とすのに桶を三杯使った。",
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……四杯目はもういいや。今夜、眠るときくらい、あそこの匂いがしてもいいよね",
        "anchor": 15
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "使わなかった四杯目の水を捨てようとして、手を止めた。底に赤い砂がたまっている。彼の身体を洗う前の水なのに。",
        "art": "B17F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "この水、どこから引いてます？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "村の井戸と同じ、東の沢からだけど……。その色の土は、ずっと上の崖にしかないよ",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼は桶を傾けた。夕日を透かしても、水の向こうの爪が見えなかった。"
      }
    ]
  },
  "C07": {
    "day": 7,
    "title": "沢が黙った日",
    "events": [
      {
        "type": "stage",
        "value": "東の沢・朝"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "夜明けに、村の水番からも知らせが届いた。井戸を汲むと、釣瓶の底に赤い砂がたまるという。",
        "art": "B22F05"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "飲み水は西の湧き水に替えておくれ。東の取水口は、私が戻るまで閉めておくように"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "鈴にそう言い終えると、彼は僕の前に、墨のにじんだ帳面を広げた。",
        "art": "F01"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "字のきれいな水番がいた頃は、私も読めたんだけどね",
        "art": "F08"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "これ、兄の字です。……こっちの欄だけ、下から上へ読むんですよ。紙をけちるんです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "ひと月分を指で辿った。村の井戸が濁ったのは昨夜。なのに上流の水位は、三日前から毎晩、一尺ずつ上がっている。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "水の増え方がおかしい。下の杭も見て、数字を比べたいです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "じゃあ、私の背に。今日は君にも、ちょっと働いてもらおうか",
        "art": "F04"
      },
      {
        "type": "stage",
        "value": "上流・昼"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "下の杭は、苔の生えたところまで乾いていた。なのに、曲がり角を一つ越えたら、さっきまで足元にあった沢が、目の高さにあった。",
        "art": "B29",
        "fx": "fade"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "崖が崩れて、倒木が堰になってる。赤い砂は、あの下から漏れてたんだ",
        "art": "F05"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "これだけの水がいっぺんに下ったら、村まで……"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "あの葦の下に昔の川筋がある。そこへ水を逃がせば、村まで一気に押し寄せずに済む。私が尾で掘るから、君は上の杭を読んでくれ",
        "art": "F01"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "二尺、三尺。水が引くごとに、埋もれていた目盛りが現れる。ようやく息をついたとき、ふっと沢の音が消えた。",
        "art": "B29"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……今、水が止まりました"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "そんなはずはない。まだ上に、あれだけ……",
        "art": "F07"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "大粒の雨が、帳面の墨を丸くにじませた。次の瞬間には、向かいの崖が白く消えるほどの雨だった。",
        "art": "B29",
        "fx": "storm"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "こんな雨、いつから山の向こうで……っ。そこを離れろ！",
        "art": "F09"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "踏み出した先に地面がなかった。倒木の束がほどけて、茶色い壁が僕の立っていた岩をさらった。",
        "art": "E33",
        "fx": "flood"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "息ができない。指に引っかかったものを夢中で握った。ぐん、と身体が浮き上がる。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "離すな！　切れたっていい、両手で掴め！"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕が掴んでいたのは、あの長い髭だった。彼は僕を顎の下に抱え込み、濁流に背を向けた。"
      },
      {
        "type": "stage",
        "value": "高台の洞窟・夕方"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "岩棚の奥へ下ろされてからも、指が開かなかった。彼は髭を引っ張られるまま、僕の指を一本ずつ舐めて温めてくれた。",
        "art": "B30F09",
        "fx": "shelter"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "右足を動かせる？　……左も。よし。もう一度、名前を言ってみて",
        "art": "F04"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……ネレヴァスさん"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "君のだよ",
        "art": "F08"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "笑った途端に歯の根が合わなくなった。震えていたのは僕だけじゃない。僕を囲む前脚の爪が、ずっと小さく石を叩いていた。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "水の神が、雨ひとつ読めなかった。……君の声がしなかったら、あのまま掘ってたよ",
        "art": "F09"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "村は？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼が首を傾ける。濡れた鈴が鳴った。雨に紛れて、聞き慣れた声が途切れ途切れに届いた。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "水番",
        "text": "古い川筋に流れたぞ！　下の杭は……よし、赤い線の下だ。おい、弟は一緒か！"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "います！　兄さん、帳面、濡らしちゃった！"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "鈴の向こうでものすごく叱られた。あんなにほっとする声を、僕はほかに知らない。",
        "art": "F12"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "今夜はここで水が引くのを待とう。……その手、まだ貸してくれるかい"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼は鈴を外して布に包んだ。さっきまで握っていた髭を、今度は向こうから僕の掌に載せてきた。",
        "art": "B30F13+03_2"
      },
      {
        "type": "stage",
        "value": "洞窟・深夜"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "裾を絞り、帳面をばらして、濡れた紙を一枚ずつ岩に貼った。最後の一枚が端から乾いて丸まりだす頃には、雨の音にもすっかり慣れていた。",
        "art": "B30",
        "fx": "night"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "慣れないのは、彼がさっきから、立って、座って、尻尾の置き場を変えては僕の顔をうかがうことだ。",
        "art": "F17"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "背中、痛むんですか？　さっき流木が当たったところ……"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "いや。……いつもなら、もう、あの子を箱から出してる時刻でね",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……今夜は床下に水路がないから、あの言い訳は使えませんね"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "そうやって笑ってくれるから、つい、都合のいいことを考えてしまうんだよ",
        "art": "E34"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "髭が掌をくすぐった。さっき僕を助けたときには、あんなに大きな声が出たのに、今は耳を寄せないと聞き取れなかった。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "君、さっき、笑ってくれただろう。……あのね。今夜は君に、私のおならを嗅いでもらえないかな"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……あ。明日もその服、着るんだよね"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "着ますけど。……ああ、匂いが残るから？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "うん。ここじゃ風も通らないし。……困ったな。雨がやむまで、黙ってるつもりだったんだけど",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "僕、まだ返事してませんよ。……そうだな、あの岩のところなら風が通りそうだけど……"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "入口の岩まで下がります。僕が手を上げたら、風を送ってください",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "added": true,
                "speaker": "僕",
                "text": "ここなら雨もかかりません。ほら、僕の手、見えます？",
                "art": "B30F13"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "見えるよ。……そこ、雨が当たるようなら、私の尾を屋根にしておくれ",
                "art": "F17"
              },
              {
                "type": "trial",
                "value": "戸口"
              }
            ]
          },
          {
            "label": "今夜は遠慮します。代わりに、眠くなるまで沼の話をしませんか？",
            "trust": 2,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "……うん。じゃあ、鳴き声で蛙の大きさを当てる遊びを教えようか。私、これが実に下手でね",
                "art": "F13"
              },
              {
                "type": "trial",
                "value": "辞退"
              }
            ]
          },
          {
            "label": "こっちに来てください。僕も、近くで確かめてみたいです",
            "trust": 1,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "added": true,
                "speaker": "",
                "text": "彼は何度も足の置き場を確かめてから、後ろ脚を岩に踏ん張った。息を止めた拍子に、ぐっと僕の鼻先までお尻が近づいた。",
                "art": "B30F17"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "……くさい。思わず顔を引いた。汗の染みた厚い毛布を、日に干さずにしまい込んだような、熱のこもった臭いだ。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "ところが、顔を横に向けたら、今度は目の前いっぱいに太い尾があった。……へえ。ずっと一枚板みたいだと思ってたのに、息をするたび、付け根の鱗が少しずつ開く。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……触ってもいいですか、ここ",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "うん。鱗の向きに沿ってね。逆だとちょっと、くすぐったい",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "腿のほうへ掌を滑らせるにつれて、鱗の下にもちっと厚い脂肪がのってくる。指の腹が沈む。思っていたよりずっと柔らかい。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼がもう一度、ふん、と息を詰めた。掌の下で太い筋肉が盛り上がり、腿の外側にくっきり筋が走る。僕の腕ごと持ち上がった。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "この脚で川底を蹴って、あの濁流を渡ってきてくれたのか。こんなに大きな雄龍の、力の入る瞬間を、僕はもう一度、掌で感じてみたかった。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……あのう。私、そっちにも顔があったかな？",
                "art": "F14",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "えっ。あ、すみません。太腿と尾の境目、近くで見ないと、こんなに柔らかいなんて……",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そこまで詳しく言ってくれなくてもいいよ。……私だって、どこに力を入れたらいいかわからなくなる",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "ふっと腿の力が抜けた。鼻が慣れてくると、蒸れた臭いの奥に、焼いたパンの耳に似た香ばしさがあった。いつの間にか、僕のほうから顔を寄せていた。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "待って。私、お尻のまわりは、もうだいぶ臭うと思うんだけど……。そこ、つらくないかい？",
                "art": "F15"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "僕",
                "text": "正直、最初はもう出たのかと。……でも、今はもうちょっとここにいたいです。僕が手を上げたら、風を送ってくださいね"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "うん。手が上がったら、すぐにね。……まだだよ。さっきから、出そうになると引っ込んじゃって",
                "art": "F16"
              },
              {
                "type": "trial",
                "value": "近く"
              }
            ]
          },
          {
            "label": "だから、相手をしてくれるのがぬいぐるみだけなんですよ",
            "trust": -4,
            "axis": null,
            "points": 0,
            "reply": [
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "……そうか。あの子には断る口がないものね",
                "art": "F16"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "僕",
                "text": "……ごめんなさい。今のは言いすぎました"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "少し、雨の音を聞いてもいいかい",
                "art": "F13"
              },
              {
                "type": "trial",
                "value": "辞退"
              }
            ]
          }
        ]
      },
      {
        "type": "condition",
        "value": "trial"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……その、もう少しだけ、そっちを向いててくれる？",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "はい。……これでいいですか？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "うん。……あ、ごめん。やっぱり顔が見えないと、具合が悪くなってもわからないや",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "じゃあ、横向きで。僕も、あなたの顔が見えた方がいいです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……そう？　ふふ。じゃあ、いくよ",
        "art": "F17"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "雨だれが膝に落ちた。二滴目が同じところに落ちる。息を止めるのが早すぎた。",
        "art": "F17",
        "fx": "wait"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……まだ？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……今、ほんのちょっと。わからなかったかい？",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "岩の割れ目で、く、と短い音がした。",
        "art": "B30",
        "fx": "frog"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "今のですね？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "それは蛙だよ！　私だってもう少し――",
        "art": "F17"
      },
      {
        "type": "gas",
        "slot": 2
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "語尾をさらって、ぶるっ、と低い音が岩に返った。息を止めるのが、ほんの一瞬遅れた。",
        "art": "F18"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "うっ……。くさっ！"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼の耳鰭が、左右いっぺんにぴんと立った。",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……臭かった？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "はい。水に浸けっぱなしで腐った藁を、鼻先で絞られたみたいな……ちょっと、今、口にまで味が"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "味まで……？　あ、待って。もう一度、言ってくれるかい？",
        "art": "F14"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "藁のところから？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "その前。君、ほんとに嫌そうな声で、短く言っただろう"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……臭いです。ものすごく"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼は顔を伏せた。肩が揺れた。まさか泣かせたかと覗き込むと、牙の先まで見えるほど笑っていた。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "ふふっ。じゃあ、もう一発。今度のは強烈だぞ？",
        "art": "F18"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "待って、せめて息継ぎを。……はい、今です"
      },
      {
        "type": "gas",
        "slot": 4
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "音がやんでも、岩のくぼみからもう一度、同じ熱が押し返してきた。沼の底の、黒くとろけた魚の腹。鼻を押さえた手が、自分でもわかるほど震えた。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "っ、げほっ……！　今の、さっきのとは、全然……！"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "どっちが臭い？　こっち？　ねえ、君、目に涙が浮いてるよ。そんなに？",
        "art": "F14"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "そりゃ、こんな狭いところで……。笑ってないで、水、取ってください"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "竹筒を空けるあいだも、彼の鼻先が僕の顔を追う。ようやく一息ついて、乾いたはずの袖で目を拭いた。……失敗した。袖の方がよほど臭い。",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "もう、消えたかい？",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "消えるわけないでしょう。ほら、この袖"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "袖口に鼻を寄せた彼は、深々と息を吸った。僕に返すのを忘れている。",
        "art": "F14"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "ここに私の匂いが残って、明日、君が歩くたびにふっと匂うんだね。……もう少し、残しておきたいな"
      },
      {
        "type": "condition",
        "value": "near"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "もう少しって、あと一回ですよ。ちゃんと聞いてます？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "聞いてるとも。君の「臭い」が、もう一回聞ける",
        "art": "F18"
      },
      {
        "type": "gas",
        "slot": 5
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "今度は長かった。足元を這った熱気が膝を包み、顎までせり上がる。吸い直した空気まで生臭い。僕はとうとう、彼の尾に額をつけた。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "どうだい？　臭いだろう？　……ねえ、今のは？　さっきよりずっと――"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "もう、声が、出ないって……！"
      },
      {
        "type": "condition",
        "value": "end"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕は手を上げた。彼はその手に頬を寄せかけて、やっと、何の合図か思い出した。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……風だ。ごめん、すぐに！",
        "art": "F19",
        "fx": "vent"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "尾鰭が岩すれすれに動いて、奥にこもった空気を入口へ押し出した。代わりに雨まじりの風が吹き込む。ようやく深く息を吸えたのに、襟を動かすと、またあの臭いがした。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……まだ、臭い？",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "その質問、今夜はもうおしまいです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "しばらくして、僕の手の下へ、そっと顎が滑り込んできた。撫でてほしいのだとわかるまで、少しかかった。"
      },
      {
        "type": "condition",
        "value": "else"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "雨脚が弱まると、入り口の草むらで、大きな声がひとつ鳴いた。",
        "art": "B30"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……今の、どれくらいの大きさだと思います？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "あの声量だ。君の握りこぶしくらいはあるよ",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕の親指の爪ほどの蛙が、彼の鼻先へ跳び乗った。二人とも黙った。先に吹き出したのは、彼のほうだった。"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……よかった。今夜はもう、口をきいてもらえないかと思った",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "断ったのは、おならのことだけです。……さっき怖かったんで、眠るまで、そばにいてください"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼は少しずつ体を丸め、僕と冷たい岩の間に、柔らかい腹を差し入れた。",
        "art": "F20"
      },
      {
        "type": "condition",
        "value": "end"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "雨がやんでからも、彼の爪がときどき岩を叩いた。僕はその上に手を載せた。音がしなくなって、いつの間にか眠った。",
        "art": "F20"
      }
    ]
  },
  "C08": {
    "day": 8,
    "title": "神具",
    "events": [
      {
        "type": "stage",
        "value": "沢の崩れ跡・朝"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "朝、昨日の杭には小枝が一本引っかかっていた。僕の頭よりずっと上だ。彼はその下で、一晩かけて乾かした帳面を僕に返した。",
        "art": "B29"
      },
      {
        "type": "condition",
        "value": "trial"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕が腕を伸ばすと、襟元から、昨夜のなまあたたかい臭いが立った。顔をしかめた僕より先に、彼の耳鰭が伏せた。",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……何度、聞いた？",
        "art": "F16"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "おならの回数ですか？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "違う。「臭いか」って。最後のほう、君が答える前に、次のことを考えてた。……手を上げたのに、撫でてくれるんだと思った"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "僕、あのとき息が苦しくて。あんなに嬉しそうにされると、こっちが悪いことしてるみたいで、止めづらいんです"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "ごめん。……初めてだったんだ。私の好きな臭いで、誰かがあんな顔をして、私に返事までしてくれるのが。もう一度、もう一度って、そればっかりで",
        "art": "F15"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "次は僕が「もう一回」って言うまで待ってください。それと、これ、帰ったら洗ってください。袖のところ、特に"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……うん。私が洗う。……あ、今の「次は」のところ、もう一度だけ……",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "そういうところですよ"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "結局、神殿に着くまで僕は風上を歩き、彼は半歩後ろをついてきた。一度も追い越さなかった。"
      },
      {
        "type": "condition",
        "value": "else"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "昨夜、あんなことを頼んでごめんね。逃げ場のないところで、ひどく答えにくかっただろう",
        "art": "F13"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "ええ。でも、朝まで背中を温めてくれたことも覚えてます。……次は、もう少し大きな蛙を探しましょうか"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "彼は少し笑って、僕が乗りやすいように肩を下げた。",
        "art": "F15"
      },
      {
        "type": "condition",
        "value": "end"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "巻いておいた鈴をほどくと、兄の声が飛び込んできた。井戸の水はもう澄んでいる。古い川筋へ逃がした水も、少しずつ沢に戻り始めたそうだ。",
        "art": "B29F13+03_2"
      },
      {
        "type": "stage",
        "value": "談話室・夕／煎った蓮の実",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "神殿に戻ったのは昼過ぎだった。夕方、様子を窺いに行くと、彼は火鉢の前で、煎りすぎた蓮の実を一粒ずつ皿からよけていた。",
        "anchor": 1,
        "fx": "fade"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "「焦がす前に教えておくれ」と、彼は僕に隣を空けた。火加減を見ているうちに、ようやくいつもの調子で話せるようになった。",
        "anchor": 2
      },
      {
        "type": "condition",
        "value": "trust>=7",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼が鼻先で押してきた箱には、墨で大きく「神具」と書かれていた。",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "鈴なら、今も首に下がってますけど",
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "こう書いておくと、誰も開けないからね。……この前の子だよ。ちょっと、こいつの話を聞いてくれるかい？",
        "anchor": 6
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "鈴は僕が預かります。今だけは、お勤めを忘れてください",
            "axis": "D",
            "trust": 1,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "",
                "text": "爪が留め金に触れるたび首の鈴が鳴る。彼が首をかがめたので、そっと外して卓に置いた。"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "ありがとう。こいつと話すときくらい、仕事は休みにしていいよね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "留め金が外れた。蓋が開くと同時に、むっと熱い臭いが顔を覆った。思わず火鉢の向こうまで下がったのに、次のひと息も、その次も、同じ臭いがした。",
                "fx": "box"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "ついさっきまで香ばしかった蓮の実の匂いが、部屋のどこにも残っていない。箱の中では、ぺしゃんこの龍が一匹、こちらを見ていた。",
                "art": "E13"
              }
            ]
          },
          {
            "label": "閉じたままで、思い出を聞かせてください",
            "trust": 2,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "",
                "text": "彼は留め金から爪を離し、蓋に顎を載せた。中の龍は、月に何度か綿をほぐしても、もうふっくらとは戻らないそうだ。背中には洗っても落ちない濃い黄色の染みがあって、角のほころびは沢へ出かける前に繕ったという。"
              }
            ]
          },
          {
            "label": "僕に見せたいと思ってくれたなら、少しだけ開けてください",
            "trust": 1,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "",
                "text": "蓋が指一本ぶん浮いた。とっさに袖で鼻を覆った。昨夜の洞窟で嗅いだ臭いだ。そこに、鼻の奥がつんと痛むような酸っぱい臭いが混じっている。",
                "fx": "box"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "「少しだけ」のつもりが、もう部屋じゅう臭い。僕が涙を拭う間に、彼は平たく潰れた小さな龍の顎を、箱の縁にちょこんと載せてやった。"
              }
            ]
          }
        ],
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "もらった頃は、寝るときに顎を載せてたんだよ。あんなふうにするなんて、思いもしなかった",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "一度だけ、祭りのあとにね。朝から晩まで我慢して、部屋に戻ったら、こいつがいつもの顔で待っててさ。……一回だけなら、って",
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "それが、いつから毎晩に？",
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……その翌日から。尻をこすりつけて匂いをつけても、朝には薄くなるだろう？　それで、また夜に。こいつにはね、私の何十年分ものおならが染み込んでるんだよ",
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "",
        "text": "片角の縫い目だけ、糸が新しい。耳の裏に、もとの浅葱色がほんの少し残っていた。背中から腹にかけては、何度も同じところを濡らして乾かしたような、濃い黄色の輪がいくつも重なっている。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "E13",
        "openOnly": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "この黄色い染み、ずいぶん濃いですね。これも、おならで？",
        "anchor": 12,
        "closedText": "さっき、背中に濃い黄色の染みがあるって言ってましたけど……あれも、おならで？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ああ、それはね、昔、うっかり……ほら、あの、黄色い……",
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は卓の上を見回した。茶碗の中を覗き、煎った蓮の実を鼻で転がし、最後にもう一度、茶碗の中を覗いた。",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "お茶、こぼしたんですか？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そう！　お茶をね。……いや、待って。君が言ってくれたのに乗っかるのは、さすがにずるいな",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長い髭が二本とも、しょんぼりと卓の下へ垂れた。",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……小便だよ。私がかけた。……一度か二度なら、洗えば落ちたんだろうけど",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……何度も？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。洗って、元の匂いに戻ると、なんだかよその子みたいでね。結局、また自分でかけてしまうんだ",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……それと、一度だけ。小便をしたあと、ついでに……",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "言いかけて、彼は口を閉じた。僕の目が箱に落ちる。彼の目も、同じところに落ちた。",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……いや。君がさっき食べたばかりなのを、忘れてた",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は串に残った最後の一粒を皿に戻した。彼は黙ってお茶を足してくれた。",
        "added": true,
        "marsh": true,
        "anchor": -3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "さっきまで目を合わせてくれなかった彼が、急にそわそわし始めた。僕が湯呑みを持ち上げると、金色の目が、垂れた袖口についてくる。",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6,
        "only": 2
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……あのね。せっかく、ここまで聞いてくれたんだし。君にも少しだけ、おしっこを……あっ",
        "art": "F08",
        "only": 2
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……今、僕の袖の、どの辺にするか考えてました？",
        "only": 2
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "……袖なら、すぐ洗えるかなって。……ごめん。言ったら楽になっちゃって、つい、その先まで……",
        "art": "F08",
        "only": 2
      },
      {
        "type": "text",
        "added": true,
        "speaker": "",
        "text": "僕が袖を引っ込めるのと、彼が慌てて鼻先を箱から離すのが同時だった。",
        "only": 2
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は小さな龍を寝かせ、ぱちんと留め金を掛けた。僕が庭に面した戸を開けると、蓮の実の焦げた匂いが少しずつ戻ってきた。",
        "added": true,
        "marsh": true,
        "anchor": -3,
        "art": "",
        "fx": "vent",
        "openOnly": true
      },
      {
        "type": "text",
        "added": true,
        "speaker": "僕",
        "text": "……角の縫い目、ずいぶん細かいですね。その爪で、よくこんなにきれいに繕えましたね",
        "closedText": "……あの小さな角を、その爪で繕うの、大変だったでしょう？"
      },
      {
        "type": "text",
        "added": true,
        "speaker": "ネレヴァス",
        "text": "あの子がうちに来たとき、一緒に届いたものがあってね"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "別の文箱から出してくれたのは、たどたどしい字で一行だけ書いた手紙だった。",
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "",
        "text": "手紙『かみさまが、ひとりでさびしくありませんように』",
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕があなたの全部を受け入れるって言ったら。次は、僕があの子みたいになるんですか？",
        "anchor": 16
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あの子は嫌だって言わないから、どこまでだって、私の好きにできた。……君が相手だったら、って、考えたことはあるよ",
        "anchor": 17
      },
      {
        "type": "text",
        "speaker": "",
        "text": "火鉢の中で実が弾けた。今度は二人とも、拾いに手を伸ばさなかった。",
        "anchor": 18
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "でも、私が欲しかったのは君の返事だ。私が決めたとおりのことしか言えなくしたら、あの子をもう一匹こしらえるのと同じだね",
        "anchor": 19
      },
      {
        "type": "condition",
        "value": "else",
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "食べきれなかった分を包んで客間に戻る途中、隣の戸が開いた。彼がくわえた箱の取っ手の下に「神具」とある。",
        "anchor": 21
      },
      {
        "type": "text",
        "speaker": "",
        "text": "客間から一番遠い廊下の突き当たりで、箱を棚の上へ押しやった。蓋の隙間から出ていた浅葱色の耳が、爪に押されて引っ込んだ。",
        "anchor": 22
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "今のうちに、僕にも水門の仕組みを教えてください",
            "trust": 1,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "ああ。紙を持ってくるよ。君にもわかるように描こう"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼が広げた図面の端に、煎った実を二つ置いた。"
              }
            ]
          },
          {
            "label": "奥宮の味に近いか、一緒に食べてみませんか",
            "trust": 2,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "一つどうです？　今日は僕が煎ったんです"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……いただこう。ちょうど、口が空いたからね"
              }
            ]
          },
          {
            "label": "あの晩の話なら、僕からは誰にも言いませんよ",
            "axis": "F",
            "trust": 1,
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……箱を遠くへやれば、君も忘れられるかと思ってね"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "忘れるかどうかはわかりません。でも、黙ってる約束は守れます"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は棚を振り返った。今度は、箱を隠そうとはしなかった。"
              }
            ]
          }
        ],
        "anchor": 23
      },
      {
        "type": "condition",
        "value": "end",
        "anchor": 24
      },
      {
        "type": "stage",
        "value": "談話室・夜／祈願の鈴",
        "anchor": 25
      },
      {
        "type": "text",
        "speaker": "",
        "text": "談話室で鳴った鈴は、兄からだった。昨夜の濁流を受け止めた東の水門で、鎖が一本、切れかけている。彼は残った蓮の実をひとつかみ、紙に包んだ。",
        "anchor": 26
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "帰るまで、これ取っといてくれるかい？",
        "anchor": 27
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が頷くより早く、もう水音が遠ざかっていた。",
        "anchor": 28
      }
    ]
  },
  "C09": {
    "day": 9,
    "title": "返事",
    "events": [
      {
        "type": "stage",
        "value": "神殿の玄関・夜明け"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "夜通し待つつもりが、灯りに油を足したところで寝てしまった。膝に載せた紙包みだけは、どうにか落とさずに済んだ。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朝方、ようやく彼が戻った。角に切れた鎖を引っ掛けている。あれほど大きな龍が、僕の掌に載る紙包みを真っ先に捜した。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……あった。これを食べるまでは寝られないと思ってね"
      },
      {
        "type": "condition",
        "value": "trial"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ちゃんと止めてくれて、ありがとう。あの夜、君が手を上げたときのこと、昨日ここで袖を洗いながら、何度も考えた"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "洗いながら、また臭いを確かめたりしてませんよね？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……一度だけ。落ちたかどうかだよ。本当に。……ああ、これはもう信用がないな"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "二度すすいでくれたのは、見てましたよ"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "三度だよ。君が寝たあと、もう一度。……乾いたら返すね"
      },
      {
        "type": "condition",
        "value": "else"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "洞窟で断られたときね。朝になったら、もう私の背には乗ってくれないかと思った"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "歩いて帰るには、ちょっと遠いでしょう"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ふふ。……あの沼が遠くてよかった"
      },
      {
        "type": "condition",
        "value": "end"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "角から外した鎖の輪は、一か所が紙のように薄くなっていた。昨夜は予備の鎖でしのいだという。鍛冶屋から新しい鎖が届くのは、祭り明けの朝だ。"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "それ、僕の帰る日ですよ"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。それで、君に一つだけ、聞いておきたいんだ"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ここで過ごしたこと、村へ帰ったら、なるべく早く忘れたいかい？"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "忘れませんよ。僕だって、少しは役に立てたでしょう？",
            "trust": 2,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "今朝もだよ。……これ、一人で食べるよりうまい"
              }
            ]
          },
          {
            "label": "蓮が咲くたび、きっと思い出します",
            "trust": 1,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "白い花の下に、私の鼻先があるところを？"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "それはもう、一生"
              }
            ]
          },
          {
            "label": "僕にしか見せてくれない顔があるのに、忘れられませんよ",
            "trust": 2,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……君にしか、か。うん。そうだね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は紙包みの折り目を、何度も爪でなぞった。"
              }
            ]
          },
          {
            "label": "神様の世話までさせられるなんて、もうこりごりです",
            "axis": null,
            "trust": -4,
            "points": 0,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……君を休ませるために、部屋を用意したはずだったのにね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は包み紙の隅を指で押さえた。もう、僕の方を見ようとはしなかった。"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "僕は黙って包み紙を広げ直した。転がり出た実を、彼が爪でひとつ拾った。"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "最後の一粒を飲み込むと、彼の瞼がゆっくりと下りた。やがて玄関先に、かすかな寝息が響き始めた。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "雨が上がるまで、僕はそこに座っていた。"
      }
    ]
  },
  "L10": {
    "day": 10,
    "title": "数え方",
    "events": [
      {
        "type": "stage",
        "value": "玄関・夕／雨だれ",
        "anchor": 0,
        "origin": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "昼過ぎに起きた彼は鍛冶屋に鎖の寸法を伝えに出かけ、日が落ちかけてから帰ってきた。",
        "anchor": 1,
        "origin": 1
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "おかえりなさい",
        "anchor": 2,
        "origin": 2
      },
      {
        "type": "text",
        "speaker": "",
        "text": "一歩入った彼が、後ずさりして外へ出た。",
        "anchor": 3,
        "origin": 3
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……忘れ物ですか？",
        "anchor": 4,
        "origin": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "いや。ちょっと、もう一度やってみてくれないか",
        "anchor": 5,
        "origin": 5
      },
      {
        "type": "text",
        "speaker": "",
        "text": "戸の向こうから、わざとらしい咳払い。",
        "anchor": 6,
        "origin": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ただいま",
        "anchor": 7,
        "origin": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "おかえりなさい、ネレヴァスさん",
        "anchor": 8,
        "origin": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。もう一遍。……おや、聞いてくれないのかい？　私は水神で、君は私に捧げられた生贄だぞ？",
        "art": "F08",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "神官そっくりの、妙に鼻にかかった声だった。笑うより先に背筋が伸びた。初日の雨と、足首で締まっていく縄の感触が戻ってきた。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……おかえりなさいませ、水神様",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あれ。……違うよ。さっきみたいに、名前で呼んでほしかっただけなんだけど",
        "art": "F04",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、先にそっちを言ってください。僕、それを持ち出されたら、嫌だって言えませんから",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そうか。ごめん。今のは、私のほうがもう一遍やり直すよ",
        "art": "F08",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "また戸が閉まった。今度は咳払いの代わりに、小さな声で「お願い、お願い」と練習しているのが聞こえた。",
        "art": "B20",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ただいま。……お願い。もう一度、私の名前を呼んでくれるかい？",
        "art": "F04",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "おかえりなさい、ネレヴァスさん",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長い尾が大きくしなった。玄関の水を全部掻き出しそうな勢いだった。",
        "anchor": 9,
        "origin": 9
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "参ったな。君が来た頃は、あと何晩で帰ってくれるか数えてたんだよ",
        "anchor": 10,
        "origin": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "今朝はね、あと五晩しかないと思ったら、もう寝るのが惜しくなってね",
        "anchor": 11,
        "origin": 11
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ずいぶんぐっすり寝てましたよ",
        "anchor": 12,
        "origin": 12
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。夢でも聞いてた。君の、おかえりを",
        "anchor": 13,
        "origin": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼の髭が頬に触れた。いつもならすぐに引っ込むそれを、僕は指に巻いて引き留めた。",
        "anchor": 14,
        "origin": 14
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "明日もここで待ってます",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "困った。明日は出かける用がない。……庭まで行ってこようか"
              }
            ]
          },
          {
            "label": "今度は僕を、あの沼で迎えてください",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "じゃあ、君の足が沈まないところに、桟橋を一本架けなきゃね"
              }
            ]
          },
          {
            "label": "ほかの人にも、そんな甘い声で「ただいま」って言うんですか？",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……君だって、私以外の誰に、こんなことをするんだい？"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "指の間で髭がゆっくりと返事をした。"
              }
            ]
          }
        ],
        "anchor": 15,
        "origin": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が離すまで、彼は玄関の低い鴨居に頭をぶつけたまま待っていた。",
        "anchor": 16,
        "origin": 16
      }
    ]
  },
  "L11": {
    "day": 11,
    "title": "ひと晩の休み",
    "events": [
      {
        "type": "stage",
        "value": "談話室・夜／鈴を布に包む",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼が神具を外す。首の下に縄の跡がくっきり残っていた。指の腹で押してやると、喉の奥で小さく音が鳴った。",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ここですか？",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん、そこ……。ああ、もうちょっと待って。昼からずっと、君が来るまでと思って我慢しててね",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……どっちを？　おならですか、僕を抱きしめるほうですか",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……両方言っていいとは思わなかった",
        "anchor": 5
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "戸を開けてきます。おならの後は、ぎゅっとしてくださいね",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "added": true,
                "speaker": "",
                "text": "僕が戸に手をかけると、彼が腰を浮かせた。池の縁から蛙の声がする。",
                "art": "E12"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "ネレヴァス",
                "text": "待ってるよ。今夜は、君の合図があるまで",
                "art": "E12b"
              },
              {
                "type": "text",
                "added": true,
                "speaker": "",
                "text": "蛙が一匹、卓に跳び乗った。彼は恨めしそうに、声の主を見やった。",
                "art": "E12c"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "僕が戸を引く間、彼は背筋を伸ばして律儀に待っていた。",
                "art": "F17"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "どうぞ。今日は予告、一回でいいですよ",
                "art": "F18"
              },
              {
                "type": "gas",
                "slot": 2
              },
              {
                "type": "text",
                "speaker": "",
                "text": "戸を開けた途端、風が逆に吹いた。古い卵を割ったときの、あの鼻の奥に刺さる臭いだ。息を吸い直すたびに咳が出て、とうとう卓に手をついた。"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……おい、息はできるかい？　胸、痛くない？　顔を見せておくれ",
                "art": "F15",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼の前脚が、僕の背中をゆっくり上下した。咳が治まってからも、僕がひと息吸って吐くのを、三度、黙って見届けてくれた。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……もう平気です。ちょっとむせただけ。ほら、普通にしゃべれるでしょう？　大丈夫ですよ",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……ほんとに？　じゃあ、もう一発いけるね？",
                "art": "F17",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "gas",
                "slot": 3
              },
              {
                "type": "text",
                "speaker": "",
                "text": "返事をする暇もなかった。ぶるるっ、とさっきよりずっと長い。開きかけた口に、生ごみの桶をひっくり返したような臭いがまともに入った。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "っ、げほ……！　大丈夫って、咳の話ですよ！　今の、口の中まで味が……",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "やっぱり、味もするんだね。……それなら、初めから口のほうへ向けたら、君、どんな顔をするんだろう",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "いま僕がどんな顔をしてるか、先に見てもらえます？",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……うん。涙、ここまで流れてる。ちょっとじっとしてて。拭いてあげるから",
                "art": "F16",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "gas",
                "slot": 4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "髭が頬を撫でた。右目を拭ってくれる途中で、またひとつ。今度は酸っぱくて、鼻の奥がきゅうっと痛んだ。左目の涙は、拭われるより早くこぼれた。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……拭いてくれるのはありがたいんですけど、どうして拭きながら出すんですか",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "えっ。……両方いっぺんにできるから。……あれ、今の、さっきより臭かった？",
                "art": "F15",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "本気で不思議そうに首を傾げた。さっき僕の息を数えてくれたのも、今、期待に目を輝かせているのも、どっちもこの人だ。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……鼻が痛いのは今のです。臭いのは、ひとつ前",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そうかい。……ねえ、君がさっき頼んでくれた、ぎゅっとするやつ。今してもいい？",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "やっとですか。じゃあ、こっちを向いて……",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "ふふ。こっちのお尻に、君から抱きついてみるのはどう？　洞窟で、ずいぶん気に入ってくれたみたいだったから",
                "art": "F14",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5,
                "otherwise": "ふふ。私のお尻に、君から抱きついてみるのはどう？　……さっきから、君のほうからも触ってくれないかなって思っててね"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "一歩、また一歩。僕が腕を広げるより早く、彼が後ろ向きに寄ってきた。肩甲骨がこつんと壁に当たる。",
                "art": "F17",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "ちょっと、近い……！　これ、僕が抱きついてるように見えます？",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "両腕を回しても、尾の付け根の半分にも届かない。片側から太腿、反対から丸くしなる尾。壁との間にすっぽり収まって、膝も動かせなくなった。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "頬が太腿に沈んだ。温かくて、ゆっくり押し返してくる。あの晩、踏ん張るだけで僕の腕まで持ち上げた脚と同じだなんて、目を閉じると信じられない。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6,
                "otherwise": "頬が太腿に沈んだ。温かくて、ゆっくり押し返してくる。あの濁流の中で僕を支えた脚が、こんなに柔らかいなんて、知らなかった。"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "……やっぱり、お尻はくさい。三度も続けて出した残り香が、尾の付け根と腿の間に、まだむっとこもっていた。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "",
                "text": "でも、息をするたび、その奥に彼自身の、日に焼けたような香ばしい匂いが戻ってくる。僕は一度浮かせた頬を、そっと同じくぼみに戻した。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……そこ、気に入った？",
                "art": "F14",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……柔らかいです。あと、ものすごく臭い。……両方、聞きたかったんでしょう？",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "うん。……でも、君がもう一度くっついてくれたのが、いちばん嬉しかった",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そのまま……もうちょっとだけ。君の指が、鱗の一枚一枚に引っかかるの、わかるんだ",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……それで、さっきから、どうして僕の口ばっかり見てるんです？",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "笑わないで聞いてくれる？　おならを飲んでほしい、っていうのも……ふふ、変な言い方だね。水でもないのに",
                "art": "F17",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "次のが出た瞬間に、口を開けて、思いっきり息を吸ってみてくれないかな。……お願い。一度でいいから、どんな味だったか、君の言葉で聞きたいんだ",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "その前に、ちょっと腰を引いてください。これじゃ息を吸う隙間もないです",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "慌てて腰が引けた。背中に風が通ったのに、僕の両腕は、まだ彼に回したままだった。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……ひと息だけですよ。僕が二回叩いたら、離れてくださいね",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "うん。二回だね。……ああ、君の手、あったかいなあ",
                "art": "F17",
                "added": true,
                "vigil": true,
                "closeup": true,
                "anchor": -5
              },
              {
                "type": "gas",
                "slot": 5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "腕の中で低い音がびりびり震えた。吸ってみたのはほんの一瞬だ。濃い泥の苦みが舌の付け根に残った。掌で二度叩くと、すぐに尾が緩んだ。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……はあ。やっと、すっきりした。……あっ、ごめん、背中は痛くなかったかい？　それで、その……味は？",
                "art": "F13",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "背中は平気です。……苦い。焦げた薬草を噛まされたみたい。僕、明日からもっと早く会いに来ます。お昼から溜めておかれたら、たまらないから",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "本当かい？　……嬉しいなあ",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "壁から背中を離して両腕をほどくと、彼の鱗に僕の掌の跡が白く曇っていた。彼はそれが消えるまで、にこにこと眺めていた。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼が差し出した水を一杯、息もつかずに飲み干した。冷たい水でようやく口の中がさっぱりしたところで、背後で、ころん、とお腹が鳴った。",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "あ。……もう一発、降りてきた。ごめんね？",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "gas",
                "slot": 2
              },
              {
                "type": "text",
                "speaker": "",
                "text": "ぷっ。短い音に油断した。鼻から息を抜いた途端、傷んだ玉ねぎの、つんと辛くて甘ったるい臭いが突き抜けた。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "っ……水、もう一杯。……さっきの、すっきりしたっていうのは？",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "私もそう思ったんだよ。……今の、そんなに臭かった？",
                "art": "F15",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "ええ。せっかく飲んだ水まで、玉ねぎの味がします",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼は嬉しそうに二杯目を注いだ。今度は僕が飲み終えるまで、お腹に耳を当てさせてもらった。",
                "art": "F13",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "",
                "text": "ようやく尾鰭が風を起こした。庭に向かって一度、二度。髪が顔にかかるたびに、彼の爪がそっとよけてくれた。",
                "art": "F19",
                "fx": "vent",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……今度こそ、僕を抱きしめてくださいね。前脚で、正面から",
                "art": "F19"
              }
            ]
          },
          {
            "label": "庭に出ましょうか。外なら僕も平気です",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "stage",
                "value": "庭・夜／蛙"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "池のほとりに腰を下ろすと、今夜は蛙が先に鳴いた。"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "今のは私じゃないからね"
              },
              {
                "type": "gas",
                "slot": 4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……今度のは？"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "私だ。立派なもんだろう？"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "笑った拍子に思いっきり吸い込んだ。傷んだ魚のはらわたみたいな臭いに喉がひくついた。咳き込む僕の背で、池の蛙がぴたりと鳴きやんだ。"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……おい、息はできるかい？　胸、痛くない？　顔を見せておくれ",
                "art": "F15",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "彼の前脚が、僕の背中をゆっくり上下した。咳が治まってからも、僕がひと息吸って吐くのを、三度、黙って見届けてくれた。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……もう平気です。ちょっとむせただけ。ほら、普通にしゃべれるでしょう？　大丈夫ですよ",
                "added": true,
                "vigil": true,
                "closeup": true,
                "reaction": true,
                "anchor": -6
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……ほんとに？　じゃあ、もう一発いけるね？",
                "art": "F17",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "gas",
                "slot": 3
              },
              {
                "type": "text",
                "speaker": "",
                "text": "返事をする暇もなかった。ぶるるっ、とさっきよりずっと長い。開きかけた口に、生ごみの桶をひっくり返したような臭いがまともに入った。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "っ、げほ……！　大丈夫って、咳の話ですよ！　今の、口の中まで味が……",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "やっぱり、味もするんだね。……それなら、初めから口のほうへ向けたら、君、どんな顔をするんだろう",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "いま僕がどんな顔をしてるか、先に見てもらえます？",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……うん。涙、ここまで流れてる。ちょっとじっとしてて。拭いてあげるから",
                "art": "F16",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "gas",
                "slot": 4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "髭が頬を撫でた。右目を拭ってくれる途中で、またひとつ。今度は酸っぱくて、鼻の奥がきゅうっと痛んだ。左目の涙は、拭われるより早くこぼれた。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……拭いてくれるのはありがたいんですけど、どうして拭きながら出すんですか",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "えっ。……両方いっぺんにできるから。……あれ、今の、さっきより臭かった？",
                "art": "F15",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "本気で不思議そうに首を傾げた。さっき僕の息を数えてくれたのも、今、期待に目を輝かせているのも、どっちもこの人だ。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……鼻が痛いのは今のです。臭いのは、ひとつ前",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そうかい。じゃあ、最後のも、ちゃんと比べておくれ",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "gas",
                "slot": 5
              },
              {
                "type": "text",
                "speaker": "",
                "text": "腹の奥でごろごろ鳴っていたものが、長く、細く抜けていく。僕の肩に預けた顎が、少しずつ重たくなった。",
                "art": "F18",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……はあ。やっとすっきりした。ねえ、今のは？",
                "art": "F13",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "……一番、長い。あと、漬物の樽に頭を突っ込んだみたいに酸っぱいです。……明日から、僕、もっと早く会いに来ます",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "本当かい？　……嬉しいなあ",
                "art": "F14",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "僕がどうしてそう言ったのかは、最後までわかってもらえなかった。",
                "added": true,
                "vigil": true,
                "anchor": -4
              },
              {
                "type": "text",
                "speaker": "",
                "text": "池の向こうで、一匹だけ蛙が鳴き始めた。冷えた足をさすりながら談話室に戻ると、彼が先に座って、僕のために前脚を広げた。",
                "art": "B08F13",
                "fx": "fade",
                "added": true,
                "vigil": true,
                "anchor": -4
              }
            ]
          },
          {
            "label": "今夜は、抱きしめてくれるだけでいいです",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……うん。そう言われるのも、なかなかいいな"
              },
              {
                "type": "text",
                "speaker": "",
                "text": "少し席を外して戻ってくると、彼は畳の上で両前脚を広げて僕を待った。"
              }
            ]
          }
        ],
        "anchor": 6
      },
      {
        "type": "stage",
        "value": "談話室・夜／神具なし",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "",
        "text": "卓を脇へ寄せて、僕は彼の胸に身を預けた。前脚の内側は思いのほか柔らかい。鼻先が髪を分けて、耳の裏をそっと撫でる。",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……変だね。君を抱きしめたら、私のほうがほっとしてる",
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が身じろぎすると、前脚の力が少し緩んだ。離れたぶんだけ、今度は僕のほうから寄りかかった。",
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "明日も、ここに座ってくれる？　……明日の私は、朝から君を待ってしまいそうだ",
        "anchor": 11
      }
    ]
  },
  "L12": {
    "day": 12,
    "title": "村からの手紙",
    "events": [
      {
        "type": "stage",
        "value": "水門小屋・昼／歯車"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "水番が引き揚げたあとの小屋に、供え物の包みがあった。宛名は水神様。封のない手紙を開いた彼が、黙って僕に差し出した。兄の字だった。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "手紙『弟は暗い場所が苦手です。せめて明るい所に置いてやってください』"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は、久しぶりに自分の葬式のことを考えた。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……生きていると知らせよう。私の印を添えて、鐘が鳴ったらすぐに届くように"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "もし、僕が帰らなくても？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "なおさらだよ。君を待ってる人のこと、私に忘れさせないでくれ"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "兄に、水番を何人くらい集められそうか聞いてみます",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "帳場で人足の手配をしてましたから。手紙でも、誰に声を掛ければいいかは伝えられます"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "じゃあ、水番に手紙を運んでもらおう。水門を見に来るたびに、返事も受け取れる"
              }
            ]
          },
          {
            "label": "兄にも、ここの蓮の実を食べさせたいです",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "僕",
                "text": "昔は沼で採れたって、よく祖父が話してました"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そのお祖父さんに、よく横取りされたかもしれないな"
              }
            ]
          },
          {
            "label": "兄には僕から、好きな相手ができたと書きます",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……それ、誰だか私が聞いてもいいかい？"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "ほかに誰と出会うんですか、ここで"
              },
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "いや、字にしてもらえるとは、思ってなくてね"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "『生きています。ご飯も食べています』。二人で考えた書き出しのあとに、僕の用件を書いた。最後に一行ぶん空け、封をせずに文箱へ戻した。僕がどこで暮らすかは、まだ書けない。"
      }
    ]
  },
  "L13": {
    "day": 13,
    "title": "帰り道の先",
    "events": [
      {
        "type": "stage",
        "value": "帰還の水路・夕／灯籠を一つ流す",
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "試しに流した灯籠が、村の方へ向かってゆっくり遠ざかる。流れの先で小さな明かりがもう一つついた。村の水番が、こちらの灯りに気づいてくれたらしい。",
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "村へ帰るなら、あの灯りを目印に私が送るよ。……その前に、私の願いを聞いてくれるかい",
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君が好きだ。君が私のことを何にも褒めてくれない日でも、たぶん、ずっと",
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "最後の「たぶん」が妙に正直で、僕は彼の下顎に額を押し当てた。",
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕も好きです。……あのね。祭りが明けたら、二人でどうしたいか、ずっと考えてたんです",
        "anchor": 5
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "僕が帰ってこられるように、神殿に一部屋、残しておいてください",
            "trust": 0,
            "axis": "D",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "じゃあ、あの部屋の札を君の名前に替えよう。たとえ月に一度しか使わなくたって、空けておくよ"
              }
            ]
          },
          {
            "label": "いつか、あの沼で二人で暮らせませんか？",
            "trust": 0,
            "axis": "M",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……まず水門をどうにかしよう。今ならその先のことも、考えられそうだ"
              }
            ]
          },
          {
            "label": "神様の顔をしなくていい時間には、真っ先に僕を呼んでください",
            "trust": 0,
            "axis": "F",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "呼んだら、返事をしてくれる？　どんな私でも？"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "聞こえるところにいるときは、必ず"
              }
            ]
          }
        ],
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今の答え、明日の朝に変わっててもいいからね",
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、明日も聞いてください。僕も、あなたに聞きますから",
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "じゃあ、明日の晩も少し、私にくれるかい。君にしか頼めないことがあるんだ",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……その、嬉しそうに尾を上げる癖。そろそろ僕にもわかってきましたよ",
        "added": true,
        "vigil": true,
        "anchor": -4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "まだ何も言ってないのに。……ふふ。明日は、うんと早く仕事を済ませてくるよ",
        "art": "F14",
        "added": true,
        "vigil": true,
        "anchor": -4
      },
      {
        "type": "text",
        "speaker": "",
        "text": "灯籠はもう、村の明かりに紛れて見えなかった。僕は、兄への手紙に残した一行のことを考えていた。",
        "anchor": 9
      }
    ]
  },
  "B10": {
    "day": 10,
    "title": "客人",
    "events": [
      {
        "type": "stage",
        "value": "玄関・夕／雨だれ"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "おかえりなさい"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ああ、ご苦労だったね。もう出迎えなくていいんだよ"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鈴から滴る水を拭こうと伸ばした手が、宙に浮いた。彼はもう自分で手拭いを取っていた。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "玄関の畳に、僕の草履が揃えてあった。新しかった鼻緒が少し柔らかくなっている。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あと五晩だ。君も、早く帰りたいだろう？"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "はい。兄が、僕がいなくなって、どうしているか……"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "安心してくれ。約束は守るよ"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は僕の足元をじっと見ていた。片方の鼻緒がねじれていた。僕が指さすと、彼は器用に爪を差し入れ、兄の結び目をほどかずに直してくれた。"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "村に着いたら、誰に神印を見せればいいんですか？",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "印を見せて、神官に名を告げる。それで君の役目は終わりだ。……私の役目もね"
              }
            ]
          },
          {
            "label": "僕を送り届けたら、奥宮で少し休んではどうですか？",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "あそこなら、私がいなくなっても、誰も捜しに来ないだろうね"
              }
            ]
          },
          {
            "label": "あの晩のことは、僕の胸にしまっておきます",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……うん。今のところは、君しかね"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "その晩から、僕の膳は客間の前に置かれるようになった。蓋つきの椀は、いつまでも温かかった。"
      }
    ]
  },
  "B11": {
    "day": 11,
    "title": "御供の行く末",
    "events": [
      {
        "type": "stage",
        "value": "旧祭祀室・昼／返礼の祭具を仕分ける"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帰りの作法を調べていたら、祭文の裏に何代もの神官の書き込みがあった。"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "『御供の行く末を、人の身にて問うべからず』……僕がどうなったかは、誰も尋ねちゃいけない？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昔はね、供えた鹿を私が食べたか、泥に還したかで、毎年揉めていたんだよ"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "そこへ、いつから人間を？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "大水の年に一人。私が堤を塞いだ翌朝、雨がやんだ。あの子のおかげということになった"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……その人も、ここで十五日？"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "その頃はまだ、帰す道を作ってなかったんだ"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は返礼用の縄を一本ずつ、同じ長さに巻いていった。"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "次の祭りまでに、生贄をやめるよう村の人たちを説得しましょう",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "君もそう思うかい。……何度言ったか、今度は数えておこうかな"
              }
            ]
          },
          {
            "label": "昔の沼に戻したら、もう祭りをしなくて済みますか？",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "村の半分が水に浸かるよ。昔の私なら、そこまで考えなかっただろうけどね"
              }
            ]
          },
          {
            "label": "僕が帰らなくても、誰も確かめに来ないんですね",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……確かめに来た人は、今まで一人もいないね"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "最後の一本だけ巻き方が違っていた。雨を吸えば吸うほど締まる、あの日の足の結び方だった。"
      }
    ]
  },
  "B12": {
    "day": 12,
    "title": "格子の向こう",
    "events": [
      {
        "type": "stage",
        "value": "客間・夜／微かな鈴"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "庭に面した戸が細く開いていた。濡れ縁の向こうから「今日はね」と聞こえた。少し間があって、「今日はね」ともう一度。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "廊下で足音が止まった。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……起きてるかい。君、あの夜、何が一番嫌だった？"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "どう答えても、あなたが僕を帰してくれるかどうか、気にしながら喋ってることです"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長い沈黙のあと、戸の向こうで鈴が鳴った。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そうか。私は、そんなこともわからなくなってたのか"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "十五日目に帰してくれれば、それで十分です",
            "trust": 0,
            "axis": "D",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "そうだね。明日は、私もきちんと神具をつけて来よう"
              }
            ]
          },
          {
            "label": "一度、僕の声も届かないくらい遠くへ行って、休んだらどうですか？",
            "trust": 0,
            "axis": "M",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "君の声だけなら、戸を閉めればいい。……祈りの方は、どこまで行けば聞こえないのかな"
              }
            ]
          },
          {
            "label": "聞きたいことがあるなら、その場で聞いてください。今夜はもう寝たいんです",
            "trust": 0,
            "axis": "F",
            "points": 1,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……聞いたら、そのたびに君は答えてくれるんだね？"
              },
              {
                "type": "text",
                "speaker": "僕",
                "text": "そういう約束はしてませんよ"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "濡れ縁の板が、端から順に小さく鳴った。僕は足音が遠ざかるのを待って、戸をもう少し開けた。"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "部屋の前に置かれた夜食を取る。煎った蓮の実。焦げた一粒を除いて、全部きれいに殻が剥いてあった。"
      }
    ]
  },
  "B13": {
    "day": 13,
    "title": "返すもの",
    "events": [
      {
        "type": "stage",
        "value": "談話室・夕／文箱と印泥"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕の名を記した帰還の札に、あと一つだけ、印のための空白があった。"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "村から手紙が来たよ。弟を明るい所に置いてくれって。……本当に、いい兄さんだね"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "だったら明後日、僕を兄のところまでお願いします"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。……君はここを出たら、私のことをどんな神だったと話す？"
      },
      {
        "type": "choice",
        "options": [
          {
            "label": "「村を守ってくださる、清らかな水神様だった」と伝えます",
            "trust": 0,
            "axis": "D",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……うまいね。神官が喜びそうだ"
              }
            ]
          },
          {
            "label": "「本当は、静かな沼でのんびりしたかったんだ」って話します",
            "trust": 0,
            "axis": "M",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "その沼の場所だけは、話さないでくれるかい"
              }
            ]
          },
          {
            "label": "僕にだけ話してくれたことは、村の誰にも話しません",
            "trust": 0,
            "axis": "F",
            "points": 3,
            "reply": [
              {
                "type": "text",
                "speaker": "ネレヴァス",
                "text": "……じゃあ、あれを知ってる人は、ずっと君一人きりか"
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は札を文箱に収めた。僕は荷物をまとめながら、この神殿で一度も鍵のかかった戸を見なかったことを思い出した。"
      }
    ]
  },
  "LOVE1": {
    "day": 14,
    "title": "神様の休息",
    "events": [
      {
        "type": "stage",
        "value": "水門小屋・夜／槌の音",
        "anchor": 0,
        "origin": 0
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日の沼の話、朝まで考えていたよ。まずは休みを取って、一日、二人であそこで過ごしたいね",
        "art": "B23F05",
        "anchor": -8,
        "extra8": true,
        "when": "M"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日、真っ先に呼べと言ってくれただろう。私、夕方になると、誰よりも先に君の顔が見たいんだ",
        "art": "B23F05",
        "anchor": -8,
        "extra8": true,
        "when": "F"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "まずは一緒に夕飯を食べませんか。夜中まであなたの帰りを待たずに済むように、僕にもちょっと考えがあるんです",
        "anchor": 1,
        "origin": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……じゃあ、君が帳場を出る頃には私も上がれるように、仕事を減らすところから始めようか",
        "anchor": 2,
        "origin": 2
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は帳場の古い勘定を覚えている限り書き出した。水番三人、油ひと瓶、夜食六人前。最後の数字だけは帳簿を読むたびに不思議だった。",
        "anchor": 3,
        "origin": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "一人二食だよ。夜通し働けば、夜中にも明け方にも腹が減るだろう？",
        "anchor": 4,
        "origin": 4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "あなたの分は？",
        "anchor": 5,
        "origin": 5
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私はほら、祈られると元気が出ることになってるから",
        "anchor": 6,
        "origin": 6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "それ、誰が言い出したんです？",
        "anchor": 7,
        "origin": 7
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……昔の私だねえ",
        "anchor": 8,
        "origin": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帳面の六を八に直した。彼が横から爪で、その隣に猪一頭と書き足した。",
        "anchor": 9,
        "origin": 9
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帳面を閉じると、彼が僕の袖をちょんと引いた。小屋の裏で、竹の樋から湯気が立っている。",
        "art": "B17F08",
        "fx": "fade",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 10,
        "still": "E41"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あのね。今夜、一緒にお風呂に入らないかい？　その……背中を洗ってもらいたくて",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 11,
        "still": "E41"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕でよければ。いつもはどうやって洗ってるんです？",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 12,
        "still": "E41"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "向こうの岩にこう、背中をこすりつけて……あ、笑ったね",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 13,
        "still": "E41"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "岩の角が見事に丸くなっていた。金環を外してやると、彼は石の湯船の脇に腹ばいになった。僕の前に、端の見えない青緑の背中が延びた。",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 14,
        "art": "F13",
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "これ、向こうまで行ったら僕の方が汗だくですよ。……ここ、痛くないですか？",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 15,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "水門の梁が当たるんだ。そこは、指の腹でそっと……そう。ああ、いいねえ",
        "art": "F20",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 16,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鱗の縁に詰まった細かい砂を、濡らした布で一枚ずつ拭った。湯をかけるたび、背中の強張りがほどけていく。",
        "anchor": -8,
        "extra8": true,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ついでに、角の後ろもいい？　それからこっちの鰭と……",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……お腹まで？　背中だけって言いましたよね",
        "anchor": -8,
        "extra8": true,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "半分だけきれいになったら、残りの半分が気になってしょうがないんだよ",
        "art": "F14",
        "anchor": -8,
        "extra8": true,
        "still": "E42"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ごろんと横を向いた拍子に、尾が桶を三つもなぎ倒した。僕はもう笑いっぱなしで、最後の一つを拾いに、彼のお尻のそばまで回った。",
        "anchor": -8,
        "extra8": true,
        "still": "E42b"
      },
      {
        "type": "gas",
        "slot": 3,
        "origin": 17,
        "anchor": 17
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ぶっ。耳のすぐ横で鳴った。何日も水を替えなかった花瓶の、あの鼻にくる臭い。拾った桶を、また落とした。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 18,
        "still": "E42b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ごめん！　今のは、君が尾の裏をくすぐるから……あっ",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 19,
        "still": "E42b"
      },
      {
        "type": "gas",
        "slot": 4,
        "origin": 20,
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "うわっ、また！　今度は卵が腐ったみたいな……！　僕、もう手を離してましたよ！",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 21,
        "still": "E42b"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "振り返った彼の口元が、いかにも愉快そうに緩んだ。僕は頭から一杯、ぬるい湯をかけてやった。",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 22,
        "still": "E42b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ふふ。君、私にお湯をかけるときは、ちゃんと耳を押さえてくれるんだね",
        "art": "F14",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 23,
        "still": "E42b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "耳に入ると嫌でしょう。ほら、今度は僕が浸かる番です。ちょっと詰めてください",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 24,
        "still": "E42b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "おいで。底が深いから、私の前脚に腰かけるといいよ",
        "art": "F20",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 25,
        "fx": "vent",
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "肩まで沈むと、ようやく息がつけた。湯の中で彼の爪がゆっくり曲がり、僕が滑り落ちないように膝の裏を支えてくれた。",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……こんなに広いのに、一人で入ってたんですか",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "狭いと思ってたよ。君がいると、こっち半分、まるまる余っちゃうね",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "その、僕たちがくっついている方の水面が、大きく盛り上がった。",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "gas",
        "slot": 5,
        "origin": 26,
        "anchor": 26
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ごぼん、と特大の泡が弾けた。顔に湯が跳ねた次の瞬間、魚のはらわたを夏の日向に放り出したような臭いが、湯気と一緒に押し寄せた。",
        "art": "F08",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 27,
        "bubble": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "くさっ……！　せめて反対側でやってくださいよ！",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "いや、今のはもう、湯の中に出たら、どこへ行くかまでは……",
        "art": "F08",
        "anchor": -8,
        "extra8": true,
        "still": "E43"
      },
      {
        "type": "gas",
        "slot": 2,
        "origin": 28,
        "anchor": 28
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……あ。小さいのも、そっちに行ったね",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 29,
        "bubble": true,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "うっ……小さいくせに、さっきより臭い。……なんで、そんなに嬉しそうなんですか",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6,
        "origin": 30,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "いつもはね、泡が割れて、それっきりだろう。今日は君が、いちいちこっちを向いてくれるから",
        "art": "F16",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6,
        "origin": 31,
        "still": "E43"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "頬に張りついた髭をよけてやると、彼は目を閉じた。湯が竹の節を打つ音が、急に大きく聞こえた。",
        "art": "F20",
        "anchor": -8,
        "extra8": true,
        "still": "E43b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "明日、ひとりでここに入ったら、私、あの岩を見ただけで寂しくなるよ",
        "anchor": -8,
        "extra8": true,
        "still": "E43b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……明日は無理でも、また洗いに来ますよ。あの岩よりは上手でしょう？",
        "anchor": -8,
        "extra8": true,
        "still": "E43b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。ずっと。……あ、上がる前に、そこの樋でよく流してね。肩まで。もう一度",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E43b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "さっきから三度目です。……まさか、まだ何か？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "お湯に浸かって、ほっとするとね。昔からつい、小便が……",
        "art": "F08",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……今、しました？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "だからそこ、もう一度、よく流して……",
        "art": "F15",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "次からは先に済ませてください。絶対ですよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "次も一緒に入ってくれるのかい？",
        "art": "F14",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "そこだけ聞き取るな！",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "私室に戻っても、彼は上機嫌だった。膝に顎を預けられ、僕は髭を一本ずつ乾いた布で挟んだ。",
        "art": "B11F20",
        "fx": "fade",
        "anchor": -8,
        "extra8": true,
        "still": "E44"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……私ね、明日から仕事が減るのが、少し怖いよ。君がここに通う用まで、なくなる気がして",
        "anchor": -8,
        "extra8": true,
        "still": "E44"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "用なら、たった今、山ほど増えたじゃないですか",
        "anchor": -8,
        "extra8": true,
        "still": "E44"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼が前脚で帳面を引き寄せた。夜番の下の小さな空欄に、爪で器用に枠を引く。",
        "art": "F16",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "『ネレヴァスの世話』。……どうかな",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕が夕飯に来るって約束だけじゃ、足りませんか",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……約束より、当番のほうが、君は休まないだろう？",
        "art": "F21",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……明日は兄のところに帰ります。これからも実家に住んで、昼は村の帳場で働きます。そこは、譲れませんよ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。君のお兄さんに、君の寝床を片づけてくれなんて、私からは言えないよ",
        "art": "F16",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "その代わり、五日に一度、仕事が引けたらここへ来ます。二人で夕飯を食べて、一緒にお風呂に入って、夜明けには村に戻る。……どうです？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "五日に一度。……間が四晩もあるね",
        "art": "F21",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "これでも帳場の休みは全部、あなたにあげるんです。水門の手伝いに通うんじゃありませんよ。僕だって、恋人とゆっくり過ごしたいんですから",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "「恋人」のところで、膝の上の頭がぐっと重くなった。僕は筆を取り、祭り明けの五日後に自分の名を書いた。その下に、まっすぐ線を引いた。",
        "art": "F16",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 32
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……一晩だけ？　その線の下は？",
        "art": "F16",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 33
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "その先は、自分で僕を誘ってください。仕事がなくても、背中が痒くなくても",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 34
      },
      {
        "type": "text",
        "speaker": "",
        "text": "筆を洗い終わる前に、膝の上で紙をめくる音がした。",
        "art": "F13",
        "fx": "vent",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 35
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "じゃあ、その五日あとも、私と一緒にいてくれる？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 36
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ええ",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 37
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "その次は？　……そのまた五日あとも？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 38
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ひと月ぶん返事をしたところで、彼が次の頁をめくった。日付を数える爪がふと止まった。",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 39
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "もし、その日に君が来なかったら？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "病気や大水のときは、水番に伝言を頼みます。別の日にしましょう",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "じゃあ、何も言わずに、私のところへ来るのが嫌になったときは？",
        "art": "F21",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……そんな日が来ると思うんですか",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "来ないと思ってるうちに決めておきたいんだ。君のことを、いい子で待っていられるうちに",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は僕の筆を借り、帳面の見返しに、丁寧な字で三行書いた。",
        "art": "B11+09_3",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "『五日ごと、日暮れに神殿で会う。都合の悪い日は、日暮れまでに水番へことづける。何の知らせもなく夜半を過ぎたら、水神が自ら迎えに行く』",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "迎えにって、村の桟橋まで？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君の家まで。迎えに行ったら、今度は私が君の家に泊まるよ。次の約束の日、二人でここへ来られるまで、ずっと",
        "art": "F14",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "水神様がうちの戸口に座ってたら、兄も、近所の連中も、仕事になりませんよ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。だからきっと、みんなで君を時間どおりに帰してくれるよ。……ほら、私の御供なんだから、五日に一度くらいはね？",
        "art": "F08",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "この前、玄関で僕を笑わせようとした、神官の声だ。今度は彼の爪が、僕の署名を待つところでじっと止まっている。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……あなたが水門で無理をして帰ってこない晩は、僕が迎えに行きます。神官の前でも、あなたを名前で呼びますよ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "それも書いて。そこ、私の名前の隣に",
        "art": "F20",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "二人で署名した。彼は僕の字に鼻先を寄せ、墨を少しつけたまま、夜番の槌が鳴るまで次の約束をねだった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "兄への手紙には『明日、うちに帰るよ。帳場の席をひとつ空けておいてくれ』と書き足した。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "stage",
        "value": "15日目・帰還の水路／祭明けの鐘",
        "anchor": 10,
        "origin": 40
      },
      {
        "type": "text",
        "speaker": "",
        "text": "祭り明けの鐘が鳴った。神印を押した帰還の札と、兄への手紙を懐にしまった。水路の途中で別れるはずの彼は、僕を背に乗せたまま、とうとう村の桟橋まで来てしまった。",
        "anchor": 11,
        "origin": 41
      },
      {
        "type": "text",
        "speaker": "",
        "text": "兄は僕を抱きしめる前に、僕の足に草履が二つとも残っていることを確かめた。",
        "anchor": 12,
        "origin": 42
      },
      {
        "type": "text",
        "speaker": "兄",
        "text": "お前、もう二度と、あんな舟には乗るなよ",
        "anchor": 13,
        "origin": 43
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "うん。今度はうちの舟で行くよ。……五日に一度、あの人と会う約束をしたんだ",
        "anchor": 14,
        "origin": 44
      },
      {
        "type": "stage",
        "value": "ひと月後・神殿の私室／夕立",
        "anchor": 15,
        "origin": 45
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は実家で兄と暮らし、帳場へ復帰した。五日ごとの夕方だけは、帳場の戸を早く閉め、自分で舟を漕いで神殿へ通っている。",
        "anchor": 16,
        "origin": 46
      },
      {
        "type": "text",
        "speaker": "",
        "text": "今夜も、神殿に借りた部屋で遅い夕飯だ。棚の上の布の龍が、冷めていく二人分の飯を見張っている。",
        "anchor": 17,
        "origin": 47
      },
      {
        "type": "stage",
        "value": "CG LOVE1 南の堤の話",
        "anchor": 18,
        "origin": 48
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ただいま。……今夜も、背中を洗ってくれるかい？",
        "anchor": 19,
        "origin": 49,
        "art": "F14+03_2"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "先にご飯です。……今夜の当番、誰に頼んだんです？",
        "anchor": 20,
        "origin": 50
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "堤は水番に。私のほうは、君に。……まず愚痴からでいいかい",
        "anchor": 21,
        "origin": 51
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "どうぞ。今日は西と東、どっちです？",
        "anchor": 22,
        "origin": 52
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "聞いて驚け。……南だ",
        "anchor": 23,
        "origin": 53
      },
      {
        "type": "text",
        "speaker": "",
        "text": "笑ってしまって、口づけは彼の鼻先をかすめた。もう一度、と言う前に、大きな顎が僕の膝へ降りてくる。",
        "anchor": 24,
        "origin": 54
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今日は、何にも役に立たなかったよ",
        "anchor": 25,
        "origin": 55
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "そりゃよかった。南は水番だけで済んだんですね",
        "anchor": 26,
        "origin": 56
      },
      {
        "type": "text",
        "speaker": "",
        "text": "膝の上で目を丸くした彼は、しばらくして、小さく「そうか」と言った。",
        "anchor": 27,
        "origin": 57
      },
      {
        "type": "text",
        "speaker": "",
        "text": "来年の暮れまで、五日おきに僕の名がある。たった一か所、先週の欄にだけ、兄の筆で「迎え」と書いてあった。",
        "anchor": 28,
        "origin": 58
      },
      {
        "type": "text",
        "speaker": "",
        "text": "あの日は帳場の蔵で古い帳面を数えていた。気づけば夜半を回っていた。家に駆け戻ると、戸口から青緑の尾が出ていた。向こう三軒の前まで、きっちり道の端に寄せてあった。",
        "art": "B20",
        "fx": "fade",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……本当に来たんですか？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。約束だもの。お兄さんがね、私のぶんもお茶を淹れてくれたよ",
        "art": "F14",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "兄が僕の湯呑みを差し出した。彼のぶんは、うちでいちばん大きな漬物甕だった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "それから五日、朝、帳場へ出るたびに、僕は自分の家の戸口で彼の尾を跨いだ。五日目には帳場の主人が昼過ぎに僕を追い出した。「もう神様をお連れしろ。頼むから」",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "そうして二人で戻った今夜、僕の膝に顎を載せた彼は、帳面の「迎え」の字を、爪で大事そうになぞっている。",
        "art": "B28F20",
        "fx": "fade",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ねえ。次、来られないときはさ。……わざわざ水番に知らせなくてもいいんだよ？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "明日の朝には、また僕は兄の家に帰る。彼は今、うちの軒先で雨に濡れずに眠れるよう、尾の巻き方を変えてみた話をしている。",
        "anchor": -8,
        "extra8": true
      }
    ]
  },
  "LOVE2": {
    "day": 14,
    "title": "二匹だけの沼",
    "events": [
      {
        "type": "stage",
        "value": "東の水門・夕／鎖の試運転",
        "anchor": 0,
        "origin": 0
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君の部屋の札、もう彫ったよ。神殿に掛ける前に、ひとつ相談があるんだ",
        "art": "B23F05",
        "anchor": -8,
        "extra8": true,
        "when": "D"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日の約束どおり、真っ先に君を呼んだよ。神様を休めたら、君と行きたいところがあるんだ",
        "art": "B23F05",
        "anchor": -8,
        "extra8": true,
        "when": "F"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "水門小屋で、二人で暮らすならどこがいいか、紙に見取り図を描いてみた。彼が池を描き、僕が柳を描き足した。どう見ても奥宮のあの沼だ。",
        "anchor": 1,
        "origin": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私より先に引っ越す気じゃないだろうね？",
        "anchor": 2,
        "origin": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "あなたも早く来られるように、これを直しましょう",
        "anchor": 3,
        "origin": 3
      },
      {
        "type": "text",
        "speaker": "",
        "text": "明朝の鎖の交換に備えて、今夜は水番と一緒に、予備の鎖で歯車の具合を試した。一度目は巻き上げる途中で歯が飛んだ。二度目は僕の袖を噛んだ。三度目に、水門は人間三人の力で持ち上がった。",
        "anchor": 4,
        "origin": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……私がいなくても、上がったね",
        "anchor": 5,
        "origin": 5
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ちょっと寂しそうですよ",
        "anchor": 6,
        "origin": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ちょっとどころじゃないよ。八十年、私が毎朝、頭で押し上げたんだ",
        "anchor": 7,
        "origin": 7
      },
      {
        "type": "text",
        "speaker": "",
        "text": "削れた角の先を撫でる。壁画の頃から欠けているのに、彼はこの八十年で欠けたことにしたがった。",
        "anchor": 8,
        "origin": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "私室に戻ると、僕の旅支度がすっかり解かれていた。肌着も帯も、兄に借りた羽織まで、畳一面に広げてある。",
        "art": "B11F13",
        "fx": "fade",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 9
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……乾かしてくれたんですか？",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ううん。乾いたら、また君の家の匂いに戻っちゃった",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 11
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼の鼻先が、何度も羽織の襟をたどった。家で焚く薪の匂いだ。ここへ来てから、僕が眠れない夜に顔を埋めていたところ。",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 12
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨夜も、それを抱いて寝てたね。……私、あの羽織になりたかったよ",
        "art": "F16",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 13
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……それで、僕の着替えを全部出して、何を？",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 14
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "明日の朝、きれいなほうと私の匂いのするほうを並べて、君がきれいなほうを取るのを見るのが、どうしても嫌でね",
        "art": "F17",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "畳の上の着替えを一枚拾った。鼻を近づけるまでもない。むっとする酸っぱい臭いに、思わず顔を背けた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……もう、みんなに？　待ってください、それは兄の……",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "gas",
        "slot": 4,
        "origin": 16,
        "anchor": 16
      },
      {
        "type": "text",
        "speaker": "",
        "text": "広げられた羽織の裾が、ぶるるっ、と膨らんだ。薪の懐かしい匂いが、古い漬物樽の底みたいな臭いに呑まれていく。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 17
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "うわ、くさっ……！　これ、借り物ですよ。兄に何て言って返すんですか",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 18
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……私が洗うよ。手紙に添えてお返ししよう。ほら、袖を引っ張ったら破れるよ",
        "art": "F14",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 19
      },
      {
        "type": "gas",
        "slot": 3,
        "origin": 20,
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "布を引き寄せた途端、ぼふっと袖が膨らんだ。濃い魚の腐った臭いにむせて、手を離した。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 21
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ごめん。そっちの袖に、まだ薪の匂いが残ってたから",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 22
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕がどうして毎晩、それを抱いてたか、知ってるんでしょう？",
        "art": "F16",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。知ってた。だから、上から私の匂いをつけたんだ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "言い訳をひとつもしてくれなかった。僕は羽織を彼の鼻先に掛けた。",
        "art": "F21",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "今夜はあなたがそれを抱いて寝てください。僕がどれだけ寂しかったか、少しはわかるかもしれませんよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "布の下で、くしゃみがひとつ聞こえた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "庭戸を開け、僕は隣の客間に床を延べた。灯りを消そうとしたとき、戸の隙間に髭の先が一本、遠慮がちに入ってきた。",
        "art": "B05",
        "fx": "fade",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……それを抱いてみたんだけどね。私の匂いしか、しなかったよ",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "でしょうね",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ねえ。今夜、私もそこで寝ていい？",
        "art": "F16",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……入れます？",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "入るよ。ちょっとだけ、君が狭くなるけど",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "少し考えて、掛け布団の端を持ち上げた。耳鰭がぱっと開いた。",
        "art": "F14",
        "anchor": -8,
        "extra8": true,
        "still": "E45"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "長い尾を畳に沿って折り返し、前脚でそっと僕を抱く。頬が触れた蛇腹は、昼間、堤を押していたのと同じ身体とは思えないほど柔らかい。",
        "art": "F20",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "苦しくない？　これくらい？　……このくらいなら、いい？",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "今のが、ちょうどいいです。……あ、寝ないで。寝たら、重い……！",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "慌てて頭を上げた彼と目が合った。鼻先が触れる。僕のほうから、その隙間をもう一度埋めた。",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "もう少しだけ、このままでいよう。君が目を閉じるまで、起きてるから",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "呼吸のたびに僕の頭がゆっくり上下する。肩まで布団に埋もれて、炬燵に潜ったみたいに暑い。眠りに落ちかけたところで、背中に回った尾がもぞりと動いた。",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "gas",
        "slot": 5,
        "origin": 23,
        "anchor": 23
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ぶるるるっ。背中のほうで布団が膨らんだ。熟れすぎた柿を潰して放っておいたような、甘酸っぱい臭いが一気にこもった。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 24,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "くさっ……！　待って、顔だけ、外に出させて……！",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "布団から頭を出すと、彼が後ろを向いて、浮いた布団の端を鼻先でそっと押さえた。",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……それ、何してるんですか",
        "anchor": -8,
        "extra8": true,
        "still": "E46"
      },
      {
        "type": "gas",
        "slot": 4,
        "origin": 25,
        "anchor": 25
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ぷっ、ともう一度。隙間から漏れた生臭い熱気に、くしゃみが二つ出た。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6,
        "origin": 26,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "くさいってば！　今のは、わざとでしょう",
        "added": true,
        "vigil": true,
        "closeup": true,
        "reaction": true,
        "anchor": -6,
        "origin": 27,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。君が眠るとき、覚えててほしかったんだ。私に抱かれてると、どんな感じがするか",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 28,
        "still": "E46"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は布団をはねのけた。彼の前脚がほどけた。しばらく二人で、庭の風が火照った頬を冷ますのを待った。",
        "art": "F21",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 29,
        "fx": "vent",
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "黙って抱いててくれるだけで、僕、もう一人じゃ眠れそうにないのに",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 30,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ほんとに？　家に帰って、いつもの布団で、お兄さんがそばにいても？",
        "art": "F16",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 31,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は頭を起こした。彼はまだ、僕が明日あの羽織を着て、実家へ帰るつもりだと思っている。",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 32,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ねえ、あの帯、僕にくれませんか。引っ越しの荷物を、二人分まとめて結びたいんです",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 33,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私が毎日、鈴を結んでたほう？",
        "art": "F15",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 34,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ええ。明日、僕が行きたいのは奥宮です。あの沼のほとりに、あなたと一生住みたい。村へは戻りません",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 35,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……会っておいでよ。せめて、明日一日くらいは。お兄さんのところに",
        "art": "F16",
        "anchor": -9,
        "extra9": true,
        "still": "E46b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "そう言うなら、手を離してくださいよ。さっきから少しずつ、きつくなってる",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "前脚が緩んだ。そのまま離れてしまわないうちに、僕は両腕で抱き返した。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "顔を見たら、僕、兄を置いていけないと思う。……だから手紙で言います。自分で決めたって",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……よかった。今の、もう一度言うところだった。会っておいでって。二度も言ったら、ほんとに行ってしまいそうで",
        "art": "F21",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "二人で羽織を洗った。襟元を何度すすいでも、兄の家の薪の匂いだけは、とうとう戻ってこなかった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "『兄さん。僕はこの先ずっと、奥宮であの人と暮らします。帰るのを待たせて、ごめん。羽織、ずいぶん助かったよ』。空けておいた一行では足りなかった。",
        "art": "B05+10_2",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帯で二人ぶんの荷物をくくったあと、僕は自分から彼の前脚の間に戻った。今度は、ちょうどいい重さになるまで、何も言わずに待ってくれた。",
        "art": "F20",
        "fx": "vent",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 36
      },
      {
        "type": "stage",
        "value": "15日目・神域の水路／手紙を運ぶ舟",
        "anchor": 9,
        "origin": 37
      },
      {
        "type": "text",
        "speaker": "",
        "text": "祭り明けの鐘が鳴った。濡れたままの羽織を油紙に包んで、兄宛ての手紙と一緒に水番に託した。神印は手紙の封にだけ押してもらった。僕は舟を見送った。",
        "anchor": 10,
        "origin": 38,
        "art": "B25+10_2"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "水門の鎖を替えたら、私もすぐ奥宮に行くよ。……君の荷物、よかったらそのままにしといてくれる？　私が一緒にほどきたいんだ",
        "anchor": 11,
        "origin": 39,
        "art": "B25F04"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は柳の下であの人を待った。日が傾くころ、鎖を替えてきた彼が、鼻先で僕の草履を揃えた。二足ぶんも要らない、小さな沓脱ぎ石。そこが、僕たちの家の始まりだった。",
        "anchor": 12,
        "origin": 40,
        "art": "B16F14",
        "fx": "fade"
      },
      {
        "type": "stage",
        "value": "翌年・奥宮／白い蓮",
        "anchor": 13,
        "origin": 41
      },
      {
        "type": "text",
        "speaker": "",
        "text": "あの朝から、僕は一度も村に戻っていない。柳の下の仮小屋は、冬までに二人の家になった。春にはもう三寸傾いていた。彼がいつも同じ側で寝るからだ。",
        "anchor": 14,
        "origin": 42
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ねえ。今朝のと、昨日の晩のと、どっちがあの沼に近かった？",
        "anchor": 15,
        "origin": 43
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "昨日の晩です。……おかげで、今朝干した蓮の根まで同じ匂いですよ",
        "anchor": 16,
        "origin": 44
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ふふ。じゃあ今日は、柳の向こうで花を摘んでこよう",
        "anchor": 17,
        "origin": 45
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ほどなく盛大な泡が立った。泥をかぶった彼が、しばらくして口いっぱいに花を咥えて戻ってくる。",
        "anchor": 18,
        "origin": 46
      },
      {
        "type": "stage",
        "value": "CG LOVE2 奥宮・花を挿したぬいぐるみ",
        "anchor": 19,
        "origin": 47
      },
      {
        "type": "text",
        "speaker": "",
        "text": "片角を繕った小さな龍の耳に、一番小さな花を挿してやる。残りは全部、僕の膝に置いた。",
        "anchor": 20,
        "origin": 48
      },
      {
        "type": "text",
        "speaker": "",
        "text": "遠くで雷が鳴った。彼の首が村の方へ伸びる。",
        "anchor": 21,
        "origin": 49
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……様子、見に行きます？",
        "anchor": 22,
        "origin": 50
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "いや。二度、鐘が鳴ったら、そうしよう",
        "anchor": 23,
        "origin": 51
      },
      {
        "type": "text",
        "speaker": "",
        "text": "待つ間に僕の膝へ鼻を埋め、花ごと僕をすくい上げた。",
        "anchor": 24,
        "origin": 52
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ねえ。もう、どっちの匂いだか、わからないね。君のか、私のか",
        "anchor": 25,
        "origin": 53
      },
      {
        "type": "text",
        "speaker": "",
        "text": "とうとう鐘は鳴らなかった。彼は干したばかりの僕の上着を、いつものように腹の下へ引き込んだ。",
        "anchor": 26,
        "origin": 54
      },
      {
        "type": "text",
        "speaker": "",
        "text": "その秋、水番の舟が、兄の手紙を結わえた包みを運んできた。中に入っていたのは、見覚えのある羽織だった。",
        "art": "B27+10_2",
        "fx": "fade",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "兄の手紙",
        "text": "お前にやる。こっちは朝晩、冷えるようになった。そっちでも腹を出して寝るなよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "手紙を膝に置いて、襟に顔を埋めた。薪の匂いだ。懐かしくて、少し泣いた。その夜、僕は昔のように羽織を抱いて横になった。",
        "anchor": -8,
        "extra8": true,
        "art": "B27"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……兄さん、ごめん。これじゃ、もう眠れないや",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "兄の手紙",
        "text": "追伸。ほつれたところは繕っておいたから、今度は返さなくていいぞ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "追伸の字をもう一度なぞって、手紙をしまった。彼は、僕が泣くといつもそうするように、隣で寝たふりをしていた。",
        "art": "B27F22",
        "fx": "fade",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が身を起こすと、掛け布団が僕の幅だけ、すっと持ち上がった。",
        "art": "F20",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今夜は、そっちを抱いて寝るんじゃなかったのかい？",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……眠れないって、わかってたくせに",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "大きな前脚が上がった。僕はその下に、兄の羽織をそっと敷いた。汗と泥と、鼻の奥につんとくる、あのひどい臭い。息を吐くと、ようやく眠気が来た。家の中で、たった畳一枚ぶん移っただけなのに、口をついて出たのは、戸を開けるときの挨拶だった。",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ただいま",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "おかえり",
        "art": "F14",
        "anchor": -8,
        "extra8": true,
        "still": "E47"
      }
    ]
  },
  "LOVE3": {
    "day": 14,
    "title": "最後の信徒",
    "events": [
      {
        "type": "stage",
        "value": "私室・夜／乾いた箱の留め金",
        "anchor": 0,
        "origin": 0
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君の部屋に掛ける札、彫ってきたよ。……私の部屋から、ずいぶん遠いね",
        "art": "B11F16",
        "anchor": -8,
        "extra8": true,
        "when": "D"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "沼で二人で暮らせたら、こんなふうに、君の部屋を訪ねる口実も要らなくなるね",
        "art": "B11F16",
        "anchor": -8,
        "extra8": true,
        "when": "M"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今夜も、君に聞いてもいいかい",
        "anchor": 1,
        "origin": 1
      },
      {
        "type": "text",
        "speaker": "",
        "text": "灯芯を切りに立っただけで、前脚が僕の腰を追ってきた。さっきから、ほんの少し離れるたびに名前を呼ばれる。",
        "anchor": 2,
        "origin": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……今度は何です？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君が私の名前を呼ぶまで、どれくらいかかるか、ちょっと黙っていようと思ってたのに",
        "art": "F15",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ネレヴァスさん",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん",
        "art": "F20",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "戻ると、今度は両方の前脚でぎゅっと抱き込まれた。肩越しに耳まで嬉しそうなのが見えて、離してくださいとは言いそびれた。",
        "anchor": -8,
        "extra8": true,
        "still": "E48"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼の目が一瞬、僕の後ろの棚を見た。『神具』の箱には、もう何日も前に落ちたらしい白い花びらが一枚載っている。",
        "anchor": 3,
        "origin": 3,
        "still": "E48"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "今日は僕の話を聞いてほしいんです。兄への手紙、最後のところで筆が止まっちゃって。ちょっと、兄の役をやってくれませんか？",
        "anchor": 4,
        "origin": 4,
        "still": "E48"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。じゃあ私が兄さんか。よし、弟よ。うちの舟を勝手に持ち出したな？",
        "anchor": 5,
        "origin": 5
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……なんで、僕が昔やったことを知ってるんです？",
        "anchor": 6,
        "origin": 6
      },
      {
        "type": "text",
        "speaker": "",
        "text": "水路で迷子になった子を、かつて岸へ押し戻してやったことがあるという。まさかあのときの波までこの人だったとは。二人で腹を抱えて笑った。",
        "anchor": 7,
        "origin": 7
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、兄さん。僕に、好きな人ができたんだ",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "練習のつもりだった。彼は兄の役を忘れて、僕の口元に耳を寄せた。",
        "art": "F21",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 9
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "もう一度。……今度は、私の名前で",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 10
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ネレヴァスさんが好きです",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 11
      },
      {
        "type": "text",
        "speaker": "",
        "text": "頬を寄せるつもりで背伸びをした。彼も同じことを考えたらしい。鼻がぶつかって、二人とも目をつぶった。",
        "art": "F15",
        "anchor": -8,
        "extra8": true,
        "still": "E49"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今、私、どっちに傾けばよかった？",
        "anchor": -8,
        "extra8": true,
        "still": "E49"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "そのままで。今度は僕が合わせます",
        "anchor": -8,
        "extra8": true,
        "still": "E49"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "下顎を両手で包んだ。さっきまであんなにお喋りだった口が、触れる直前に、きゅっと結ばれた。短い口づけのあとも、彼は目を閉じたままだった。",
        "art": "F20",
        "anchor": -8,
        "extra8": true,
        "still": "E49b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……もう一度、いいかい？",
        "anchor": -8,
        "extra8": true,
        "still": "E49b"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "さっきもしましたよ",
        "anchor": -8,
        "extra8": true,
        "still": "E49b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。だから、もう一度したい",
        "anchor": -8,
        "extra8": true,
        "still": "E49b"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "二度目は彼のほうからだった。離れたあと、僕の胸に額を当て、深く息を吸った。",
        "anchor": -8,
        "extra8": true,
        "still": "E49b"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "今の、私だけ？　今まで、誰にも、こんなこと……",
        "art": "F21",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……僕も、こういうのは初めてです。……これで少しは安心しました？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "きっと、次は、この先も私だけかって聞いちゃうよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、今日はここまで。明日も僕に聞くことが、ひとつ残ったでしょう？",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……じゃあ、もうひとつ。君がいちばん私を嫌いになりそうなときにも、さっきの「好き」を、聞かせてくれる？",
        "art": "F15",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 12
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が問い返すより早く、尾の先がそわそわと畳を掃いた。こんなときだけ、彼の考えていることはすぐわかる。",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 13
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ずいぶん難しい練習になりましたね。いいですよ。どうぞ",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 14
      },
      {
        "type": "gas",
        "slot": 2,
        "origin": 15,
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ぶっ、と鳴った途端、彼はもう振り返っていた。鼻の奥がつんと痛む。笑ったら咳が出た。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 16
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "くさ……っ。好き、ですよ",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 17
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……一緒に言われると、こんなに嬉しいものなんだね",
        "art": "F14",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 18
      },
      {
        "type": "gas",
        "slot": 4,
        "origin": 19,
        "anchor": 19
      },
      {
        "type": "text",
        "speaker": "",
        "text": "次のは長かった。茹でた卵をずっと置き忘れたような、鼻を突く臭いが喉にからむ。何度も唾を飲み込む僕の唇を、金色の目が追っていた。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 20
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "こんなにひどいのに？　君、涙まで出てるよ。……それでもまだ、私のこと……",
        "art": "F17",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 21
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "っ、はい……。好きです。だから、そんな、泣きそうな顔……",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 22
      },
      {
        "type": "gas",
        "slot": 5,
        "origin": 23,
        "anchor": 23
      },
      {
        "type": "text",
        "speaker": "",
        "text": "言い終えないうちに、ぶるるっ、と次が来た。開けたばかりの生ごみの桶に顔を突っ込んだようで、今度は本当に声が出ない。僕が咳をするたびに、耳鰭がぴくっと動いた。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 24
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "変だな。聞いたばかりなのに。君が息を吸うあいだに、もう、さっきのが最後だったらどうしようって……",
        "art": "F16",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 25
      },
      {
        "type": "gas",
        "slot": 3,
        "origin": 26,
        "anchor": 26
      },
      {
        "type": "text",
        "speaker": "",
        "text": "また、ひとつ。酸っぱい臭いが鼻に抜け、とうとう僕は口を閉じた。返事を待つ耳が垂れる。僕は彼の前脚に指で「すき」と書いた。払いのところで、爪が僕の指を追いかけた。",
        "art": "F18",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 27
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……もう一遍。今の、もう一遍書いて。私が自分でも書けるように",
        "art": "F21",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 28
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕が寝てしまったら、自分で書くつもりですか？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 29
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。……でも、ここ、君は少しくすぐったいくらいに撫でるだろう。私がやると、ただ爪が当たるだけなんだ",
        "art": "F16",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 30
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "君に会うまでは、ひとりで何百年も待てたのにね。今は君が息を継ぐ間だって、待てやしない",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕だって、あなたが次に何を言うか、さっきから一言も聞き逃したくないんですよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "戸を引いて夜風を入れた。彼はその間さえ待てずに、片方の前脚を僕の膝へそっと持ち上げた。",
        "art": "F21",
        "fx": "vent",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 31
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "じゃあ、明日も、その次も。寝る前に毎晩一回、僕が書きます",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 32
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……眠れなくて日付が変わったら、もう一回、いいのかい？",
        "added": true,
        "vigil": true,
        "closeup": true,
        "anchor": -5,
        "origin": 33
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ねえ。毎晩って、僕がどこで寝るか、わかってます？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "わかってるつもりだけど、君の口から聞かないと、朝になったら、全部私の勘違いだったってことになりそうで",
        "art": "F16",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "神殿に残ります。客間は、明日お返しします。……この部屋に、僕の布団も敷いてください。一生、ここであなたと暮らしたいんです",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "前脚の指が、一本ずつ僕の手を包んだ。彼の喉が何度か鳴った。やっと出てきたのは、思いがけない言葉だった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今日、初めてね、あの祭文がありがたいと思ったよ",
        "art": "F21",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "『御供の行く末を、人の身にて問うべからず』？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。明日、君を舟に乗せなくても、誰もここへ迎えに来ない。……君が今のを取り消しても、黙ってさえいればいいんだ",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕の手を握ったまま、彼はじっと待っていた。いつものように、冗談だよと笑ってくれなかった。",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……僕がここにいたいと言ったことまで、なかったことにしないでください。兄に、ちゃんと僕の字でそう書きます",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ごめん。……その手紙、朝になったら、私にも読ませてくれる？",
        "art": "F16",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "『兄さん、僕はこれからずっと、湖の底の神殿で暮らします。夜はもう、暗くても平気です』。書き終えると、彼は僕の手に、何度も「ずっと」と書いた。",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 34
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朝、顔を洗いに庭へ出ると、縁側に彼がいた。自分の前脚を、もう片方の爪で何度もなぞっていた。",
        "art": "B11F16",
        "fx": "dawn",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 35
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……昨日の答え、今朝も同じかい？",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 36
      },
      {
        "type": "text",
        "speaker": "",
        "text": "昨日と同じです、と手に書いた。手紙を読んだ彼が、「暗くても平気」のところで、とうとう泣いた。",
        "art": "B12F21",
        "fx": "fade",
        "added": true,
        "vigil": true,
        "anchor": -4,
        "origin": 37
      },
      {
        "type": "stage",
        "value": "15日目・神殿側の船着き場／祭明けの鐘",
        "anchor": 8,
        "origin": 38
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……兄さん、僕に、好きな人ができたんだ。だから、あの人のそばに残ります",
        "anchor": 9,
        "origin": 39,
        "art": "B25+10_2"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "祭り明けの鐘が鳴った。神殿の船着き場で、僕は兄への手紙を声に出して読み終えた。封に神印を押した彼が、水面から目だけ出して、また兄の役を引き受けてくれた。",
        "anchor": 10,
        "origin": 40
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……人？",
        "anchor": 11,
        "origin": 41
      },
      {
        "type": "text",
        "speaker": "",
        "text": "兄を真似た声に僕が吹き出すと、耳鰭が二つとも沈んだ。僕は水番に手紙だけを渡した。村へ向かう舟が見えなくなるまで、二人でそこにいた。",
        "anchor": 12,
        "origin": 42
      },
      {
        "type": "text",
        "speaker": "",
        "text": "客間の札を外し、布団を私室へ運んだ。二つ並べようとしたら、彼の寝床が真ん中までせり出していて、どうしても一枚しか敷けなかった。",
        "art": "B12F20",
        "fx": "fade",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……もしかして、僕が朝、顔を洗ってる間に動かしました？",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "だって。端と端に寝たら、君の手に届かないんだもの",
        "art": "F15",
        "anchor": -9,
        "extra9": true
      },
      {
        "type": "stage",
        "value": "七日後・私室／夜半",
        "anchor": 13,
        "origin": 43
      },
      {
        "type": "text",
        "speaker": "",
        "text": "神殿で一緒に暮らし始めて七日。僕が庭で洗濯をしていても、帳面をつけていても、日に何度となく「どこにいる？」と呼ばれた。夜は、僕が眠ったあとまで。",
        "anchor": 14,
        "origin": 44
      },
      {
        "type": "text",
        "speaker": "",
        "text": "今夜は、届いたばかりの兄の返事を読んでいる途中で、大きな顎が僕の膝に落ちた。目の下に薄く隈ができている。ようやく寝たかと思ったら、片目が開いた。",
        "anchor": 15,
        "origin": 45
      },
      {
        "type": "stage",
        "value": "CG LOVE3 膝の上・薄く開く金の瞳",
        "anchor": 16,
        "origin": 46
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今夜も、あの返事、聞かせてもらえるかい？",
        "anchor": 17,
        "origin": 47
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "今日は言葉だけにしませんか。あなた、ここのところ、僕が寝返りを打つたびに起きてるでしょう",
        "anchor": 18,
        "origin": 48
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……手が離れると、舟が出た日の夢を見るんだよ。ああ、ごめん。お兄さん、何て？",
        "anchor": 19,
        "origin": 49
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "手紙が届くなら、たまには足の大きさも書いてよこせって。あなたの鼻緒まで、すげてくれるみたいですよ。足が四つもあるのに",
        "anchor": 20,
        "origin": 50
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ふふ。……明日も、隣で寝てくれるかい？",
        "anchor": 21,
        "origin": 51
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ええ。……好きですよ、ネレヴァスさん",
        "anchor": 22,
        "origin": 52
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ようやく瞼が下りた。僕も安心して、灯りを吹き消した。",
        "anchor": 23,
        "origin": 53
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今のは、明日の夜も、って意味で合ってる？",
        "anchor": 24,
        "origin": 54
      },
      {
        "type": "text",
        "speaker": "",
        "text": "暗がりで、大きな前脚が僕の手を捜していた。指を絡めて、今度は日付まで添えて答えた。",
        "anchor": 25,
        "origin": 55
      },
      {
        "type": "text",
        "speaker": "",
        "text": "それから幾晩かして、兄の手紙を最後まで読めた夜があった。横を見ると、彼はもう眠っていた。今日はまだ、一度も、あの返事を頼まれていない。",
        "anchor": 26,
        "origin": 56,
        "art": "F22",
        "fx": "fade"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "よかった。ひとりでも眠れるようになったんだ。そう思って目を閉じた。……枕を裏返した。庭戸を開けた。また閉めた。",
        "anchor": 27,
        "origin": 57
      },
      {
        "type": "text",
        "speaker": "",
        "text": "暗がりを手で探る。いつも先に僕を見つけてくれる大きな前脚を、今夜は僕のほうから膝に載せた。",
        "art": "E26",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "起こすつもりはなかった。最後の払いだけ、いつもより少しくすぐったくした。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……もう一遍",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "薄く開いた金の瞳に、僕が映った。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……はい。何度でも",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "よかった。僕も、これで眠れる。",
        "anchor": -8,
        "extra8": true
      }
    ]
  },
  "BAD1": {
    "day": 14,
    "title": "清廉なる水神",
    "events": [
      {
        "type": "stage",
        "value": "客間・夕／神印",
        "origin": 0,
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "沼でのんびり、か。……そんなふうに言ってもらえたら、少しは休めるかと思ったんだけどね",
        "art": "B04F10",
        "anchor": -8,
        "extra8": true,
        "when": "M"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日の約束、ありがとう。誰にも話さないでいてくれるなら、あとは私がちゃんとすれば済むね",
        "art": "B04F10",
        "anchor": -8,
        "extra8": true,
        "when": "F"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "帰還の札は角まできっちり揃えて、乾いた油紙に包んであった。",
        "origin": 1,
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "雨に濡らさぬよう、お持ちください",
        "origin": 2,
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……僕、そんなに偉い人になりました？",
        "origin": 3,
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "おや、失礼。明日の朝、村の人たちの前で言うつもりでおりました",
        "origin": 4,
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "",
        "text": "いつもなら、こんな冗談のあとには片方の耳鰭がぴくりと動く。僕は彼がもう一度口を開くのを待った。油紙の角を折る音だけがした。",
        "origin": 5,
        "anchor": 5
      },
      {
        "type": "stage",
        "value": "15日目・水上の祭壇／祭明けの鐘",
        "origin": 6,
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "ネレヴァスさ……",
        "origin": 7,
        "anchor": 7,
        "art": "B02F02",
        "still": "E50"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "片方の耳鰭が、ぴくりと動いた。あと半歩で鼻先に手が届く。そのとき、僕のすぐ後ろで、年老いた神官が膝をついた。",
        "anchor": -8,
        "extra8": true,
        "still": "E50"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……水神様。村をお守りくださり、ありがとうございます",
        "anchor": -8,
        "extra8": true,
        "still": "E50"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "深く頭を下げた。あの夜のことを誰にも知られないようにするには、これが一番だと思った。",
        "art": "F24",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "よい旅を。あなたの行く先に、常に清らかな水の恵みがありますように",
        "origin": 8,
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕の後ろに並んだ神官も、村人も、いっせいに平伏した。",
        "origin": 9,
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕が最後に見たのは、心の底からほっとした様子で僕の肩に手を置く兄と、その向こうで、誰にともなく微笑む神様だった。",
        "origin": 10,
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "",
        "text": "舟が岸を離れた。彼はまだこちらを向いていた。隣の神官が、ありがたいことだ、と何度も言った。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ひと言くらい、僕にしかわからない冗談を言ってくれてもよかったのに。そう思ってから、さっき僕が何を言い直したかに気づいた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "同夜・私室／視点切替・神殿",
        "origin": 11,
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……今日は随分と働いたんだよ",
        "origin": 12,
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "朝から堤を直して、それから東の田に水を引いて",
        "origin": 13,
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "古い箱の蓋が開く。前脚で耳を広げてやり、畳のいつもの場所に寝かせる。",
        "origin": 14,
        "anchor": 14
      },
      {
        "type": "gas",
        "slot": 4,
        "origin": 15,
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うわ、臭い。今日は私でも鼻にくるな。……おまえも、臭いだろう？",
        "origin": 16,
        "anchor": 16
      },
      {
        "type": "gas",
        "slot": 5,
        "origin": 17,
        "anchor": 17
      },
      {
        "type": "text",
        "speaker": "",
        "text": "二度目の音は長く尾を引いた。干物を腐らせたような臭いに、ネレヴァス自身が鼻をしわめた。布の龍は、前脚ひとつ動かさなかった。",
        "origin": 18,
        "anchor": 18
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……あの子なら、ここで何か言ってくれたんだけどな",
        "origin": 19,
        "anchor": 19
      },
      {
        "type": "text",
        "speaker": "",
        "text": "ぬいぐるみの耳を、爪でひとつだけ立ててみた。手を離すと、すぐ寝た。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……あそこまで呼んだんだから、最後まで呼んでくれても、よかったのにね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "夜明け前・私室／灯芯が尽きる",
        "origin": 20,
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "夜通し、何度も同じ問いを繰り返した。いつしか夜が白み、ぬいぐるみをしまうより先に、祈りの鈴が鳴った。",
        "origin": 21,
        "anchor": 21
      },
      {
        "type": "stage",
        "value": "CG BAD1 作り笑い／鈴一つ",
        "origin": 22,
        "anchor": 22
      },
      {
        "type": "text",
        "speaker": "兄の声",
        "text": "水神様、おかげさまで弟が帰りました。今夜は久しぶりに、よく眠れました",
        "origin": 23,
        "anchor": 23
      },
      {
        "type": "text",
        "speaker": "",
        "text": "角のほつれを爪で押し戻す。鈴に向かって、いつものように微笑んだ。",
        "origin": 24,
        "anchor": 24
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……それは、何よりでしたね",
        "origin": 25,
        "anchor": 25
      }
    ]
  },
  "BAD2": {
    "day": 14,
    "title": "沈黙の神殿",
    "events": [
      {
        "type": "stage",
        "value": "玄関・夜／草履、印を押した札",
        "origin": 0,
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日の、清らかな水神様っていうのは、誰に教わった言い方だい。君が本当に見た私のことは、誰が覚えていてくれるのかな",
        "art": "B21F25",
        "anchor": -8,
        "extra8": true,
        "when": "D"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "昨日の沼の話をしてくれるのは、嬉しいよ。でも、村で誰が君の話を聞いたって、私には聞こえないんだ",
        "art": "B21F25",
        "anchor": -8,
        "extra8": true,
        "when": "M"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "神印はもう押してあった。差し出された札を僕が取ろうとしたとき、彼の爪が紙の端を押さえた。",
        "origin": 1,
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "最後に一つ。君が帰ったら、私は誰に聞けばいい？",
        "origin": 2,
        "anchor": 2
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……何をですか",
        "origin": 3,
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "わかってるだろう。あの子じゃ、どんなに待ったって返事がないんだよ",
        "origin": 4,
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "僕は明日、帰ります。今夜はもう、客間へ戻らせてください",
        "origin": 5,
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "",
        "text": "足を踏み出したところで、床を滑ってきた尾に道を塞がれた。",
        "origin": 6,
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "そうだった。……君は、自分でどこへでも行けるんだよね",
        "origin": 7,
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "",
        "text": "尾がどいた。あんまりあっさり道が開いたので、僕は思わず礼を言った。",
        "art": "B21F10",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そうか。そんなに、ほっとするんだね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "札の角を指の腹で伸ばし、僕の掌に載せてくれた。受け取ろうとしても、彼の爪が離れなかった。",
        "art": "E28",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "今、行かせてあげたら、君は私にありがとうって言って、それでおしまいなんだね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "札が畳に落ちた。拾おうと屈んだところで、両足をまとめて引かれた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "玄関・灯りが揺れる／祭縄",
        "origin": 8,
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "足首に触れたのは、初日に切ってくれた縄と同じ、ざらついた麻の感触だった。あの日の切れ端は、祭具の舟に載せて返したのを僕も見た。これは、彼が目の前で巻き直していた、もう一本の方だ。",
        "origin": 9,
        "anchor": 9
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "やめてください。痛い。……僕を帰すって、約束したでしょう",
        "origin": 10,
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……うん。あれは、私が君にした約束だ",
        "origin": 11,
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "村の誰も、私にそんな約束はさせなかったよ。……札は、ここに置いておこうね",
        "origin": 12,
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕を抱えたまま、彼は私室へ戻った。鴨居に頭をぶつけないように、いつもの癖で前脚を僕の頭にかざしてくれた。",
        "art": "B11F25",
        "fx": "fade",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "私室／箱の留め金が閉じる",
        "origin": 13,
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は布の龍を寝床から持ち上げた。片角の縫い目を確かめ、潰れた綿を爪でほぐしてやる。最後に片方の耳が箱に挟まらないよう、丁寧に折り込んだ。",
        "origin": 14,
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "",
        "text": "蓋が閉まる寸前、背中から腹へ重なったあの黄色い染みが見えた。あの日の彼は、あれほど言いにくそうにしていたのに。",
        "anchor": -8,
        "extra8": true,
        "when": "seen"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "これが、あのとき蓋を閉じたまま聞いた黄色い染みか。話に聞いたよりずっと広い。背中から腹まで、布の色が変わっていた。",
        "anchor": -8,
        "extra8": true,
        "when": "heard"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "布の背中に大きな黄色い染みがあった。何度も同じところを濡らしては乾かしたような、いくつも重なった輪。",
        "anchor": -8,
        "extra8": true,
        "when": "new"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "長いこと、ありがとう。……今夜からはゆっくりお休み",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "かちり、と留め金が鳴った。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "あの晩、扉の向こうから見ていた場所に、今度は僕がいた。",
        "origin": 15,
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼の腰が沈んだ。畳に押しつけられた僕の声が、くぐもった。",
        "origin": 16,
        "anchor": 16
      },
      {
        "type": "gas",
        "slot": 2,
        "origin": 17,
        "anchor": 17
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "うっ、くさ……っ！　げほっ……どいてくれ！　誰か、人を呼んで……！",
        "origin": 18,
        "anchor": 18
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……そんなに臭いかあ",
        "origin": 19,
        "anchor": 19
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "違う！　僕は、助けを呼んでるんです！",
        "origin": 20,
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "そこで初めて、彼は僕から目をそらした。聞こえていたのだ。さっきからずっと。",
        "origin": 21,
        "anchor": 21
      },
      {
        "type": "text",
        "speaker": "",
        "text": "しばらくして重みが退いた。僕は畳を這って戸に向かった。戸まであと一歩のところで、縄の端がぴんと張った。柱に結んである。",
        "art": "B11F25",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "きつかったね。……ここ、赤くなってる",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は結び目と足首の間に、柔らかい手拭いを一枚挟んだ。僕が何度頼んでも、結び目には触れなかった。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……あの子も、そんなふうに大事にしてたんですか",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。何十年もね。……君のほうがずっと手がかかりそうだ。嬉しいよ",
        "art": "F14",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "遠くで槌が三つ鳴った。夜番の交替だ。彼はいそいそと鈴を首に巻いた。僕は、彼の向こうにある、神具の箱を見ていた。",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "あの黄色い染みが、気になるのかい？　私があの子に、小便をかけた跡だよ",
        "art": "F25",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……やめてください",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん、今はしないよ。東の堤から帰ってきたら、君にも同じ印をつけるからね。それまで、ちゃんと我慢しておくよ",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "片方の口の端だけが、きゅっと上がった。僕の言った「やめて」が、どう聞こえたか、もう聞き返す気にはなれなかった。",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "じゃあ、行ってきます。……帰ったら、おかえりって言ってくれる？",
        "art": "F02",
        "anchor": -8,
        "extra8": true,
        "still": "E51"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は答えなかった。彼は戸を開けたまま、しばらく待っていた。やがて、ひとりで小さく「おかえり」と言って、閉めた。",
        "art": "B11",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "最初のうちは、人の足音がするたびに叫んだ。返ってくるのは、庭の格子を抜けた自分の声だけだった。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "灯芯が燃え尽きた。次の夜番が交替した。何度も身体をねじって、ようやく戸の下に指が届いた。押すと、ほんの少し開いた。",
        "art": "B11",
        "fx": "fade",
        "anchor": -8,
        "extra8": true,
        "still": "E52"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鍵なんか、やっぱりどこにもかかっていなかった。",
        "anchor": -8,
        "extra8": true,
        "still": "E52"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "やがて聞き慣れた鈴が二つ鳴った。助けを呼ぼうと息を吸った。息を吸ったまま、声が出なかった。",
        "anchor": -8,
        "extra8": true,
        "still": "E52"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "ただいま",
        "anchor": -8,
        "extra8": true,
        "still": "E52"
      },
      {
        "type": "text",
        "speaker": "",
        "text": "暗がりで僕の手を捜し当てた彼は、指先のささくれを一本ずつ確かめた。",
        "art": "F25",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……ああ、冷たい。ずっと、ここで私を待っててくれたんだね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "15日目・私室から玄関へ／遠い鐘、神印の寄り",
        "origin": 22,
        "anchor": 22
      },
      {
        "type": "text",
        "speaker": "",
        "text": "朝、祭りの終わりを告げる鐘が鳴った。開いた戸の先、玄関の畳に僕の札が落ちたままだった。朱い印は、すっかり乾いていた。",
        "origin": 23,
        "anchor": 23,
        "art": "B19+04_2"
      },
      {
        "type": "text",
        "speaker": "神官の声",
        "text": "御供をお受けいただき、ありがたく、ありがたく……",
        "origin": 24,
        "anchor": 24
      },
      {
        "type": "text",
        "speaker": "",
        "text": "鈴の向こうから大勢の声が聞こえる。去年まで、僕も声を揃えていた。御供の行く末を尋ねてはいけない。祭りが済んだら、舟を引き上げる。",
        "origin": 25,
        "anchor": 25
      },
      {
        "type": "stage",
        "value": "CG BAD2 閉じた戸に映る祭りの灯",
        "origin": 26,
        "anchor": 26
      },
      {
        "type": "text",
        "speaker": "",
        "text": "夜のうちに、何度も「助けて」と叫んだ。朝になっても声は届かない。鈴の向こうの兄の声も、僕には聞き分けられなかった。",
        "origin": 27,
        "anchor": 27
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕がかすれた声で「おかえり」と言うまで、彼は朝の祈りに一度も返事をしなかった。",
        "origin": 28,
        "anchor": 28
      }
    ]
  },
  "BAD3": {
    "day": 14,
    "title": "神の不在",
    "events": [
      {
        "type": "stage",
        "value": "旧祭祀室・夕／持ち主のいない神具",
        "origin": 0,
        "anchor": 0
      },
      {
        "type": "text",
        "speaker": "",
        "text": "勾玉と、鈴が二つ。いつも首に巻いていた縄まで壁画の前に置いてあった。",
        "origin": 1,
        "anchor": 1
      },
      {
        "type": "text",
        "speaker": "",
        "text": "灯りを二度足した頃、背後でぴちゃりと泥が跳ねた。振り返ると、彼が敷居の外で前脚を片方持ち上げたまま、立っていた。",
        "origin": 2,
        "anchor": 2,
        "art": "F26"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "村を守る清らかな水神様、か。……君の言うとおりの神様でいられるか、今日はちょっと試してきたんだ",
        "art": "F26",
        "anchor": -8,
        "extra8": true,
        "when": "D"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "誰にも話さない、か。じゃあ、君が帰ったあと、あの沼の話をする相手が、またいなくなるね",
        "art": "F26",
        "anchor": -8,
        "extra8": true,
        "when": "F"
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……久しぶりに、沼で昼寝をしようと思ってね",
        "origin": 3,
        "anchor": 3
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "眠れました？",
        "origin": 4,
        "anchor": 4
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "水の音を聞いてると、どこの堤が危ないか、わかるようになっちゃったんだ",
        "origin": 5,
        "anchor": 5
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "だから、ここへ戻ってきた。……そしたら今度は、泥を落としてから入りなさいって、誰かに言われた気がした",
        "origin": 6,
        "anchor": 6
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "誰に？",
        "origin": 7,
        "anchor": 7
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "私にだよ。……まいったね",
        "origin": 8,
        "anchor": 8
      },
      {
        "type": "text",
        "speaker": "",
        "text": "僕は雑巾を取りに立った。戻ると、彼はもう自分の尾で石の上の泥を拭い取っていた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……ここ、あなたの家でしょう。入ってくださいよ",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "うん。……そうだったね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "彼は神具を一つも身につけず、僕の札に印を押した。",
        "origin": 9,
        "anchor": 9
      },
      {
        "type": "stage",
        "value": "15日目・帰還の水路／祭明けの鐘",
        "origin": 10,
        "anchor": 10
      },
      {
        "type": "text",
        "speaker": "",
        "text": "東の水門では、水番が朝一番に届いた鎖を取り付けていた。小屋の壁一面に、彼の字で水位の読み方が書き残されていた。雨が何日続いたら、どの戸をどれだけ開けるか。いちいち小さな絵まで添えてある。",
        "origin": 11,
        "anchor": 11
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "それでもわからなかったら、どうすればいいんです？",
        "origin": 12,
        "anchor": 12
      },
      {
        "type": "text",
        "speaker": "ネレヴァス",
        "text": "……困ったな。君なら、ほかに何を書いておく？",
        "origin": 13,
        "anchor": 13
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "あなたの、呼び方を",
        "origin": 14,
        "anchor": 14
      },
      {
        "type": "text",
        "speaker": "",
        "text": "爪の先からぽたりと墨が落ちた。その一行だけ、彼は書かなかった。",
        "origin": 15,
        "anchor": 15
      },
      {
        "type": "text",
        "speaker": "",
        "text": "桟橋で兄に抱きしめられたときも、まだあの墨の一滴が気になっていた。乾けば読めるような気がして、次の朝、僕は水門小屋まで引き返した。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "小さな黒い点の隣には、もう誰かが、今日の水位を書き入れていた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "stage",
        "value": "秋・水上の祭壇／風のみ",
        "origin": 16,
        "anchor": 16
      },
      {
        "type": "text",
        "speaker": "",
        "text": "その秋、僕は兄と二人で村の水番を引き受けた。あれから一度も、鈴に返事がない。",
        "origin": 17,
        "anchor": 17
      },
      {
        "type": "text",
        "speaker": "",
        "text": "神殿へ下りる乾いた道が、湖の水位が下がった朝だけ開いていた。灯りを持って、あの日の廊下を歩いた。",
        "origin": 18,
        "anchor": 18
      },
      {
        "type": "stage",
        "value": "CG BAD3 無人の私室／片角を繕った龍",
        "origin": 19,
        "anchor": 19
      },
      {
        "type": "text",
        "speaker": "",
        "text": "小さな龍が、一匹だけで壁の方を向いていた。新しい方の糸がほどけないよう、角の先をもう一度結んでやった。",
        "origin": 20,
        "anchor": 20
      },
      {
        "type": "text",
        "speaker": "",
        "text": "壁を向いたままでは結び目が当たりそうで、小さな龍の鼻先を僕のほうへ向けた。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……今日はね",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "続きが出てこない。あの晩、戸の向こうで彼が同じところから二度やり直したのを、今になって思い出した。",
        "anchor": -8,
        "extra8": true
      },
      {
        "type": "text",
        "speaker": "",
        "text": "庭側の小窓には、二人で移した格子があった。釘の頭に、あの日の糸くずがまだ引っ掛かっている。風になびく糸を見ながら畳に耳をつけると、床下で水がちょろちょろ鳴っていた。",
        "origin": 21,
        "anchor": 21
      },
      {
        "type": "text",
        "speaker": "僕",
        "text": "……水路の音って、こんなに静かだったんですね",
        "origin": 22,
        "anchor": 22
      },
      {
        "type": "text",
        "speaker": "",
        "text": "答えを待ってしまった自分に気づいて、僕はようやく灯りを消した。",
        "origin": 23,
        "anchor": 23
      }
    ]
  }
};
const endings={"L": {"D": "LOVE1", "M": "LOVE2", "F": "LOVE3"}, "B": {"D": "BAD1", "M": "BAD3", "F": "BAD2"}};
const initial=()=>({day:1,trust:0,D:0,M:0,F:0,recent:[],branch:null,trial:null,box:null});
function scene(s){
 if(s.day===14)return endings[s.branch][s.recent.find(k=>s[k]===Math.max(s.D,s.M,s.F))];
 return (s.branch||'C')+String(s.day).padStart(2,'0')
}
function choose(s,o){
 if(s.day===8)s.doll=s.box?(o.axis==="M"?"heard":"seen"):"new";
 const k=o.axis;s.trust=Math.max(0,s.trust+o.trust);if(k){s[k]+=o.points;s.recent=[k,...s.recent.filter(a=>a!==k)]}
 for(const e of o.reply)if(e.type==='trial')s.trial=e.value;
 const reply=o.reply.filter(e=>e.type!=='trial');
 if(s.day!==7)return reply;
 const list=events(s);return reply.concat(list.slice(list.findIndex(e=>e.type==='choice')+1))
}
function advance(s){
 if(s.day>=14)throw Error('ending');
 s.day++;
 if(s.day===8)s.box=s.trust>=7;
 if(s.day===10){
  s.branch=s.trust>=9?'L':'B';
  const lead=s.recent.find(k=>s[k]===Math.max(s.D,s.M,s.F));
  for(const k of ['D','M','F'])s[k]=Number(k===lead);
 }
}
function events(s){
 const stack=[];let active=true;
 const list=scenes[scene(s)].events;
 return (s.day===7&&!s.trial?list.slice(0,list.findIndex(e=>e.type==='choice')+1):list).filter(e=>{
  if(e.when)return active&&(e.when===(s.doll||'new')||e.when===s.recent[0]);
  if(e.type!=='condition')return active;
  switch(e.value){
   case 'end': active=stack.pop();break;
   case 'else':active=stack.at(-1)&&!active;break;
   case 'trust>=7':stack.push(active);active=active&&s.box;break;
   case 'near':stack.push(active);active=active&&s.trial==='近く';break;
   case 'trial':stack.push(active);active=active&&['近く','戸口'].includes(s.trial);break;
   default:throw Error(e.value);
  }
  return false;
 })
}
return {initial,scene,choose,advance,events,scenes}
})();
if(typeof module!=='undefined')module.exports=NerevasStory;
