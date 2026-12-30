import type { PassageDraft } from "../schema";

const paragraphs = (...text: string[]) => text.join("\n\n");
const base = { study_date: "2027-01-02", language: "en" } as const;

export const passages: PassageDraft[] = [
  {
    ...base,
    level: "h1",
    slot_no: 1,
    topic_category: "경제",
    title: "What Does a Free Concert Cost?",
    body: paragraphs(
      "Your friend gives you a ticket to a concert on Saturday night. You did not pay for it, so going costs you nothing. Is that right? An economist would shake her head.",
      "Suppose you usually work at a café on Saturday nights and earn fifty dollars. If you go to the concert, you give up that money. You also give up the chance to rest or to study for a test. Economists call the most valuable thing you give up the opportunity cost of your choice. It does not appear on any bill, so it is easy to overlook.",
      "This does not mean you should turn down the ticket. If you love the band, the concert may be worth far more to you than fifty dollars. The idea simply helps you see the whole picture. Next time something is free, do not just ask how much it costs. Ask yourself what else you could do with the time. Your answer may be the same, but you will make up your mind with your eyes open.",
    ),
    translation_ko: paragraphs(
      "친구가 토요일 밤 콘서트 표를 준다. 돈을 내지 않았으니 가는 데 비용이 전혀 들지 않는다. 정말 그럴까? 경제학자라면 고개를 저을 것이다.",
      "당신이 토요일 밤마다 카페에서 일하고 50달러를 번다고 해 보자. 콘서트에 가면 그 돈을 포기하게 된다. 쉬거나 시험공부를 할 기회도 포기한다. 경제학자들은 포기하는 것 가운데 가장 가치 있는 것을 그 선택의 기회비용이라고 부른다. 그것은 어떤 계산서에도 나타나지 않으므로 지나치기 쉽다.",
      "그렇다고 표를 거절해야 한다는 뜻은 아니다. 그 밴드를 아주 좋아한다면, 콘서트는 당신에게 50달러보다 훨씬 큰 가치가 있을 수 있다. 이 개념은 그저 전체 그림을 보도록 도와줄 뿐이다. 다음에 무언가가 공짜라면 얼마인지만 묻지 말라. 그 시간에 달리 무엇을 할 수 있을지 자신에게 물어보라. 대답은 같을지도 모르지만, 상황을 제대로 알고서 마음을 정하게 될 것이다.",
    ),
    key_vocab: [
      { kind: "word", term: "overlook", meaning: "못 보고 지나치다, 간과하다" },
      { kind: "word", term: "valuable", meaning: "가치 있는, 소중한" },
      { kind: "phrasal_verb", term: "give up", meaning: "포기하다" },
      { kind: "phrasal_verb", term: "turn down", meaning: "거절하다" },
      { kind: "idiom", term: "make up one’s mind", meaning: "마음을 정하다, 결심하다" },
      { kind: "idiom", term: "with one’s eyes open", meaning: "상황을 충분히 알고서" },
      { kind: "idiom", term: "see the whole picture", meaning: "전체 상황을 파악하다" },
      { kind: "collocation", term: "opportunity cost", meaning: "기회비용" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "What is the main point of the passage?",
        choices: [
          "Free tickets are usually not worth using.",
          "Something free can still have a cost, because you give up other options.",
          "Students should work on weekends instead of going out.",
          "Economists think concerts are too expensive.",
        ],
        answer_index: 1,
        explanation:
          "돈을 내지 않아도 다른 선택을 포기하므로 비용이 있다는 것이 글의 핵심입니다. 글은 표를 거절하라고 말하지 않으며, 콘서트가 비싸다거나 주말에 일해야 한다고 주장하지도 않습니다.",
        evidence_quote:
          "Economists call the most valuable thing you give up the opportunity cost of your choice.",
      },
      {
        question_type: "detail",
        prompt: "According to the passage, why is opportunity cost easy to overlook?",
        choices: [
          "It is always very small.",
          "Only economists have to pay it.",
          "It changes every Saturday.",
          "It is not shown on any bill.",
        ],
        answer_index: 3,
        explanation:
          "기회비용은 계산서에 나타나지 않아 지나치기 쉽다고 했습니다. 금액이 늘 작다거나 경제학자만 치른다는 내용은 없습니다.",
        evidence_quote: "It does not appear on any bill, so it is easy to overlook.",
      },
    ],
  },
  {
    ...base,
    level: "h2",
    slot_no: 2,
    topic_category: "법",
    title: "Who Has to Prove It?",
    body: paragraphs(
      "In many legal systems, a person accused of a crime is presumed innocent until proven guilty. The phrase is so familiar that we rarely stop to think about what it demands. It is not a claim that most accused people are innocent. It is a rule about who has to do the work. The state must prove its case, while the accused does not have to prove anything.",
      "Why arrange things this way? One reason is that proving a negative can be extremely hard. Imagine trying to show that you did not take a wallet from a crowded bus last spring. Another reason is the balance of power. The state has police, laboratories, and lawyers, whereas an ordinary person standing alone in court has far fewer resources.",
      "In a criminal trial, the proof must also be very strong. In countries such as the United States and Britain, it has traditionally been described as proof beyond a reasonable doubt. Being fairly sure is not enough. This high standard comes at a price, since some guilty people will walk free. Those who defend it argue that punishing an innocent person is a far worse mistake than letting a guilty one go.",
      "The rule therefore asks something difficult of us. When a shocking crime is in the news, we are tempted to jump to conclusions. Presuming innocence means holding back until the evidence has been heard, even when we feel certain.",
    ),
    translation_ko: paragraphs(
      "많은 법체계에서 범죄 혐의로 기소된 사람은 유죄가 입증될 때까지 무죄로 추정된다. 이 말은 너무 익숙해서 우리는 그것이 무엇을 요구하는지 좀처럼 멈추어 생각하지 않는다. 이는 기소된 사람 대부분이 무죄라는 주장이 아니다. 누가 그 일을 해야 하는가에 관한 규칙이다. 국가는 자신의 주장을 입증해야 하지만, 피고인은 아무것도 입증할 필요가 없다.",
      "왜 이렇게 정해 두었을까? 한 가지 이유는 하지 않았다는 사실을 증명하기가 몹시 어려울 수 있다는 것이다. 지난봄 붐비는 버스에서 지갑을 가져가지 않았다는 것을 보여 주려 한다고 상상해 보라. 또 다른 이유는 힘의 균형이다. 국가에는 경찰과 실험실, 법률가가 있지만, 법정에 홀로 선 평범한 사람에게는 자원이 훨씬 적다.",
      "형사 재판에서는 입증 또한 매우 강력해야 한다. 미국과 영국 같은 나라에서는 이를 전통적으로 합리적 의심을 넘어서는 입증이라고 표현해 왔다. 꽤 확신하는 것만으로는 충분하지 않다. 이 높은 기준에는 대가가 따르는데, 죄지은 사람 일부가 풀려날 것이기 때문이다. 이를 옹호하는 사람들은 죄 없는 사람을 처벌하는 것이 죄지은 사람을 놓아주는 것보다 훨씬 나쁜 잘못이라고 주장한다.",
      "따라서 이 규칙은 우리에게 어려운 것을 요구한다. 충격적인 범죄가 뉴스에 나오면 우리는 성급하게 결론을 내리고 싶어진다. 무죄로 추정한다는 것은 확신이 들 때조차 증거를 다 들을 때까지 판단을 미룬다는 뜻이다.",
    ),
    key_vocab: [
      { kind: "word", term: "presume", meaning: "(증거가 나오기 전까지) 추정하다" },
      { kind: "word", term: "accused", meaning: "기소된, 혐의를 받는 / (the ~) 피고인" },
      { kind: "phrase", term: "beyond a reasonable doubt", meaning: "합리적 의심을 넘어서, 의심의 여지 없이" },
      { kind: "idiom", term: "jump to conclusions", meaning: "성급하게 결론을 내리다" },
      { kind: "idiom", term: "walk free", meaning: "처벌받지 않고 풀려나다" },
      { kind: "idiom", term: "come at a price", meaning: "대가가 따르다" },
      { kind: "phrasal_verb", term: "hold back", meaning: "참다, 자제하다" },
      { kind: "collocation", term: "prove one’s case", meaning: "자신의 주장을 입증하다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "According to the passage, what does the presumption of innocence mean?",
        choices: [
          "The state has to prove the charge.",
          "Most people accused of crimes are innocent.",
          "The accused must show where they were.",
          "Trials are unnecessary in minor cases.",
        ],
        answer_index: 0,
        explanation:
          "무죄 추정은 누가 입증해야 하는지를 정한 규칙이며, 그 책임은 국가에 있습니다. 기소된 사람 대부분이 무죄라는 주장이 아니라고 글에서 분명히 밝혔습니다.",
        evidence_quote: "The state must prove its case, while the accused does not have to prove anything.",
      },
      {
        question_type: "inference",
        prompt: "Which statement would defenders of the high standard most likely agree with?",
        choices: [
          "Being fairly sure is enough to punish someone.",
          "It never allows a guilty person to go free.",
          "Freeing some guilty people is better than punishing an innocent one.",
          "News reports are a reliable way to judge a case.",
        ],
        answer_index: 2,
        explanation:
          "옹호하는 사람들은 죄 없는 사람을 처벌하는 잘못이 더 나쁘다고 봅니다. 죄지은 사람 일부가 풀려난다는 대가는 글에서도 인정하고 있으므로, 그런 일이 전혀 없다는 말은 틀립니다.",
        evidence_quote:
          "Those who defend it argue that punishing an innocent person is a far worse mistake than letting a guilty one go.",
      },
    ],
  },
  {
    ...base,
    level: "h2",
    slot_no: 3,
    topic_category: "과학",
    title: "How a Tree Lets Go",
    body: paragraphs(
      "We often say that leaves fall in autumn, as if the wind simply knocked them off. In fact, many trees actively get rid of their leaves. Losing them is less like an accident and more like closing a shop for the season.",
      "Leaves are expensive to keep in winter. They lose water through tiny openings, and when the soil is cold or frozen, roots have trouble replacing it. Thin, broad leaves are also easily damaged by frost, and they catch snow that can break branches. With short days and weak sunlight, they would not earn back what they cost.",
      "As the days grow shorter and cooler, the tree begins to prepare. It breaks down the green chlorophyll in its leaves and draws valuable nutrients such as nitrogen back into its branches and trunk. Once the green fades, yellow pigments that were there all along show through. Many reds, by contrast, are newly made in autumn, and scientists are still debating why.",
      "Meanwhile, a special layer of cells forms where the leaf stalk meets the branch. The connection there becomes weaker and weaker, while a protective layer seals the wound on the tree’s side. In the end, a light breeze or the leaf’s own weight is enough to finish the job. The wind may take the credit, but the tree has done most of the work.",
    ),
    translation_ko: paragraphs(
      "우리는 흔히 가을에 잎이 떨어진다고 말한다. 마치 바람이 그냥 잎을 쳐서 떨어뜨리기라도 하는 것처럼 말이다. 사실 많은 나무는 적극적으로 잎을 없앤다. 잎을 잃는 것은 사고라기보다 철이 지나 가게 문을 닫는 일에 가깝다.",
      "잎은 겨울에 유지하기에 비용이 많이 든다. 잎은 아주 작은 구멍으로 물을 잃는데, 흙이 차갑거나 얼어 있으면 뿌리가 그 물을 채우기 어렵다. 얇고 넓은 잎은 서리에 쉽게 상하고, 가지를 부러뜨릴 수 있는 눈을 받아 내기도 한다. 낮이 짧고 햇빛이 약해서 잎은 들인 비용만큼 벌어들이지 못할 것이다.",
      "낮이 짧아지고 서늘해지면 나무는 준비를 시작한다. 잎 속의 초록색 엽록소를 분해하고, 질소 같은 귀중한 영양분을 가지와 줄기로 다시 끌어들인다. 초록색이 옅어지면 내내 그 자리에 있던 노란 색소가 드러난다. 반면 붉은색은 가을에 새로 만들어지는 것이 많으며, 과학자들은 그 까닭을 아직 논의하고 있다.",
      "그동안 잎자루가 가지와 만나는 곳에는 특별한 세포층이 생긴다. 그곳의 연결은 점점 약해지고, 보호층이 나무 쪽의 상처를 막는다. 마침내 가벼운 산들바람이나 잎 자체의 무게만으로도 일이 마무리된다. 공은 바람이 차지할지 몰라도, 일은 대부분 나무가 한 것이다.",
    ),
    key_vocab: [
      { kind: "word", term: "nutrient", meaning: "영양분" },
      { kind: "word", term: "pigment", meaning: "색소" },
      { kind: "phrase", term: "get rid of", meaning: "없애다, 제거하다" },
      { kind: "phrasal_verb", term: "break down", meaning: "분해하다" },
      { kind: "phrasal_verb", term: "show through", meaning: "비쳐 보이다, 드러나다" },
      { kind: "phrase", term: "all along", meaning: "처음부터 내내" },
      { kind: "idiom", term: "take the credit", meaning: "공을 차지하다" },
      { kind: "collocation", term: "seal the wound", meaning: "상처를 막다" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "What is the passage mainly about?",
        choices: [
          "Why strong winds are dangerous to trees",
          "How scientists measure the color of leaves",
          "Which trees stay green all year",
          "How and why trees shed their own leaves",
        ],
        answer_index: 3,
        explanation:
          "나무가 겨울을 앞두고 잎을 떨어뜨리는 까닭과 과정을 설명하는 글입니다. 바람은 마지막에 일을 마무리할 뿐이며, 늘푸른나무는 다루지 않습니다.",
        evidence_quote: "In fact, many trees actively get rid of their leaves.",
      },
      {
        question_type: "detail",
        prompt: "Which statement is true according to the passage?",
        choices: [
          "Yellow pigments are already present before autumn.",
          "Red colors are always in the leaf from spring.",
          "Trees leave all their nitrogen in the falling leaves.",
          "The connection between leaf and branch grows stronger in autumn.",
        ],
        answer_index: 0,
        explanation:
          "노란 색소는 내내 있다가 초록색이 옅어지면 드러납니다. 붉은색은 가을에 새로 만들어지는 것이 많고, 질소는 가지와 줄기로 거두어들이며, 잎과 가지의 연결은 점점 약해집니다.",
        evidence_quote: "Once the green fades, yellow pigments that were there all along show through.",
      },
    ],
  },
  {
    ...base,
    level: "h3",
    slot_no: 4,
    topic_category: "기술",
    title: "When the Machine Hands Back Control",
    body: paragraphs(
      "Automation is usually introduced to make up for human weakness. People get tired, lose focus, and make slips; machines do not. It seems to follow that the more tasks we hand over to machines, the less it matters how skilled the human operator is. In a well-known paper, the psychologist Lisanne Bainbridge argued that the opposite may be true.",
      "Her reasoning starts with what is left over. Designers automate the tasks they know how to automate, which tend to be the routine ones. The operator is left with whatever could not be planned for in advance, including the rare emergency in which the system fails. In other words, automation removes the easy parts of the job and leaves the hardest part to a person.",
      "At the same time, it takes away the conditions under which that person could do the hard part well. Skills fade when they are not used, and an operator who has watched a system run smoothly for months has had little practice at controlling it. Nor is watching itself an easy task. People are poor at staying alert for a signal that almost never comes. When the alarm finally sounds, the operator must work out what is going on, under time pressure, from a standing start.",
      "None of this is an argument for going back to doing everything by hand. Automation has made many activities, including flying, considerably safer. The lesson is rather that a reliable machine does not make human skill unnecessary; it changes when and how that skill is needed. Good design therefore keeps people in the loop. It shows them what the system is doing and why, gives them regular chances to practice, and hands back control gradually instead of all at once. The better our machines become, the more carefully we must prepare for the moments when they let us down.",
    ),
    translation_ko: paragraphs(
      "자동화는 대개 인간의 약점을 메우기 위해 도입된다. 사람은 지치고 집중력을 잃고 실수를 하지만, 기계는 그렇지 않다. 그렇다면 기계에 더 많은 일을 넘길수록 조작자가 얼마나 숙련되었는지는 덜 중요해질 것처럼 보인다. 심리학자 리잰 베인브리지는 널리 알려진 논문에서 그 반대가 참일 수 있다고 주장했다.",
      "그의 추론은 무엇이 남는가에서 시작한다. 설계자는 자동화할 줄 아는 일을 자동화하는데, 그런 일은 대개 판에 박힌 일이다. 조작자에게는 미리 계획할 수 없었던 일이 남으며, 여기에는 시스템이 고장 나는 드문 비상 상황도 포함된다. 다시 말해 자동화는 일의 쉬운 부분을 없애고 가장 어려운 부분을 사람에게 남긴다.",
      "동시에 자동화는 그 사람이 어려운 부분을 잘 해낼 수 있는 조건을 빼앗는다. 기술은 쓰지 않으면 무뎌지며, 시스템이 순조롭게 돌아가는 모습을 몇 달 동안 지켜보기만 한 조작자는 그것을 직접 다루는 연습을 거의 하지 못했다. 지켜보는 일 자체도 쉽지 않다. 사람은 거의 오지 않는 신호를 기다리며 계속 깨어 있는 데 서투르다. 마침내 경보가 울리면, 조작자는 시간에 쫓기며 아무 준비 없이 무슨 일이 벌어지고 있는지 알아내야 한다.",
      "이 가운데 어느 것도 모든 일을 손으로 하던 때로 돌아가자는 주장은 아니다. 자동화는 비행을 비롯한 많은 활동을 상당히 더 안전하게 만들었다. 교훈은 오히려 믿을 만한 기계가 인간의 기술을 불필요하게 만드는 것이 아니라, 그 기술이 언제 어떻게 필요한지를 바꾼다는 것이다. 그러므로 좋은 설계는 사람을 계속 과정에 참여하게 한다. 시스템이 무엇을 왜 하고 있는지 보여 주고, 정기적으로 연습할 기회를 주며, 통제권을 한꺼번에가 아니라 서서히 돌려준다. 기계가 좋아질수록 우리는 기계가 우리를 실망시키는 순간에 더 세심하게 대비해야 한다.",
    ),
    key_vocab: [
      { kind: "word", term: "considerably", meaning: "상당히, 꽤" },
      { kind: "word", term: "routine", meaning: "판에 박힌, 일상적인" },
      { kind: "phrasal_verb", term: "make up for", meaning: "보충하다, 메우다" },
      { kind: "phrasal_verb", term: "hand over", meaning: "넘겨주다" },
      { kind: "phrasal_verb", term: "work out", meaning: "알아내다, 이해하다" },
      { kind: "phrasal_verb", term: "let down", meaning: "실망시키다, 기대를 저버리다" },
      { kind: "idiom", term: "keep someone in the loop", meaning: "과정에 계속 참여시키다, 상황을 알게 하다" },
      { kind: "idiom", term: "from a standing start", meaning: "아무 준비 없이, 정지 상태에서 바로" },
      { kind: "collocation", term: "stay alert", meaning: "계속 주의를 기울이다" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "Which best expresses the main idea of the passage?",
        choices: [
          "Machines should replace human operators completely.",
          "Automation has made most human activities more dangerous.",
          "Automation makes human skill more critical at certain moments, so it must be supported.",
          "Operators fail mainly because they are not careful enough.",
        ],
        answer_index: 2,
        explanation:
          "자동화는 인간의 기술을 없애는 것이 아니라 필요한 때와 방식을 바꾸며, 좋은 설계는 이를 뒷받침해야 한다는 글입니다. 자동화가 많은 활동을 더 안전하게 했다고 인정하므로 더 위험해졌다는 말은 맞지 않습니다.",
        evidence_quote:
          "The lesson is rather that a reliable machine does not make human skill unnecessary; it changes when and how that skill is needed.",
      },
      {
        question_type: "vocab",
        prompt: "In the third paragraph, “from a standing start” suggests that the operator",
        choices: [
          "has to act without having been actively involved.",
          "is not allowed to sit down at work.",
          "has prepared for the problem in advance.",
          "can choose when to begin the task.",
        ],
        answer_index: 0,
        explanation:
          "멈춰 있던 상태에서 바로 출발한다는 뜻으로, 지켜보기만 하던 조작자가 갑자기 상황을 파악하고 움직여야 함을 나타냅니다. 미리 준비했다거나 시작할 때를 고를 수 있다는 뜻과는 반대입니다.",
        evidence_quote:
          "When the alarm finally sounds, the operator must work out what is going on, under time pressure, from a standing start.",
      },
      {
        question_type: "inference",
        prompt: "Which design would the writer most likely support?",
        choices: [
          "A system that hides its problems so that operators stay calm",
          "A system that gives back full control the instant something fails",
          "A system that runs for years without any input from people",
          "A system that explains its actions and lets operators take manual control regularly",
        ],
        answer_index: 3,
        explanation:
          "글쓴이는 시스템이 하는 일을 보여 주고 연습할 기회를 주는 설계를 좋다고 봅니다. 문제를 숨기거나, 통제권을 한꺼번에 돌려주거나, 사람을 오래 빼 두는 설계는 모두 글의 제안과 어긋납니다.",
        evidence_quote:
          "It shows them what the system is doing and why, gives them regular chances to practice, and hands back control gradually instead of all at once.",
      },
    ],
  },
  {
    ...base,
    level: "univ",
    slot_no: 5,
    topic_category: "예술",
    title: "What Is Wrong with a Perfect Fake?",
    body: paragraphs(
      "Imagine that a museum has two paintings side by side, one by a celebrated master and the other a copy so skillful that no visitor can tell them apart. One is worth a fortune; the other is worth little more than its frame. If the two look exactly alike, what are we paying for? The question is awkward, because it seems to force a choice between two unwelcome answers. Either there is some aesthetic difference that we cannot see, or our admiration for originals has little to do with art.",
      "One response is to accept the second answer. On this view, a work of art is to be judged by how it looks, and whatever looks the same is equally good. The passion for originals would then be a matter of history, sentiment, or plain snobbery, much like the wish to own a pen that once belonged to a famous writer. The position has a certain honesty. It reminds us that a signature can blind us to a dull picture, and that those who praise a painting one day and despise it the next, merely because an expert has changed his mind, may never have looked at it closely in the first place.",
      "The philosopher Nelson Goodman was not convinced. Suppose, he argued, that I cannot see any difference between the two pictures today. It does not follow that I will never be able to. Knowing that one is a forgery tells me that there may be a difference to be found, and it changes how I look, what I compare, and what I learn to notice. Forgeries that once fooled the experts can look obviously false to later eyes, partly because the experts have since learned to separate the forger’s habits from the master’s. What we can perceive is not fixed once and for all, and the knowledge that the pictures differ in origin already bears on our experience of them now.",
      "Others locate the problem somewhere else entirely. A painting, they point out, is not only a surface but also something that someone did. To find a new way of painting light, at a time when nobody had thought of it, is an achievement. To reproduce the result once it exists may demand great technical skill, but it is a different and usually lesser achievement. A forgery misleads us not about its colors and shapes but about what was accomplished in making it. This explains why an honest copy, sold as a copy, does not offend us at all, although it may look just like the fake hanging next to it.",
      "Perhaps, then, the original puzzle was badly put. It assumed that whatever matters in art must be visible at a glance. But we do not value a mountain climb only for the view from the top, which a helicopter could provide. If works of art are also performances of a kind, asking how a picture came to be is not a distraction from looking at it. It is part of finding out what we are looking at.",
    ),
    translation_ko: paragraphs(
      "어느 미술관에 그림 두 점이 나란히 걸려 있다고 상상해 보자. 하나는 이름난 거장의 작품이고, 다른 하나는 어떤 관람객도 구별하지 못할 만큼 솜씨 좋은 복제품이다. 하나는 엄청난 값이 나가고, 다른 하나는 액자값을 겨우 넘는다. 둘이 똑같아 보인다면 우리는 무엇에 돈을 내는 것인가? 이 물음은 곤란하다. 달갑지 않은 두 대답 가운데 하나를 고르게 하는 것처럼 보이기 때문이다. 우리가 볼 수 없는 어떤 미적 차이가 있거나, 아니면 원작에 대한 우리의 찬탄이 예술과 별 관계가 없거나, 둘 중 하나라는 것이다.",
      "한 가지 대응은 두 번째 대답을 받아들이는 것이다. 이 견해에 따르면 예술 작품은 어떻게 보이는가로 평가해야 하며, 똑같이 보이는 것은 똑같이 훌륭하다. 그렇다면 원작을 향한 열정은 역사나 감상, 아니면 순전한 속물근성의 문제가 될 것이다. 유명한 작가가 쓰던 펜을 갖고 싶어 하는 마음과 비슷하다. 이 입장에는 어떤 솔직함이 있다. 서명이 따분한 그림을 알아보지 못하게 할 수 있다는 점을, 그리고 단지 전문가가 생각을 바꾸었다는 이유로 어제 칭찬하던 그림을 오늘 업신여기는 사람은 애초에 그림을 자세히 본 적이 없을지도 모른다는 점을 일깨워 준다.",
      "철학자 넬슨 굿먼은 설득되지 않았다. 그의 주장은 이렇다. 오늘 내가 두 그림에서 아무 차이도 볼 수 없다고 해 보자. 그렇다고 앞으로도 결코 볼 수 없으리라는 결론이 나오지는 않는다. 하나가 위작임을 알면 찾아낼 차이가 있을지 모른다는 것을 알게 되고, 그 앎은 내가 보는 방식과 비교하는 것, 알아차리게 되는 것을 바꾼다. 한때 전문가들을 속였던 위작이 훗날의 눈에는 뻔한 가짜로 보일 수 있는데, 이는 전문가들이 그 뒤로 위조자의 버릇과 거장의 버릇을 가려내는 법을 배운 덕분이기도 하다. 우리가 지각할 수 있는 것은 단번에 영원히 정해져 있지 않으며, 두 그림의 기원이 다르다는 앎은 지금 이미 그림에 대한 우리의 경험에 영향을 미친다.",
      "다른 이들은 문제를 전혀 다른 곳에서 찾는다. 그들은 그림이 표면일 뿐만 아니라 누군가가 해낸 일이기도 하다고 지적한다. 아무도 생각하지 못했던 때에 빛을 그리는 새로운 방법을 찾아내는 것은 하나의 성취이다. 이미 나온 결과를 다시 만들어 내는 데에도 대단한 기술이 필요할 수 있지만, 그것은 다른 성취이며 대개는 더 작은 성취이다. 위작은 색과 모양에 대해서가 아니라, 그것을 만들면서 무엇을 이루었는가에 대해 우리를 속인다. 이는 복제품으로 팔리는 정직한 복제품이, 옆에 걸린 가짜와 똑같아 보일지라도, 왜 우리를 전혀 불쾌하게 하지 않는지를 설명해 준다.",
      "그렇다면 처음의 수수께끼는 잘못 던져진 것일지도 모른다. 그것은 예술에서 중요한 것은 무엇이든 한눈에 보여야 한다고 가정했다. 그러나 우리는 등산을 정상에서 보는 경치만으로 가치 있게 여기지 않는다. 경치라면 헬리콥터도 보여 줄 수 있다. 예술 작품이 일종의 수행이기도 하다면, 그림이 어떻게 생겨났는지 묻는 것은 그림을 보는 일에서 벗어나는 것이 아니다. 그것은 우리가 무엇을 보고 있는지 알아내는 일의 한 부분이다.",
    ),
    key_vocab: [
      { kind: "word", term: "forgery", meaning: "위조, 위작" },
      { kind: "word", term: "aesthetic", meaning: "미적인, 미학의" },
      { kind: "word", term: "snobbery", meaning: "속물근성" },
      { kind: "phrasal_verb", term: "tell apart", meaning: "구별하다" },
      { kind: "phrasal_verb", term: "bear on", meaning: "~에 영향을 미치다, ~와 관련되다" },
      { kind: "phrase", term: "once and for all", meaning: "단번에 영원히, 최종적으로" },
      { kind: "phrase", term: "It does not follow that ~", meaning: "(그렇다고) ~라는 결론이 나오지는 않는다" },
      { kind: "collocation", term: "worth a fortune", meaning: "엄청난 값이 나가는" },
      { kind: "phrase", term: "at a glance", meaning: "한눈에" },
    ],
    questions: [
      {
        question_type: "inference",
        prompt: "What is Goodman’s main reason for rejecting the idea that the two pictures are equally good?",
        choices: [
          "A copy always uses cheaper materials than the original.",
          "Knowing about the forgery affects how we look and what we may come to notice.",
          "Experts are never mistaken about who painted a picture.",
          "The price of a painting reflects its true quality.",
        ],
        answer_index: 1,
        explanation:
          "굿먼은 지금 차이를 볼 수 없더라도, 위작임을 아는 것이 보는 방식과 알아차리는 것을 바꾼다고 봅니다. 전문가들이 속은 적이 있다고 했으므로 전문가가 결코 틀리지 않는다는 말은 맞지 않습니다.",
        evidence_quote:
          "Knowing that one is a forgery tells me that there may be a difference to be found, and it changes how I look, what I compare, and what I learn to notice.",
      },
      {
        question_type: "detail",
        prompt: "According to the fourth paragraph, why does an honest copy not offend us?",
        choices: [
          "It never looks exactly like the original.",
          "It requires no technical skill to make.",
          "It is usually painted by the same artist.",
          "It does not deceive us about what was achieved in making it.",
        ],
        answer_index: 3,
        explanation:
          "위작의 문제는 만들면서 이룬 것이 무엇인지에 대해 속인다는 데 있습니다. 복제품으로 팔리는 복제품에는 그런 속임이 없습니다. 가짜와 똑같아 보일 수 있고, 다시 만들어 내는 데에도 기술이 필요하다고 했습니다.",
        evidence_quote:
          "A forgery misleads us not about its colors and shapes but about what was accomplished in making it.",
      },
      {
        question_type: "inference",
        prompt: "Why does the writer mention a helicopter?",
        choices: [
          "To suggest that technology makes art easier to enjoy",
          "To argue that mountain views are more beautiful than paintings",
          "To show that how a result is reached can matter as well as the result itself",
          "To explain how museums transport valuable works",
        ],
        answer_index: 2,
        explanation:
          "헬리콥터로도 같은 경치를 볼 수 있지만 등산의 가치는 경치에만 있지 않습니다. 그림도 겉모습뿐 아니라 이루어진 과정이 중요할 수 있다는 점을 비유로 보여 줍니다.",
        evidence_quote:
          "But we do not value a mountain climb only for the view from the top, which a helicopter could provide.",
      },
    ],
  },
];
