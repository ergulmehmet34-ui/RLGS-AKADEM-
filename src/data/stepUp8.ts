export interface StepUpWord {
  en: string;
  tr: string;
  clue: string;
  direction?: 'across' | 'down';
  num?: number;
}

export interface StepUpPhrase {
  en: string;
  tr: string;
}

export interface StepUpTrueFalse {
  statement: string;
  answer: boolean;
}

export interface StepUpShortQ {
  question: string;
  answer: string;
}

export interface StepUpDialogueTurn {
  speaker: 'A' | 'B';
  before: string;
  blank?: string;
  after?: string;
}

export interface StepUpMCQ {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  context?: string;
  table?: { headers: string[]; rows: string[][] };
  chart?: { label: string; value: number; color: string }[];
}

export interface StepUpUnit {
  id: number;
  title: string;
  trTitle: string;
  accent: string;
  bgSoft: string;
  pdfPage: number;
  words: StepUpWord[];
  phrases: StepUpPhrase[];
  storyTitle: string;
  storyParagraphs: string[];
  trueFalse: StepUpTrueFalse[];
  shortQuestions: StepUpShortQ[];
  dialogueTitle: string;
  wordBank: string[];
  dialogue: StepUpDialogueTurn[];
  quiz: StepUpMCQ[];
  canDo: [string, string, string];
  wordSearchTitle: string;
}

export const STEP_UP_UNITS: StepUpUnit[] = [
  {
    id: 1,
    title: 'Friendship',
    trTitle: 'Arkadaşlık',
    accent: '#C85A32',
    bgSoft: '#FDF3EF',
    pdfPage: 4,
    wordSearchTitle: 'Crossword Clue Decoder',
    words: [
      { en: 'generous', tr: 'cömert', clue: 'likes sharing things with other people', direction: 'across', num: 3 },
      { en: 'stubborn', tr: 'inatçı', clue: 'never changes his or her mind', direction: 'across', num: 5 },
      { en: 'arrogant', tr: 'kibirli', clue: 'thinks he or she is better than everybody', direction: 'across', num: 7 },
      { en: 'refuse', tr: 'reddetmek', clue: 'to say no to an offer', direction: 'across', num: 9 },
      { en: 'secret', tr: 'sır', clue: 'something you tell only your best friend', direction: 'across', num: 10 },
      { en: 'honest', tr: 'dürüst', clue: 'always tells the truth', direction: 'down', num: 1 },
      { en: 'supportive', tr: 'destekleyici', clue: 'helps you when you have a problem', direction: 'down', num: 2 },
      { en: 'jealous', tr: 'kıskanç', clue: 'gets unhappy when a friend has something nice', direction: 'down', num: 4 },
      { en: 'invite', tr: 'davet etmek', clue: 'to ask somebody to come to your party', direction: 'down', num: 6 },
      { en: 'argue', tr: 'tartışmak', clue: 'to speak angrily with somebody', direction: 'down', num: 8 },
    ],
    phrases: [
      { en: 'Would you like to come over?', tr: 'Bize gelmek ister misin?' },
      { en: 'That sounds great!', tr: 'Kulağa harika geliyor!' },
      { en: "I'd love to, but I can't.", tr: 'Çok isterim ama gelemem.' },
      { en: 'Are you busy tonight?', tr: 'Bu akşam meşgul müsün?' },
      { en: 'I count on her.', tr: 'Ona güvenirim.' },
      { en: 'We get on well.', tr: 'İyi anlaşırız.' },
    ],
    storyTitle: 'The New Girl',
    storyParagraphs: [
      "When Lina moved to our town last year, she didn't know anybody. She sat alone at lunch and read a book. Some students thought she was arrogant, but I wasn't sure.",
      'One day, I forgot my lunch at home. Lina gave me half of her sandwich without a word. "You are generous!" I said. She smiled for the first time.',
      "After that, we started to walk home together. I learned that she was shy, not arrogant. She is the most honest person I know. When my drawing is bad, she tells me, but she also helps me make it better.",
      "We sometimes argue because we are both stubborn. However, we never go to bed angry. A true friend isn't perfect. A true friend stays.",
    ],
    trueFalse: [
      { statement: 'Lina had a lot of friends when she arrived.', answer: false },
      { statement: 'The writer forgot her lunch one day.', answer: true },
      { statement: 'Lina was shy.', answer: true },
      { statement: 'The two friends never argue.', answer: false },
    ],
    shortQuestions: [
      { question: 'Why did some students think Lina was arrogant?', answer: 'Because she sat alone and read a book.' },
      { question: 'What did Lina share?', answer: 'Half of her sandwich.' },
      { question: 'How does Lina help the writer with her drawings?', answer: 'She tells the truth and helps her make them better.' },
    ],
    dialogueTitle: 'Inviting a friend',
    wordBank: ['sounds', 'busy', 'early', 'like', 'bring'],
    dialogue: [
      { speaker: 'A', before: 'Hi, Mert! Are you ', blank: 'busy', after: ' this Saturday?' },
      { speaker: 'B', before: 'Not really. Why do you ask?' },
      { speaker: 'A', before: "I'm having a pizza party. Would you ", blank: 'like', after: ' to come?' },
      { speaker: 'B', before: 'That ', blank: 'sounds', after: ' great! What time does it start?' },
      { speaker: 'A', before: 'At five. Can you ', blank: 'bring', after: ' your guitar?' },
      { speaker: 'B', before: 'Sure. Do you want me to come ', blank: 'early', after: '?' },
      { speaker: 'A', before: 'Yes, please. I need your help!' },
    ],
    quiz: [
      {
        question: 'Ece: Would you like to go to the cinema tonight?\nBurak: ________. I have to study for my exam.',
        options: ['Yes, why not', "I'd love to, but I can't", "Sure, I'd love to", "That's a great idea"],
        correctIndex: 1,
        explanation: 'Burak sınavına çalışması gerektiğini söylediği için daveti kibarca reddediyor: "I\'d love to, but I can\'t."',
      },
      {
        question: '"My best friend Selin never tells lies." Selin is ________.',
        options: ['jealous', 'stubborn', 'honest', 'arrogant'],
        correctIndex: 2,
        explanation: 'Hiç yalan söylemeyen kişi dürüst (honest) olur.',
      },
      {
        question: 'Which question can you ask to make an invitation?',
        options: ['Would you like to join us?', 'What are you like?', 'How do you spend your time?', 'Who is your best friend?'],
        correctIndex: 0,
        explanation: 'Davet etmek için "Would you like to ...?" kalıbı kullanılır.',
      },
      {
        question: 'Kaan always shares his food and money with his friends. He is ________.',
        options: ['arrogant', 'jealous', 'selfish', 'generous'],
        correctIndex: 3,
        explanation: 'Yiyeceğini ve parasını arkadaşlarıyla paylaşan kişi cömerttir (generous).',
      },
      {
        question: 'I can tell Deniz all my secrets because I ________ him.',
        options: ['trust', 'argue with', 'invite', 'refuse'],
        correctIndex: 0,
        explanation: 'Sırlarını paylaştığın kişiye güvenirsin (trust).',
      },
      {
        context: '"Dear Ada, come to my birthday party on Friday at 6 p.m. at Blue Café. Bring your dancing shoes! Elif"',
        question: 'There is NO information about the ________.',
        options: ['time', 'food', 'day', 'place'],
        correctIndex: 1,
        explanation: 'Davetiyede gün (Friday), saat (6 p.m.) ve yer (Blue Café) var ama yiyecek (food) bilgisi yok.',
      },
    ],
    canDo: [
      'I can invite somebody and answer an invitation.',
      'I can give an excuse politely.',
      'I can describe a good friend.',
    ],
  },
  {
    id: 2,
    title: 'Teen Life',
    trTitle: 'Gençlerin Yaşamı',
    accent: '#6E5299',
    bgSoft: '#F5F2FA',
    pdfPage: 8,
    wordSearchTitle: 'Word Clue Finder',
    words: [
      { en: 'terrific', tr: 'müthiş', clue: 'very, very good' },
      { en: 'impressive', tr: 'etkileyici', clue: 'so good that you say "Wow!"' },
      { en: 'trendy', tr: 'modaya uygun', clue: 'popular and fashionable now' },
      { en: 'concert', tr: 'konser', clue: 'you listen to live music here' },
      { en: 'teenager', tr: 'ergen, genç', clue: 'a person between 13 and 19' },
      { en: 'unbearable', tr: 'dayanılmaz', clue: "so bad that you can't stand it" },
      { en: 'seldom', tr: 'nadiren', clue: 'not often; rarely' },
      { en: 'ridiculous', tr: 'gülünç, saçma', clue: 'very silly; you may laugh at it' },
      { en: 'casual', tr: 'gündelik, rahat', clue: 'jeans and a T-shirt are this kind of clothes' },
      { en: 'prefer', tr: 'tercih etmek', clue: 'to like one thing more than another' },
    ],
    phrases: [
      { en: "I'm fond of rock music.", tr: 'Rock müziğe düşkünüm.' },
      { en: "I'm crazy about dancing.", tr: 'Dans etmeye bayılırım.' },
      { en: "I can't stand horror films.", tr: 'Korku filmlerine katlanamam.' },
      { en: 'I prefer tea to coffee.', tr: 'Çayı kahveye tercih ederim.' },
      { en: 'How often do you go out?', tr: 'Ne sıklıkla dışarı çıkarsın?' },
      { en: 'What do you think of rap?', tr: 'Rap hakkında ne düşünürsün?' },
    ],
    storyTitle: 'Three Teens, Three Styles',
    storyParagraphs: [
      'Arda, 14. I wake up early on weekdays, but I sleep until ten on Sundays. I am crazy about basketball and I play it four times a week. I prefer casual clothes because I am always moving. I think ties are ridiculous!',
      "Mina, 13. Music is my life. I play the violin and I go to a concert twice a month. I can't stand loud places, so I seldom go to shopping malls. I like trendy clothes, but I usually buy them second-hand.",
      'Ozan, 14. I spend most of my free time in the kitchen or with my dog. I rarely watch TV because I find most programmes boring. I prefer documentaries. My friends say that my cakes are terrific!',
    ],
    trueFalse: [
      { statement: 'Arda gets up late every day.', answer: false },
      { statement: 'Mina goes to concerts twice a month.', answer: true },
      { statement: 'Ozan often watches TV.', answer: false },
      { statement: 'Arda likes wearing ties.', answer: false },
    ],
    shortQuestions: [
      { question: 'Who plays an instrument?', answer: 'Mina.' },
      { question: 'Why does Mina seldom go to shopping malls?', answer: "Because she can't stand loud places." },
      { question: 'What does Ozan like watching?', answer: 'Documentaries.' },
    ],
    dialogueTitle: 'Talking about music',
    wordBank: ['prefer', 'often', 'crazy', 'listen to', 'stand'],
    dialogue: [
      { speaker: 'A', before: 'What kind of music do you ', blank: 'listen to', after: '?' },
      { speaker: 'B', before: "I'm ", blank: 'crazy', after: ' about jazz. What about you?' },
      { speaker: 'A', before: 'I ', blank: 'prefer', after: ' pop to jazz. I find jazz a bit slow.' },
      { speaker: 'B', before: 'Really? How ', blank: 'often', after: ' do you listen to music?' },
      { speaker: 'A', before: "Every day! But I can't ", blank: 'stand', after: ' heavy metal.' },
      { speaker: 'B', before: 'Me neither. It’s too noisy for me.' },
    ],
    quiz: [
      {
        question: 'Melis never misses basketball matches. She is ________ basketball.',
        options: ['crazy about', 'tired of', 'bad at', 'afraid of'],
        correctIndex: 0,
        explanation: 'Maçları hiç kaçırmıyorsa basketbola bayılıyor demektir (crazy about).',
      },
      {
        question: 'A: How often do you go to the theatre?\nB: ________. I go there only once a year.',
        options: ['Always', 'Usually', 'Every day', 'Rarely'],
        correctIndex: 3,
        explanation: 'Yılda yalnızca bir kez gitmek nadiren (rarely) anlamına gelir.',
      },
      {
        question: 'Efe prefers reading ________ watching TV.',
        options: ['than', 'from', 'to', 'with'],
        correctIndex: 2,
        explanation: '"prefer + V-ing + to + V-ing" kalıbında "to" kullanılır.',
      },
      {
        question: '"I can\'t stand this noise!" The speaker ________ the noise.',
        options: ['enjoys', 'hates', 'makes', 'misses'],
        correctIndex: 1,
        explanation: '"can\'t stand" katlanamamak, yani nefret etmek (hates) demektir.',
      },
      {
        question: 'Which one is a positive opinion?',
        options: ["It's impressive.", "It's unbearable.", "It's ridiculous.", "It's boring."],
        correctIndex: 0,
        explanation: 'Sadece "impressive" (etkileyici) olumlu bir ifadedir.',
      },
      {
        question: 'Cem: "I get up at seven, have breakfast, then I go to school by bus. After school I do my homework." Cem is talking about his ________.',
        options: ['dreams', 'best friend', 'daily routine', 'favourite music'],
        correctIndex: 2,
        explanation: 'Cem her gün yaptığı işlerden, yani günlük rutininden (daily routine) bahsediyor.',
      },
    ],
    canDo: [
      'I can talk about my daily routine.',
      'I can say what I like, hate and prefer.',
      'I can read a simple chart.',
    ],
  },
  {
    id: 3,
    title: 'In the Kitchen',
    trTitle: 'Mutfakta',
    accent: '#B86B1E',
    bgSoft: '#FCF5EC',
    pdfPage: 12,
    wordSearchTitle: 'Crossword Clue Decoder',
    words: [
      { en: 'boil', tr: 'haşlamak, kaynatmak', clue: 'to cook in very hot water', direction: 'across', num: 1 },
      { en: 'peel', tr: 'soymak', clue: 'to take the skin off a potato or an orange', direction: 'across', num: 3 },
      { en: 'chop', tr: 'doğramak', clue: 'to cut into small pieces', direction: 'across', num: 7 },
      { en: 'recipe', tr: 'yemek tarifi', clue: 'it tells you how to cook something', direction: 'across', num: 8 },
      { en: 'fry', tr: 'kızartmak', clue: 'to cook in hot oil', direction: 'across', num: 9 },
      { en: 'bake', tr: 'fırında pişirmek', clue: 'to cook bread or a cake in the oven', direction: 'down', num: 1 },
      { en: 'slice', tr: 'dilimlemek', clue: 'to cut bread or tomatoes into thin, flat pieces', direction: 'down', num: 2 },
      { en: 'oven', tr: 'fırın', clue: 'the hot box in the kitchen', direction: 'down', num: 4 },
      { en: 'pour', tr: 'dökmek', clue: 'to move milk from a bottle into a glass', direction: 'down', num: 5 },
      { en: 'mix', tr: 'karıştırmak', clue: 'to put two things together with a spoon', direction: 'down', num: 6 },
    ],
    phrases: [
      { en: 'First, chop the onions.', tr: 'Önce soğanları doğra.' },
      { en: 'Then, add some salt.', tr: 'Sonra biraz tuz ekle.' },
      { en: 'After that, stir the soup.', tr: 'Ondan sonra çorbayı karıştır.' },
      { en: 'Finally, serve it hot.', tr: 'Son olarak sıcak servis et.' },
      { en: 'How do you make it?', tr: 'Onu nasıl yaparsın?' },
      { en: 'Do I need any sugar?', tr: 'Şekere ihtiyacım var mı?' },
    ],
    storyTitle: 'The Salty Cake',
    storyParagraphs: [
      "Last Saturday, twins Naz and Nil decided to bake a cake for their father's birthday. They found an old recipe in their grandmother's notebook.",
      'First, they mixed three eggs with a glass of sugar. Then, they added milk, oil and flour. After that, Nil put a little baking powder in the bowl. They poured the mixture into a tray and baked it for forty minutes. It smelled wonderful!',
      'In the evening, their father took a big bite. His face turned red. "It\'s very... interesting," he said and drank two glasses of water.',
      'Naz looked at the jars on the shelf. The first one said SALT. The second one said SUGAR. "Oh no!" she cried. They all laughed, and then they ordered pizza.',
    ],
    trueFalse: [
      { statement: 'The twins found the recipe on the Internet.', answer: false },
      { statement: 'They used three eggs.', answer: true },
      { statement: 'They baked the cake for forty minutes.', answer: true },
      { statement: 'The father liked the taste of the cake.', answer: false },
    ],
    shortQuestions: [
      { question: 'Why did they bake a cake?', answer: "For their father's birthday." },
      { question: 'What did they use instead of sugar?', answer: 'Salt.' },
      { question: 'What did they eat in the end?', answer: 'Pizza.' },
    ],
    dialogueTitle: 'How do you make it?',
    wordBank: ['finally', 'chop', 'long', 'recipe', 'then'],
    dialogue: [
      { speaker: 'A', before: 'This soup is delicious! Can you give me the ', blank: 'recipe', after: '?' },
      { speaker: 'B', before: 'Of course. First, ', blank: 'chop', after: ' two onions and a carrot.' },
      { speaker: 'A', before: "OK. What's next?" },
      { speaker: 'B', before: '', blank: 'then', after: ', fry them in some oil. After that, add the lentils and water.' },
      { speaker: 'A', before: 'How ', blank: 'long', after: ' does it take to cook?' },
      { speaker: 'B', before: 'About thirty minutes. ', blank: 'finally', after: ', serve it with lemon.' },
    ],
    quiz: [
      {
        question: 'To make a fruit salad, first wash the fruit. Then, ________ the bananas and the oranges.',
        options: ['bake', 'peel', 'fry', 'boil'],
        correctIndex: 1,
        explanation: 'Muz ve portakalın kabuğu soyulur (peel).',
      },
      {
        question: 'Which one do you need to cut bread?',
        options: ['a spoon', 'a glass', 'a pan', 'a knife'],
        correctIndex: 3,
        explanation: 'Ekmek kesmek için bıçak (a knife) gerekir.',
      },
      {
        question: 'Put the steps of making tea in order:\nI. Pour the tea into a glass.\nII. Boil some water.\nIII. Wait for fifteen minutes.\nIV. Put the tea leaves and hot water into the teapot.',
        options: ['II – IV – III – I', 'I – II – III – IV', 'II – I – IV – III', 'IV – II – I – III'],
        correctIndex: 0,
        explanation: 'Önce su kaynatılır (II), demliğe konur (IV), 15 dakika beklenir (III) ve bardağa dökülür (I).',
      },
      {
        question: 'A: ________ sugar do we need?\nB: Two spoons.',
        options: ['How many', 'How often', 'How much', 'How long'],
        correctIndex: 2,
        explanation: 'Şeker (sugar) sayılamayan bir isim olduğu için miktar sorarken "How much" kullanılır.',
      },
      {
        question: '"Cook it in hot oil until it is golden." It means you should ________ it.',
        options: ['mix', 'slice', 'boil', 'fry'],
        correctIndex: 3,
        explanation: 'Kızgın yağda pişirmek kızartmak (fry) demektir.',
      },
      {
        question: "Sude doesn't eat meat. Which one can she order?",
        options: ['vegetable salad', 'kebab', 'meatballs', 'chicken soup'],
        correctIndex: 0,
        explanation: 'Et yemeyen Sude sebze salatası (vegetable salad) sipariş edebilir.',
      },
    ],
    canDo: [
      'I can follow a recipe.',
      'I can describe the steps of cooking.',
      'I can use kitchen verbs.',
    ],
  },
  {
    id: 4,
    title: 'On the Phone',
    trTitle: 'Telefonda',
    accent: '#2F8546',
    bgSoft: '#EEF8F1',
    pdfPage: 16,
    wordSearchTitle: 'Word Clue Finder',
    words: [
      { en: 'available', tr: 'müsait', clue: 'free to talk or to meet' },
      { en: 'dial', tr: 'numara çevirmek', clue: 'to enter a phone number' },
      { en: 'engaged', tr: '(hat) meşgul', clue: 'the line is busy; somebody is using it' },
      { en: 'connect', tr: 'bağlamak', clue: 'to put a caller through to another person' },
      { en: 'charge', tr: 'şarj etmek', clue: 'to fill the battery with power' },
      { en: 'reply', tr: 'cevap vermek', clue: 'to answer a message' },
      { en: 'repeat', tr: 'tekrar etmek', clue: 'to say something again' },
      { en: 'message', tr: 'mesaj', clue: 'you leave this when the person is not there' },
      { en: 'contact', tr: 'iletişim kurmak', clue: 'to call or write to somebody' },
      { en: 'urgent', tr: 'acil', clue: 'very important; you must do it now' },
    ],
    phrases: [
      { en: 'Hold on a minute, please.', tr: 'Bir dakika bekleyin lütfen.' },
      { en: 'May I speak to Mr Kaya?', tr: "Kaya Bey'le görüşebilir miyim?" },
      { en: "Who's calling, please?", tr: 'Kim arıyor?' },
      { en: 'Can I leave a message?', tr: 'Mesaj bırakabilir miyim?' },
      { en: "I'll put you through.", tr: 'Sizi bağlıyorum.' },
      { en: "I'll get back to you.", tr: 'Size geri döneceğim.' },
    ],
    storyTitle: 'The Wrong Number',
    storyParagraphs: [
      'Mrs Demir is eighty years old. One evening, she wanted to call her grandson, but she dialled one wrong number.',
      '"Hello, Emir! Will you come to dinner on Sunday? I will make your favourite soup," she said. The boy on the phone was not Emir. His name was Yusuf and he lived alone in a student house, far from his family.',
      '"I\'m sorry, you\'ve got the wrong number," he said. Then he added, "But that soup sounds wonderful!" Mrs Demir laughed. "Then you should come, too!" she said.',
      'That Sunday, there were three bowls of soup on the table. Yusuf still visits Mrs Demir every month. She calls him "my wrong-number grandson".',
    ],
    trueFalse: [
      { statement: 'Mrs Demir wanted to call her doctor.', answer: false },
      { statement: 'Yusuf lived with his family.', answer: false },
      { statement: 'Mrs Demir invited Yusuf to dinner.', answer: true },
      { statement: 'Yusuf still visits her.', answer: true },
    ],
    shortQuestions: [
      { question: 'Who is Emir?', answer: "Mrs Demir's grandson." },
      { question: 'When was the dinner?', answer: 'On Sunday.' },
      { question: 'How often does Yusuf visit Mrs Demir?', answer: 'Every month.' },
    ],
    dialogueTitle: 'Calling an office',
    wordBank: ['calling', 'available', 'help', 'speak', 'message'],
    dialogue: [
      { speaker: 'A', before: 'Good morning, Star Travel. How can I ', blank: 'help', after: ' you?' },
      { speaker: 'B', before: 'Hello. May I ', blank: 'speak', after: ' to Ms Aksoy, please?' },
      { speaker: 'A', before: "Who's ", blank: 'calling', after: ', please?' },
      { speaker: 'B', before: 'This is Tuna Er.' },
      { speaker: 'A', before: "Hold on a minute. I'm afraid she is not ", blank: 'available', after: ' now.' },
      { speaker: 'A', before: 'Would you like to leave a ', blank: 'message', after: '?' },
      { speaker: 'B', before: 'Yes, please. Could you ask her to call me back?' },
    ],
    quiz: [
      {
        question: "A: May I speak to Ms Yıldız?\nB: ________. I'll check if she's in her office.",
        options: ['Never mind', 'Hold on, please', "You're welcome", 'See you later'],
        correctIndex: 1,
        explanation: 'Ofiste olup olmadığını kontrol etmek için bekletme ifadesi "Hold on, please." kullanılır.',
      },
      {
        question: "Secretary: I'm afraid Mr Koç is in a meeting. ________?\nCaller: Yes. Please tell him to call me back.",
        options: ['Would you like to leave a message', 'Can you repeat that', 'How are you', "Who's calling"],
        correctIndex: 0,
        explanation: 'Arayan kişi "Evet, lütfen beni geri aramasını söyleyin." dediğine göre mesaj bırakmak isteyip istemediği sorulmuştur.',
      },
      {
        question: "You can't hear the other person well. What do you say?",
        options: ['Have a nice day.', "I'll put you through.", "He's out at the moment.", 'Could you speak louder, please?'],
        correctIndex: 3,
        explanation: 'Karşı tarafı iyi duyamadığımızda daha yüksek sesle konuşmasını isteriz.',
      },
      {
        question: '"The line is engaged." It means ________.',
        options: ['the number is wrong', 'nobody is at home', 'the person is talking to somebody else', 'the phone is new'],
        correctIndex: 2,
        explanation: 'Hattın meşgul (engaged) olması, kişinin başka biriyle konuştuğu anlamına gelir.',
      },
      {
        question: "A: I'm really hungry.\nB: Don't worry. I ________ you a sandwich.",
        options: ['am making', 'will make', 'make', 'made'],
        correctIndex: 1,
        explanation: 'Konuşma anında verilen hızlı kararlarda "will" kullanılır.',
      },
      {
        context: 'Phone memo: "To: Mr Ak. From: Ms Tan. Time: 10.30. Message: The meeting is on Tuesday, not Monday."',
        question: 'What is the message about?',
        options: ['a wrong number', 'a birthday party', 'a change of day', 'a new phone number'],
        correctIndex: 2,
        explanation: 'Toplantı pazartesi değil salı günü yapılacaktır; bu bir gün değişikliğidir (a change of day).',
      },
    ],
    canDo: [
      'I can start and end a phone call.',
      'I can leave and take a message.',
      'I can use "will" for quick decisions.',
    ],
  },
  {
    id: 5,
    title: 'The Internet',
    trTitle: 'İnternet',
    accent: '#2B629D',
    bgSoft: '#EEF4FA',
    pdfPage: 20,
    wordSearchTitle: 'Crossword Clue Decoder',
    words: [
      { en: 'addict', tr: 'bağımlı', clue: "a person who can't stop doing something", direction: 'across', num: 1 },
      { en: 'browser', tr: 'tarayıcı', clue: 'a program that opens websites', direction: 'across', num: 5 },
      { en: 'account', tr: 'hesap', clue: 'you open this to use a website', direction: 'across', num: 7 },
      { en: 'connection', tr: 'bağlantı', clue: "without it, you can't go online", direction: 'across', num: 9 },
      { en: 'download', tr: 'indirmek', clue: 'to take a file from the Internet to your computer', direction: 'across', num: 10 },
      { en: 'comment', tr: 'yorum', clue: 'you write your opinion under a post', direction: 'down', num: 2 },
      { en: 'screen', tr: 'ekran', clue: 'you look at this part of a computer', direction: 'down', num: 3 },
      { en: 'search', tr: 'aramak', clue: 'to look for information', direction: 'down', num: 4 },
      { en: 'password', tr: 'şifre', clue: 'keep it secret; it protects your account', direction: 'down', num: 6 },
      { en: 'upload', tr: 'yüklemek', clue: 'to put your photo or video on a website', direction: 'down', num: 8 },
    ],
    phrases: [
      { en: 'How often do you go online?', tr: 'Ne sıklıkla çevrim içi olursun?' },
      { en: 'I use it for homework.', tr: 'Onu ödev için kullanırım.' },
      { en: 'Never share your password.', tr: 'Şifreni asla paylaşma.' },
      { en: 'My connection is slow.', tr: 'Bağlantım yavaş.' },
      { en: 'Do you have an account?', tr: 'Hesabın var mı?' },
      { en: 'I log on twice a day.', tr: 'Günde iki kez giriş yaparım.' },
    ],
    storyTitle: 'One Week Offline',
    storyParagraphs: [
      'Our teacher, Mr Onat, gave us an unusual project: one week without the Internet at home. "You can only use it at school," he said. Everybody was shocked.',
      'The first two days were very difficult. I checked my phone every five minutes, but there was nothing on the screen. I felt bored and a little angry.',
      'On the third day, my sister and I found an old box of board games. We played until dinner. On the fifth day, I finished a book for the first time in months. I also slept better because I didn\'t look at a screen at night.',
      'When the week ended, I went online again. I had 214 messages, but only three of them were important! Now I use the Internet for one hour a day. The rest of the day is mine.',
    ],
    trueFalse: [
      { statement: 'The project was one month long.', answer: false },
      { statement: 'The first days were easy for the writer.', answer: false },
      { statement: 'The writer finished a book on the fifth day.', answer: true },
      { statement: 'The writer had more than 200 messages.', answer: true },
    ],
    shortQuestions: [
      { question: 'Who is Mr Onat?', answer: "The writer's teacher." },
      { question: 'Why did the writer sleep better?', answer: "Because he/she didn't look at a screen at night." },
      { question: 'How long does the writer use the Internet now?', answer: 'One hour a day.' },
    ],
    dialogueTitle: 'Internet habits',
    wordBank: ['share', 'for', 'search', 'online', 'account'],
    dialogue: [
      { speaker: 'A', before: 'How many hours a day do you spend ', blank: 'online', after: '?' },
      { speaker: 'B', before: 'About two hours. What do you use the Internet ', blank: 'for', after: '?' },
      { speaker: 'A', before: 'I ', blank: 'search', after: ' for information and watch videos.' },
      { speaker: 'A', before: 'Do you have a social media ', blank: 'account', after: '?' },
      { speaker: 'B', before: "No. My parents think I'm too young for it." },
      { speaker: 'A', before: "They're right. Never ", blank: 'share', after: ' your password with anybody, either!' },
    ],
    quiz: [
      {
        question: 'Which one is SAFE on the Internet?',
        options: ['Using a strong password', 'Meeting a stranger', 'Writing your address', 'Sharing your password'],
        correctIndex: 0,
        explanation: 'Güçlü bir şifre kullanmak çevrim içi güvenlik kuralıdır.',
      },
      {
        question: 'A: ________ do you use the Internet?\nB: Twice a day.',
        options: ['How much', 'How long', 'How old', 'How often'],
        correctIndex: 3,
        explanation: '"Twice a day" (günde iki kez) sıklık bildirdiği için "How often" sorulur.',
      },
      {
        question: "Selim spends nine hours a day online. He can't stop. He is an Internet ________.",
        options: ['teacher', 'addict', 'browser', 'account'],
        correctIndex: 1,
        explanation: 'İnternetten kopamayan kişiye internet bağımlısı (addict) denir.',
      },
      {
        question: "I can't open this website. There is a problem with my ________.",
        options: ['addict', 'attachment', 'connection', 'comment'],
        correctIndex: 2,
        explanation: 'Web sitesi açılmıyorsa bağlantıda (connection) sorun vardır.',
      },
      {
        question: 'Survey: 20 students use the Internet for games, 12 for homework, 6 for shopping, 2 for news. Which is TRUE?',
        options: ['Most students use it for shopping.', 'More students do homework than play games.', 'News is the most popular.', 'Games are the most popular.'],
        correctIndex: 3,
        explanation: '20 öğrenciyle en popüler kullanım amacı oyunlardır (games).',
      },
      {
        question: 'To send a photo by e-mail, you add it as an ________.',
        options: ['addict', 'attachment', 'offline', 'account'],
        correctIndex: 1,
        explanation: 'E-postaya fotoğraf veya dosya ek olarak (attachment) eklenir.',
      },
    ],
    canDo: [
      'I can talk about my Internet habits.',
      'I can explain how to stay safe online.',
      'I can understand computer words.',
    ],
  },
  {
    id: 6,
    title: 'Adventures',
    trTitle: 'Maceralar',
    accent: '#C8502C',
    bgSoft: '#FDF1EC',
    pdfPage: 24,
    wordSearchTitle: 'Word Clue Finder',
    words: [
      { en: 'rafting', tr: 'rafting', clue: 'a team goes down a fast river in a rubber boat' },
      { en: 'entertaining', tr: 'eğlenceli', clue: 'funny and enjoyable' },
      { en: 'challenging', tr: 'zorlayıcı', clue: 'difficult, but you enjoy trying' },
      { en: 'exciting', tr: 'heyecan verici', clue: 'not boring at all' },
      { en: 'helmet', tr: 'kask', clue: 'it protects your head' },
      { en: 'kayaking', tr: 'kano (kayak) sporu', clue: 'you sit in a small boat and use a paddle' },
      { en: 'risky', tr: 'riskli', clue: 'dangerous; something bad may happen' },
      { en: 'skydiving', tr: 'serbest paraşüt', clue: 'you jump out of a plane' },
      { en: 'caving', tr: 'mağaracılık', clue: 'you explore dark places under the ground' },
      { en: 'climbing', tr: 'tırmanış', clue: 'you go up a mountain or a rock' },
    ],
    phrases: [
      { en: "I'd rather go caving than rafting.", tr: 'Raftinge gitmektense mağaraya gitmeyi yeğlerim.' },
      { en: 'Which sport do you prefer?', tr: 'Hangi sporu tercih edersin?' },
      { en: "It's more exciting than hiking.", tr: 'Doğa yürüyüşünden daha heyecanlı.' },
      { en: "I think it's too risky.", tr: 'Bence çok riskli.' },
      { en: 'Take the challenge!', tr: 'Meydan okumayı kabul et!' },
      { en: 'You should wear a helmet.', tr: 'Kask takmalısın.' },
    ],
    storyTitle: 'Afraid of Heights',
    storyParagraphs: [
      'Duru was afraid of heights. She never looked out of the window on the fifth floor. So when her class went to an adventure park, she decided to stay on the ground and take photos.',
      '"You don\'t have to climb," said the instructor. "But you can try just one step." Duru put on a helmet and took one step. Then another. Her hands were shaking.',
      'In the middle of the bridge, she looked down and stopped. Her friends didn\'t laugh. They started to count her steps aloud: "Fifteen! Sixteen! Seventeen!"',
      'At step thirty, she was on the other side. "Were you scared?" asked her teacher. "Yes," said Duru. "I was terrified. But it was more exciting than scary. Can I go again?"',
    ],
    trueFalse: [
      { statement: 'Duru wanted to climb at first.', answer: false },
      { statement: 'She wore a helmet.', answer: true },
      { statement: 'Her friends laughed at her.', answer: false },
      { statement: 'The bridge had thirty steps.', answer: true },
    ],
    shortQuestions: [
      { question: 'What was Duru afraid of?', answer: 'Heights.' },
      { question: 'How did her friends help her?', answer: 'They counted her steps aloud.' },
      { question: 'What did she want to do in the end?', answer: 'She wanted to go again.' },
    ],
    dialogueTitle: 'Choosing an activity',
    wordBank: ['try', 'prefer', 'more', 'exciting', 'rather'],
    dialogue: [
      { speaker: 'A', before: 'Look at this poster! Which one do you ', blank: 'prefer', after: ', rafting or caving?' },
      { speaker: 'B', before: "I'd ", blank: 'rather', after: ' go rafting. Caves are too dark for me.' },
      { speaker: 'A', before: 'But rafting is ', blank: 'more', after: " dangerous than caving, isn't it?" },
      { speaker: 'B', before: "Maybe, but it's also more ", blank: 'exciting', after: ". And we'll wear life jackets." },
      { speaker: 'A', before: "All right. Let's ", blank: 'try', after: ' it!' },
    ],
    quiz: [
      {
        question: "I'd rather ________ kayaking than play chess.",
        options: ['go', 'went', 'goes', 'going'],
        correctIndex: 0,
        explanation: '"would rather" kalıbından sonra fiil yalın hâlde (go) kullanılır.',
      },
      {
        question: 'You need a parachute for ________.',
        options: ['kayaking', 'skydiving', 'rafting', 'caving'],
        correctIndex: 1,
        explanation: 'Paraşüt serbest paraşüt (skydiving) sporunda kullanılır.',
      },
      {
        question: 'Rafting is ________ than fishing.',
        options: ['the most exciting', 'excited', 'more exciting', 'exciting'],
        correctIndex: 2,
        explanation: '"than" ile iki spor karşılaştırılırken uzun sıfatın başına "more" gelir.',
      },
      {
        question: 'Which one is NOT an extreme sport?',
        options: ['skydiving', 'motor racing', 'base jumping', 'reading'],
        correctIndex: 3,
        explanation: 'Kitap okumak (reading) bir ekstrem spor değildir.',
      },
      {
        question: 'Bora likes water and working with a team. He loves speed. The best activity for him is ________.',
        options: ['hiking', 'caving', 'climbing', 'rafting'],
        correctIndex: 3,
        explanation: 'Su, takım çalışması ve hız içeren spor raftingdir.',
      },
      {
        question: 'A: Would you like to try bungee jumping?\nB: No way! ________.',
        options: ["I think it's too dangerous", 'It sounds amazing', "I can't wait", "Let's do it"],
        correctIndex: 0,
        explanation: '"No way!" (Asla!) reddetme ifadesi olduğu için devamında olumsuz bir gerekçe gelir.',
      },
    ],
    canDo: [
      'I can compare two sports.',
      'I can say what I would rather do.',
      'I can give reasons.',
    ],
  },
  {
    id: 7,
    title: 'Tourism',
    trTitle: 'Turizm',
    accent: '#2F847B',
    bgSoft: '#ECF7F6',
    pdfPage: 28,
    wordSearchTitle: 'Crossword Clue Decoder',
    words: [
      { en: 'palace', tr: 'saray', clue: 'a king or a sultan lived here', direction: 'across', num: 5 },
      { en: 'countryside', tr: 'kırsal alan', clue: 'the land outside the city, with farms', direction: 'across', num: 7 },
      { en: 'ancient', tr: 'çok eski, antik', clue: 'thousands of years old', direction: 'across', num: 9 },
      { en: 'crowded', tr: 'kalabalık', clue: 'full of people', direction: 'across', num: 10 },
      { en: 'souvenir', tr: 'hatıra eşyası', clue: 'you buy this to remember a trip', direction: 'down', num: 1 },
      { en: 'culture', tr: 'kültür', clue: 'the food, music and traditions of a country', direction: 'down', num: 2 },
      { en: 'historic', tr: 'tarihî', clue: 'important in the past, like an old castle', direction: 'down', num: 3 },
      { en: 'fascinating', tr: 'büyüleyici', clue: 'extremely interesting', direction: 'down', num: 4 },
      { en: 'resort', tr: 'tatil yeri', clue: 'people go to this place for a holiday', direction: 'down', num: 6 },
      { en: 'guide', tr: 'rehber', clue: 'this person shows tourists around', direction: 'down', num: 8 },
    ],
    phrases: [
      { en: 'Have you ever been to Mardin?', tr: "Hiç Mardin'e gittin mi?" },
      { en: "I've never been abroad.", tr: 'Hiç yurt dışına çıkmadım.' },
      { en: 'I prefer the seaside to cities.', tr: 'Deniz kenarını şehirlere tercih ederim.' },
      { en: "It's famous for its food.", tr: 'Yemekleriyle ünlüdür.' },
      { en: "What's the weather like there?", tr: 'Orada hava nasıl?' },
      { en: "It's worth seeing.", tr: 'Görmeye değer.' },
    ],
    storyTitle: 'Three Postcards',
    storyParagraphs: [
      'From Nevşehir: Hello, Grandma! We are in Cappadocia. Yesterday we got up at four in the morning and watched the hot-air balloons. There were more than a hundred in the sky! Our hotel room is inside a cave. Dad hit his head twice. Love, Toprak',
      'From Şanlıurfa: Dear Class 8-A, I am standing in Göbeklitepe! It is more than eleven thousand years old. It is older than the pyramids in Egypt! Our guide told us fascinating stories. The food here is wonderful, but very spicy. See you, Azra',
      "From Trabzon: Hi, Ali! It has rained every day, but I don't mind. I love the green mountains and the lake at Uzungöl. I prefer quiet places to crowded beaches. I have bought a small souvenir for you. Yours, Rüzgâr",
    ],
    trueFalse: [
      { statement: "Toprak's hotel room is in a cave.", answer: true },
      { statement: 'Göbeklitepe is younger than the pyramids.', answer: false },
      { statement: 'The weather in Trabzon is sunny.', answer: false },
      { statement: 'Rüzgâr likes crowded beaches.', answer: false },
    ],
    shortQuestions: [
      { question: 'Why did Toprak get up at four?', answer: 'To watch the hot-air balloons.' },
      { question: 'How old is Göbeklitepe?', answer: 'More than eleven thousand years old.' },
      { question: 'Who bought a souvenir?', answer: 'Rüzgâr.' },
    ],
    dialogueTitle: 'At the travel agency',
    wordBank: ['famous', 'rather', 'ancient', 'ever', 'crowded'],
    dialogue: [
      { speaker: 'A', before: 'Good morning. Have you ', blank: 'ever', after: ' been to İzmir?' },
      { speaker: 'B', before: 'No, never. What is it ', blank: 'famous', after: ' for?' },
      { speaker: 'A', before: "Ephesus is near it. It's an ", blank: 'ancient', after: ' city with a huge theatre.' },
      { speaker: 'B', before: 'Sounds good. Is it ', blank: 'crowded', after: ' in summer?' },
      { speaker: 'A', before: "Yes, a lot of tourists visit it. I'd ", blank: 'rather', after: ' go in spring.' },
      { speaker: 'B', before: 'Good idea. Two tickets, please.' },
    ],
    quiz: [
      {
        question: 'A: Have you ever ________ to Paris?\nB: Yes, I went there last summer.',
        options: ['been', 'be', 'went', 'go'],
        correctIndex: 0,
        explanation: 'Present Perfect deneyim sorusunda "Have you ever been to ...?" kalıbı kullanılır.',
      },
      {
        question: 'I prefer historic places ________ beaches.',
        options: ['of', 'from', 'to', 'than'],
        correctIndex: 2,
        explanation: '"prefer ... to ..." kalıbı kullanılır.',
      },
      {
        question: 'Mr Su wants to swim, lie on the beach and rest. He should go to a ________.',
        options: ['castle', 'museum', 'ski centre', 'seaside resort'],
        correctIndex: 3,
        explanation: 'Yüzmek ve sahilde dinlenmek için deniz kenarı tatil yerine (seaside resort) gitmelidir.',
      },
      {
        question: 'Which question asks about the weather?',
        options: ['Where is it?', "What's the weather like there?", 'What is it famous for?', 'How far is it?'],
        correctIndex: 1,
        explanation: 'Hava durumunu sormak için "What\'s the weather like there?" kullanılır.',
      },
      {
        question: 'Istanbul is ________ than Bayburt.',
        options: ['as crowded', 'the most crowded', 'more crowded', 'crowded'],
        correctIndex: 2,
        explanation: 'İki şehir "than" ile karşılaştırıldığı için "more crowded" doğrudur.',
      },
      {
        context: '"The palace opens at 9 a.m. and closes at 5 p.m. It is closed on Mondays."',
        question: 'When can you visit it?',
        options: ['Monday at 10 a.m.', 'Tuesday at 8 a.m.', 'Sunday at 6 p.m.', 'Friday at 3 p.m.'],
        correctIndex: 3,
        explanation: 'Pazartesi kapalı; diğer günlerde 09:00–17:00 arası açık olduğu için cuma 15:00 uygundur.',
      },
    ],
    canDo: [
      'I can describe a holiday place.',
      'I can use "Have you ever...?".',
      'I can write a short brochure.',
    ],
  },
  {
    id: 8,
    title: 'Chores',
    trTitle: 'Ev İşleri',
    accent: '#8C6F17',
    bgSoft: '#F9F6EA',
    pdfPage: 32,
    wordSearchTitle: 'Word Clue Finder',
    words: [
      { en: 'rubbish', tr: 'çöp', clue: 'you take this out in a bag' },
      { en: 'share', tr: 'paylaşmak', clue: 'to do something together, half and half' },
      { en: 'tidy', tr: 'derli toplu', clue: 'not messy; everything is in its place' },
      { en: 'messy', tr: 'dağınık', clue: 'the opposite of tidy' },
      { en: 'vacuum', tr: 'yerleri süpürmek', clue: 'to clean the carpet with a noisy machine' },
      { en: 'load', tr: 'doldurmak', clue: 'to put plates into the dishwasher' },
      { en: 'laundry', tr: 'çamaşır', clue: 'dirty clothes that you wash' },
      { en: 'dust', tr: 'toz almak', clue: 'to clean the shelves with a cloth' },
      { en: 'iron', tr: 'ütülemek', clue: 'to make clothes flat with something hot' },
      { en: 'duty', tr: 'görev', clue: 'something you have to do' },
    ],
    phrases: [
      { en: 'I have to make my bed.', tr: 'Yatağımı toplamak zorundayım.' },
      { en: "It's my duty to feed the cat.", tr: 'Kediyi beslemek benim görevim.' },
      { en: 'I hate doing the ironing.', tr: 'Ütü yapmaktan nefret ederim.' },
      { en: 'Who takes out the rubbish?', tr: 'Çöpü kim çıkarır?' },
      { en: 'You must tidy your room.', tr: 'Odanı toplamalısın.' },
      { en: "I don't mind cooking.", tr: 'Yemek yapmak bana dert değil.' },
    ],
    storyTitle: 'The Robot in the House',
    storyParagraphs: [
      'The Kılıç family bought a cleaning robot and called it Pırıl. "Now we don\'t have to do any chores!" said the children happily.',
      'On the first day, Pırıl vacuumed the carpets. It was terrific. On the second day, it vacuumed a sock, two coins and a piece of homework. On the third day, it chased the cat around the house for an hour.',
      'On Sunday, the robot stopped. Its battery was dead, and nobody remembered to charge it. The house was messy again. There were dirty dishes in the sink and clothes everywhere.',
      '"A robot can help us," said Mum, "but this is our home. We must share the work." They made a list. Now Dad does the laundry, Mum cooks, Kaya loads the dishwasher and Su takes out the rubbish. And Pırıl? Pırıl vacuums. The cat still hates it.',
    ],
    trueFalse: [
      { statement: "The robot's name is Pırıl.", answer: true },
      { statement: 'The robot vacuumed some homework.', answer: true },
      { statement: 'The robot stopped on the first day.', answer: false },
      { statement: 'Mum takes out the rubbish now.', answer: false },
    ],
    shortQuestions: [
      { question: 'Why did the robot stop?', answer: 'Because its battery was dead.' },
      { question: 'Who loads the dishwasher?', answer: 'Kaya.' },
      { question: 'What does the cat think of the robot?', answer: 'It hates it.' },
    ],
    dialogueTitle: 'Sharing the housework',
    wordBank: ['chores', 'have', 'messy', 'should', 'take'],
    dialogue: [
      { speaker: 'A', before: 'Your room is really ', blank: 'messy', after: '! What happened?' },
      { speaker: 'B', before: 'I know. I ', blank: 'have', after: ' to tidy it before Mum comes home.' },
      { speaker: 'A', before: 'I can help you. What ', blank: 'should', after: ' I do first?' },
      { speaker: 'B', before: 'Could you ', blank: 'take', after: " out the rubbish? I'll make the bed." },
      { speaker: 'A', before: 'Sure. Do you do a lot of ', blank: 'chores', after: ' at home?' },
      { speaker: 'B', before: "Yes, but I don't mind. We share everything." },
    ],
    quiz: [
      {
        question: 'The carpet is dirty. You have to ________ it.',
        options: ['vacuum', 'iron', 'load', 'set'],
        correctIndex: 0,
        explanation: 'Kirli halıyı süpürmek için "vacuum" kullanılır.',
      },
      {
        question: "Ela ________ to do the washing-up because it's her turn.",
        options: ['should', 'has', 'have', 'must'],
        correctIndex: 1,
        explanation: 'Özne Ela (tekil) olduğu için "has to" kullanılır.',
      },
      {
        question: 'Which one do you do BEFORE dinner?',
        options: ['load the dishwasher', 'clear the table', 'set the table', 'wash the dirty plates'],
        correctIndex: 2,
        explanation: 'Yemekten önce masa kurulur (set the table).',
      },
      {
        question: 'Doctors ________ wash their hands before an operation.',
        options: ["aren't", "mustn't", "don't", 'must'],
        correctIndex: 3,
        explanation: 'Ameliyattan önce el yıkamak zorunluluktur (must).',
      },
      {
        question: 'Chore chart: Mon – Ali: dishes, Ece: laundry. Tue – Ali: rubbish, Ece: dishes. What does Ece do on Tuesday?',
        options: ['the dishes', 'nothing', 'the rubbish', 'the laundry'],
        correctIndex: 0,
        explanation: 'Çizelgeye göre Ece salı günü bulaşıkları (the dishes) yıkar.',
      },
      {
        question: "A: Do you like doing the ironing?\nB: ________. It's so boring.",
        options: ['Yes, I love it', 'No, I hate it', "I don't mind it", "It's my favourite"],
        correctIndex: 1,
        explanation: '"It\'s so boring." (Çok sıkıcı.) dediği için ütü yapmaktan nefret ettiğini söylüyor.',
      },
    ],
    canDo: [
      'I can talk about chores at home.',
      'I can use "have to" and "must".',
      'I can read a weekly schedule.',
    ],
  },
  {
    id: 9,
    title: 'Science',
    trTitle: 'Bilim',
    accent: '#1E737D',
    bgSoft: '#ECF6F7',
    pdfPage: 36,
    wordSearchTitle: 'Crossword Clue Decoder',
    words: [
      { en: 'discover', tr: 'keşfetmek', clue: 'to find something that nobody knew before', direction: 'across', num: 4 },
      { en: 'invent', tr: 'icat etmek', clue: 'to make something completely new', direction: 'across', num: 6 },
      { en: 'experiment', tr: 'deney', clue: 'a test to see if an idea is true', direction: 'across', num: 7 },
      { en: 'laboratory', tr: 'laboratuvar', clue: 'a room with test tubes and microscopes', direction: 'across', num: 9 },
      { en: 'cure', tr: 'tedavi', clue: 'something that makes ill people well', direction: 'across', num: 10 },
      { en: 'gravity', tr: 'yer çekimi', clue: 'it pulls everything down to the ground', direction: 'down', num: 1 },
      { en: 'vaccine', tr: 'aşı', clue: 'it protects people from an illness', direction: 'down', num: 2 },
      { en: 'scientist', tr: 'bilim insanı', clue: 'a person who works in a laboratory', direction: 'down', num: 3 },
      { en: 'result', tr: 'sonuç', clue: 'what you get at the end of a test', direction: 'down', num: 5 },
      { en: 'prove', tr: 'kanıtlamak', clue: 'to show that something is true', direction: 'down', num: 8 },
    ],
    phrases: [
      { en: 'What are you doing now?', tr: 'Şu anda ne yapıyorsun?' },
      { en: "I'm doing an experiment.", tr: 'Bir deney yapıyorum.' },
      { en: 'She invented a machine.', tr: 'Bir makine icat etti.' },
      { en: 'Who discovered it?', tr: 'Onu kim keşfetti?' },
      { en: "Don't touch the test tube!", tr: 'Deney tüpüne dokunma!' },
      { en: 'It changed our lives.', tr: 'Hayatımızı değiştirdi.' },
    ],
    storyTitle: 'The Scientist from Savur',
    storyParagraphs: [
      "Aziz Sancar was born in 1946 in Savur, a small town in Mardin. He had seven brothers and sisters. His parents couldn't read or write, but they wanted all their children to go to school.",
      'When he was young, Aziz loved football and he was a good goalkeeper. However, he chose science. He studied medicine in Istanbul and worked as a doctor near his hometown. Later, he went to the USA to study biochemistry.',
      'He worked very hard in his laboratory for many years. He studied how our cells repair their damaged DNA. His discoveries help other scientists understand cancer better.',
      'In 2015, he won the Nobel Prize in Chemistry with two other scientists. Later, he gave his Nobel medal to Anıtkabir in Ankara.',
    ],
    trueFalse: [
      { statement: 'Aziz Sancar was born in Ankara.', answer: false },
      { statement: 'His parents could read and write.', answer: false },
      { statement: 'He was a good goalkeeper.', answer: true },
      { statement: 'He won the Nobel Prize alone.', answer: false },
    ],
    shortQuestions: [
      { question: 'What did he study in Istanbul?', answer: 'Medicine.' },
      { question: 'What did he discover?', answer: 'How our cells repair damaged DNA.' },
      { question: 'Where is his Nobel medal?', answer: 'At Anıtkabir in Ankara.' },
    ],
    dialogueTitle: 'In the science lab',
    wordBank: ['put', 'experiment', 'discover', 'doing', 'touch'],
    dialogue: [
      { speaker: 'A', before: 'What are you ', blank: 'doing', after: ' now?' },
      { speaker: 'B', before: "I'm doing an ", blank: 'experiment', after: ' with water and oil.' },
      { speaker: 'A', before: 'Interesting! What did you ', blank: 'discover', after: '?' },
      { speaker: 'B', before: "That they don't mix. Oil stays on top because it is lighter." },
      { speaker: 'A', before: 'Can I ', blank: 'touch', after: ' the bottle?' },
      { speaker: 'B', before: 'Yes, but be careful. And ', blank: 'put', after: ' on your lab coat first!' },
    ],
    quiz: [
      {
        question: 'Look! The scientist ________ the results at the moment.',
        options: ['is writing', 'write', 'wrote', 'writes'],
        correctIndex: 0,
        explanation: '"Look!" ve "at the moment" şimdiki zamanı (Present Continuous) gösterir.',
      },
      {
        question: 'Alexander Graham Bell ________ the telephone in 1876.',
        options: ['is inventing', 'invent', 'invents', 'invented'],
        correctIndex: 3,
        explanation: '1876 geçmişte olduğu için fiilin 2. hâli (invented) kullanılır.',
      },
      {
        question: 'Newton is famous for his work on ________.',
        options: ['vaccines', 'gravity', 'the Internet', 'painting'],
        correctIndex: 1,
        explanation: 'Isaac Newton yer çekimi (gravity) konusundaki çalışmalarıyla ünlüdür.',
      },
      {
        question: 'A: Who ________ radium?\nB: Marie Curie and her husband, Pierre.',
        options: ['discovering', 'is discovering', 'discovered', 'discovers'],
        correctIndex: 2,
        explanation: 'Radyumun keşfi geçmişte gerçekleştiği için "discovered" kullanılır.',
      },
      {
        question: 'What should you do in a laboratory?',
        options: ['Wear a lab coat.', 'Run around.', 'Eat your lunch.', 'Taste the liquids.'],
        correctIndex: 0,
        explanation: 'Laboratuvarda önlük (lab coat) giymeliyiz.',
      },
      {
        question: '"It protects people from diseases. Doctors give it with a needle." What is it?',
        options: ['a telescope', 'a vaccine', 'a cell', 'a battery'],
        correctIndex: 1,
        explanation: 'Hastalıklardan koruyan ve iğneyle yapılan şey aşıdır (a vaccine).',
      },
    ],
    canDo: [
      'I can talk about inventions and discoveries.',
      'I can say what is happening now.',
      'I can follow an experiment.',
    ],
  },
  {
    id: 10,
    title: 'Natural Forces',
    trTitle: 'Doğal Kuvvetler',
    accent: '#9D2433',
    bgSoft: '#FCEEF0',
    pdfPage: 40,
    wordSearchTitle: 'Word Clue Finder',
    words: [
      { en: 'flood', tr: 'sel', clue: 'too much water covers the streets' },
      { en: 'survive', tr: 'hayatta kalmak', clue: 'to stay alive' },
      { en: 'volcano', tr: 'yanardağ', clue: 'a mountain with hot lava' },
      { en: 'earthquake', tr: 'deprem', clue: 'the ground shakes strongly' },
      { en: 'landslide', tr: 'toprak kayması', clue: 'earth and rocks fall down a hill' },
      { en: 'shelter', tr: 'sığınak, barınak', clue: 'a safe place in bad weather' },
      { en: 'tornado', tr: 'hortum', clue: 'a strong wind that turns round and round' },
      { en: 'rescue', tr: 'kurtarmak', clue: 'to save somebody from danger' },
      { en: 'drought', tr: 'kuraklık', clue: 'there is no rain for a long time' },
      { en: 'avalanche', tr: 'çığ', clue: 'a lot of snow falls down a mountain' },
    ],
    phrases: [
      { en: 'What will happen in the future?', tr: 'Gelecekte ne olacak?' },
      { en: 'I think it will rain more.', tr: 'Bence daha çok yağmur yağacak.' },
      { en: 'Stay away from the windows.', tr: 'Pencerelerden uzak dur.' },
      { en: 'We should save water.', tr: 'Su tasarrufu yapmalıyız.' },
      { en: 'Prepare an emergency kit.', tr: 'Acil durum çantası hazırla.' },
      { en: 'Follow the instructions.', tr: 'Talimatlara uy.' },
    ],
    storyTitle: 'Ready in Ten Seconds',
    storyParagraphs: [
      'At Çınar Secondary School, students practise for earthquakes twice a year. This time, the headteacher asked Class 8-B to make a plan and teach it to the younger students.',
      "Umut's group made a poster with three words: DROP, COVER, HOLD ON. Ela's group prepared an emergency kit. They put water, a torch, a radio, batteries, a whistle and a first-aid box in it. Cenk's group drew a map of the school and marked a safe meeting place in the garden.",
      'When the alarm rang, everybody got under their desks in ten seconds. Nobody pushed and nobody shouted. After the alarm stopped, they walked to the garden calmly.',
      '"We can\'t stop natural disasters," said Umut at the end, "but we can be ready. If we prepare today, we will be safer tomorrow."',
    ],
    trueFalse: [
      { statement: 'The students practise every month.', answer: false },
      { statement: 'There was a whistle in the kit.', answer: true },
      { statement: 'The meeting place is in the garden.', answer: true },
      { statement: 'The students ran and shouted.', answer: false },
    ],
    shortQuestions: [
      { question: 'What are the three words on the poster?', answer: 'Drop, cover, hold on.' },
      { question: "What did Cenk's group draw?", answer: 'A map of the school.' },
      { question: 'Where did the students go when the alarm rang?', answer: 'Under their desks.' },
    ],
    dialogueTitle: 'Talking about the future',
    wordBank: ['saved', 'will', 'should', 'emergency', 'news'],
    dialogue: [
      { speaker: 'A', before: 'Did you watch the ', blank: 'news', after: '? There was a big flood in the north.' },
      { speaker: 'B', before: 'Yes. The rescue teams ', blank: 'saved', after: ' a lot of people.' },
      { speaker: 'A', before: 'I think there ', blank: 'will', after: ' be more floods in the future.' },
      { speaker: 'B', before: "You're right. We ", blank: 'should', after: ' plant more trees and protect nature.' },
      { speaker: 'A', before: 'And we must be ready. Do you have an ', blank: 'emergency', after: ' kit at home?' },
    ],
    quiz: [
      {
        question: "It hasn't rained for eight months. The lakes are dry. This is a ________.",
        options: ['tsunami', 'drought', 'flood', 'tornado'],
        correctIndex: 1,
        explanation: 'Uzun süre yağmur yağmaması ve göllerin kuruması kuraklıktır (drought).',
      },
      {
        question: "If we don't protect nature, there ________ more disasters.",
        options: ['will be', 'is being', 'was', 'were'],
        correctIndex: 0,
        explanation: 'If Clause Type 1 cümlesinde sonuç kısmında "will + V1" kullanılır.',
      },
      {
        question: 'What should you do during an earthquake?',
        options: ['Stand near the window.', 'Run down the stairs.', 'Use the lift.', 'Drop, cover and hold on.'],
        correctIndex: 3,
        explanation: 'Deprem sırasında "Çök, Kapan, Tutun" (Drop, cover and hold on) yapılır.',
      },
      {
        question: 'Heavy snow suddenly came down the mountain and covered the road. It was ________.',
        options: ['a volcano', 'a drought', 'an avalanche', 'a flood'],
        correctIndex: 2,
        explanation: 'Dağdan yuvarlanan büyük kar kütlesi çığdır (an avalanche).',
      },
      {
        question: 'Which one do you NOT need in an emergency kit?',
        options: ['a hair dryer', 'a torch', 'a first-aid box', 'water'],
        correctIndex: 0,
        explanation: 'Acil durum çantasında saç kurutma makinesine (a hair dryer) ihtiyaç yoktur.',
      },
      {
        question: 'A: What do you think will happen to the Earth in 50 years?\nB: I think it ________.',
        options: ['is raining now', 'got colder last year', 'was very green', 'will get hotter'],
        correctIndex: 3,
        explanation: 'Gelecek tahmini sorulduğu için "will get hotter" kullanılır.',
      },
    ],
    canDo: [
      'I can name natural disasters.',
      'I can say what to do in an emergency.',
      'I can make predictions with "will".',
    ],
  },
];

// Speak Up! Board Game (PDF p. 44)
export interface SpeakUpSquare {
  id: number;
  label: string;
  text: string;
  special?: 'start' | 'finish' | 'ahead2' | 'miss' | 'back2' | 'again' | 'swap' | 'back4' | 'ahead1';
  tone: string;
}

export const SPEAK_UP_SQUARES: SpeakUpSquare[] = [
  { id: 0, label: 'START', text: 'Başlangıç', special: 'start', tone: '#0F2D59' },
  { id: 1, label: '1', text: 'Invite a friend to your birthday party.', tone: '#FDE8E0' },
  { id: 2, label: '2', text: 'Say three words about your best friend.', tone: '#EFE8F7' },
  { id: 3, label: '3', text: 'Go ahead 2 squares.', special: 'ahead2', tone: '#DDF1FB' },
  { id: 4, label: '4', text: "What music can't you stand?", tone: '#FDF5D8' },
  { id: 5, label: '5', text: 'How often do you do sport?', tone: '#E2F3E7' },
  { id: 6, label: '6', text: 'Say three cooking verbs.', tone: '#FDE8E0' },
  { id: 7, label: '7', text: 'Tell us how to make tea.', tone: '#EFE8F7' },
  { id: 8, label: '8', text: 'Miss a turn.', special: 'miss', tone: '#DDF1FB' },
  { id: 9, label: '9', text: 'Answer the phone in English!', tone: '#E2F3E7' },
  { id: 10, label: '10', text: 'Leave a message for a friend.', tone: '#FDE8E0' },
  { id: 11, label: '11', text: 'Spell PASSWORD.', tone: '#EFE8F7' },
  { id: 12, label: '12', text: 'Give one rule for safe Internet use.', tone: '#FDF5D8' },
  { id: 13, label: '13', text: 'Go back 2 squares.', special: 'back2', tone: '#DDF1FB' },
  { id: 14, label: '14', text: 'Kayaking or caving? Say why.', tone: '#FDE8E0' },
  { id: 15, label: '15', text: 'Name three extreme sports.', tone: '#EFE8F7' },
  { id: 16, label: '16', text: 'Compare rafting and chess.', tone: '#FDF5D8' },
  { id: 17, label: '17', text: 'Have you ever slept in a tent?', tone: '#E2F3E7' },
  { id: 18, label: '18', text: 'Toss the coin again!', special: 'again', tone: '#DDF1FB' },
  { id: 19, label: '19', text: 'Describe your city in two sentences.', tone: '#EFE8F7' },
  { id: 20, label: '20', text: 'What is Cappadocia famous for?', tone: '#FDF5D8' },
  { id: 21, label: '21', text: 'Name three chores.', tone: '#E2F3E7' },
  { id: 22, label: '22', text: 'What do you have to do at home?', tone: '#FDE8E0' },
  { id: 23, label: '23', text: 'Change places with a friend.', special: 'swap', tone: '#DDF1FB' },
  { id: 24, label: '24', text: 'Say something you must do at school.', tone: '#EFE8F7' },
  { id: 25, label: '25', text: 'Who invented the telephone?', tone: '#E2F3E7' },
  { id: 26, label: '26', text: 'What are you doing now?', tone: '#FDE8E0' },
  { id: 27, label: '27', text: 'Name three things in a lab.', tone: '#EFE8F7' },
  { id: 28, label: '28', text: 'Go back 4 squares.', special: 'back4', tone: '#DDF1FB' },
  { id: 29, label: '29', text: 'Name three natural disasters.', tone: '#E2F3E7' },
  { id: 30, label: '30', text: 'What should you do in an earthquake?', tone: '#EFE8F7' },
  { id: 31, label: '31', text: 'How will the world be in 2050?', tone: '#FDF5D8' },
  { id: 32, label: '32', text: 'Go ahead 1 square.', special: 'ahead1', tone: '#DDF1FB' },
  { id: 33, label: '33', text: 'Say three things about yourself.', tone: '#E2F3E7' },
  { id: 34, label: 'FINISH', text: 'Bitiş!', special: 'finish', tone: '#0F2D59' },
];

// Don't Say It! Taboo Cards (PDF p. 45)
export interface TabooCard {
  word: string;
  forbidden: [string, string, string];
  unit: number;
}

export const DONT_SAY_IT_CARDS: TabooCard[] = [
  { word: 'INVITATION', forbidden: ['party', 'card', 'come'], unit: 1 },
  { word: 'SECRET', forbidden: ['tell', 'friend', 'know'], unit: 1 },
  { word: 'CONCERT', forbidden: ['music', 'singer', 'listen'], unit: 2 },
  { word: 'RECIPE', forbidden: ['cook', 'food', 'ingredients'], unit: 3 },
  { word: 'OVEN', forbidden: ['hot', 'bake', 'kitchen'], unit: 3 },
  { word: 'MESSAGE', forbidden: ['phone', 'write', 'send'], unit: 4 },
  { word: 'PASSWORD', forbidden: ['secret', 'computer', 'account'], unit: 5 },
  { word: 'INTERNET', forbidden: ['online', 'computer', 'websites'], unit: 5 },
  { word: 'PARACHUTE', forbidden: ['plane', 'jump', 'sky'], unit: 6 },
  { word: 'HELMET', forbidden: ['head', 'bike', 'wear'], unit: 6 },
  { word: 'SOUVENIR', forbidden: ['buy', 'tourist', 'remember'], unit: 7 },
  { word: 'PALACE', forbidden: ['king', 'big', 'sultan'], unit: 7 },
  { word: 'LAUNDRY', forbidden: ['clothes', 'wash', 'dirty'], unit: 8 },
  { word: 'SCIENTIST', forbidden: ['laboratory', 'experiment', 'Einstein'], unit: 9 },
  { word: 'EARTHQUAKE', forbidden: ['ground', 'shake', 'disaster'], unit: 10 },
  { word: 'VOLCANO', forbidden: ['mountain', 'lava', 'hot'], unit: 10 },
];

// LGS Practice Exam 1 (PDF p. 47–48, Units 1–5) — Key: 1B 2D 3B 4C 5A 6C 7B 8A 9C 10B
export const LGS_PRACTICE_EXAM_1: StepUpMCQ[] = [
  {
    context: 'Mina: Hi, Sude! I\'m having a picnic at Lake Park on Sunday. Would you like to join us?\nSude: ________',
    question: 'Sude wants to refuse the invitation. What does she say?',
    options: [
      'That sounds great! See you there.',
      "Thanks, but I'll visit my grandparents that day.",
      'Sure. Shall I bring a ball?',
      "Yes, I'd love to. What time is it?",
    ],
    correctIndex: 1,
    explanation: 'Daveti kibarca reddedip mazeret bildiren tek seçenek B şıkkıdır.',
  },
  {
    context: 'Dear Kerem,\nCome to my graduation party on 14 June. It starts at 7 p.m. We are going to dance and eat pizza in our garden. Please wear something white!\nDefne',
    question: 'Which question does NOT have an answer in the invitation?',
    options: [
      'Where is the party?',
      'What time does it start?',
      'What will they do?',
      'When does it finish?',
    ],
    correctIndex: 3,
    explanation: 'Yer (in our garden), başlangıç saati (7 p.m.) ve etkinlikler (dance and eat pizza) var; bitiş saati yok.',
  },
  {
    table: {
      headers: ['Name', 'read', 'do sport', 'go to a concert'],
      rows: [
        ['Ela', 'every day', 'seldom', 'never'],
        ['Mert', 'once a week', 'every day', 'once a month'],
        ['İpek', 'never', 'twice a week', 'once a year'],
      ],
    },
    question: 'Which sentence is TRUE?',
    options: [
      'Ela does sport every day.',
      'Mert goes to concerts more often than İpek.',
      'İpek reads once a week.',
      'Mert never reads.',
    ],
    correctIndex: 1,
    explanation: 'Mert ayda bir (once a month), İpek yılda bir (once a year) konsere gider.',
  },
  {
    context: '"I like casual clothes. I can\'t stand loud music, but I\'m fond of classical music. I prefer reading to going out with friends."',
    question: 'Which activity is the best for this teenager?',
    options: [
      'A rock festival',
      'A dance party',
      'A quiet evening with a good book',
      'A football match with friends',
    ],
    correctIndex: 2,
    explanation: 'Gürültülü müzikten hoşlanmıyor ve kitap okumayı dışarı çıkmaya tercih ediyor.',
  },
  {
    context: 'Lemonade\n1. Wash and cut four lemons.\n2. ________\n3. Add a litre of cold water and half a glass of sugar.\n4. Stir it and serve it with ice.',
    question: 'Which step is missing?',
    options: [
      'Squeeze the lemons into a jug.',
      'Bake it for twenty minutes.',
      'Fry the lemons in oil.',
      'Peel the potatoes.',
    ],
    correctIndex: 0,
    explanation: 'Limonları yıkayıp kestikten sonra sürahiye sıkarsın (squeeze).',
  },
  {
    table: {
      headers: ['Dish', 'eggs', 'milk', 'flour', 'cheese'],
      rows: [
        ['Pancakes', '✓', '✓', '✓', '—'],
        ['Omelette', '✓', '—', '—', '✓'],
        ['White sauce', '—', '✓', '✓', '—'],
      ],
    },
    question: 'Barış has got only eggs and cheese. What can he cook?',
    options: ['Pancakes', 'White sauce', 'An omelette', 'All of them'],
    correctIndex: 2,
    explanation: 'Yalnızca yumurta ve peynirle omlet (omelette) yapabilir.',
  },
  {
    context: 'Secretary: City Library. How can I help you?\nAlp: May I speak to Ms Güneş?\nSecretary: ________\nAlp: OK. I\'ll call back later, then.',
    question: 'Which one completes the phone call?',
    options: [
      "Hold on. I'll put you through.",
      "I'm afraid she isn't available at the moment.",
      'Yes, this is Ms Güneş speaking.',
      'Thank you for calling. Goodbye.',
    ],
    correctIndex: 1,
    explanation: 'Alp "Daha sonra tekrar ararım." dediğine göre Ms Güneş müsait değildir.',
  },
  {
    context: "MESSAGE\nFor: Mr Aydın   From: Dentist's office\nYour appointment is not at 3 p.m. today. It is at 5 p.m. Please call 555 0142 if you can't come.",
    question: "Why did the dentist's office call?",
    options: [
      'To give a new time for the appointment',
      'To invite Mr Aydın to a party',
      'To ask for his address',
      'To say that the dentist is ill',
    ],
    correctIndex: 0,
    explanation: 'Randevu saati 15.00 yerine 17.00 olarak güncellendiği için yeni saat bildiriliyor.',
  },
  {
    chart: [
      { label: 'videos', value: 45, color: '#C85A32' },
      { label: 'games', value: 30, color: '#2B629D' },
      { label: 'homework', value: 20, color: '#2F8546' },
      { label: 'shopping', value: 5, color: '#D4A017' },
    ],
    question: 'The chart shows why students go online. Which one is TRUE?',
    options: [
      'Most students shop online.',
      'Games are more popular than videos.',
      'Homework is less popular than games.',
      'Nobody does homework online.',
    ],
    correctIndex: 2,
    explanation: 'Ödev (%20), oyunlardan (%30) daha az popülerdir.',
  },
  {
    context: "Stay Safe Online!\n• Don't tell anybody your password.\n• Don't meet online strangers.\n• Ask your parents before you download anything.",
    question: 'Which student follows the rules?',
    options: [
      'Efe: "My friend knows my password."',
      'Sıla: "I asked my mum and then downloaded the game."',
      'Ali: "I will meet my new online friend tomorrow."',
      'Eda: "I download everything I see."',
    ],
    correctIndex: 1,
    explanation: 'Bir şey indirmeden önce annesine soran Sıla kurallara uymuştur.',
  },
];

// LGS Practice Exam 2 (PDF p. 49–50, Units 6–10) — Key: 1C 2B 3A 4D 5C 6A 7D 8B 9C 10D
export const LGS_PRACTICE_EXAM_2: StepUpMCQ[] = [
  {
    context: 'Ozan is good at swimming. He likes working with a team and enjoys speed. He is afraid of heights and dark places.',
    question: 'Which activity should Ozan try?',
    options: ['Caving', 'Skydiving', 'Rafting', 'Rock climbing'],
    correctIndex: 2,
    explanation: 'Yükseklikten ve karanlık yerlerden korkuyor; yüzme, takım ve hız için rafting idealdir.',
  },
  {
    table: {
      headers: ['Activity', 'price', 'age', 'time'],
      rows: [
        ['Kayaking', '300 TL', '10+', '2 hours'],
        ['Caving', '250 TL', '12+', '3 hours'],
        ['Rafting', '400 TL', '14+', '4 hours'],
      ],
    },
    question: 'Which sentence is TRUE?',
    options: [
      'Kayaking is cheaper than caving.',
      'Rafting is the longest activity.',
      'An 11-year-old can go caving.',
      'Caving is more expensive than rafting.',
    ],
    correctIndex: 1,
    explanation: 'Rafting 4 saat sürdüğü için en uzun etkinliktir (the longest).',
  },
  {
    context: "Agent: What kind of holidays do you prefer?\nTourist: I'd rather see old castles and museums than lie on a beach.",
    question: 'Which place is the best for the tourist?',
    options: ['A historic city', 'A seaside resort', 'A ski centre', 'An aquapark'],
    correctIndex: 0,
    explanation: 'Eski kaleleri ve müzeleri görmek isteyen turist için tarihî bir şehir uygundur.',
  },
  {
    context: 'Safranbolu is a small town in Karabük. It is famous for its old wooden houses and Turkish delight. You can walk in its narrow streets and buy souvenirs at the old market. Spring is the best season to visit.',
    question: 'There is NO information about ________.',
    options: ['the best time to visit', 'its food', 'things to do', 'how to get there'],
    correctIndex: 3,
    explanation: 'En iyi zaman (spring), yiyecek (Turkish delight) ve yapılacaklar var; ulaşım bilgisi (how to get there) yok.',
  },
  {
    table: {
      headers: ['Have you ever...', 'Lale', 'Kaan'],
      rows: [
        ['been to Van?', '✓', '×'],
        ['tried paragliding?', '×', '×'],
        ['stayed in a cave hotel?', '✓', '✓'],
      ],
    },
    question: 'Which sentence is TRUE?',
    options: [
      'Lale has never been to Van.',
      'Kaan has tried paragliding.',
      'They have both stayed in a cave hotel.',
      'Kaan has been to Van.',
    ],
    correctIndex: 2,
    explanation: 'İkisi de mağara otelinde kalmıştır (✓ / ✓).',
  },
  {
    context: "Mum: Eda, have you tidied your room?\nEda: Not yet, Mum. ________\nMum: All right, but don't forget it after dinner.",
    question: 'What does Eda say?',
    options: [
      'I have to finish my homework first.',
      'I love my tidy room.',
      'You must cook dinner.',
      'I tidied it yesterday morning.',
    ],
    correctIndex: 0,
    explanation: 'Henüz toplamadığı için önce ödevini bitirmesi gerektiğini söylüyor.',
  },
  {
    context: 'In our house, everybody helps. My brother sets the table. My sister and I do the washing-up. Dad does the ironing because Mum hates it. She prefers cooking.',
    question: 'Who does the ironing?',
    options: ['The mother', 'The brother', 'The sister', 'The father'],
    correctIndex: 3,
    explanation: 'Metinde "Dad does the ironing" yazdığı için ütüyü baba yapar.',
  },
  {
    table: {
      headers: ['Year', 'Event'],
      rows: [
        ['1796', 'Edward Jenner – smallpox vaccine'],
        ['1876', 'Alexander Graham Bell – telephone'],
        ['1928', 'Alexander Fleming – penicillin'],
      ],
    },
    question: 'Which sentence is TRUE?',
    options: [
      'Bell invented the telephone in 1796.',
      'Fleming discovered penicillin after the invention of the telephone.',
      'Jenner discovered penicillin.',
      'Fleming invented the telephone.',
    ],
    correctIndex: 1,
    explanation: 'Telefon 1876’da icat edildi, penisilin 1928’de keşfedildi; yani telefonun icadından sonradır.',
  },
  {
    context: "LAB RULES\n• Wear gloves and goggles.\n• Don't eat or drink.\n• Wash your hands after the experiment.",
    question: 'Who does NOT follow the rules?',
    options: [
      'Naz is wearing goggles.',
      'Umut is washing his hands after his experiment.',
      'Rana is drinking juice near the test tubes.',
      'Emir is wearing gloves.',
    ],
    correctIndex: 2,
    explanation: 'Deney tüplerinin yanında meyve suyu içmek kurala aykırıdır.',
  },
  {
    context: "Reporter: What will happen if we don't protect our forests?\nScientist: ________ When there are no trees, the soil moves down the hills after heavy rain.",
    question: 'Which one completes the interview?',
    options: [
      'We planted a lot of trees last year.',
      'The volcano is sleeping now.',
      'I have never seen a tsunami.',
      'There will be more landslides.',
    ],
    correctIndex: 3,
    explanation: 'Ağaç olmayınca toprağın yamaçtan kayması toprak kayması (landslide) demektir.',
  },
];

// Unit-specific signature activity data (verified verbatim from PDF answer key)
export const UNIT_2_MUSIC_CHART = [
  { label: 'pop', value: 14, color: '#C85A32' },
  { label: 'rap', value: 10, color: '#D4A017' },
  { label: 'rock', value: 8, color: '#2B629D' },
  { label: 'classical', value: 5, color: '#6E5299' },
  { label: 'jazz', value: 3, color: '#2F8546' },
];

export const UNIT_2_CHART_SENTENCES = [
  { before: '', answer: 'Pop', after: ' is the most popular kind of music.' },
  { before: '', answer: 'Eight', after: ' students prefer rock.' },
  { before: 'Rap is more popular than ', answer: 'rock', after: ', classical and jazz.' },
  { before: 'Only ', answer: 'three', after: ' students prefer jazz.' },
  { before: '', answer: 'Nine', after: ' more students prefer pop than classical.' },
];

export const UNIT_3_MENEMEN_STEPS = [
  { text: 'Next, break three eggs into the pan and stir slowly.', correctOrder: 4 },
  { text: 'First, chop two peppers and three tomatoes.', correctOrder: 1 },
  { text: 'Finally, take the pan off the heat and serve it with bread.', correctOrder: 5 },
  { text: 'After that, add the tomatoes and cook for ten minutes.', correctOrder: 3 },
  { text: 'Then, heat some oil in a pan and fry the peppers.', correctOrder: 2 },
];

export const UNIT_4_PHONE_ORDER = [
  { text: 'At half past four. Thank you. Goodbye!', correctOrder: 6 },
  { text: "I'm sorry, he's with a patient now. Can I take a message?", correctOrder: 3 },
  { text: "Yes, please. Could you tell him that I'll be late today?", correctOrder: 4 },
  { text: 'Of course. What time will you be here?', correctOrder: 5 },
  { text: "Good afternoon, Dr Soylu's office.", correctOrder: 1 },
  { text: 'Hello, this is Irmak. May I speak to Dr Soylu, please?', correctOrder: 2 },
];

export const UNIT_4_SECRET_CIPHER = [
  { code: '222', letter: 'C' },
  { code: '2', letter: 'A' },
  { code: '555', letter: 'L' },
  { code: '555', letter: 'L' },
  { code: '6', letter: 'M' },
  { code: '33', letter: 'E' },
  { code: '2', letter: 'A' },
  { code: '333', letter: 'F' },
  { code: '8', letter: 'T' },
  { code: '33', letter: 'E' },
  { code: '777', letter: 'R' },
  { code: '7777', letter: 'S' },
  { code: '222', letter: 'C' },
  { code: '44', letter: 'H' },
  { code: '666', letter: 'O' },
  { code: '666', letter: 'O' },
  { code: '555', letter: 'L' },
];

export const UNIT_5_SAFETY = [
  { text: 'You use the same password for every account.', answer: 'R' as const },
  { text: 'You log out after you use a computer at the library.', answer: 'S' as const },
  { text: 'You open an attachment from a stranger.', answer: 'R' as const },
  { text: 'You ask your parents before you download a program.', answer: 'S' as const },
  { text: 'You write your home address in a comment.', answer: 'R' as const },
  { text: 'You tell an adult when a message makes you uncomfortable.', answer: 'S' as const },
];

export const UNIT_6_WHO_DOES_WHAT = [
  { person: 'Ada', clue: "Ada doesn't like water, so she doesn't choose a river or sea sport.", answer: 'climbing' },
  { person: 'Bora', clue: 'By elimination (not climbing, not caving, not rafting).', answer: 'kayaking' },
  { person: 'Ceyda', clue: 'Ceyda needs a team, a big rubber boat and a fast river.', answer: 'rafting' },
  { person: 'Doruk', clue: 'Doruk loves dark places under the ground.', answer: 'caving' },
];

export const UNIT_7_LANDMARKS = [
  { id: 1, name: 'Colosseum', letter: 'd', city: 'Rome, Italy' },
  { id: 2, name: 'Big Ben', letter: 'c', city: 'London, England' },
  { id: 3, name: 'Eiffel Tower', letter: 'a', city: 'Paris, France' },
  { id: 4, name: 'Topkapı Palace', letter: 'f', city: 'Istanbul, Türkiye' },
  { id: 5, name: 'the Pyramids of Giza', letter: 'e', city: 'near Cairo, Egypt' },
  { id: 6, name: 'Ephesus', letter: 'b', city: 'İzmir, Türkiye' },
];

export const UNIT_8_SAHIN_TABLE = {
  headers: ['', 'Monday', 'Wednesday', 'Saturday'],
  rows: [
    ['Mum', 'cook dinner', 'do the ironing', 'wash the car'],
    ['Dad', 'do the laundry', 'cook dinner', 'vacuum the carpets'],
    ['Melis', 'load the dishwasher', 'dust the shelves', 'water the plants'],
    ['Tolga', 'take out the rubbish', 'load the dishwasher', 'tidy the garage'],
  ],
  sentences: [
    { before: '', answer: 'Dad', after: ' cooks dinner on Wednesday.' },
    { before: 'Melis has to ', answer: 'water the plants', after: ' on Saturday.' },
    { before: 'Tolga takes out the rubbish on ', answer: 'Monday', after: '.' },
    { before: 'Mum does the ', answer: 'ironing', after: ' on Wednesday.' },
    { before: '', answer: 'Melis', after: ' and Tolga load the dishwasher during the week.' },
  ],
};

export const UNIT_8_HOME_OR_SCHOOL = [
  { text: 'make your bed', target: 'home' as const },
  { text: 'put up your hand', target: 'school' as const },
  { text: 'set the table', target: 'home' as const },
  { text: 'listen to the teacher', target: 'school' as const },
  { text: 'feed the cat', target: 'home' as const },
  { text: 'arrive on time for lessons', target: 'school' as const },
];

export const UNIT_9_SCIENTISTS = [
  { id: 1, name: 'Marie Curie', letter: 'd', deed: 'discovered radium with her husband.' },
  { id: 2, name: 'Alexander Fleming', letter: 'b', deed: 'discovered penicillin.' },
  { id: 3, name: 'Thomas Edison', letter: 'e', deed: 'invented the phonograph.' },
  { id: 4, name: 'Isaac Newton', letter: 'a', deed: 'explained gravity.' },
  { id: 5, name: 'Aziz Sancar', letter: 'c', deed: 'studied how cells repair DNA.' },
];

export const UNIT_9_VERBS = [
  { prompt: 'Look! The raisins ________ (dance) now.', answer: 'are dancing' },
  { prompt: 'Fleming ________ (discover) penicillin in 1928.', answer: 'discovered' },
  { prompt: 'Be quiet! They ________ (do) an experiment.', answer: 'are doing' },
  { prompt: 'Marie Curie ________ (win) two Nobel Prizes.', answer: 'won' },
];

export const UNIT_10_QUAKE_ORDER = [
  { text: 'Hold on to the table until the shaking stops.', correctOrder: 3 },
  { text: 'Leave the building calmly. Use the stairs, not the lift.', correctOrder: 4 },
  { text: 'Drop to your knees when the ground shakes.', correctOrder: 1 },
  { text: 'Go to the safe meeting place and wait for help.', correctOrder: 5 },
  { text: 'Cover your head and get under a strong table.', correctOrder: 2 },
];

export const UNIT_10_KIT_ITEMS = [
  { id: 'water', label: 'water', tr: 'Su', needed: true },
  { id: 'camera', label: 'camera', tr: 'Fotoğraf makinesi', needed: false },
  { id: 'first-aid', label: 'first-aid box', tr: 'İlk yardım çantası', needed: true },
  { id: 'suitcase', label: 'big suitcase', tr: 'Büyük bavul', needed: false },
  { id: 'torch', label: 'torch', tr: 'El feneri', needed: true },
  { id: 'pizza', label: 'pizza', tr: 'Pizza', needed: false },
];

// Persistent Progress (localStorage)
export interface StepUpGoals {
  name: string;
  goal: string;
  minutes: string;
  favWay: string;
  media: string;
}

export interface StepUpUnitProgress {
  words: boolean;
  read: boolean;
  activity: boolean;
  testScore: number | null;
  canDo: ('easy' | 'ok' | 'not-yet' | null)[];
  rememberWord: string;
}

export interface StepUpProgress {
  goals: StepUpGoals;
  units: Record<number, StepUpUnitProgress>;
  exam1Score: number | null;
  exam2Score: number | null;
}

export const STEP_UP_STORAGE_KEY = 'rlgs_step_up_8_progress_v1';

export const DEFAULT_UNIT_PROGRESS: StepUpUnitProgress = {
  words: false,
  read: false,
  activity: false,
  testScore: null,
  canDo: [null, null, null],
  rememberWord: '',
};

export function createEmptyStepUpProgress(): StepUpProgress {
  return {
    goals: { name: '', goal: '', minutes: '', favWay: '', media: '' },
    units: {},
    exam1Score: null,
    exam2Score: null,
  };
}

export function loadStepUpProgress(): StepUpProgress {
  try {
    const raw = window.localStorage.getItem(STEP_UP_STORAGE_KEY);
    if (!raw) return createEmptyStepUpProgress();
    const parsed = JSON.parse(raw) as Partial<StepUpProgress>;
    return {
      goals: {
        name: parsed.goals?.name ?? '',
        goal: parsed.goals?.goal ?? '',
        minutes: parsed.goals?.minutes ?? '',
        favWay: parsed.goals?.favWay ?? '',
        media: parsed.goals?.media ?? '',
      },
      units: parsed.units ?? {},
      exam1Score: typeof parsed.exam1Score === 'number' ? parsed.exam1Score : null,
      exam2Score: typeof parsed.exam2Score === 'number' ? parsed.exam2Score : null,
    };
  } catch {
    return createEmptyStepUpProgress();
  }
}

export function saveStepUpProgress(progress: StepUpProgress): void {
  try {
    window.localStorage.setItem(STEP_UP_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function getUnitStepCount(p?: StepUpUnitProgress): number {
  if (!p) return 0;
  return (
    (p.words ? 1 : 0) +
    (p.read ? 1 : 0) +
    (p.activity ? 1 : 0) +
    (p.testScore !== null ? 1 : 0)
  );
}
