import type { PassageDraft } from "../schema";

const paragraphs = (...text: string[]) => text.join("\n\n");
const base = { study_date: "2027-01-05", language: "en" } as const;

export const passages: PassageDraft[] = [
  {
    ...base,
    level: "h1",
    slot_no: 1,
    topic_category: "철학",
    title: "The Ring That Makes You Invisible",
    body: paragraphs(
      "In an old story told by the Greek philosopher Plato, a shepherd named Gyges finds a gold ring. When he turns it a certain way, he becomes invisible. He soon figures out what this means: he can do anything he likes and get away with it. Before long, he has killed the king and taken over the kingdom.",
      "In Plato’s book, a character uses the story to make a sad point. He says that people are fair only because they are afraid of being caught. Give a good person and a bad person the same ring, he claims, and both will act the same way.",
      "Is he right? Plato did not think so. He believed that a person who cheats harms himself, even if nobody ever finds out, because his own mind falls out of order. You may or may not agree. Still, the story leaves each of us with a question that is hard to brush off. What would you do if nobody could see you?",
    ),
    translation_ko: paragraphs(
      "그리스 철학자 플라톤이 전한 옛이야기에서, 기게스라는 양치기는 금반지를 발견한다. 반지를 어떤 방향으로 돌리면 그는 투명해진다. 그는 곧 이것이 무슨 뜻인지 알아차린다. 하고 싶은 일은 무엇이든 하고도 들키지 않을 수 있다는 것이다. 머지않아 그는 왕을 죽이고 왕국을 차지한다.",
      "플라톤의 책에서 한 등장인물은 이 이야기로 씁쓸한 주장을 편다. 사람들이 올바르게 행동하는 것은 오직 들킬까 두려워하기 때문이라는 것이다. 착한 사람과 나쁜 사람에게 똑같은 반지를 주면 둘 다 똑같이 행동할 것이라고 그는 주장한다.",
      "그의 말이 맞을까? 플라톤은 그렇게 생각하지 않았다. 그는 속이는 사람은 아무도 끝내 알아내지 못하더라도 스스로를 해친다고 믿었다. 자기 마음의 질서가 무너지기 때문이다. 여러분은 동의할 수도, 하지 않을 수도 있다. 그래도 이 이야기는 우리 각자에게 쉽게 넘겨 버리기 어려운 물음을 남긴다. 아무도 당신을 볼 수 없다면 당신은 무엇을 하겠는가?",
    ),
    key_vocab: [
      { kind: "word", term: "invisible", meaning: "눈에 보이지 않는, 투명한" },
      { kind: "word", term: "shepherd", meaning: "양치기" },
      { kind: "phrasal_verb", term: "figure out", meaning: "알아내다, 이해하다" },
      { kind: "phrasal_verb", term: "take over", meaning: "차지하다, 장악하다" },
      { kind: "phrasal_verb", term: "brush off", meaning: "가볍게 넘기다, 무시하다" },
      { kind: "phrase", term: "get away with", meaning: "(나쁜 짓을) 하고도 들키거나 벌받지 않다" },
      { kind: "phrase", term: "before long", meaning: "머지않아" },
      { kind: "collocation", term: "make a point", meaning: "주장을 펴다, 요점을 밝히다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "What does the character in Plato’s book claim?",
        choices: [
          "Magic rings are dangerous to kings.",
          "Good people never want power.",
          "Shepherds are more honest than other people.",
          "People behave fairly because they fear being caught.",
        ],
        answer_index: 3,
        explanation:
          "등장인물은 사람들이 들킬까 두려워서 올바르게 행동할 뿐이라고 말합니다. 착한 사람도 반지를 가지면 나쁜 사람과 똑같이 행동할 것이라고 했으므로, 착한 사람은 권력을 바라지 않는다는 말과는 다릅니다.",
        evidence_quote: "He says that people are fair only because they are afraid of being caught.",
      },
      {
        question_type: "inference",
        prompt: "What would Plato most likely say to someone who cheats and is never caught?",
        choices: [
          "“You have won, because nobody knows.”",
          "“You have still done harm to yourself.”",
          "“You should have used a magic ring.”",
          "“You acted just as every good person would.”",
        ],
        answer_index: 1,
        explanation:
          "플라톤은 아무도 알아내지 못하더라도 속이는 사람은 스스로를 해친다고 믿었습니다. 들키지 않으면 이긴 것이라는 말은 그가 반대한 생각에 가깝습니다.",
        evidence_quote:
          "He believed that a person who cheats harms himself, even if nobody ever finds out, because his own mind falls out of order.",
      },
    ],
  },
  {
    ...base,
    level: "h2",
    slot_no: 2,
    topic_category: "인문",
    title: "Why English Spelling Refuses to Behave",
    body: paragraphs(
      "Anyone who has learned English knows the feeling. You master the word “name,” and then you run into “have.” You learn that “k” makes a sound, only to find it silent in “knee.” It is tempting to conclude that English spelling makes no sense at all. In truth, it makes plenty of sense, but much of that sense belongs to the past.",
      "Many silent letters were once spoken. Centuries ago, English speakers really did pronounce the “k” in “knee” and “knight.” The sound gradually dropped out of speech, but the letter stayed behind, like a chair left in an empty room.",
      "Timing made matters worse. Between roughly 1400 and 1700, the long vowels of English shifted in a major way. During the same period, printing spread, and printers helped to settle how words were written. As a result, many spellings became fixed while the sounds were still on the move. We are often looking at a snapshot of an older pronunciation.",
      "Borrowing added yet another layer. English has taken in words from French, Latin, Greek, and many other languages, and it has often kept something of their original spelling. That is why “ch” sounds different in “chair,” “chef,” and “chorus.” Reformers have come up with simpler systems, but few of their ideas have caught on. Perhaps that is not entirely a loss. An odd spelling can be a nuisance, but it is also a clue to where a word has been.",
    ),
    translation_ko: paragraphs(
      "영어를 배워 본 사람이라면 누구나 이 기분을 안다. ‘name’이라는 단어를 익히고 나면 ‘have’와 마주친다. ‘k’가 소리를 낸다고 배웠는데 ‘knee’에서는 소리가 없다. 영어 철자는 도무지 말이 안 된다고 결론짓고 싶어진다. 사실 영어 철자에는 이치가 충분히 있지만, 그 이치의 상당 부분은 과거의 것이다.",
      "소리 나지 않는 글자 가운데 많은 것이 한때는 소리를 냈다. 수백 년 전 영어를 쓰던 사람들은 ‘knee’와 ‘knight’의 ‘k’를 정말로 발음했다. 그 소리는 차츰 말에서 사라졌지만, 글자는 빈방에 남은 의자처럼 뒤에 남았다.",
      "시기가 문제를 더 키웠다. 대략 1400년에서 1700년 사이에 영어의 긴 모음이 크게 바뀌었다. 같은 시기에 인쇄술이 퍼졌고, 인쇄업자들은 단어를 적는 방식이 자리 잡는 데 이바지했다. 그 결과 소리는 아직 움직이고 있는데 많은 철자가 굳어 버렸다. 우리는 흔히 더 오래된 발음의 스냅 사진을 보고 있는 셈이다.",
      "차용은 여기에 또 한 겹을 더했다. 영어는 프랑스어와 라틴어, 그리스어를 비롯한 많은 언어에서 단어를 받아들였고, 원래 철자의 흔적을 남겨 둔 경우가 많다. 그래서 ‘chair’, ‘chef’, ‘chorus’에서 ‘ch’의 소리가 서로 다르다. 개혁가들이 더 단순한 체계를 생각해 냈지만 널리 받아들여진 것은 거의 없다. 어쩌면 그것이 순전한 손실은 아닐지도 모른다. 이상한 철자는 성가실 수 있지만, 단어가 어떤 길을 지나왔는지 알려 주는 단서이기도 하다.",
    ),
    key_vocab: [
      { kind: "word", term: "nuisance", meaning: "성가신 것, 골칫거리" },
      { kind: "word", term: "vowel", meaning: "모음" },
      { kind: "phrasal_verb", term: "run into", meaning: "우연히 마주치다" },
      { kind: "phrasal_verb", term: "drop out of", meaning: "~에서 빠지다, 사라지다" },
      { kind: "phrasal_verb", term: "come up with", meaning: "생각해 내다, 고안하다" },
      { kind: "phrasal_verb", term: "catch on", meaning: "유행하다, 널리 받아들여지다" },
      { kind: "collocation", term: "make sense", meaning: "이치에 맞다, 말이 되다" },
      { kind: "phrase", term: "on the move", meaning: "움직이고 있는, 변하고 있는" },
    ],
    questions: [
      {
        question_type: "main_idea",
        prompt: "What is the main idea of the passage?",
        choices: [
          "English spelling reflects the history of the language.",
          "Printers invented most English words.",
          "English should adopt a simpler spelling system at once.",
          "Silent letters were added to make reading harder.",
        ],
        answer_index: 0,
        explanation:
          "소리의 변화, 인쇄술, 차용이라는 역사적 까닭으로 철자를 설명하는 글입니다. 글쓴이는 철자 개혁을 서두르자고 주장하지 않으며, 소리 나지 않는 글자는 본디 소리가 있던 경우가 많다고 말합니다.",
        evidence_quote: "In truth, it makes plenty of sense, but much of that sense belongs to the past.",
      },
      {
        question_type: "vocab",
        prompt: "In the last paragraph, “caught on” is closest in meaning to",
        choices: ["been stopped", "been misunderstood", "become popular", "become expensive"],
        answer_index: 2,
        explanation:
          "더 단순한 체계를 생각해 냈지만 받아들여진 것은 거의 없다는 흐름이므로, catch on은 널리 받아들여지다는 뜻입니다. 다른 선택지는 but으로 이어지는 대조와 맞지 않습니다.",
        evidence_quote: "Reformers have come up with simpler systems, but few of their ideas have caught on.",
      },
    ],
  },
  {
    ...base,
    level: "h3",
    slot_no: 3,
    topic_category: "사회",
    title: "The Usefulness of People We Hardly Know",
    body: paragraphs(
      "Ask people who matters in their lives, and they will name family and close friends. Few would think of a former classmate they run into twice a year. Yet when the sociologist Mark Granovetter asked workers in the Boston area how they had found their jobs, he noticed something curious. Among those who had learned of the job through a personal contact, many had heard about it not from a close friend but from someone they saw only occasionally or rarely.",
      "His explanation had less to do with kindness than with structure. Close friends tend to know one another, spend time in the same places, and hear the same news. However eager they are to help, much of what they can tell us we already know. Acquaintances, by contrast, move in different circles. A weak tie is often a bridge between two groups that would otherwise have no contact, and new information has to cross such bridges in order to spread. Granovetter summed up the idea in a memorable phrase: the strength of weak ties.",
      "It would be a mistake, however, to read this as advice to trade in our friends for a longer list of contacts. Weak ties are good at carrying information, but not at bearing weight. When we fall ill or need someone to look after a child at short notice, it is strong ties that we count on. Moreover, a bridge is useful only if there is something on the other side. If all our acquaintances resemble us, adding more of them brings little that is new.",
      "The larger lesson concerns communities as well as individuals. A neighborhood made up of several tight groups with no links between them may be full of warmth and still find it hard to act together, because news and trust stop at the edge of each group. What looks like a trivial relationship, a nod at the bus stop or a chat at the school gate, may be part of what holds a society together.",
    ),
    translation_ko: paragraphs(
      "삶에서 누가 중요한지 물으면 사람들은 가족과 가까운 친구를 꼽을 것이다. 일 년에 두 번쯤 마주치는 옛 동창을 떠올리는 사람은 거의 없을 것이다. 그런데 사회학자 마크 그래노베터는 보스턴 지역의 직장인들에게 일자리를 어떻게 찾았는지 물었을 때 흥미로운 점을 발견했다. 아는 사람을 통해 일자리를 알게 된 이들 가운데 많은 수가 가까운 친구가 아니라 이따금 또는 드물게 만나는 사람에게서 그 소식을 들었던 것이다.",
      "그의 설명은 친절함보다는 구조와 관련이 있었다. 가까운 친구들은 서로 아는 사이이고, 같은 곳에서 시간을 보내며, 같은 소식을 듣는 경향이 있다. 아무리 도와주고 싶어 해도 그들이 말해 줄 수 있는 것의 상당 부분은 우리가 이미 아는 것이다. 반면 그저 아는 사람들은 다른 무리에서 움직인다. 약한 유대는 그것이 아니라면 접촉이 없을 두 집단을 잇는 다리인 경우가 많고, 새로운 정보는 퍼지기 위해 그런 다리를 건너야 한다. 그래노베터는 이 생각을 ‘약한 유대의 힘’이라는 기억에 남는 말로 요약했다.",
      "그러나 이를 친구를 내주고 더 긴 연락처 목록을 얻으라는 조언으로 읽는 것은 잘못일 것이다. 약한 유대는 정보를 나르는 데는 뛰어나지만 무게를 견디는 데는 그렇지 않다. 병이 나거나 갑자기 아이를 돌봐 줄 사람이 필요할 때 우리가 의지하는 것은 강한 유대이다. 게다가 다리는 건너편에 무언가가 있을 때만 쓸모가 있다. 아는 사람이 모두 우리와 비슷하다면, 그 수를 늘려도 새로운 것은 거의 얻지 못한다.",
      "더 큰 교훈은 개인뿐 아니라 공동체에도 해당한다. 서로 연결되지 않은 몇 개의 끈끈한 집단으로 이루어진 동네는 정이 넘치면서도 함께 행동하기 어려울 수 있다. 소식과 신뢰가 각 집단의 가장자리에서 멈추기 때문이다. 버스 정류장에서 나누는 고갯짓이나 학교 정문 앞의 잡담처럼 하찮아 보이는 관계가 사회를 묶어 주는 것의 일부일지도 모른다.",
    ),
    key_vocab: [
      { kind: "word", term: "acquaintance", meaning: "(친하지 않은) 아는 사람, 지인" },
      { kind: "word", term: "trivial", meaning: "사소한, 하찮은" },
      { kind: "phrasal_verb", term: "sum up", meaning: "요약하다" },
      { kind: "phrasal_verb", term: "count on", meaning: "의지하다, 믿다" },
      { kind: "phrasal_verb", term: "look after", meaning: "돌보다" },
      { kind: "phrase", term: "at short notice", meaning: "갑작스럽게, 미리 알리지 않고" },
      { kind: "idiom", term: "move in different circles", meaning: "서로 다른 무리와 어울리다" },
      { kind: "collocation", term: "hold a society together", meaning: "사회를 결속시키다" },
      { kind: "phrase", term: "have less to do with A than with B", meaning: "A보다는 B와 관련이 있다" },
    ],
    questions: [
      {
        question_type: "detail",
        prompt: "According to the passage, why are weak ties often a good source of new information?",
        choices: [
          "Acquaintances are kinder than close friends.",
          "Acquaintances connect us with groups we do not belong to.",
          "Close friends usually refuse to share useful news.",
          "Acquaintances spend more time with us than friends do.",
        ],
        answer_index: 1,
        explanation:
          "그저 아는 사람들은 다른 무리에 속해 있어 접촉이 없는 집단을 이어 주는 다리가 됩니다. 그래노베터의 설명은 친절함보다 구조에 관한 것이며, 친구들이 정보를 주지 않으려 한다는 내용은 없습니다.",
        evidence_quote:
          "A weak tie is often a bridge between two groups that would otherwise have no contact, and new information has to cross such bridges in order to spread.",
      },
      {
        question_type: "inference",
        prompt: "What does the writer mean by saying that weak ties are not good at “bearing weight”?",
        choices: [
          "They cannot be relied on when we need serious help.",
          "They break if we meet the person too often.",
          "They are useless for finding a job.",
          "They require more effort than close friendships.",
        ],
        answer_index: 0,
        explanation:
          "바로 이어지는 문장에서 병이 나거나 급히 도움이 필요할 때 의지하는 것은 강한 유대라고 했습니다. 약한 유대는 일자리 정보를 얻는 데는 쓸모가 있었습니다.",
        evidence_quote:
          "When we fall ill or need someone to look after a child at short notice, it is strong ties that we count on.",
      },
      {
        question_type: "inference",
        prompt: "Which neighborhood would, according to the passage, find it hardest to act together?",
        choices: [
          "One where neighbors from different groups chat at the school gate",
          "One where people belong to several overlapping clubs",
          "One with a few loosely connected families",
          "One with several close groups that have no contact with each other",
        ],
        answer_index: 3,
        explanation:
          "끈끈한 집단들이 서로 이어져 있지 않으면 소식과 신뢰가 집단의 가장자리에서 멈추어 함께 행동하기 어렵다고 했습니다. 나머지는 모두 집단 사이를 잇는 관계가 있는 경우입니다.",
        evidence_quote:
          "A neighborhood made up of several tight groups with no links between them may be full of warmth and still find it hard to act together, because news and trust stop at the edge of each group.",
      },
    ],
  },
  {
    ...base,
    level: "h3",
    slot_no: 4,
    topic_category: "경제",
    title: "Why the Best Typist Hires a Typist",
    body: paragraphs(
      "Consider a lawyer who also happens to be the fastest typist in town. She can type a document in one hour, while her assistant needs two. Should she do her own typing? At first glance the answer seems obvious, since she is better at it. But an hour spent typing is an hour not spent practicing law. If she can charge two hundred dollars an hour for legal work and pays her assistant twenty, typing the document herself would save forty dollars and cost her two hundred.",
      "The example brings out a distinction that is easy to miss. The lawyer has what economists call an absolute advantage in both tasks: she uses less time for each. Her comparative advantage, however, lies in law, because that is where her superiority counts the most. The assistant is slower at typing, yet he gives up far less by doing it. What matters for deciding who should do what is not who is better, but who sacrifices less.",
      "In the early nineteenth century, David Ricardo applied this reasoning to trade between nations. Even if one country could produce everything with less labor than another, he showed, both could still gain by concentrating on what they do at the lowest relative cost and exchanging the results. Trade, in this light, is not a contest that only the stronger side can win.",
      "The argument is powerful, but it should not be asked to prove too much. It tells us that the total gains can be large enough to benefit everyone, not that they will be shared fairly. A worker whose factory closes cannot simply turn into a software engineer overnight, and it is cold comfort to be told that the country as a whole is richer. Nor is comparative advantage carved in stone; countries have built up new strengths through education and investment. Ricardo’s insight tells us why exchange can pay off. How to look after those who lose out along the way is a question that it leaves for us to answer.",
    ),
    translation_ko: paragraphs(
      "마을에서 타자를 가장 빨리 치기도 하는 변호사를 생각해 보자. 그는 문서 하나를 한 시간에 칠 수 있고, 조수는 두 시간이 걸린다. 그가 직접 타자를 쳐야 할까? 언뜻 보면 그가 더 잘하니 답이 뻔한 것 같다. 그러나 타자에 쓴 한 시간은 변호사 일을 하지 못한 한 시간이다. 법률 업무로 시간당 200달러를 받을 수 있고 조수에게 시간당 20달러를 준다면, 직접 문서를 치면 40달러를 아끼는 대신 200달러를 잃게 된다.",
      "이 예는 놓치기 쉬운 구별을 드러낸다. 변호사는 두 가지 일 모두에서 경제학자들이 절대 우위라고 부르는 것을 가지고 있다. 각각의 일에 시간을 덜 쓰는 것이다. 그러나 그의 비교 우위는 법률 업무에 있는데, 그곳에서 그의 뛰어남이 가장 큰 의미를 지니기 때문이다. 조수는 타자가 더 느리지만, 그 일을 함으로써 포기하는 것이 훨씬 적다. 누가 무엇을 해야 하는지 정할 때 중요한 것은 누가 더 잘하는가가 아니라 누가 덜 희생하는가이다.",
      "19세기 초 데이비드 리카도는 이 추론을 나라 사이의 무역에 적용했다. 한 나라가 모든 것을 다른 나라보다 적은 노동으로 생산할 수 있더라도, 각자 상대적 비용이 가장 낮은 것에 집중하고 그 결과를 교환하면 둘 다 이익을 얻을 수 있음을 그는 보였다. 이렇게 보면 무역은 강한 쪽만 이길 수 있는 시합이 아니다.",
      "이 논증은 강력하지만, 너무 많은 것을 증명하라고 요구해서는 안 된다. 그것은 전체 이익이 모두를 이롭게 할 만큼 클 수 있다고 말해 줄 뿐, 공정하게 나누어지리라고 말해 주지는 않는다. 공장이 문을 닫은 노동자가 하룻밤 사이에 소프트웨어 기술자로 바뀔 수는 없으며, 나라 전체는 더 부유해졌다는 말은 별 위로가 되지 않는다. 비교 우위가 돌에 새긴 듯 정해져 있는 것도 아니다. 여러 나라가 교육과 투자를 통해 새로운 강점을 쌓아 왔다. 리카도의 통찰은 교환이 왜 이로울 수 있는지 말해 준다. 그 과정에서 손해를 보는 사람들을 어떻게 돌볼 것인가는 우리가 답하도록 남겨 둔 물음이다.",
    ),
    key_vocab: [
      { kind: "word", term: "sacrifice", meaning: "희생하다, 포기하다" },
      { kind: "word", term: "superiority", meaning: "우월함, 뛰어남" },
      { kind: "collocation", term: "comparative advantage", meaning: "비교 우위" },
      { kind: "phrasal_verb", term: "bring out", meaning: "드러나게 하다" },
      { kind: "phrasal_verb", term: "pay off", meaning: "이익이 되다, 성과를 내다" },
      { kind: "phrasal_verb", term: "lose out", meaning: "손해를 보다, 밀려나다" },
      { kind: "idiom", term: "carved in stone", meaning: "바꿀 수 없게 정해진" },
      { kind: "idiom", term: "cold comfort", meaning: "별로 위로가 되지 않는 것" },
      { kind: "phrase", term: "at first glance", meaning: "언뜻 보기에는" },
    ],
    questions: [
      {
        question_type: "inference",
        prompt: "Why should the lawyer let her assistant do the typing?",
        choices: [
          "The assistant can type faster than she can.",
          "She does not enjoy typing documents.",
          "Her hour is worth more when spent on legal work.",
          "Typing is not a respectable job for a lawyer.",
        ],
        answer_index: 2,
        explanation:
          "직접 치면 조수에게 줄 40달러를 아끼지만 법률 업무로 벌 200달러를 잃습니다. 타자는 변호사가 더 빠르므로, 조수가 더 빠르다는 말은 틀립니다.",
        evidence_quote: "But an hour spent typing is an hour not spent practicing law.",
      },
      {
        question_type: "detail",
        prompt: "Which statement about Ricardo’s argument is true according to the passage?",
        choices: [
          "Two countries can both gain even if one is more efficient at everything.",
          "Only the stronger country can benefit from trade.",
          "Each country should produce everything it needs.",
          "Trade always shares its gains fairly among workers.",
        ],
        answer_index: 0,
        explanation:
          "한 나라가 모든 것을 더 적은 노동으로 만들 수 있더라도 양쪽 모두 이익을 얻을 수 있다는 것이 리카도의 주장입니다. 이익이 공정하게 나누어진다는 보장은 없다고 글에서 밝혔습니다.",
        evidence_quote:
          "Even if one country could produce everything with less labor than another, he showed, both could still gain by concentrating on what they do at the lowest relative cost and exchanging the results.",
      },
      {
        question_type: "main_idea",
        prompt: "What is the writer’s attitude toward the theory of comparative advantage?",
        choices: [
          "It is mistaken and should be abandoned.",
          "It proves that no one is harmed by trade.",
          "It applies to individuals but not to countries.",
          "It is valuable, but it does not settle how gains should be shared.",
        ],
        answer_index: 3,
        explanation:
          "글쓴이는 논증이 강력하다고 인정하면서도 이익의 분배나 손해를 보는 사람들의 문제까지 답해 주지는 않는다고 봅니다. 이론을 버리자거나 피해자가 없다는 주장이 아닙니다.",
        evidence_quote:
          "It tells us that the total gains can be large enough to benefit everyone, not that they will be shared fairly.",
      },
    ],
  },
  {
    ...base,
    level: "univ",
    slot_no: 5,
    topic_category: "법",
    title: "What Is Punishment For?",
    body: paragraphs(
      "To punish is to do deliberately to a person what we would normally be forbidden to do: to take away money, liberty, or time that cannot be given back. That the person has broken the law may seem to be all the justification we need. Yet the question of why wrongdoing should be answered with suffering, rather than with something else, has divided thinkers for centuries, and the answer we favor shapes what we take a fair sentence to be.",
      "One family of theories looks forward. Punishment, on this view, is an evil in itself, and it can be justified only by the good it brings about. It may discourage the offender and others from committing crimes, keep dangerous people out of circulation, or help offenders turn their lives around. Jeremy Bentham, who defended a view of this kind, concluded that punishment should be no more severe than its purpose requires. The attraction is plain: suffering is not to be handed out for nothing. But critics have pressed an awkward point. If results are all that count, then punishing an innocent person might be justified whenever it calmed the public or frightened others into obedience. Defenders reply that such a practice would backfire once it came to light. Even so, many feel that this reply gives the wrong reason. It would be wrong to punish the innocent even if no one ever found out.",
      "The other family looks back. According to retributive theories, punishment is justified because the offender deserves it, and only to the degree that he deserves it. Immanuel Kant insisted that a human being must never be treated merely as a means to someone else’s ends, not even for the benefit of society. Seen in this way, desert is not a cry for revenge but a limit. It rules out punishing the innocent, and it rules out making an example of a minor offender by giving him a sentence out of all proportion to what he did. The difficulty lies elsewhere. How are we to measure what a theft or a betrayal deserves? And if punishing someone would do no good to anyone at all, is it really enough to say that he had it coming?",
      "Faced with these difficulties, H. L. A. Hart suggested that we had been running separate questions together. Why should a society have an institution of punishment in the first place? Whom may it punish, and how much? The answers need not come from the same source. We might maintain the institution because it reduces crime, while insisting that only those who have actually broken the law may be punished. A purpose explains why the machine exists; a principle of fairness governs how it may be used.",
      "This division of labor does not dissolve every conflict. A judge who believes that a longer sentence would prevent future crimes, but that a shorter one is all the offender deserves, still has to choose. What it offers is a clearer view of what is at stake. When people argue about whether a sentence is too harsh or too lenient, they are often not disagreeing about the facts of the case at all. They are answering different questions, and talking past each other as a result.",
    ),
    translation_ko: paragraphs(
      "처벌한다는 것은 보통이라면 금지되어 있을 일을 어떤 사람에게 일부러 하는 것이다. 돈이나 자유, 되돌려줄 수 없는 시간을 빼앗는 것이다. 그 사람이 법을 어겼다는 사실만으로 정당화는 충분해 보일지 모른다. 그러나 왜 잘못에 다른 무엇이 아니라 고통으로 답해야 하는가라는 물음은 수백 년 동안 사상가들을 갈라놓았고, 우리가 어떤 답을 지지하는지에 따라 무엇을 공정한 형벌로 여기는지가 달라진다.",
      "한 갈래의 이론은 앞을 내다본다. 이 견해에서 처벌은 그 자체로 악이며, 그것이 가져오는 선으로만 정당화될 수 있다. 처벌은 범죄자와 다른 사람들이 범죄를 저지르지 않게 하고, 위험한 사람을 사회에서 떼어 놓으며, 범죄자가 새 삶을 살도록 도울 수 있다. 이런 견해를 옹호한 제러미 벤담은 처벌이 목적에 필요한 것보다 가혹해서는 안 된다고 결론지었다. 매력은 분명하다. 고통을 아무 까닭 없이 주어서는 안 된다는 것이다. 그러나 비판자들은 곤란한 점을 파고들었다. 결과만이 중요하다면, 죄 없는 사람을 처벌해 대중을 진정시키거나 다른 이들을 겁주어 복종하게 할 수 있을 때마다 그 처벌이 정당화될지도 모른다. 옹호자들은 그런 관행이 드러나면 역효과를 낳을 것이라고 답한다. 그렇더라도 많은 사람은 이 대답이 잘못된 이유를 댄다고 느낀다. 아무도 끝내 알아내지 못하더라도 죄 없는 사람을 처벌하는 것은 잘못일 것이다.",
      "다른 갈래는 뒤를 돌아본다. 응보 이론에 따르면 처벌은 범죄자가 그것을 받아 마땅하기 때문에, 그리고 오직 마땅한 만큼만 정당화된다. 이마누엘 칸트는 사람을 다른 누군가의 목적을 위한 수단으로만 대해서는 결코 안 되며, 사회의 이익을 위해서라도 그럴 수 없다고 주장했다. 이렇게 보면 마땅함은 복수를 외치는 소리가 아니라 하나의 한계이다. 그것은 죄 없는 사람을 처벌하는 것을 배제하고, 가벼운 죄를 지은 사람에게 한 일에 전혀 걸맞지 않은 형벌을 내려 본보기로 삼는 것도 배제한다. 어려움은 다른 곳에 있다. 절도나 배신이 얼마만큼의 벌을 받아 마땅한지 어떻게 잴 것인가? 그리고 누군가를 처벌하는 것이 어느 누구에게도 전혀 도움이 되지 않는다면, 그가 자초한 일이라고 말하는 것으로 정말 충분한가?",
      "이런 어려움 앞에서 H. L. A. 하트는 우리가 서로 다른 물음을 뒤섞어 왔다고 제안했다. 사회는 애초에 왜 처벌 제도를 두어야 하는가? 누구를, 얼마나 처벌해도 되는가? 답이 같은 곳에서 나올 필요는 없다. 우리는 범죄를 줄이기 때문에 제도를 유지하면서도, 실제로 법을 어긴 사람만 처벌해도 된다고 주장할 수 있다. 목적은 그 기계가 왜 있는지를 설명하고, 공정함의 원칙은 그것을 어떻게 써도 되는지를 다스린다.",
      "이런 역할 분담이 모든 갈등을 없애 주지는 않는다. 더 긴 형벌이 앞으로의 범죄를 막으리라고 믿으면서도 범죄자가 받아 마땅한 것은 더 짧은 형벌이라고 믿는 판사는 여전히 골라야 한다. 이 구분이 주는 것은 무엇이 걸려 있는지를 더 분명히 보는 눈이다. 어떤 형벌이 너무 가혹한지 너무 관대한지를 두고 사람들이 다툴 때, 그들은 사건의 사실에 대해서는 전혀 의견이 다르지 않은 경우가 많다. 그들은 서로 다른 물음에 답하고 있으며, 그 결과 서로 어긋난 이야기를 하고 있는 것이다.",
    ),
    key_vocab: [
      { kind: "word", term: "retributive", meaning: "응보의, 응징의" },
      { kind: "word", term: "lenient", meaning: "관대한, 너그러운" },
      { kind: "word", term: "backfire", meaning: "역효과를 낳다" },
      { kind: "phrasal_verb", term: "bring about", meaning: "가져오다, 초래하다" },
      { kind: "phrasal_verb", term: "rule out", meaning: "배제하다" },
      { kind: "idiom", term: "have it coming", meaning: "자초하다, 그런 일을 당해 마땅하다" },
      { kind: "idiom", term: "make an example of", meaning: "본보기로 벌주다" },
      { kind: "idiom", term: "talk past each other", meaning: "서로 어긋난 이야기를 하다" },
      { kind: "phrase", term: "out of all proportion to", meaning: "~에 전혀 걸맞지 않게" },
    ],
    questions: [
      {
        question_type: "inference",
        prompt: "What objection to forward-looking theories does the passage present?",
        choices: [
          "They demand punishments that are always too severe.",
          "They might permit punishing an innocent person if it had good results.",
          "They ignore the possibility of helping offenders change.",
          "They refuse to consider the benefit of society.",
        ],
        answer_index: 1,
        explanation:
          "결과만 중요하다면 죄 없는 사람을 처벌하는 것도 정당화될 수 있다는 것이 비판의 핵심입니다. 벤담은 필요 이상으로 가혹해서는 안 된다고 했고, 이 이론은 범죄자의 변화와 사회의 이익을 고려합니다.",
        evidence_quote:
          "If results are all that count, then punishing an innocent person might be justified whenever it calmed the public or frightened others into obedience.",
      },
      {
        question_type: "detail",
        prompt: "According to the passage, what role does desert play in retributive theories?",
        choices: [
          "It sets a limit on whom we may punish and how much.",
          "It shows that revenge is a noble feeling.",
          "It makes it easy to measure the right sentence.",
          "It proves that punishment reduces crime.",
        ],
        answer_index: 0,
        explanation:
          "마땅함은 복수의 외침이 아니라 한계이며, 죄 없는 사람의 처벌과 지나친 형벌을 배제합니다. 얼마가 마땅한지 재는 일은 오히려 이 이론의 어려움으로 제시됩니다.",
        evidence_quote: "Seen in this way, desert is not a cry for revenge but a limit.",
      },
      {
        question_type: "inference",
        prompt: "Which statement best reflects Hart’s suggestion as described in the passage?",
        choices: [
          "Societies should give up the institution of punishment.",
          "Only the facts of a case matter in choosing a sentence.",
          "The aim of having punishment and the rules for applying it can rest on different grounds.",
          "Judges should always choose the sentence that prevents the most crime.",
        ],
        answer_index: 2,
        explanation:
          "하트는 제도를 두는 까닭과 누구를 얼마나 처벌할지를 다른 물음으로 나누고, 답이 같은 곳에서 나올 필요가 없다고 보았습니다. 제도를 없애자거나 범죄 예방만 따르자는 주장이 아닙니다.",
        evidence_quote:
          "A purpose explains why the machine exists; a principle of fairness governs how it may be used.",
      },
    ],
  },
];
