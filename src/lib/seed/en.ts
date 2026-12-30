import type { PassageDraft } from "../schema";

const paragraphs = (...text: string[]) => text.join("\n\n");
const base = { study_date: "2026-12-30", language: "en" } as const;
const previousSet = { ...base, study_date: "2026-12-27" } as const;

export const englishPassages: PassageDraft[] = [
  {
    ...base,
    level: "h1",
    slot_no: 1,
    topic_category: "과학",
    title: "Why Cities Stay Warm at Night",
    body: paragraphs(
      "On a summer evening, the countryside cools down quickly after sunset, but the nearby city often stays hot. Scientists call this the urban heat island effect. The difference can be several degrees, and it is usually greatest at night.",
      "What causes it? During the day, dark roads and concrete buildings soak up heat from the sun. After dark, they slowly give off that heat and warm the air around them. Cities also have fewer trees. Plants release water through their leaves, and this process carries heat away, just as sweating cools your skin. Finally, cars, factories, and air conditioners add heat of their own.",
      "Hot nights are more than uncomfortable. When the body cannot cool down during sleep, health problems become more likely, especially for older people. Fortunately, cities can fight back. Some paint roofs white so that they reflect sunlight. Others plant trees along streets or grow gardens on rooftops. None of these steps can solve the problem alone, but together they can make a real difference in how a city feels.",
    ),
    translation_ko: paragraphs(
      "여름 저녁, 시골은 해가 지고 나면 금세 시원해지지만 가까운 도시는 여전히 더운 경우가 많다. 과학자들은 이를 도시 열섬 효과라고 부른다. 그 차이는 몇 도에 이를 수 있으며, 대개 밤에 가장 크다.",
      "원인은 무엇일까? 낮 동안 어두운색 도로와 콘크리트 건물은 태양의 열을 흡수한다. 어두워지면 이것들이 그 열을 천천히 내보내 주변 공기를 데운다. 도시에는 나무도 더 적다. 식물은 잎으로 물을 내보내는데, 땀이 피부를 식히는 것처럼 이 과정이 열을 빼앗아 간다. 끝으로 자동차와 공장, 에어컨도 스스로 열을 더한다.",
      "더운 밤은 불편한 것 이상의 문제이다. 자는 동안 몸이 식지 못하면, 특히 노인에게 건강 문제가 생길 가능성이 커진다. 다행히 도시는 맞서 싸울 수 있다. 어떤 도시는 지붕을 하얗게 칠해 햇빛을 반사하게 한다. 거리를 따라 나무를 심거나 옥상에 정원을 가꾸는 도시도 있다. 이 가운데 어느 하나만으로는 문제를 해결할 수 없지만, 함께하면 도시가 주는 느낌을 실제로 바꿀 수 있다.",
    ),
    key_vocab: [
      { kind: "word", term: "reflect", meaning: "반사하다" },
      { kind: "word", term: "uncomfortable", meaning: "불편한" },
      { kind: "phrasal_verb", term: "cool down", meaning: "식다, 시원해지다" },
      { kind: "phrasal_verb", term: "soak up", meaning: "흡수하다, 빨아들이다" },
      { kind: "phrasal_verb", term: "give off", meaning: "(열·빛·냄새를) 내뿜다" },
      { kind: "phrasal_verb", term: "carry away", meaning: "가져가 버리다, 빼앗아 가다" },
      { kind: "phrasal_verb", term: "fight back", meaning: "맞서 싸우다, 반격하다" },
      { kind: "collocation", term: "make a difference", meaning: "변화를 가져오다, 차이를 만들다" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "What is the passage mainly about?",
        choices: [
          "Why people prefer living in the countryside",
          "How trees release water through their leaves",
          "Why cities stay hotter and what they can do about it",
          "How to choose the best color for a building",
        ],
        answer_index: 2,
        explanation:
          "첫 문단에서 도시 열섬 현상을 소개하고, 둘째 문단에서 원인을, 셋째 문단에서 영향과 대책을 다룹니다. 나무의 증산 작용은 여러 원인 가운데 하나일 뿐입니다.",
        evidence_quote: "Scientists call this the urban heat island effect.",
      },
      {
        question_type: "detail",
        prompt: "According to the passage, why do some cities paint roofs white?",
        choices: [
          "To reflect sunlight",
          "To help plants grow",
          "To keep buildings warm in winter",
          "To reduce the number of cars",
        ],
        answer_index: 0,
        explanation: "흰 지붕은 햇빛을 반사해 건물이 흡수하는 열을 줄입니다. so that 이하가 목적을 나타냅니다.",
        evidence_quote: "Some paint roofs white so that they reflect sunlight.",
      },
    ],
  },
  {
    ...base,
    level: "h2",
    slot_no: 2,
    topic_category: "기술",
    title: "The Clocks Above Us",
    body: paragraphs(
      "When your phone shows your position on a map, it is really doing something with time. Each navigation satellite carries extremely accurate clocks and constantly sends out a signal that says when the signal left. Your phone compares that moment with the moment of arrival. Because radio waves travel at the speed of light, the delay reveals how far away the satellite is. With signals from at least four satellites, the phone can work out its location and correct its own, less reliable clock.",
      "There is a catch. According to Einstein’s theories of relativity, time does not pass at the same rate everywhere. Clocks that move fast run slow, so the speed of a satellite makes its clock lose about seven microseconds a day. Gravity also matters. Far above the Earth, where gravity is weaker, clocks run faster, gaining about forty-five microseconds a day. Put together, the two effects leave satellite clocks ahead by roughly thirty-eight microseconds every day.",
      "That may sound too small to care about. Yet light covers about eleven kilometers in thirty-eight microseconds. If engineers failed to take the difference into account, errors in position would build up quickly and the system would soon be useless for finding a street.",
      "So engineers adjust the clocks to make up for relativity. A theory that once seemed to have no practical use now helps millions of people get around every day. It is a good reminder that we cannot always tell in advance which ideas will turn out to be useful.",
    ),
    translation_ko: paragraphs(
      "휴대전화가 지도에 당신의 위치를 보여 줄 때, 실제로는 시간을 다루고 있는 것이다. 항법 위성마다 지극히 정확한 시계를 싣고서, 신호가 언제 출발했는지를 알리는 신호를 끊임없이 내보낸다. 휴대전화는 그 순간을 도착한 순간과 비교한다. 전파는 빛의 속도로 움직이므로 지연 시간을 보면 위성이 얼마나 떨어져 있는지 알 수 있다. 적어도 네 대의 위성에서 신호를 받으면 휴대전화는 위치를 계산하고, 덜 정확한 자신의 시계도 바로잡을 수 있다.",
      "그런데 문제가 하나 있다. 아인슈타인의 상대성 이론에 따르면 시간은 어디에서나 같은 빠르기로 흐르지 않는다. 빠르게 움직이는 시계는 느리게 가므로, 위성의 속도 때문에 위성 시계는 하루에 약 7마이크로초씩 늦어진다. 중력도 영향을 준다. 중력이 더 약한 지구 위 먼 곳에서는 시계가 더 빨리 가서 하루에 약 45마이크로초씩 앞선다. 둘을 합치면 위성 시계는 날마다 대략 38마이크로초씩 앞서게 된다.",
      "신경 쓰기에는 너무 작은 값처럼 들릴지도 모른다. 그러나 빛은 38마이크로초 동안 약 11킬로미터를 간다. 기술자들이 이 차이를 고려하지 않는다면 위치 오차가 빠르게 쌓여, 그 시스템은 곧 거리를 찾는 데 쓸모없게 될 것이다.",
      "그래서 기술자들은 상대성 효과를 보정하도록 시계를 조정한다. 한때 실용적인 쓸모가 없어 보이던 이론이 이제 날마다 수백만 명이 길을 찾도록 돕는다. 어떤 생각이 유용한 것으로 드러날지 미리 알 수는 없다는 사실을 일깨워 주는 좋은 예이다.",
    ),
    key_vocab: [
      { kind: "word", term: "accurate", meaning: "정확한" },
      { kind: "word", term: "gravity", meaning: "중력" },
      { kind: "phrasal_verb", term: "send out", meaning: "내보내다, 발신하다" },
      { kind: "phrasal_verb", term: "work out", meaning: "계산해 내다, 알아내다" },
      { kind: "idiom", term: "There is a catch.", meaning: "(숨은) 문제가 하나 있다" },
      { kind: "idiom", term: "take A into account", meaning: "A를 고려하다" },
      { kind: "phrasal_verb", term: "build up", meaning: "쌓이다, 누적되다" },
      { kind: "phrasal_verb", term: "make up for", meaning: "보완하다, 보상하다" },
      { kind: "phrase", term: "turn out to be", meaning: "~인 것으로 드러나다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "Which statement about satellite clocks is true according to the passage?",
        choices: [
          "Weaker gravity makes them run slower.",
          "Overall, they get ahead of clocks on Earth.",
          "Their speed makes them run faster.",
          "The two effects cancel each other out completely.",
        ],
        answer_index: 1,
        explanation:
          "속도 때문에 약 7마이크로초 늦어지고 약한 중력 때문에 약 45마이크로초 앞서므로, 합치면 하루에 약 38마이크로초 앞섭니다.",
        evidence_quote:
          "Put together, the two effects leave satellite clocks ahead by roughly thirty-eight microseconds every day.",
      },
      {
        question_type: "vocab",
        prompt: "In the passage, “make up for” is closest in meaning to:",
        choices: ["invent", "ignore", "increase", "compensate for"],
        answer_index: 3,
        explanation:
          "상대성 효과로 생기는 시간 차이를 상쇄하도록 시계를 조정한다는 문맥이므로 ‘보정하다, 보완하다(compensate for)’의 뜻입니다.",
        evidence_quote: "So engineers adjust the clocks to make up for relativity.",
      },
    ],
  },
  {
    ...base,
    level: "h3",
    slot_no: 3,
    topic_category: "사회",
    title: "When the Measure Becomes the Goal",
    body: paragraphs(
      "Numbers are attractive to anyone who has to run something large. A minister cannot sit in every classroom, and a hospital director cannot follow every patient, but both can read a table of figures. The trouble begins when the figures are used not merely to observe a system but to reward or punish the people inside it. The idea is commonly summed up as Goodhart’s law, after the British economist Charles Goodhart: when a measure becomes a target, it ceases to be a good measure.",
      "The reason is not simply that people cheat, although some do. Most indicators are stand-ins for something harder to capture. Test scores stand in for learning; short waiting times stand in for good care. As long as nobody pays special attention to the indicator, the two tend to move together. Once careers depend on it, however, people discover that the indicator can be improved directly, without improving the thing it was meant to represent. Teachers may drill students on likely questions at the expense of everything else. A hospital may bring its average waiting time down by treating simple cases first, while those who need help most are left behind. The numbers get better, and the reality they once described quietly drifts away.",
      "It would be a mistake to conclude that we should do away with measurement altogether. Without figures, decisions tend to fall back on habit, or on whoever speaks loudest, and real failures can go unnoticed for years. What Goodhart’s law calls for is modesty. Several imperfect indicators are harder to manipulate than a single one, and numbers are more trustworthy when they are read alongside the judgment of those who do the work. Above all, those in charge should keep asking what a figure was supposed to tell them in the first place.",
      "A thermometer is useful precisely because holding a match to it does not warm the room. Many of our social thermometers, unfortunately, come with matches attached.",
    ),
    translation_ko: paragraphs(
      "큰 조직을 운영해야 하는 사람에게 숫자는 매력적이다. 장관이 모든 교실에 앉아 있을 수 없고 병원장이 모든 환자를 따라다닐 수 없지만, 둘 다 수치로 된 표는 읽을 수 있다. 문제는 수치가 체계를 관찰하는 데 그치지 않고 그 안의 사람들에게 상이나 벌을 주는 데 쓰일 때 시작된다. 이 생각은 흔히 영국 경제학자 찰스 굿하트의 이름을 딴 굿하트의 법칙으로 요약된다. 측정치가 목표가 되면 더는 좋은 측정치가 아니라는 것이다.",
      "단지 사람들이 속임수를 쓰기 때문만은 아니다. 물론 그런 사람도 있다. 대부분의 지표는 포착하기 더 어려운 무언가를 대신하는 것이다. 시험 점수는 배움을 대신하고, 짧은 대기 시간은 좋은 진료를 대신한다. 아무도 지표에 특별히 신경 쓰지 않는 한 둘은 함께 움직이는 경향이 있다. 그러나 일단 경력이 지표에 달려 있게 되면, 사람들은 지표가 나타내려던 것을 개선하지 않고도 지표만 직접 끌어올릴 수 있음을 알게 된다. 교사는 다른 모든 것을 희생하며 나올 법한 문제를 학생에게 반복 훈련시킬 수 있다. 병원은 간단한 환자를 먼저 치료해 평균 대기 시간을 줄이고, 그동안 도움이 가장 절실한 사람들은 뒤에 남겨질 수 있다. 숫자는 좋아지고, 숫자가 한때 그려 내던 현실은 조용히 멀어진다.",
      "측정을 아예 없애야 한다고 결론짓는다면 잘못일 것이다. 수치가 없으면 결정은 습관이나 목소리가 가장 큰 사람에게 기대기 쉽고, 실제 실패가 몇 년 동안 눈에 띄지 않을 수도 있다. 굿하트의 법칙이 요구하는 것은 겸손이다. 불완전한 지표 여러 개는 단 하나의 지표보다 조작하기 어렵고, 숫자는 실제로 일하는 사람들의 판단과 함께 읽힐 때 더 믿을 만하다. 무엇보다 책임자는 그 수치가 애초에 무엇을 알려 주기로 되어 있었는지를 계속 물어야 한다.",
      "온도계가 쓸모 있는 것은 바로 온도계에 성냥불을 갖다 댄다고 방이 따뜻해지지는 않기 때문이다. 안타깝게도 우리의 사회적 온도계 가운데 상당수에는 성냥이 딸려 있다.",
    ),
    key_vocab: [
      { kind: "word", term: "indicator", meaning: "지표" },
      { kind: "word", term: "manipulate", meaning: "조작하다" },
      { kind: "phrasal_verb", term: "sum up", meaning: "요약하다" },
      { kind: "phrase", term: "cease to be", meaning: "더는 ~이 아니게 되다" },
      { kind: "phrasal_verb", term: "stand in for", meaning: "대신하다" },
      { kind: "idiom", term: "at the expense of", meaning: "~을 희생하여" },
      { kind: "phrasal_verb", term: "bring down", meaning: "낮추다, 줄이다" },
      { kind: "phrasal_verb", term: "do away with", meaning: "없애다, 폐지하다" },
      { kind: "phrasal_verb", term: "fall back on", meaning: "(다른 방도가 없어) ~에 기대다" },
      { kind: "idiom", term: "in the first place", meaning: "애초에" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "Which of the following best expresses the main point of the passage?",
        choices: [
          "Measurement should be abandoned in schools and hospitals.",
          "People who manage organizations are usually dishonest.",
          "Indicators lose their meaning when they become targets, so they must be used with care.",
          "A single accurate indicator is better than several imperfect ones.",
        ],
        answer_index: 2,
        explanation:
          "글은 측정치가 목표가 되면 현실을 제대로 나타내지 못한다고 설명하면서도, 측정을 없애기보다 겸손하게 써야 한다고 주장합니다. 여러 지표가 하나보다 낫다고 했으므로 마지막 선택지는 반대입니다.",
        evidence_quote: "when a measure becomes a target, it ceases to be a good measure.",
      },
      {
        question_type: "detail",
        prompt: "In the hospital example, how can the average waiting time fall without better care?",
        choices: [
          "By treating simple cases first",
          "By hiring more doctors",
          "By closing the hospital at night",
          "By refusing to record the figures",
        ],
        answer_index: 0,
        explanation:
          "간단한 환자를 먼저 치료하면 평균 대기 시간은 줄지만, 도움이 가장 필요한 환자는 뒤로 밀립니다. 지표는 좋아져도 진료의 질은 나아지지 않는 사례입니다.",
        evidence_quote: "A hospital may bring its average waiting time down by treating simple cases first",
      },
      {
        question_type: "inference",
        prompt: "What does the writer imply by saying that many social thermometers “come with matches attached”?",
        choices: [
          "Social indicators are more accurate than scientific instruments.",
          "Social indicators are dangerous and should be destroyed.",
          "Social indicators were designed to raise temperatures.",
          "Social indicators can be changed directly without changing reality.",
        ],
        answer_index: 3,
        explanation:
          "온도계에 성냥을 대면 눈금만 올라가고 방은 따뜻해지지 않습니다. 사회 지표에는 이렇게 현실을 바꾸지 않고 수치만 바꿀 수단이 딸려 있다는 비유입니다.",
        evidence_quote:
          "people discover that the indicator can be improved directly, without improving the thing it was meant to represent.",
      },
    ],
  },
  {
    ...base,
    level: "h3",
    slot_no: 4,
    topic_category: "예술",
    title: "Repairs That Can Be Undone",
    body: paragraphs(
      "Visitors to a museum rarely think about the people who keep old paintings alive. Varnish turns yellow, paint flakes off, and canvases sag. For centuries, the usual response was to call in a painter who would freshen up the picture, often covering damaged and undamaged areas alike. Restorers of the past did not see this as disrespectful. They wanted the work to look whole, and they trusted their own taste to decide what whole should look like.",
      "Modern conservators are far more cautious. One principle that guides them is reversibility: whatever is added today should, as far as possible, be removable tomorrow. Retouching is therefore done with materials that can be dissolved without harming the original paint, and it is normally limited to the areas where the original has been lost. Some conservators go further and fill gaps with fine lines that blend in from a distance but can be made out up close. The viewer sees a complete image, yet anyone who steps forward can tell which parts are old and which are new.",
      "Behind this practice lies an admission that we might be wrong. Earlier restorers were confident, and later generations have had to clean up after them. Today’s conservators assume that better techniques and better knowledge will come along, and they try not to stand in the way. Complete reversibility is, of course, an ideal rather than a fact. Cleaning, for example, can never be undone, since varnish or dirt that has been taken off cannot be put back. For this reason many professionals now prefer to speak of retreatability, meaning that a treatment should at least leave future treatments possible.",
      "There is something to be learned here outside the museum. We often judge a decision by how good its results look right now. The conservator adds a second test: if we turn out to be mistaken, how much room have we left for those who come after us to put things right?",
    ),
    translation_ko: paragraphs(
      "미술관을 찾는 사람들은 오래된 그림을 살려 두는 이들에 관해 좀처럼 생각하지 않는다. 바니시는 누렇게 변하고, 물감은 떨어져 나가며, 캔버스는 처진다. 수백 년 동안 흔한 대응은 화가를 불러 그림을 새롭게 손보게 하는 것이었는데, 화가는 손상된 곳과 멀쩡한 곳을 가리지 않고 덧칠하는 일이 많았다. 과거의 복원가들은 이를 무례하다고 보지 않았다. 그들은 작품이 온전해 보이기를 바랐고, 온전함이 어떤 모습이어야 하는지를 정하는 데 자신의 취향을 믿었다.",
      "현대의 보존 전문가는 훨씬 조심스럽다. 그들을 이끄는 한 가지 원칙은 가역성이다. 오늘 더한 것은 무엇이든 되도록 내일 제거할 수 있어야 한다는 것이다. 그래서 보채는 원래의 물감을 해치지 않고 녹여 낼 수 있는 재료로 하며, 보통 원본이 사라진 부분에만 한정한다. 어떤 전문가는 한 걸음 더 나아가, 멀리서는 어우러지지만 가까이에서는 알아볼 수 있는 가는 선으로 빈 곳을 메운다. 보는 이는 완전한 형상을 보지만, 앞으로 다가서면 누구나 어디가 옛것이고 어디가 새것인지 알 수 있다.",
      "이 관행의 밑바탕에는 우리가 틀릴 수도 있다는 인정이 깔려 있다. 이전의 복원가들은 확신에 차 있었고, 뒤 세대는 그 뒤처리를 해야 했다. 오늘날의 보존 전문가는 더 나은 기술과 지식이 나타나리라고 여기며, 그 길을 막지 않으려 한다. 물론 완전한 가역성은 사실이라기보다 이상이다. 가령 세척은 결코 되돌릴 수 없는데, 한번 벗겨 낸 바니시나 때는 되돌려 놓을 수 없기 때문이다. 이런 까닭에 이제 많은 전문가는 재처리 가능성이라는 말을 더 즐겨 쓴다. 처리가 적어도 앞으로의 처리를 가능한 상태로 남겨 두어야 한다는 뜻이다.",
      "여기에는 미술관 밖에서도 배울 점이 있다. 우리는 흔히 결과가 지금 얼마나 좋아 보이는지로 결정을 평가한다. 보존 전문가는 두 번째 기준을 더한다. 만약 우리가 틀린 것으로 드러난다면, 뒤에 올 사람들이 바로잡을 여지를 얼마나 남겨 두었는가?",
    ),
    key_vocab: [
      { kind: "word", term: "reversibility", meaning: "되돌릴 수 있음, 가역성" },
      { kind: "word", term: "cautious", meaning: "조심스러운, 신중한" },
      { kind: "phrasal_verb", term: "flake off", meaning: "조각조각 떨어져 나가다" },
      { kind: "phrasal_verb", term: "call in", meaning: "(전문가를) 부르다" },
      { kind: "phrasal_verb", term: "freshen up", meaning: "새롭게 하다, 산뜻하게 하다" },
      { kind: "phrasal_verb", term: "blend in", meaning: "주위와 어우러지다" },
      { kind: "phrasal_verb", term: "make out", meaning: "알아보다, 식별하다" },
      { kind: "phrasal_verb", term: "come along", meaning: "나타나다, 생기다" },
      { kind: "idiom", term: "stand in the way", meaning: "방해가 되다" },
      { kind: "collocation", term: "put things right", meaning: "바로잡다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "Which statement about modern conservators is NOT true according to the passage?",
        choices: [
          "They usually retouch only the areas where the original is lost.",
          "They believe that cleaning can always be undone.",
          "They use materials that can be removed without harming the original.",
          "They expect better techniques to appear in the future.",
        ],
        answer_index: 1,
        explanation:
          "한번 벗겨 낸 바니시나 때는 되돌려 놓을 수 없으므로 세척은 결코 되돌릴 수 없다고 했습니다. 나머지는 모두 본문에 나온 내용입니다.",
        evidence_quote:
          "Cleaning, for example, can never be undone, since varnish or dirt that has been taken off cannot be put back.",
      },
      {
        question_type: "vocab",
        prompt: "In the passage, “made out” is closest in meaning to:",
        choices: ["created", "pretended", "recognized", "repaired"],
        answer_index: 2,
        explanation:
          "멀리서는 어우러져 보이지만 가까이에서는 ‘알아볼 수 있다’는 문맥입니다. 바로 다음 문장에서도 다가서면 새 부분을 구별할 수 있다고 설명합니다.",
        evidence_quote: "fill gaps with fine lines that blend in from a distance but can be made out up close.",
      },
      {
        question_type: "inference",
        prompt: "Which decision best reflects the “second test” described in the last paragraph?",
        choices: [
          "Trying a new traffic plan with temporary barriers before rebuilding the road",
          "Choosing the plan that looks most impressive today",
          "Destroying old records to save space",
          "Trusting the taste of the most confident expert",
        ],
        answer_index: 0,
        explanation:
          "두 번째 기준은 틀렸을 때 바로잡을 여지를 남겼는가입니다. 임시 시설로 먼저 시험해 보는 것은 잘못되었을 때 되돌릴 수 있는 선택입니다.",
        evidence_quote:
          "if we turn out to be mistaken, how much room have we left for those who come after us to put things right?",
      },
    ],
  },
  {
    ...base,
    level: "univ",
    slot_no: 5,
    topic_category: "철학",
    title: "Taking Other People’s Word for It",
    body: paragraphs(
      "Consider how much of what you know you have actually checked. You know when you were born, but only because someone told you. You know that Antarctica is cold, that smoking causes cancer, and that a great many events took place before anyone now alive was around to see them. In nearly every case, your belief rests on the word of others: parents, teachers, journalists, strangers who drew maps. Philosophers call this source of belief testimony, and for a long time they treated it with suspicion.",
      "The suspicion is easy to understand. Much of modern philosophy was built around the image of a solitary thinker who accepts nothing that cannot be verified by reason or by the senses. On this picture, relying on others looks like intellectual laziness. David Hume took a more generous view, but he still held that testimony has no special authority of its own. We are entitled to believe what people tell us, he argued, only because experience has shown that their reports generally line up with the facts. In other words, trust must be earned, and it is earned through evidence. This position is now known as reductionism, because it reduces the authority of testimony to that of other sources.",
      "Critics have pointed out a difficulty. To confirm that people are generally reliable, I would have to compare a large number of reports with facts I had established for myself. No one has ever done so. Worse, when we think we are checking one report, we are usually leaning on others, as when we look up a claim in a book. Thomas Reid, a contemporary of Hume, drew a different conclusion. He suggested that human beings are naturally disposed both to tell the truth and to believe what they are told, and that a child who demanded proof before believing anything would never learn enough to ask for proof in the first place. On this view, trust is the starting point, and doubt is what requires a reason.",
      "Neither position is entirely comfortable. If trust must always be earned, we seem to know far less than we suppose. If trust is granted by default, we risk being gullible, and we owe an explanation of when the default should be set aside. Many recent writers therefore look for a middle way. A listener need not carry out an investigation before believing a speaker, but should remain alert to signs that something is off: an obvious motive to deceive, a claim that clashes with what is already well established, a tone of certainty where none is warranted.",
      "The question also has a moral side. To tell someone something is not merely to put evidence before them; it is to offer them one’s word. This is why we feel not just surprised but insulted when an honest statement is brushed aside. Miranda Fricker has argued that people can be wronged specifically as knowers when their word is given less weight than it deserves because of prejudice about who they are. The harm falls on the speaker, but the hearer loses out as well, for knowledge that was on offer has been turned down.",
      "It is tempting to respond to an age of misinformation by urging everyone to think for themselves. The advice is sound as far as it goes, but taken literally it is impossible to follow. We cannot help depending on one another. The more realistic task is to depend well: to learn whom to trust, about what, and when to think again.",
    ),
    translation_ko: paragraphs(
      "당신이 아는 것 가운데 실제로 확인해 본 것이 얼마나 되는지 생각해 보라. 당신은 자신이 언제 태어났는지 알지만, 그것은 누군가가 말해 주었기 때문일 뿐이다. 남극이 춥다는 것, 흡연이 암을 일으킨다는 것, 지금 살아 있는 누구도 볼 수 없었던 시절에 수많은 사건이 일어났다는 것도 안다. 거의 모든 경우에 당신의 믿음은 다른 사람의 말, 곧 부모와 교사, 언론인, 지도를 그린 낯선 이들의 말에 기대고 있다. 철학자들은 이러한 믿음의 원천을 증언이라고 부르며, 오랫동안 의심의 눈으로 대했다.",
      "그 의심은 이해하기 쉽다. 근대 철학의 상당 부분은 이성이나 감각으로 확인할 수 없는 것은 아무것도 받아들이지 않는 고독한 사유자의 모습을 중심으로 세워졌다. 이 그림에서 남에게 기대는 것은 지적 게으름처럼 보인다. 데이비드 흄은 좀 더 너그러운 견해를 취했지만, 여전히 증언 자체에 특별한 권위는 없다고 보았다. 그의 주장에 따르면 우리가 사람들의 말을 믿을 자격이 있는 것은, 그들의 말이 대체로 사실과 들어맞는다는 것을 경험이 보여 주었기 때문일 뿐이다. 다시 말해 신뢰는 얻어야 하는 것이고, 증거를 통해 얻어진다. 이 입장은 증언의 권위를 다른 원천의 권위로 환원하기 때문에 오늘날 환원주의로 알려져 있다.",
      "비판자들은 한 가지 어려움을 지적했다. 사람들이 대체로 믿을 만하다는 것을 확인하려면, 나는 수많은 말을 내가 직접 확인한 사실과 견주어 보아야 할 것이다. 그렇게 해 본 사람은 아무도 없다. 더 나쁜 것은, 우리가 어떤 말을 확인한다고 생각할 때에도 책에서 주장을 찾아볼 때처럼 대개 다른 말에 기대고 있다는 점이다. 흄과 같은 시대 사람인 토머스 리드는 다른 결론을 이끌어 냈다. 그는 인간이 본래 진실을 말하는 성향과 들은 것을 믿는 성향을 함께 지니며, 무엇이든 믿기 전에 증명을 요구하는 아이는 애초에 증명을 요구할 만큼도 배우지 못할 것이라고 했다. 이 견해에 따르면 신뢰가 출발점이고, 이유가 필요한 쪽은 의심이다.",
      "어느 입장도 전적으로 편안하지는 않다. 신뢰를 언제나 얻어야 하는 것이라면 우리는 생각보다 훨씬 적게 아는 듯하다. 신뢰가 기본으로 주어지는 것이라면 우리는 잘 속는 사람이 될 위험이 있고, 언제 그 기본값을 거두어야 하는지를 설명해야 한다. 그래서 최근의 많은 저자는 중간 길을 찾는다. 듣는 이가 말하는 이를 믿기 전에 조사를 벌일 필요는 없지만, 무언가 이상하다는 신호에는 깨어 있어야 한다. 속이려는 뻔한 동기, 이미 확립된 것과 충돌하는 주장, 확신할 근거가 없는데도 확신에 찬 말투가 그런 신호이다.",
      "이 문제에는 도덕적인 면도 있다. 누군가에게 무언가를 말하는 것은 단지 그 앞에 증거를 내놓는 일이 아니라, 자신의 말을 건네는 일이다. 정직하게 한 말이 무시당할 때 우리가 놀라는 데 그치지 않고 모욕을 느끼는 것도 이 때문이다. 미란다 프리커는 어떤 사람인가에 대한 편견 때문에 그의 말이 마땅한 것보다 가볍게 여겨질 때, 사람은 바로 ‘아는 자’로서 부당한 일을 당할 수 있다고 주장했다. 피해는 말한 사람에게 돌아가지만 들은 사람도 손해를 본다. 얻을 수 있었던 지식을 물리친 것이기 때문이다.",
      "잘못된 정보의 시대에 대응하여 모두에게 스스로 생각하라고 촉구하고 싶어진다. 그 조언은 나름대로 타당하지만, 글자 그대로 받아들이면 따를 수 없다. 우리는 서로에게 기댈 수밖에 없다. 더 현실적인 과제는 잘 기대는 것이다. 누구를, 무엇에 관해 믿을지, 그리고 언제 다시 생각할지를 배우는 것이다.",
    ),
    key_vocab: [
      { kind: "word", term: "testimony", meaning: "증언" },
      { kind: "word", term: "gullible", meaning: "잘 속는" },
      { kind: "idiom", term: "take someone's word for it", meaning: "(확인 없이) 남의 말을 믿다" },
      { kind: "phrasal_verb", term: "rest on", meaning: "~에 기초하다, 기대다" },
      { kind: "phrasal_verb", term: "line up with", meaning: "~와 들어맞다" },
      { kind: "phrase", term: "be disposed to", meaning: "~하는 성향이 있다" },
      { kind: "phrasal_verb", term: "set aside", meaning: "제쳐 두다, 거두다" },
      { kind: "collocation", term: "clash with", meaning: "~와 충돌하다" },
      { kind: "phrasal_verb", term: "brush aside", meaning: "무시하다, 일축하다" },
      { kind: "phrasal_verb", term: "turn down", meaning: "거절하다, 물리치다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "How do Hume and Reid differ, according to the passage?",
        choices: [
          "Hume thinks testimony is always false, while Reid thinks it is always true.",
          "Hume denies that experience matters, while Reid emphasizes it.",
          "Hume writes about children, while Reid writes about adults.",
          "Hume holds that trust must be earned by evidence, while Reid treats it as a natural starting point.",
        ],
        answer_index: 3,
        explanation:
          "흄은 신뢰가 경험적 증거로 얻어져야 한다고 보았고, 리드는 신뢰가 출발점이며 의심에 이유가 필요하다고 보았습니다. 흄도 증언이 늘 거짓이라고 하지는 않았습니다.",
        evidence_quote: "On this view, trust is the starting point, and doubt is what requires a reason.",
      },
      {
        question_type: "inference",
        prompt: "Which response would the “middle way” most likely recommend?",
        choices: [
          "Verifying every statement personally before accepting it",
          "Believing a passerby’s directions unless something seems suspicious",
          "Accepting any claim that is made with confidence",
          "Refusing to rely on books or experts",
        ],
        answer_index: 1,
        explanation:
          "중간 길은 미리 조사할 필요는 없지만 이상 신호에는 깨어 있으라는 입장입니다. 확신에 찬 말투는 오히려 경계해야 할 신호로 제시되었습니다.",
        evidence_quote:
          "A listener need not carry out an investigation before believing a speaker, but should remain alert to signs that something is off",
      },
      {
        question_type: "main_idea",
        prompt: "What is the writer’s conclusion?",
        choices: [
          "We should learn to rely on others wisely rather than try to avoid relying on them.",
          "We should trust only what we have verified ourselves.",
          "Misinformation proves that testimony is worthless.",
          "Moral questions have nothing to do with knowledge.",
        ],
        answer_index: 0,
        explanation:
          "글쓴이는 서로에게 기대는 일을 피할 수 없으므로 ‘잘 기대는 것’이 현실적인 과제라고 결론짓습니다.",
        evidence_quote: "The more realistic task is to depend well: to learn whom to trust, about what, and when to think again.",
      },
    ],
  },
  {
    ...previousSet,
    level: "h1",
    slot_no: 1,
    topic_category: "사회",
    title: "The Paths People Choose",
    body: paragraphs(
      "Look closely at almost any park and you will find a thin line of bare earth cutting across the grass. Nobody planned it. It appeared because hundreds of people took the same shortcut instead of following the paved path. City planners call these lines desire paths.",
      "At first, a desire path may look like a sign of bad behavior. Some parks put up fences or signs to keep people off the grass. Yet walkers often ignore them, and a new line soon shows up beside the fence. The path is telling planners something important: the official route does not match the way people actually move.",
      "Some designers have learned to listen. Rather than guessing where walkways should go, they wait and watch. After the grass has worn away, they pave the lines that visitors have already drawn with their feet. The lesson goes beyond parks. When many people use something in the “wrong” way, the mistake may lie in the design, not in the users.",
    ),
    translation_ko: paragraphs(
      "거의 어느 공원이든 자세히 들여다보면 잔디밭을 가로지르는 가느다란 맨땅의 선을 발견할 것이다. 아무도 그것을 계획하지 않았다. 수많은 사람이 포장된 길을 따르지 않고 같은 지름길을 택했기 때문에 생겨난 것이다. 도시 계획가들은 이런 선을 ‘희망선(desire path)’이라고 부른다.",
      "처음에 희망선은 나쁜 행동의 흔적처럼 보일 수 있다. 어떤 공원은 울타리나 표지판을 세워 사람들이 잔디에 들어가지 못하게 한다. 그러나 보행자들은 흔히 이를 무시하고, 곧 울타리 옆에 새로운 선이 나타난다. 그 길은 계획가에게 중요한 것을 말해 준다. 공식 경로가 사람들이 실제로 움직이는 방식과 맞지 않는다는 것이다.",
      "일부 설계자는 귀 기울이는 법을 배웠다. 보행로가 어디에 나야 할지 짐작하는 대신 기다리며 지켜본다. 잔디가 닳아 없어지고 나면, 방문객이 이미 발로 그려 놓은 선을 포장한다. 이 교훈은 공원에만 머물지 않는다. 많은 사람이 무언가를 ‘잘못된’ 방식으로 쓴다면, 잘못은 사용자가 아니라 설계에 있을지도 모른다.",
    ),
    key_vocab: [
      { kind: "word", term: "bare", meaning: "맨, 드러난" },
      { kind: "word", term: "ignore", meaning: "무시하다" },
      { kind: "phrasal_verb", term: "cut across", meaning: "가로지르다" },
      { kind: "collocation", term: "take a shortcut", meaning: "지름길로 가다" },
      { kind: "phrasal_verb", term: "put up", meaning: "세우다, 설치하다" },
      { kind: "phrase", term: "keep A off B", meaning: "A가 B에 들어가지 못하게 하다" },
      { kind: "phrasal_verb", term: "show up", meaning: "나타나다" },
      { kind: "phrasal_verb", term: "wear away", meaning: "닳아 없어지다" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "What lesson does the writer draw from desire paths?",
        choices: [
          "Parks need stronger fences to protect the grass.",
          "People should always follow the official route.",
          "Paved paths are cheaper than grass.",
          "Unexpected use can reveal a problem in the design.",
        ],
        answer_index: 3,
        explanation:
          "마지막 문장에서 많은 사람이 ‘잘못된’ 방식으로 쓴다면 잘못은 설계에 있을 수 있다고 결론짓습니다. 울타리는 효과가 없었던 대응으로 언급됩니다.",
        evidence_quote: "the mistake may lie in the design, not in the users.",
      },
      {
        question_type: "detail",
        prompt: "What do some designers do before paving walkways?",
        choices: [
          "They ask visitors to fill out a survey.",
          "They wait to see where people actually walk.",
          "They remove all the grass from the park.",
          "They copy the paths of other parks.",
        ],
        answer_index: 1,
        explanation: "길의 위치를 짐작하지 않고 기다리며 지켜본 뒤, 사람들이 실제로 걸어 생긴 선을 포장한다고 했습니다.",
        evidence_quote: "Rather than guessing where walkways should go, they wait and watch.",
      },
    ],
  },
  {
    ...previousSet,
    level: "h2",
    slot_no: 2,
    topic_category: "경제",
    title: "Letting Go of What Is Already Gone",
    body: paragraphs(
      "Imagine that you have paid for a concert ticket, but on the day of the show you come down with a cold and a storm rolls in. You would rather stay home. Still, you drag yourself out the door because you do not want to waste the money. Economists would point out a flaw in this reasoning. The ticket has been paid for whether you go or not. It is a sunk cost: money that cannot be recovered by any future choice.",
      "In theory, only future costs and benefits should count when we decide what to do next. In practice, people find this advice hard to follow. We finish boring books, hold on to failing investments, and stay in projects that no longer make sense. Part of the reason is that quitting feels like admitting a mistake. As long as we carry on, we can tell ourselves that the effort may pay off someday.",
      "Organizations fall into the same trap, often on a larger scale. A company that has poured millions into a weak product may keep spending simply to justify what it has already spent. One useful way out is to ask a different question: if I were starting fresh today, with nothing invested, would I choose this? If the answer is no, the past is probably making the decision for you.",
      "This does not mean that giving up is always wise. Past experience can offer useful information about what lies ahead. The point is to learn from what you have spent, not to be ruled by it.",
    ),
    translation_ko: paragraphs(
      "공연 표를 이미 샀는데 공연 당일 감기에 걸리고 폭풍까지 몰려온다고 상상해 보자. 당신은 차라리 집에 있고 싶다. 그래도 돈을 낭비하기 싫어서 억지로 집을 나선다. 경제학자라면 이 추론의 결함을 지적할 것이다. 표값은 가든 안 가든 이미 치른 것이다. 그것은 매몰 비용, 곧 앞으로 어떤 선택을 하더라도 되찾을 수 없는 돈이다.",
      "이론적으로는 다음에 무엇을 할지 정할 때 미래의 비용과 이익만 따져야 한다. 실제로는 사람들이 이 조언을 따르기 어려워한다. 우리는 지루한 책을 끝까지 읽고, 실패하는 투자를 붙들고, 더는 말이 되지 않는 일에 머문다. 그만두는 것이 실수를 인정하는 것처럼 느껴진다는 점이 한 가지 이유이다. 계속하는 한, 우리는 언젠가 노력이 결실을 볼지도 모른다고 스스로에게 말할 수 있다.",
      "조직도 흔히 더 큰 규모로 같은 함정에 빠진다. 시원찮은 제품에 수백만을 쏟아부은 회사는 단지 이미 쓴 돈을 정당화하려고 계속 지출할지도 모른다. 빠져나오는 유용한 방법 하나는 다른 질문을 던지는 것이다. 아무것도 투자하지 않은 채 오늘 새로 시작한다면, 나는 이것을 선택할까? 답이 ‘아니요’라면 아마도 과거가 당신 대신 결정을 내리고 있는 것이다.",
      "그렇다고 포기가 언제나 현명하다는 뜻은 아니다. 과거의 경험은 앞에 놓인 일에 관한 유용한 정보를 줄 수 있다. 요점은 이미 쓴 것에서 배우되, 그것에 지배당하지 않는 것이다.",
    ),
    key_vocab: [
      { kind: "word", term: "flaw", meaning: "결함" },
      { kind: "word", term: "justify", meaning: "정당화하다" },
      { kind: "phrasal_verb", term: "come down with", meaning: "(병에) 걸리다" },
      { kind: "collocation", term: "sunk cost", meaning: "매몰 비용" },
      { kind: "phrasal_verb", term: "hold on to", meaning: "붙들다, 놓지 않다" },
      { kind: "collocation", term: "make sense", meaning: "이치에 맞다" },
      { kind: "phrasal_verb", term: "carry on", meaning: "계속하다" },
      { kind: "phrasal_verb", term: "pay off", meaning: "결실을 보다, 성과를 내다" },
      { kind: "phrase", term: "pour A into B", meaning: "A를 B에 쏟아붓다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "According to the passage, why is quitting difficult?",
        choices: [
          "It feels like admitting a mistake.",
          "It always costs more money.",
          "It prevents us from learning anything.",
          "It is discouraged by economists.",
        ],
        answer_index: 0,
        explanation:
          "그만두는 것이 실수를 인정하는 것처럼 느껴지기 때문이라고 했습니다. 경제학자는 오히려 매몰 비용을 무시하라고 조언합니다.",
        evidence_quote: "Part of the reason is that quitting feels like admitting a mistake.",
      },
      {
        question_type: "inference",
        prompt: "Which person is avoiding the sunk cost trap?",
        choices: [
          "A student who finishes a useless course because the fee was high",
          "A manager who funds a failing product to justify past spending",
          "A reader who stops reading a dull book despite its price",
          "A fan who goes to a concert while sick because the ticket was expensive",
        ],
        answer_index: 2,
        explanation:
          "이미 치른 책값을 무시하고 앞으로의 비용과 이익만 따진 독자가 함정을 피한 사례입니다. 나머지는 모두 과거의 지출 때문에 행동을 이어 갑니다.",
        evidence_quote: "In theory, only future costs and benefits should count when we decide what to do next.",
      },
    ],
  },
  {
    ...previousSet,
    level: "univ",
    slot_no: 3,
    topic_category: "법",
    title: "Drive Fifty, or Drive Carefully?",
    body: paragraphs(
      "Suppose a town wants to prevent accidents on a dangerous road. It could post a sign that says “Speed limit: 50 kilometers per hour.” Or it could post one that says “Drive at a reasonable speed.” Both aim at the same goal, but they work in very different ways. Legal scholars describe the first as a rule and the second as a standard, and the choice between them comes up in almost every field of law, from taxation to the treatment of prisoners.",
      "The appeal of a rule is that most of the thinking is done in advance. The driver knows exactly what is allowed, the officer needs only a measuring device, and the judge has little left to decide. Rules make it easier to plan, and they limit the power of officials to favor their friends or punish their enemies. Because like cases are treated alike on the basis of visible facts, rules also carry an air of fairness.",
      "Yet every rule is written by people who cannot see the future. A limit of fifty is too strict for an empty road on a clear morning and too generous for the same road covered with ice. Any rule will catch some conduct that does no harm and let through some that does. Moreover, precise rules invite people to look for loopholes. A person who is determined to get around the spirit of the law can often do so while sticking to its letter.",
      "Standards deal with these problems by leaving the details to be filled in later. A judge who asks whether a driver behaved reasonably can take into account the weather, the traffic, and the emergency in the back seat. The cost is uncertainty. Drivers can only guess how their conduct will be judged, and two judges may come down on different sides of similar cases. Cautious people may hold back from perfectly acceptable behavior, while bold ones take their chances. And since a standard hands discretion to whoever applies it, its quality depends heavily on that person’s wisdom and good faith.",
      "Which form is better, then? One influential answer looks at frequency. Drawing up a good rule is expensive, because lawmakers have to gather information and settle hard questions beforehand. That expense is worth bearing when the same situation will arise thousands of times, as it does on a highway. When situations are rare and vary widely, it makes more sense to announce a general standard and work out its meaning case by case.",
      "In practice, the line between the two is less sharp than it appears. Courts that apply a standard over many years tend to build up a body of decisions, and lawyers begin to treat those decisions as if they were rules. Rules, meanwhile, pick up exceptions, some of them phrased in terms as open as “good cause” or “undue hardship.” Legal systems seem to swing between the wish for certainty and the wish for justice in the individual case. Neither wish can be fully satisfied without giving up something of the other. To choose between a rule and a standard is therefore not just to choose a style of drafting. It is to decide who should exercise judgment, and whether they should do so before the event or after it.",
    ),
    translation_ko: paragraphs(
      "어떤 마을이 위험한 도로에서 사고를 막고 싶어 한다고 하자. ‘제한 속도 시속 50킬로미터’라는 표지판을 세울 수 있다. 아니면 ‘합리적인 속도로 운전하시오’라는 표지판을 세울 수도 있다. 둘 다 목표는 같지만 작동하는 방식은 매우 다르다. 법학자들은 앞의 것을 규칙(rule), 뒤의 것을 기준(standard)이라고 부르며, 둘 사이의 선택은 조세에서 수형자 처우에 이르기까지 거의 모든 법 분야에서 등장한다.",
      "규칙의 매력은 생각의 대부분이 미리 이루어진다는 데 있다. 운전자는 무엇이 허용되는지 정확히 알고, 경찰관은 측정 장비만 있으면 되며, 판사가 정할 것은 거의 남지 않는다. 규칙은 계획을 세우기 쉽게 해 주고, 공무원이 친구를 봐주거나 적을 벌할 힘을 제한한다. 눈에 보이는 사실을 바탕으로 같은 사안을 같게 다루므로 규칙은 공정하다는 느낌도 준다.",
      "그러나 모든 규칙은 미래를 볼 수 없는 사람들이 쓴다. 시속 50킬로미터라는 제한은 맑은 아침의 텅 빈 도로에는 너무 엄격하고, 얼음으로 덮인 같은 도로에는 너무 너그럽다. 어떤 규칙이든 해롭지 않은 행위를 일부 붙잡고 해로운 행위를 일부 놓아준다. 게다가 정밀한 규칙은 사람들이 빠져나갈 구멍을 찾도록 부추긴다. 법의 정신을 피해 가려고 마음먹은 사람은 흔히 법의 문구를 지키면서도 그렇게 할 수 있다.",
      "기준은 세부를 나중에 채우도록 남겨 둠으로써 이런 문제에 대처한다. 운전자가 합리적으로 행동했는지를 묻는 판사는 날씨와 교통량, 뒷좌석의 응급 상황까지 고려할 수 있다. 그 대가는 불확실성이다. 운전자는 자기 행동이 어떻게 평가될지 짐작만 할 수 있고, 두 판사가 비슷한 사건에서 다른 결론을 내릴 수도 있다. 조심스러운 사람은 아무 문제 없는 행동도 삼가는 반면, 대담한 사람은 운에 맡기고 해 볼 것이다. 그리고 기준은 적용하는 사람에게 재량을 넘겨주므로, 그 질은 그 사람의 지혜와 선의에 크게 좌우된다.",
      "그렇다면 어느 형식이 더 나은가? 영향력 있는 한 가지 답은 빈도에 주목한다. 좋은 규칙을 만드는 데에는 비용이 많이 든다. 입법자가 미리 정보를 모으고 어려운 문제를 결정해야 하기 때문이다. 고속도로에서처럼 같은 상황이 수천 번 일어난다면 그 비용은 감당할 가치가 있다. 상황이 드물고 저마다 크게 다르다면, 일반적인 기준을 알리고 사건마다 그 의미를 풀어 가는 편이 더 합리적이다.",
      "실제로 둘 사이의 경계는 보기보다 뚜렷하지 않다. 여러 해에 걸쳐 기준을 적용하는 법원은 판결을 쌓아 가는 경향이 있고, 법률가들은 그 판결을 마치 규칙인 것처럼 다루기 시작한다. 한편 규칙에는 예외가 붙는데, 그중에는 ‘정당한 사유’나 ‘지나친 곤란’처럼 열린 표현으로 된 것도 있다. 법체계는 확실성을 바라는 마음과 개별 사건에서의 정의를 바라는 마음 사이를 오가는 듯하다. 어느 쪽 바람도 다른 쪽을 얼마간 포기하지 않고서는 온전히 채울 수 없다. 그러므로 규칙과 기준 사이의 선택은 단지 법문을 쓰는 방식을 고르는 일이 아니다. 누가 판단을 내려야 하는지, 그리고 그 판단을 일이 일어나기 전에 할지 뒤에 할지를 정하는 일이다.",
    ),
    key_vocab: [
      { kind: "word", term: "loophole", meaning: "(법의) 빠져나갈 구멍" },
      { kind: "word", term: "discretion", meaning: "재량" },
      { kind: "idiom", term: "in advance", meaning: "미리" },
      { kind: "phrasal_verb", term: "get around", meaning: "교묘히 피하다" },
      { kind: "idiom", term: "stick to the letter of the law", meaning: "법의 문구를 곧이곧대로 지키다" },
      { kind: "idiom", term: "come down on the side of", meaning: "(결국) ~ 쪽으로 결정하다" },
      { kind: "phrasal_verb", term: "hold back from", meaning: "~을 삼가다, 자제하다" },
      { kind: "idiom", term: "take one's chances", meaning: "운에 맡기고 해 보다" },
      { kind: "phrasal_verb", term: "draw up", meaning: "(문서·계획을) 작성하다" },
      { kind: "idiom", term: "case by case", meaning: "사례별로, 개별적으로" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "According to the passage, which is an advantage of rules?",
        choices: [
          "They can take unusual circumstances into account.",
          "They cost little to draw up.",
          "They limit officials’ power to act out of favoritism.",
          "They leave no loopholes.",
        ],
        answer_index: 2,
        explanation:
          "규칙은 공무원이 친구를 봐주거나 적을 벌할 힘을 제한합니다. 특수한 사정을 고려하는 것은 기준의 장점이고, 규칙은 만드는 비용이 크며 빠져나갈 구멍을 찾게 만듭니다.",
        evidence_quote: "they limit the power of officials to favor their friends or punish their enemies.",
      },
      {
        question_type: "inference",
        prompt: "Based on the frequency argument, which situation is best suited to a standard?",
        choices: [
          "Disputes that are rare and differ greatly from one another",
          "Parking violations that occur thousands of times a day",
          "Annual deadlines for filing tax forms",
          "The minimum age for obtaining a driver’s license",
        ],
        answer_index: 0,
        explanation:
          "드물고 저마다 다른 상황에는 미리 규칙을 만드는 비용이 아까우므로 일반적인 기준이 알맞습니다. 나머지는 자주 되풀이되거나 획일적인 처리가 알맞은 경우입니다.",
        evidence_quote:
          "When situations are rare and vary widely, it makes more sense to announce a general standard and work out its meaning case by case.",
      },
      {
        question_type: "inference",
        prompt: "What does the final paragraph suggest about rules and standards?",
        choices: [
          "Standards will eventually disappear from modern law.",
          "Rules always produce more justice than standards.",
          "The distinction matters only to those who draft laws.",
          "Each tends to take on features of the other over time.",
        ],
        answer_index: 3,
        explanation:
          "기준은 판결이 쌓이며 규칙처럼 다루어지고, 규칙에는 열린 표현의 예외가 붙습니다. 서로 상대의 성격을 띠어 간다는 뜻입니다.",
        evidence_quote: "In practice, the line between the two is less sharp than it appears.",
      },
    ],
  },
];
