/* =====================================================================
   1일차 「입소 첫날」 · 장면 1 버스, 장면 2 거실, 장면 3 자기소개 (ADR 0044)
   대사·연출은 예전 index.html 그대로. 상태는 S, 선택은 choice() 표, 장면은 scene()/point() 로 등록해요.
   기준: docs/ver2/이야기/1일차_상세.md. 관찰과 선택에 시간 제한 없음
   ===================================================================== */
dayInfo(1,{title:'입소 첫날',panel:'seira',wip:true});   // wip: 장면 4~8 이 아직 없어서, 장면 3 복기 카드에서 멈춰요

/* ---------------- 장면 1 · 버스 (튜토리얼) ---------------- */
const CLUES1=[
 {id:'eye',label:'눈',x:650,y:362,text:'시선이 계속 옆으로 비껴 있다. 눈이 마주칠까 봐 피하는 중.',chip:'시선 피함'},
 {id:'hand',label:'소매',x:900,y:1240,text:'셔츠 소매 끝을 손가락으로 잡아당겼다 놓았다 한다. 출발하고 벌써 몇 번째다.',chip:'소매 당김: 긴장'},
 {id:'mouth',label:'입꼬리',x:522,y:505,text:'입꼬리가 조금 올라가 있다. 누가 먼저 말 걸어 주길 기다리는 얼굴이다. 혼자 있고 싶은 사람은 아니다.',chip:'말 걸어 주길 기다림'},
 {id:'shoulder',label:'어깨',x:230,y:700,text:'두 시간째 어깨에 힘이 들어가 있다. 등을 의자에 한 번도 안 기댔다. 아직 이 자리가 편하지 않다.',chip:'어깨에 힘'},
];

choice('d1c1',{scene:'d1s1',who:'hyun',
 spr:H,face:[0,0],fid:1,bg:'bus',music:'bus',loop:['amb_bus',.5],
 q:'선택 1. 옆자리 남자에게 뭐라고 할까?',clues:CLUES1,
 opts:[{k:'where',t:'"어디서 오셨어요?"'},{k:'sweat',t:'"긴장되시죠? 저 손에 땀 나요."'},{k:'phones',t:'(이어폰을 낀다)'}],
 out:{
 where:{tip:'단답 뒤에 질문을 붙이면 취조가 돼요.'},
 sweat:{f:{hyunClose:1},dex:'소매를 잡아당기는 손 = 긴장 (궁현)',tip:'정답. 내 긴장을 먼저 꺼내면 상대도 꺼내요.',best:true},
 phones:{tip:'튜토리얼이라 감점은 없어요. 입꼬리 단서를 봤나요?'},
},
 after:k=>s1after(k)});

async function scene1(){
 face(H,0,0);H.st.fid=1;face(M,0,0);
 await fadeTo(()=>setBg('bus'));bgm('bus');loop('amb_bus',.5);
 await narr('강원도 산속으로 가는 전세 버스. 출발한 지 두 시간째.');
 show(M,'on');await sleep(700);
 await narr('당신은 강민재(28). 반도체 공장 설비 엔지니어. 연애 경험 0회. 연애는 유튜브 강의로만 배웠다.');
 await mono('(…진짜 왔다. 연애 리얼리티 쇼.)');
 await phone([[0,'오빠 진짜 갔네ㅋㅋㅋ'],[0,'제발 가서 설명하지 마'],[0,'질문 세 개 연속으로 하지 말고'],[0,'그냥 웃어 ㅇㅋ?'],[1,'ㅇㅋ']]);
 await mono('(설명하지 않는다. 질문은 한 번에 하나. 강의 3강, 경청.)');
 show(M,'leave');await sleep(600);show(M,null);
 await narr('옆자리 남자는 출발할 때부터 한마디도 하지 않았다.');
 show(H,'on');await sleep(700);
 await mono('(말을 걸어야 하나. 유튜브에서 첫 3분이 중요하다고 했는데. 벌써 두 시간 지났다.)');
 await panelSay('happy',[['윤세라','민재 씨, 말을 걸기 전에 먼저 봐요.'],['윤세라','관찰 모드에서는 시간이 느려져요. 그 사이에 저 사람의 두 곳을 볼 수 있어요.']]);
 await observe(H,CLUES1,2);
 if(seen('hand'))await panelSay('cringe',[['탱자','아 저 소매 봐. 나 소개팅 나갈 때마다 저거 했어.']]);
 else await panelSay('cringe',[['탱자','아 저 공기 봐. 나 저 공기 알아. 3년 동안 저 공기에서 살았어.']]);
 await mono('(지금이다. 뭐라고 하지?)');
 await s1after(await ask('d1c1'));
}

async function s1after(k){
 const O=CHOICES.d1c1.out;
 if(k==='where'){
  await say('강민재','어디서 오셨어요?');
  await say('???','…판교요.');
  await narr('대화가 끝났다. 남자는 다시 고개를 돌렸다.');
  await mono('(판교. 다음 질문은… 무슨 일 하세요? 아니, 그럼 면접이잖아.)');
  await panelSay('cringe',[['탱자','아 저거 면접이야, 면접. 다음은 "취미가 뭐예요?" 나오겠다.'],['윤세라','단답 뒤에 질문을 또 붙이면 취조가 돼요. 질문 말고 내 얘기를 먼저 꺼내 보세요.']]);
 }else if(k==='sweat'){
  await say('강민재','긴장되시죠? 저… 손에 땀 나요.');
  H.st.fid=0;face(H,1,0);
  await say('???','…저도요. 아까부터 소매만 계속 잡아당기고 있었어요.');
  toast('궁현 친밀 +1');dexGet(O.sweat);
  await say('남궁현','남궁현이에요. 게임 만들어요.');
  await say('강민재','강민재요. 반도체 공장에서 설비 일 해요.');
  await say('남궁현','아… 그럼 밤새는 쪽이시네요. 저도 마감 땐 그래요.');
  await mono('(웃었다. 처음으로.)');
  await panelSay('happy',[['탱자','오! 민재 씨 오늘 처음 잘했다!'],['윤세라','내 긴장을 먼저 꺼내면, 상대도 꺼낼 수 있어요.']]);
 }else{
  await narr('민재는 이어폰을 꽂고 음악을 틀었다. 옆자리 남자도 창밖으로 고개를 돌렸다.');
  await mono('(…괜찮아. 아직 튜토리얼이야.)');
  await panelSay('cringe',[['탱자','에이, 그럼 집에서 연애 프로 보지 왜 나왔어.'],['윤세라','튜토리얼이니까 봐줄게요. 그런데 저 사람, 아까부터 입꼬리가 조금 올라가 있었어요. 누가 말 걸어 주길 기다린 거예요.']]);
 }
 stopLoop();
 await narr('버스가 속도를 줄인다. 창밖으로 하얀 2층 건물이 보인다.');
 await say('기사님','모쏠 훈련소 도착했습니다~ 짐 챙겨서 내리세요~');
 if(k==='sweat')await say('남궁현','…같이 내려요.');
 else{H.st.fid=1;show(H,'leave');await narr('옆자리 남자는 먼저 일어나 내렸다. 이름도 못 물어봤다.')}
 await mono('(첫 번째 훈련. 지금부터 시작이다.)');
 record('d1c1',k);
}

scene('d1s1',{day:1,no:1,title:'버스',desc:'주인공 강민재와 옆자리의 낯선 남자. 시간 제한 없음',
 review:{title:'버스 복기',showSeen:true},run:scene1,next:()=>'d1s2'});

/* ---------------- 장면 2 · 입소, 거실 ---------------- */
const CLUES2=[
 {id:'eye',label:'눈',x:445,y:330,text:'웃으면서도 시선이 자꾸 계단 위로 간다. 저걸 혼자 끌고 올라갈 생각에 벌써 막막한 눈이다.',chip:'계단 위를 봄'},
 {id:'mouth',label:'입꼬리',x:540,y:440,text:'"ㅎㅎ" 하고 웃는데, 웃음이 끝나자마자 입꼬리가 바로 내려온다.',chip:'웃음 끝이 짧음'},
 {id:'hand',label:'손',x:452,y:1040,text:'괜찮다면서 손잡이를 놓지 않는다. 두 손으로 꽉. 손마디가 하얗다.',chip:'손잡이 꽉 쥠'},
 {id:'bag',label:'캐리어',x:330,y:1290,text:'캐리어가 허리까지 온다. 바퀴 하나가 덜컹거리고, 안에서 유리 부딪히는 소리가 났다.',chip:'안에 깨지는 것'},
];

choice('d1c2',{scene:'d1s2',who:'daon',
 spr:D,face:[0,.45],bg:'living',music:'living',
 q:'선택 2. 다온이 캐리어를 끌고 계단 앞에 서 있다.',clues:CLUES2,
 iq:'아까 계단 앞에서 캐리어 들 때, 어땠어요?',
 opts:[
 {k:'step',t:'"아 네!" 하고 비켜선다'},
 {k:'grab',t:'(말없이 캐리어를 뺏어 번쩍 든다)'},
 {k:'together',t:'"위쪽 제가 잡을게요. 같이 들어요."'},
 {k:'ask',t:'"진짜 괜찮으세요?" 한 번 더 묻는다'},
 {k:'watch',t:'(아무 말 없이 지켜본다)'},
],
 /* st 수치, f 플래그, dex 신호 도감, card 기억 카드, inter/face 밤 인터뷰, tip 복기 카드 한 줄, badge 배지, best 개발자 모드가 채울 답 (ADR 0039) */
 out:{
  step:{st:{ease:-3},inter:'괜찮다고 한 건 맞는데… 진짜 괜찮은 건 아니었어요.',face:[0,.7],tip:'글자 그대로 들으면, 괜찮지 않은 사람을 혼자 두게 돼요.'},
  grab:{f:{vase:1},st:{heart:5,ease:-5,load:5},inter:'안에 화병이 있었거든요. 심장 떨어지는 줄 알았어요.',face:[0,.8],tip:'도움이어도, 그녀 대신 결정하면 부담이 돼요.'},
  together:{best:true,st:{heart:5,ease:8},dex:'"괜찮아요" = 절반은 사양 (다온)',inter:'제가 할 몫을 남겨 줘서 좋았어요. 그냥 다 해 주는 것보다요.',face:[1,0],tip:'도와주되 선택권을 남겼어요.',badge:'정답'},
  ask:{st:{ease:3},inter:'두 번 물어봐 줘서 그나마 말할 수 있었어요.',face:[1,0],tip:'확인은 안전한 중간 답이에요. 다음엔 "같이"를 먼저 꺼내 보세요.'},
  watch:{f:{vase:1},st:{},inter:'병철 씨가 도와주려던 건 알아요. 그런데 캐리어 안에 화병이 있었어요. 엄마가 준 거라서… 조금 속상했어요.',face:[0,.8],tip:'지켜보기만 하면 다른 사람이 대신 정해요. 관찰은 고르기 위해 하는 거예요.',cardAfter:'화병은 엄마가 준 것 (다온)'},
 },
 after:k=>s2after(k)});

async function scene2(){
 focus('daon');face(D,0,0);
 await fadeTo(()=>{setBg('living');for(const s of SPRITES)show(s,null)});bgm('living');
 await narr('합숙소 거실. 이름표가 놓인 테이블, 2층으로 이어지는 나무 계단.');
 bg.classList.add('panL');
 await narr('먼저 도착한 사람들이 소파 근처에 어색하게 서 있다.');
 face(B,1,0);show(B,'on');await sleep(400);
 await say('최병철','(벌떡 일어나며) 아 안녕하세요! 오시는 데 몇 시간 걸리셨어요?');
 face(B,0,0);
 await say('강민재','아, 세 시간쯤…');
 face(B,1,0);
 await say('최병철','저는 네 시간이요! 최병철입니다. 구청 다녀요!');
 face(B,0,0);
 await narr('악수를 두 손으로 한다. 손이 축축하다.');
 show(B,'leave');bg.classList.remove('panL');
 still('taeyang_laptop');
 await narr('계단 옆 의자에 앉은 남자는 노트북을 펴 두고 있다. 화면에 「참가자 분석.xlsx」.');
 show(B,null);face(T,0,1);show(T,'on');still(null);await sleep(300);
 await say('오태양','오태양이에요. 아, 이건 신경 쓰지 마세요. 그냥… 데이터요.');
 face(T,.8,0);
 await mono('(엑셀에 내 이름 칸도 있는 것 같다.)');
 show(T,'leave');
 sfx('doorbell',.45);await sleep(900);
 sfx('door_open',.45);await narr('끼익. 현관문이 열린다.');
 show(T,null);face(B,1,0);show(B,'on');
 await narr('병철이 또 벌떡 일어난다. 문이 열릴 때마다 일어났다 앉았다 한다.');
 await say('최병철','(벌떡) 오시는 데 몇 시간 걸리셨어요?!');
 await say('택배 기사님','…생수 어디 둘까요~');
 face(B,0,1);
 await panelSay('cringe',[['탱자','병철 씨 문 열릴 때마다 일어났다 앉았다 해. 저러다 무릎 나가겠다ㅋㅋ'],['윤세라','긴장하면 사람은 같은 말을 반복해요. 오늘 몇 번 나오는지 세어 보세요.']]);
 show(B,'leave');await sleep(500);show(B,null);
 if(S.f.hyunClose>0){
  face(H,1,0);H.st.fid=0;show(H,'on');await sleep(500);
  await say('남궁현','아, 민재 씨. 방 배정표 붙어 있던데, 저희 같은 방이에요.');
  await mono('(버스에서 말 걸길 잘했다.)');
  await say('남궁현','…저 먼저 짐 올려놓을게요.');
  show(H,'leave');await sleep(600);
 }else{
  await narr('버스 옆자리 남자는 구석 의자에 앉아 셔츠 소매만 잡아당기고 있다.');
 }
 sfx('suitcase_wheels',.7);
 await narr('덜컹, 덜컹. 현관 쪽에서 캐리어 바퀴 소리가 들린다.');
 show(D,'on');await sleep(700);
 await say('한다온','안녕하세요! 한다온이에요. 와, 집 진짜 예쁘다.');
 await say('최병철','(벌떡) 오시는 데 몇 시간…');
 await say('오태양','병철 씨, 세 번째예요.');
 await narr('다온이 계단을 올려다본다. 방은 2층이다. 캐리어가 그녀 허리까지 온다.');
 await mono('(들어 줘야 하나?)');
 await daonObs();
}
/* 다온 "괜찮아요"부터 선택 2까지 (개발자 모드 바로 가기 지점) */
async function daonObs(){
 await say('한다온','아, 괜찮아요! 제가 할게요ㅎㅎ');
 face(D,0,.45);
 await sleep(500);
 await panelSay('happy',[['윤세라','민재 씨, 방금 그 "괜찮아요". 글자만 듣지 말고 사람을 봐요.']]);
 await observe(D,CLUES2,2,{wait:true});
 if(seen('hand'))await panelSay('cringe',[['탱자','손 봐, 손. 괜찮은 사람은 손잡이를 저렇게 안 잡아.']]);
 else if(seen('eye'))await panelSay('cringe',[['탱자','눈은 벌써 2층 가 있어. 몸만 1층이야.']]);
 else if(seen('bag'))await panelSay('cringe',[['탱자','잠깐, 방금 쨍그랑 소리 났어? 저거 막 들면 안 되겠는데.']]);
 else await panelSay('cringe',[['탱자','웃는 거 봐. "ㅎㅎ" 하고 바로 끝나. 나 그거 알아.']]);
 await mono('(어떻게 하지?)');
 await s2after(await ask('d1c2'));
}

async function s2after(k){
 const O=CHOICES.d1c2.out;
 if(k==='step'){
  await say('강민재','아 네!');
  sfx('suitcase_wheels',.5);
  await narr('민재가 비켜선다. 다온은 웃으며 캐리어를 끌고 계단을 오른다. 한 칸, 두 칸… 쿵. 쉬었다가 또 한 칸.');
  face(D,0,.8);gain(O.step);
  await panelSay('cringe',[['탱자','"아 네!"가 아니라 "아 네…?" 였어야지.'],['윤세라','"괜찮아요"를 글자 그대로 들었어요. 다온 씨의 괜찮아요는 절반은 사양이에요.']]);
 }else if(k==='grab'){
  await narr('민재가 말없이 캐리어를 낚아채 번쩍 들었다.');
  sfx('glass_clink',.6);
  await narr('…쨍그랑. 안에서 유리 부딪히는 소리.');
  face(D,0,1);
  await say('한다온','앗…! 아, 아니에요, 괜찮아요…');
  gain(O.grab);
  await panelSay('cringe',[['탱자','오~ 힘! …근데 방금 그 소리 뭐야?'],['윤세라','도와준 건 좋았어요. 그런데 다온 씨한테 묻지 않고 대신 정했죠.']]);
 }else if(k==='together'){
  await say('강민재','위쪽 제가 잡을게요. 같이 들어요.');
  face(D,0,.2);await sleep(300);
  await say('한다온','…아.');
  face(D,1,0);
  await say('한다온','그럼 아래는 제가 잡을게요. 바퀴 쪽이 좀 흔들려서요.');
  sfx('glass_clink',.18);
  await narr('둘이서 한 칸씩. 캐리어 안에서 뭔가 달그락거리지만, 깨지지는 않는다.');
  face(D,0,0);
  await say('한다온','와, 둘이 드니까 진짜 가볍다.');
  face(D,1,0);
  gain(O.together);
  dexGet(O.together);
  await panelSay('happy',[['탱자','와, 민재 씨 이거 정답이지?'],['윤세라','도와주되 선택권은 남겼어요. "같이"라는 말이 그거예요.']]);
 }else if(k==='ask'){
  await say('강민재','진짜 괜찮으세요?');
  face(D,0,.5);await sleep(400);
  await say('한다온','…아, 그럼 조금만요.');
  face(D,1,0);
  gain(O.ask);
  await panelSay('happy',[['윤세라','한 번 더 확인하는 건 언제나 안전한 중간 답이에요.'],['윤세라','다만 다온 씨가 "조금만"이라고 말하기까지 용기가 좀 필요했어요.']]);
 }else{
  await narr('민재가 고민하는 사이—');
  await say('최병철','제가 들겠습니다!!');
  sfx('glass_clink',.6);
  await narr('병철이 달려와 캐리어를 번쩍 들었다. …쨍그랑.');
  face(D,0,1);
  await say('최병철','어… 오시는 데 몇 시간 걸리셨어요?');
  await say('한다온','…아, 하하. 네 시간이요.');
  await panelSay('cringe',[['탱자','병철 씨 오늘 네 번째 벌떡이야ㅋㅋ 이번엔 캐리어까지 들었어.'],['윤세라','고민해도 돼요. 시간 제한은 없었으니까요. 그런데 아무것도 안 하면, 다른 사람이 대신 정해요.']]);
 }
 record('d1c2',k);
 await scene2b();
}

const CLUES3=[
 {id:'eye',label:'눈',x:450,y:305,text:'거실을 쭉 훑는데, 사람보다 천장 구석의 카메라부터 하나, 둘, 센다.',chip:'카메라부터 셈'},
 {id:'mouth',label:'입꼬리',x:565,y:415,text:'입꼬리가 올라가 있다. 웃는 얼굴이다.',chip:'웃고 있음'},
 {id:'arm',label:'팔',x:680,y:790,text:'팔짱. 팔을 쥔 손가락에 힘이 들어가 있다.',chip:'팔을 꽉 쥠'},
 {id:'foot',label:'발',x:520,y:1290,text:'문턱 앞에서 멈춘 채, 더 들어오지 않는다.',chip:'문턱에 멈춤'},
];

choice('d1c3',{scene:'d1s2',who:'chaerin',
 spr:C,face:[.7,0,0],bg:'living',music:'tense',
 q:'선택 3. 채린이 문턱에서 거실을 훑어본다.',clues:CLUES3,
 iq:"아까 들어오자마자 '다들 훈련 많이 필요하겠네'라고 하셨잖아요. 그때 민재 씨 반응은 어땠어요?",
 opts:[
 {k:'avoid',t:'(웃기만 하고 눈을 피한다)'},
 {k:'serious',t:'"저희도 할 건 합니다!"'},
 {k:'teacher',t:'"교관님이세요? 첫 수업은 뭐예요?"'},
 {k:'copy',t:'(병철 따라 일어나) "오시는 데 몇 시간…"'},
],
 out:{
  avoid:{st:{heart:-3},inter:'다들 저 무서워하더라고요. 익숙해요.',face:[0,.6,0],tip:'도발을 피하면, 시험에서 빠지게 돼요.'},
  serious:{st:{ease:-2},inter:'농담이었는데. …뭐, 제가 말을 좀 세게 하긴 해요.',face:[0,.4,0],tip:'도발에 정색하지 말고 장난으로 받아 보세요.'},
  teacher:{best:true,st:{heart:8},card:'생수 묶음 (채린)',dex:'센 도발 = 시험. 장난으로 받기 (채린)',inter:'첫 수업이 뭐냐고 묻더라고요. …웃겼어요. 이거 방송에 나가요?',face:[0,0,.7],tip:'도발을 장난으로 받았어요.',badge:'정답'},
  copy:{st:{heart:-2},inter:'병철 씨가 둘이 됐을 때는… 좀 웃겼어요. 인정.',face:[0,0,.6],tip:'웃음은 땄지만, 민재 씨 자신은 아직 안 보여 줬어요.'},
 },
 after:k=>s3after(k)});

async function scene2b(){
 focus('chaerin');face(C,0,0,0);
 await fadeTo(()=>{setBg('living');for(const s of SPRITES)show(s,null)});bgm('tense');
 await narr('다온의 캐리어가 2층으로 올라가고, 거실이 다시 조용해졌다.');
 sfx('door_open',.45);await narr('끼익. 현관문이 열린다.');
 show(C,'on');await sleep(700);
 await narr('들어오던 여자가 문턱에서 멈춘다. 거실을 쭉 훑어본다.');
 face(C,.7,0,0);
 await say('윤채린','와… 공기 무슨 군대 같다. 다들 훈련 많이 필요하겠네.');
 await say('최병철','(벌떡) 오시는 데 몇 시간—');
 await say('윤채린','두 시간. 앉아요, 무릎 나가요.');
 await narr('병철이 앉는다. 진짜로.');
 await panelSay('cringe',[['탱자','와, 들어오자마자 기선 제압. 병철 씨 앉았어ㅋㅋ'],['윤세라','센 말이 먼저 나왔어요. 말 말고, 몸이 뭐라고 하는지 봐요.']]);
 await observe(C,CLUES3,2,{wait:true});
 if(seen('arm'))await panelSay('cringe',[['탱자','팔 봐. 여유 있는 사람은 자기 팔을 저렇게 꽉 안 쥐어.']]);
 else if(seen('foot'))await panelSay('cringe',[['탱자','말은 세게 하는데, 발은 아직 문턱을 못 넘었어.']]);
 else if(seen('eye'))await panelSay('cringe',[['탱자','사람 말고 카메라부터 세. 저 사람도 긴장했네.']]);
 else await panelSay('cringe',[['탱자','웃고 있긴 한데… 웃는 얼굴 하나로는 모르겠다.']]);
 await mono('(세게 나왔다. 뭐라고 받지?)');
 await s3after(await ask('d1c3'));
}

async function s3after(k){
 const O=CHOICES.d1c3.out;
 if(k==='avoid'){
  await narr('민재는 웃기만 하고 눈을 피했다. 채린의 시선이 민재를 그냥 지나간다.');
  face(C,0,.4,0);gain(O.avoid);
  await panelSay('cringe',[['탱자','아, 쫄았다. 저기서 눈 피하면 그냥 지는 거야.'],['윤세라','도발은 시험이에요. 받아 줄 사람이 있는지 보는 거예요.']]);
 }else if(k==='serious'){
  await say('강민재','저희도 할 건 합니다!');
  face(C,0,.3,0);await sleep(300);
  await say('윤채린','…아, 네. 열심히 하세요.');
  gain(O.serious);
  await panelSay('cringe',[['탱자','아 진지해… 진지하면 지는 거야.'],['윤세라','장난에 정색하면, 장난친 사람만 머쓱해져요.']]);
 }else if(k==='teacher'){
  await say('강민재','교관님이세요? 첫 수업은 뭐예요?');
  face(C,0,0,.8);await sleep(400);
  await say('윤채린','…뭐래.');
  await narr('채린이 웃음을 참는다. 귀가 조금 빨개졌다.');
  await say('윤채린','첫 수업은 짐 들기. 저거 들어.');
  sfx('heartbeat',.35);gain(O.teacher);
  await narr('민재가 현관 앞 상자를 들러 간 사이, 채린이 옆에 있던 생수 묶음을 말없이 들고 계단을 올라간다.');
  show(C,'leave');await sleep(600);
  await mono('(…방금 그거, 내가 들려고 했던 것보다 무거운데.)');
  card(O.teacher.card);
  dexGet(O.teacher);
  await panelSay('happy',[['탱자','오! 받아쳤다! 민재 씨 오늘 처음 웃겼어!'],['윤세라','시키는 말과 하는 행동이 다른 사람이네요. 어느 쪽을 믿어야 할까요?']]);
 }else{
  await say('강민재','(벌떡) 오, 오시는 데 몇 시간…');
  await say('최병철','(같이 벌떡) 몇 시간…!');
  face(C,0,0,1);await sleep(300);
  await say('윤채린','푸흡… 아니, 두 시간이라고. 방금 말했잖아.');
  await narr('채린의 웃음이 처음으로 터졌다.');
  gain(O.copy);
  await panelSay('happy',[['탱자','아ㅋㅋㅋ 병철 씨 2호기 나왔다ㅋㅋㅋ'],['윤세라','웃겼으니 감점은 작아요. 그런데 민재 씨 이야기는 아직 하나도 안 했어요.']]);
 }
 record('d1c3',k);
 await scene2c();
}

const CLUES4=[
 {id:'eye',label:'눈 밑',x:505,y:340,text:'눈 밑이 어둡다. 화장으로도 다 안 가려졌다.',chip:'눈 밑 그늘'},
 {id:'band',label:'손등',x:615,y:850,text:'손등에 반창고. 가장자리가 막 붙인 것처럼 빳빳하다.',chip:'막 붙인 반창고'},
 {id:'coffee',label:'커피',x:545,y:640,text:'손에 커피 한 잔. 가방 옆 주머니에도 빈 컵이 하나 더 꽂혀 있다.',chip:'커피 두 잔째'},
 {id:'watch',label:'손목',x:745,y:820,text:'스마트워치 화면에 수면 기록이 떠 있다. "2시간 10분".',chip:'2시간 잠'},
];

/* 넷째 선택지는 눈 밑, 반창고, 커피, 수면 기록 중 하나를 봤을 때만 나와요 */
choice('d1c4',{scene:'d1s2',who:'jian',
 spr:J,face:[0,0,0],bg:'living',music:'living',
 q:'선택 4. 지안이 "반은 억지로 왔어요"라고 했다.',clues:CLUES4,
 iq:"'반은 억지로 왔다'고 하셨죠. 민재 씨랑 처음 얘기해 보니 어땠어요?",
 opts:[
  {k:'joke',t:'"와 간호사! 주사 아프게 놓으세요?ㅎㅎ"'},
  {k:'same',t:'"억지로요? 저도요. 저는 여동생이 몰래."'},
  {k:'sincere',t:'"억지로 오셨어도 저는 진심으로 왔습니다!"'},
  {k:'night',t:'"나이트 끝나고 바로 오신 거예요?"',if:()=>seenAny(['eye','band','coffee','watch'])},
 ],
 out:{
  joke:{st:{ease:-5},inter:'그 질문 백 번째예요.',face:[0,.5,0],tip:'직업 농담은 상대가 백 번 들은 말일 수 있어요.'},
  same:{best:true,st:{heart:3,ease:8},dex:'"억지로 왔어요" = 말 그대로 (지안)',inter:'피해자가 한 명 더 있어서, 좀 덜 억울했어요.',face:[0,0,.5],tip:'같은 처지를 먼저 꺼냈어요.',badge:'정답'},
  sincere:{st:{load:8},inter:'진심인 건 알겠는데, 첫마디로는 좀 무거웠어요.',face:[0,.6,0],tip:'완급 조절. 상대의 온도에 먼저 맞춰요.'},
  night:{st:{ease:6},dex:'말하지 않은 피곤 = 눈 밑, 반창고, 커피 (지안)',inter:'피곤한 걸 먼저 알아본 사람은 처음이에요. 다들 간호사냐고만 묻거든요.',face:[1,0,0],tip:'말하지 않은 피곤을 알아봤어요.',badge:'관찰 보상'},
 },
 after:k=>s4after(k)});

async function scene2c(){
 focus('jian');face(J,0,0,0);
 await fadeTo(()=>{show(C,null);show(J,null)});bgm('living');
 await narr('조금 뒤. 현관 쪽에서 커피 냄새가 먼저 들어온다.');
 show(J,'on');await sleep(700);face(J,0,.4,0);
 await say('최병철','(벌떡) 오, 오시는 데 몇 시간…');
 await say('서지안','네 시간이요. 앉으셔도 돼요.');
 face(J,0,0,0);
 await say('서지안','서지안이에요. 응급실 간호사고, 솔직히 친구가 신청해서 반은 억지로 왔어요.');
 await panelSay('happy',[['탱자','반은 억지로래. 첫인사에 저렇게 솔직한 사람 처음 봐.'],['윤세라','지안 씨는 말한 게 거의 그대로예요. 그래도 한번 봐요. 말 안 한 게 있을 수도 있어요.']]);
 await observe(J,CLUES4,2,{wait:true});
 if(seen('watch'))await panelSay('cringe',[['탱자','두 시간 잤대. 나 같으면 지금 소파에서 기절이야.']]);
 else if(seen('band'))await panelSay('cringe',[['탱자','반창고 새거야. 일 끝나고 바로 온 거 아냐?']]);
 else if(seen('coffee'))await panelSay('cringe',[['탱자','커피 두 잔째. 카페인으로 버티는 중이다.']]);
 else await panelSay('cringe',[['탱자','눈 밑 봐. 저건 화장으로 안 가려져.']]);
 await mono('(억지로 왔다는 사람한테… 뭐라고 하지?)');
 await s4after(await ask('d1c4'));
}

async function s4after(k){
 const O=CHOICES.d1c4.out;
 if(k==='joke'){
  await say('강민재','와 간호사! 주사 아프게 놓으세요?ㅎㅎ');
  face(J,0,.6,0);await sleep(300);
  await say('서지안','…아니요. 안 아프게 놓아요.');
  gain(O.joke);
  await panelSay('cringe',[['탱자','아, 그 질문… 간호사한테 그거 묻는 사람 몇 명일까.'],['윤세라','직업으로 농담하면, 그 사람이 아니라 직업이랑 이야기하게 돼요.']]);
 }else if(k==='same'){
  await say('강민재','억지로요? 저도요. 저는 여동생이 몰래.');
  await mono('(…몰래, 라고 해 두자.)');
  face(J,1,0,0);await sleep(300);
  await say('서지안','…그럼 우리 둘 다 피해자네요.');
  gain(O.same);
  dexGet(O.same);
  await panelSay('happy',[['탱자','피해자 동맹 결성ㅋㅋ'],['윤세라','같은 처지를 먼저 꺼냈어요. 지안 씨한테는 그게 제일 편한 말이에요.']]);
 }else if(k==='sincere'){
  await say('강민재','억지로 오셨어도 저는 진심으로 왔습니다!');
  face(J,0,.6,0);await sleep(300);
  await say('서지안','…아, 네. 좋으시겠어요.');
  gain(O.sincere);
  await panelSay('cringe',[['탱자','아 부담스러워… 저 사람 지금 커피가 필요하다니까.'],['윤세라','상대는 반만 왔다는데 혼자 백을 내밀면, 무게가 한쪽으로 쏠려요.']]);
 }else{
  await say('강민재','나이트 끝나고 바로 오신 거예요?');
  face(J,0,0,0);await sleep(500);
  await say('서지안','…네. 티 나요?');
  face(J,1,0,0);
  await say('서지안','나죠.');
  gain(O.night);
  dexGet(O.night);
  await panelSay('happy',[['탱자','오, 말 안 한 걸 알아봤다!'],['윤세라','말하지 않은 피곤을 봤어요. 관찰은 이럴 때 쓰는 거예요.']]);
 }
 if(S.obs.length)card('나이트 근무 (지안)');
 record('d1c4',k);
 await scene2d();
}

async function scene2d(){
 await fadeTo(()=>{setBg('living');for(const s of SPRITES)show(s,null);focus(null)});bgm('rules');
 await narr('저녁 전. 거실 테이블 위에 봉투 하나가 놓여 있다.');
 letter(true);await sleep(500);
 face(B,1,0);show(B,'on');
 await say('최병철','제가 읽겠습니다!!');
 await narr('목소리가 너무 크다.');
 await say('최병철','하나! 휴대폰은 반납합니다!');
 await say('최병철','둘! 매일 밤 10시, 이름 없는 문자 한 통!');
 await say('최병철','셋! 여성 출연자의 연애 경력은 4일차 공개 전까지 묻지도, 말하지도 않습니다!');
 // 채린의 팔짱이 조금 단단해져요. 관찰 단서가 아니라 화면 연출로만 지나가요.
 letter(false);show(B,null);face(C,0,.35,0);show(C,'on');await sleep(1300);show(C,'leave');await sleep(500);show(C,null);show(B,'on');letter(true);
 await say('최병철','넷! 다른 출연자를 기록하거나 평가하지 않습니다!');
 letter(false);show(B,null);face(T,0,1);show(T,'on');
 await narr('태양이 조용히 노트북을 닫는다.');
 still('taeyang_laptop');
 await narr('3초 뒤, 다시 연다.');
 still(null);show(T,null);show(B,'on');
 letter(true);
 await say('최병철','다섯! 마지막 날, 마당 무대에서… 마이크로 최종 선택을 합니다! 아무도 고르지 않아도 됩니다!');
 letter(false);show(B,'leave');
 await mono('(마이크.)');
 await panelSay('cringe',[['탱자','아, 마이크. 민재 씨 지금 표정 봐. 저거 무슨 표정이야?'],['윤세라','곧 알게 될 거예요.']]);
}

/* 그날 밤 인터뷰: 다온 → 채린 → 지안 (ADR 0039). 하루 끝에 한 번 (ADR 0046): 지금은 장면 3 끝, 장면 8이 생기면 그 끝으로 옮겨요 */
async function day1Night(){
 await fadeTo(()=>{setBg('living');bg.classList.add('night');for(const s of SPRITES)show(s,null)});
 bgm('night');loop('amb_night',.5);sfx('night_interview',.4);
 await narr('그날 밤, 인터뷰 룸.');
 await nightInterviews();
 stopLoop();
 await fadeTo(()=>{bg.classList.remove('night')});
}

scene('d1s2',{day:1,no:2,title:'거실',desc:'다온, 채린, 지안 도착과 입주 규칙. 시간 제한 없음',
 review:{title:'입소 복기'},run:scene2,next:()=>'d1s3'});
point('d1s2','o2','다온 관찰',()=>{setBg('living');focus('daon');face(D,0,0);show(D,'on');bgm('living');return daonObs()},{before:'d1c2'});
point('d1s2','s2b','채린 도착',scene2b,{before:'d1c3'});
point('d1s2','s2c','지안 도착',scene2c,{before:'d1c4'});
point('d1s2','rules','입주 규칙 발표',scene2d);

/* ---------------- 장면 3 · 자기소개 (선택 5, 덤 선택: 궁현의 10초) ---------------- */
/* 기준: docs/ver2/이야기/1일차_상세.md "장면 3". 다온의 명찰 접기는 관찰 단서가 아니라 화면 연출로만 지나가요(다시 하기 단서) */
choice('d1c5h',{scene:'d1s3',who:'hyun',label:'덤 선택(궁현)',
 spr:H,face:[0,1],fid:1,bg:'living',music:'living',
 q:'덤 선택. 궁현이 일어선 채 10초째 말을 못 한다.',
 opts:[{k:'slow',t:'(작게) "천천히 하세요."'},{k:'wait',t:'(가만히 기다린다)'}],
 out:{
  slow:{best:true,f:{hyunClose:1},tip:'"천천히"라는 한마디가 있으면 기다림이 덜 무거워져요.'},
  wait:{tip:'기다려 준 것도 나쁘지 않아요. 작은 한마디를 더하면 더 편해져요.'},
 },
 after:k=>s3hyunAfter(k)});

choice('d1c5',{scene:'d1s3',who:'minjae',
 spr:M,face:[0,0],bg:'living',music:'living',
 q:'선택 5. "여동생이 몰래 신청해서…" 다음에 뭐라고 할까?',
 opts:[
  {k:'spec',t:'"자차 있고, 교대 근무라 평일에 시간 많습니다."'},
  {k:'lead',t:'"저는 리드하는 남자입니다. 여자분 마음은 제가 먼저 읽겠습니다."'},
  {k:'fail',t:'"고3 때 방송실 마이크로 고백했다가 전교생이 거절을 같이 들었어요. 그래서 오늘은 마이크 없이 왔습니다."'},
  {k:'honest',t:'"솔직히 아직 마음 가는 분은 없어요. 지켜보려고요."'},
 ],
 out:{
  spec:{st:{all:{heart:-2}},tip:'조건을 늘어놓으면 소개가 아니라 면접이 돼요.'},
  lead:{st:{chaerin:{heart:-5},jian:{ease:-3}},tip:'마음을 먼저 읽겠다는 말은 상대를 내 틀에 넣는 말이에요.'},
  fail:{best:true,st:{all:{heart:5,ease:5}},tip:'실패한 이야기를 웃으며 꺼냈어요. 사람이 보이는 소개예요.',badge:'정답'},
  honest:{st:{all:{heart:-6}},tip:'솔직한 것과 분위기를 깨는 것은 달라요.'},
 },
 after:k=>s5after(k)});

async function scene3(){
 focus(null);
 await fadeTo(()=>{setBg('living');for(const s of SPRITES)show(s,null)});bgm('living');
 await narr('규칙 편지가 치워지고, 일곱 명이 거실 소파에 둘러앉았다.');
 await narr('TV 화면에 글자가 뜬다. 「자기소개: 이름, 하는 일, 여기 온 이유」');
 await mono('(자기소개. 유튜브 강의 1강. 첫인상은 3초에 정해진다고 했다.)');
 face(B,1,0);show(B,'on');await sleep(400);
 await say('최병철','(벌떡) 제가 먼저 하겠습니다! 진짜 짧게 하겠습니다!');
 await say('최병철','최병철입니다! 구청 다닙니다! 결혼을 전제로 왔습니다!');
 face(B,0,0);
 await narr('병철이 주머니에서 작은 상자를 꺼내려 한다. …반지 케이스다.');
 show(B,'leave');await sleep(400);show(B,null);
 face(T,0,0);show(T,'on');await sleep(300);
 await narr('옆에 앉은 태양이 조용히 병철의 손목을 잡는다.');
 await say('오태양','병철 씨, 그건 넣어 두세요. 아직 데이터가 하나도 없어요.');
 await say('최병철','…넣어 두겠습니다.');
 await panelSay('cringe',[['탱자','반지 봤어? 첫날 첫 순서에 반지야ㅋㅋ'],['윤세라','진심은 맞아요. 속도가 문제죠.']]);
 face(T,1,0);
 await say('오태양','오태양이에요. 데이터 분석가고요. 저는 데이터로 사랑을 증명하겠습니다.');
 await narr('태양이 무릎 위 노트북을 톡톡 친다.');
 await mono('(방금 규칙 4번 듣지 않았나.)');
 show(T,'leave');await sleep(500);show(T,null);
 await hyunTurn();
}
/* 궁현의 10초부터 덤 선택까지 (개발자 모드 바로 가기 지점) */
async function hyunTurn(){
 face(H,0,1);H.st.fid=1;show(H,'on');await sleep(500);
 if(S.f.hyunClose>0)await narr('다음은 궁현이다. 일어서더니… 아무 말도 하지 않는다.');
 else await narr('다음은 버스 옆자리 남자다. 일어서더니… 아무 말도 하지 않는다.');
 await narr('3초. 5초. 셔츠 소매만 잡아당긴다.');
 await panelSay('cringe',[['탱자','아… 나 저거 알아. 머릿속이 하얘진 거야.']]);
 await mono('(8초째. 뭐라도 해야 하나?)');
 await s3hyunAfter(await ask('d1c5h'));
}

async function s3hyunAfter(k){
 if(k==='slow'){
  await say('강민재','(작게) 천천히 하세요.');
  face(H,0,.4);
  await narr('궁현이 민재를 한 번 본다. 그리고 숨을 한 번 쉰다.');
  face(H,1,0);H.st.fid=0;
  await say('남궁현','…남궁현이에요. 게임 만들어요. 혼자서요.');
  toast('궁현 친밀 +1');
 }else{
  await narr('민재는 가만히 기다렸다. 10초가 길다.');
  face(H,0,.6);
  await say('남궁현','…남궁현이에요. 게임 만들어요.');
 }
 await narr('짝짝짝.');
 show(H,'leave');await sleep(400);show(H,null);
 face(D,1,0);show(D,'on');await sleep(400);
 await narr('제일 먼저 박수를 친 사람은 다온이었다.');
 await narr('궁현이 다온 쪽을 한 번 본다. 그리고 얼른 고개를 숙인다.');
 await panelSay('happy',[['탱자','다온 씨가 제일 먼저 쳤어. 저런 박수 하나가 진짜 커.']]);
 record('d1c5h',k);
 await scene3b();
}

async function scene3b(){
 face(D,1,0);show(D,'on');
 await say('한다온','한다온이에요. 동네에서 작은 꽃집 해요.');
 face(D,0,0);
 await say('한다온','친구가 한번 가 보라고 해서요ㅎㅎ');
 await narr('말하면서 명찰 모서리를 접었다 폈다 한다.');
 show(D,'leave');await sleep(500);show(D,null);
 face(C,.6,0,0);show(C,'on');await sleep(400);
 await say('윤채린','윤채린. 필라테스 강사예요.');
 face(C,1,0,0);
 await say('윤채린','연습생 했던 건… 다들 이미 검색했죠?');
 await narr('아무도 대답하지 않는다. 병철만 고개를 끄덕이다가 태양에게 옆구리를 찔린다.');
 show(C,'leave');await sleep(500);show(C,null);
 face(J,0,.4,0);show(J,'on');await sleep(400);
 await say('서지안','아까 했어요. 간호사고, 피곤해요.');
 await narr('짝짝짝. 병철 혼자 박수를 친다.');
 face(J,.5,0,0);
 await say('서지안','박수 칠 내용은 아니었는데요.');
 await narr('병철이 손을 슬그머니 내린다.');
 await panelSay('happy',[['탱자','다온 씨는 친구가 가 보래서, 지안 씨는 친구가 신청해서. 다들 친구가 보냈네.'],['윤세라','같은 말이 자꾸 나오면, 한번 기억해 둬요.']]);
 show(J,'leave');await sleep(500);show(J,null);
 await minjaeTurn();
}
/* 민재 차례부터 선택 5까지 (개발자 모드 바로 가기 지점) */
async function minjaeTurn(){
 face(M,0,0);show(M,'on');await sleep(500);
 await narr('마지막. 민재 차례다.');
 await mono('(첫인상은 3초. …벌써 3초 지났다.)');
 await say('강민재','강민재입니다. 반도체 공장에서 설비 일 하고요, 여동생이 몰래 신청해서…');
 await mono(S.picks.d1c4==='same'?'(또 "몰래"라고 했다. 일단 그렇게 해 두자.)':'(…몰래, 라고 해 두자.)');
 await narr('여섯 사람이 민재를 본다. 다음 말이 필요하다.');
 await s5after(await ask('d1c5'));
}

async function s5after(k){
 const O=CHOICES.d1c5.out;
 face(M,0,0);show(M,'on');
 if(k==='spec'){
  await say('강민재','자차 있고, 교대 근무라 평일에 시간 많습니다.');
  await narr('잠깐 조용하다. 병철만 고개를 크게 끄덕인다.');
  gain(O.spec);
  await panelSay('cringe',[['윤세라','면접 보러 오셨어요?'],['탱자','자차 얘기는 세 번째 데이트쯤에 하는 거야.'],['윤세라','조건을 늘어놓으면 소개가 아니라 이력서가 돼요.']]);
 }else if(k==='lead'){
  await say('강민재','저는 리드하는 남자입니다. 여자분 마음은 제가 먼저 읽겠습니다.');
  show(M,'leave');await sleep(400);show(M,null);
  face(C,.8,0,0);show(C,'on');await sleep(300);
  await say('윤채린','그래? 읽어 봐. 나 지금 무슨 생각 하게.');
  await mono('(…모르겠다.)');
  face(C,0,.4,0);
  await narr('채린이 팔짱을 다시 낀다. 지안은 커피를 한 모금 마신다.');
  await narr('짝, 짝. 다온만 예의상 박수를 친다.');
  gain(O.lead);
  await panelSay('cringe',[['탱자','아… 그 강의 나도 들었어. 그 강의 댓글 다 모쏠이야.'],['윤세라','상대 마음을 먼저 정해 버리면, 그건 읽는 게 아니라 씌우는 거예요.']]);
 }else if(k==='fail'){
  await say('강민재','고3 때 방송실 마이크로 고백했다가, 전교생이 거절을 같이 들었어요.');
  await narr('잠깐 정적.');
  face(M,1,0);
  await say('강민재','그래서 오늘은 마이크 없이 왔습니다.');
  show(M,'leave');await sleep(300);show(M,null);
  face(C,0,0,1);show(C,'on');await sleep(300);
  await narr('…푸핫.');
  await narr(S.picks.d1c3==='copy'?'채린이 오늘 두 번째로 웃음을 터뜨렸다. 이번엔 소리까지 내서.':'채린이 처음으로 소리 내 웃었다.');
  await say('윤채린','아니 잠깐. 마지막 날 마이크로 고르는 거잖아. 방금 읽었잖아.');
  await narr('거실이 한 번 더 웃는다. 병철이 제일 크게 웃는다.');
  await mono('(…그러네.)');
  gain(O.fail);
  await panelSay('happy',[['탱자','아ㅋㅋㅋ 그래서 아까 마이크 표정이었구나!'],['윤세라','자기 실패를 웃으며 꺼내면, 사람들은 스펙이 아니라 그 사람을 봐요.']]);
 }else{
  await say('강민재','솔직히 아직 마음 가는 분은 없어요. 지켜보려고요.');
  await narr('거실이 조용해진다. 벽시계 소리가 들린다.');
  await say('최병철','…아, 네! 지켜보시는 것도 좋죠!');
  gain(O.honest);
  await panelSay('cringe',[['탱자','아… 솔직한 건 좋은데, 그 말을 지금 왜 해.'],['윤세라','솔직한 것과 분위기를 깨는 것은 달라요. 첫 소개에서는 듣는 사람 기분도 같이 봐야 해요.']]);
 }
 record('d1c5',k);
 await scene3end();
}

/* 자기소개 뒤 다온 한마디 (모든 선택 공통): 이 집에서 제일 잘 보는 사람이라는 첫 신호 */
async function scene3end(){
 for(const s of SPRITES)show(s,null);
 await narr('자기소개가 끝나고, 다들 짐을 풀러 흩어진다.');
 face(D,1,0);show(D,'on');await sleep(500);
 await say('한다온','(지나가며 작게) 민재 씨, 소개하실 때 주머니에 손 세 번 넣었다 뺐어요ㅎㅎ');
 await mono('(…세고 있었어?)');
 show(D,'leave');await sleep(500);show(D,null);
 await panelSay('happy',[['탱자','세 번이래. 저분 다 보고 있었어.'],['윤세라','이 집에서 누가 제일 잘 보는 사람인지, 방금 알았네요.']]);
 await day1Night();   // 하루 끝 밤 인터뷰 (ADR 0046). 장면 4~8이 생기면 장면 8 끝으로 옮겨요
}

scene('d1s3',{day:1,no:3,title:'자기소개',desc:'일곱 명의 자기소개. 궁현의 10초와 민재의 차례',
 review:{title:'자기소개 복기'},run:scene3,next:()=>null});
point('d1s3','hyun','궁현의 10초',()=>{setBg('living');focus(null);bgm('living');return hyunTurn()},{before:'d1c5h'});
point('d1s3','me','민재 차례',()=>{setBg('living');focus(null);bgm('living');return minjaeTurn()},{before:'d1c5'});
point('d1s3','end','다온 한마디',()=>{setBg('living');focus(null);bgm('living');return scene3end()});
point('d1s3','night','밤 인터뷰',day1Night);
