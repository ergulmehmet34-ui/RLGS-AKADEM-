import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface InTheKitchenPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/in_the_kitchen_hero_1797759641591.jpg';

interface VocabEntry {
  term: string;
  meaning: string;
  example: string;
}

const KITCHEN_VOCAB: Record<
  'methods' | 'prep' | 'tools' | 'taste',
  { label: string; desc: string; items: VocabEntry[] }
> = {
  methods: {
    label: 'Cooking Methods',
    desc: 'Yiyecekleri ısıtarak pişirme yöntemleri.',
    items: [
      { term: 'boil', meaning: 'haşlamak, kaynatmak', example: 'Boil the pasta in hot water for 8 minutes.' },
      { term: 'fry', meaning: 'yağda kızartmak', example: 'I prefer boiled potatoes to fried ones.' },
      { term: 'bake', meaning: 'fırında pişirmek (hamur işi)', example: 'Bake the cake in a preheated oven.' },
      { term: 'roast', meaning: 'fırında kızartmak (et/sebze)', example: 'We usually roast chicken with herbs.' },
      { term: 'grill', meaning: 'ızgarada pişirmek', example: 'Dad loves grilling meatballs in summer.' },
      { term: 'steam', meaning: 'buharda pişirmek', example: 'Steaming vegetables keeps their vitamins.' },
    ],
  },
  prep: {
    label: 'Preparation Verbs',
    desc: 'Pişirme öncesinde ve sırasında yapılan hazırlık fiilleri.',
    items: [
      { term: 'chop / slice', meaning: 'doğramak / dilimlemek', example: 'Chop the onions and slice the tomatoes.' },
      { term: 'dice', meaning: 'küp küp doğramak', example: 'Dice the peppers into small cubes.' },
      { term: 'peel', meaning: 'kabuğunu soymak', example: 'First, peel the potatoes and wash them.' },
      { term: 'grate', meaning: 'rendelemek', example: 'Grate some cheddar cheese on top.' },
      { term: 'whisk', meaning: 'çırpmak', example: 'Whisk the eggs and milk in a bowl.' },
      { term: 'knead', meaning: 'yoğurmak (hamur)', example: 'Knead the dough until it is smooth.' },
      { term: 'pour / stir', meaning: 'dökmek / karıştırmak', example: 'Pour the olive oil and stir gently.' },
      { term: 'drain / rinse', meaning: 'süzmek / durulamak', example: 'Drain the pasta using a strainer.' },
      { term: 'sprinkle', meaning: 'serpmek', example: 'Sprinkle some salt and black pepper.' },
    ],
  },
  tools: {
    label: 'Kitchen Tools',
    desc: 'Tariflerde en sık geçen mutfak gereçleri.',
    items: [
      { term: 'saucepan', meaning: 'derin tencere, sos tavası', example: 'Put water in a large saucepan.' },
      { term: 'frying pan', meaning: 'kızartma tavası', example: 'Heat the butter in a frying pan.' },
      { term: 'strainer', meaning: 'süzgeç', example: 'Use a strainer to drain the rice.' },
      { term: 'grater', meaning: 'rende', example: 'I need a grater for the carrots.' },
      { term: 'whisk (noun)', meaning: 'çırpıcı', example: 'Mix the flour and eggs with a whisk.' },
      { term: 'rolling pin', meaning: 'merdane, oklava', example: 'Roll out the dough with a rolling pin.' },
      { term: 'cutting board', meaning: 'kesme tahtası', example: 'Slice the lemon on a wooden cutting board.' },
      { term: 'baking tray', meaning: 'fırın tepsisi', example: 'Place the cookies on a baking tray.' },
    ],
  },
  taste: {
    label: 'Taste & Flavor',
    desc: 'Yiyeceklerin tadını ve dokusunu anlatan sıfatlar.',
    items: [
      { term: 'sweet', meaning: 'tatlı', example: 'This strawberry cake is very sweet.' },
      { term: 'sour', meaning: 'ekşi', example: 'Lemons taste really sour.' },
      { term: 'salty', meaning: 'tuzlu', example: 'Don’t add too much salt; it gets salty.' },
      { term: 'spicy / hot', meaning: 'baharatlı / acı', example: 'Indian food is usually spicy.' },
      { term: 'bitter', meaning: 'acımsı (bitter, kahve)', example: 'Dark chocolate has a bitter taste.' },
      { term: 'greasy / oily', meaning: 'yağlı', example: 'Fried fast food is too greasy.' },
      { term: 'tasty / delicious', meaning: 'lezzetli', example: 'My mom’s soup is always delicious.' },
      { term: 'fresh', meaning: 'taze', example: 'We use fresh herbs from the garden.' },
    ],
  },
};

interface RecipeData {
  id: string;
  title: string;
  prepTime: string;
  ingredients: string[];
  steps: { linker: string; en: string; tr: string; verb: string }[];
}

const RECIPES: RecipeData[] = [
  {
    id: 'omelette',
    title: 'Quick Herb Omelette',
    prepTime: '10 min',
    ingredients: [
      '3 eggs',
      '2 tablespoons of milk',
      '1 tablespoon of butter',
      '50 g grated cheese',
      'A pinch of salt & fresh parsley',
    ],
    steps: [
      { linker: 'First,', en: 'crack the eggs into a mixing bowl and whisk them with milk.', tr: 'İlk olarak yumurtaları karıştırma kabına kırıp sütle çırpın.', verb: 'crack / whisk' },
      { linker: 'Second,', en: 'add a pinch of salt and chopped parsley, then stir well.', tr: 'İkinci olarak bir tutam tuz ve doğranmış maydanoz ekleyip iyice karıştırın.', verb: 'add / stir' },
      { linker: 'Next,', en: 'melt the butter in a non-stick frying pan over medium heat.', tr: 'Sonra yapışmaz tavada orta ateşte tereyağını eritin.', verb: 'melt' },
      { linker: 'Then,', en: 'pour the egg mixture into the pan and cook for 2 minutes.', tr: 'Ardından yumurtalı karışımı tavaya döküp 2 dakika pişirin.', verb: 'pour / cook' },
      { linker: 'After that,', en: 'sprinkle grated cheese on top and fold the omelette in half.', tr: 'Ondan sonra üzerine rendelenmiş peynir serpip omleti ikiye katlayın.', verb: 'sprinkle / fold' },
      { linker: 'Finally,', en: 'serve it hot with sliced tomatoes. Enjoy!', tr: 'Son olarak dilimlenmiş domatesle sıcak servis edin. Afiyet olsun!', verb: 'serve' },
    ],
  },
  {
    id: 'pasta',
    title: 'Tomato Basil Pasta',
    prepTime: '20 min',
    ingredients: [
      '250 g pasta',
      '1 liter of water',
      '2 tomatoes & 1 clove of garlic',
      '2 tablespoons of olive oil',
      'Fresh basil leaves & salt',
    ],
    steps: [
      { linker: 'First,', en: 'pour water into a large saucepan and boil it with some salt.', tr: 'İlk olarak geniş bir tencereye su dökün ve biraz tuzla kaynatın.', verb: 'pour / boil' },
      { linker: 'Second,', en: 'add the pasta into the boiling water and cook for 8–10 minutes.', tr: 'İkinci olarak makarnayı kaynar suya ekleyip 8–10 dakika pişirin.', verb: 'add / cook' },
      { linker: 'Next,', en: 'dice the tomatoes and chop the garlic on a cutting board.', tr: 'Sonra kesme tahtasında domatesleri küp küp, sarımsağı ince doğrayın.', verb: 'dice / chop' },
      { linker: 'Then,', en: 'drain the pasta carefully with a strainer.', tr: 'Ardından makarnayı bir süzgeçle dikkatlice süzün.', verb: 'drain' },
      { linker: 'After that,', en: 'fry the garlic in olive oil, add the tomatoes and stir for 5 minutes.', tr: 'Ondan sonra sarımsağı zeytinyağında soteleyin, domates ekleyip 5 dakika karıştırın.', verb: 'fry / stir' },
      { linker: 'Finally,', en: 'mix the sauce with the pasta and sprinkle fresh basil leaves.', tr: 'Son olarak sosu makarnayla harmanlayın ve taze fesleğen yaprakları serpin.', verb: 'mix / sprinkle' },
    ],
  },
];

const SCRAMBLED_STEPS = [
  { id: 's3', text: 'Next, add two tablespoons of sugar and stir until it dissolves.' },
  { id: 's1', text: 'First, wash the lemons and cut them in half.' },
  { id: 's4', text: 'Finally, pour the lemonade into glasses and serve cold with ice.' },
  { id: 's2', text: 'Second, squeeze the lemon juice into a large jug of water.' },
];
const CORRECT_ORDER = ['s1', 's2', 's3', 's4'];

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 'kit-d1',
    clue: 'Which tool do you need to drain boiled pasta?',
    options: ['Grater', 'Strainer', 'Rolling pin'],
    correctIndex: 1,
    explanation: 'Haşlanmış makarnayı süzmek (drain) için süzgeç (strainer) kullanılır.',
  },
  {
    id: 'kit-d2',
    clue: '“Cut vegetables into small square cubes.” Which verb is this?',
    options: ['Peel', 'Dice', 'Knead'],
    correctIndex: 1,
    explanation: 'Sebzeleri küçük küpler hâlinde doğramak “dice” fiilidir.',
  },
  {
    id: 'kit-d3',
    clue: 'Which cooking method uses dry heat inside an oven for cakes and bread?',
    options: ['Bake', 'Steam', 'Boil'],
    correctIndex: 0,
    explanation: 'Kek, kurabiye ve ekmek gibi hamur işlerini fırında pişirmek “bake” demektir.',
  },
  {
    id: 'kit-d4',
    clue: '“Too much red chili pepper makes the dish very _______.”',
    options: ['sweet', 'spicy', 'milky'],
    correctIndex: 1,
    explanation: 'Kırmızı acı biber yemeği baharatlı / acı (spicy) yapar.',
  },
  {
    id: 'kit-d5',
    clue: 'Which tool is used to roll out dough for pizza or pastry?',
    options: ['Whisk', 'Saucepan', 'Rolling pin'],
    correctIndex: 2,
    explanation: 'Hamur açmak için merdane / oklava (rolling pin) kullanılır.',
  },
  {
    id: 'kit-d6',
    clue: 'Which linking word usually introduces the LAST step of a recipe?',
    options: ['First', 'Next', 'Finally'],
    correctIndex: 2,
    explanation: 'Tarifin son adımını belirtmek için “Finally” (son olarak) kullanılır.',
  },
];

interface TopicQuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: TopicQuizItem[] = [
  {
    id: 'kit-q1',
    stem: 'Which verb means “to remove the outer skin of a potato, apple, or banana”?',
    options: ['Grate', 'Peel', 'Whisk', 'Fry'],
    correctIndex: 1,
    explanation: 'Meyve veya sebzelerin kabuğunu soymak “peel” demektir.',
  },
  {
    id: 'kit-q2',
    stem: 'Choose the correct linker: “_______, crack two eggs into a bowl. Then, whisk them with salt.”',
    options: ['Finally', 'After that', 'First', 'Because'],
    correctIndex: 2,
    explanation: 'Tarifin başlangıç adımı “First” (ilk olarak) bağlacıyla başlar.',
  },
  {
    id: 'kit-q3',
    stem: '“I don’t like lemons because they are too _______.”',
    options: ['sour', 'sweet', 'salty', 'spicy'],
    correctIndex: 0,
    explanation: 'Limonun tadı ekşidir (“sour”).',
  },
  {
    id: 'kit-q4',
    stem: 'To make vegetable soup: “Wash the carrots, chop them on a cutting board, cook them in a saucepan, and serve with a spoon.” Which tool is NOT used?',
    options: ['Cutting board', 'Saucepan', 'Spoon', 'Grater'],
    correctIndex: 3,
    explanation: 'Kesme tahtası, tencere ve kaşık geçiyor; ancak rende (grater) tarifte kullanılmıyor.',
  },
  {
    id: 'kit-q5',
    stem: 'Which cooking method is generally considered the HEALTHIEST because it uses no oil?',
    options: ['Frying', 'Steaming', 'Deep-frying', 'Adding butter'],
    correctIndex: 1,
    explanation: 'Buharda pişirme (“steaming”) yağ kullanmadan vitaminleri koruyarak pişirmeyi sağlar.',
  },
  {
    id: 'kit-q6',
    stem: '“_______ the flour, milk, and eggs with a fork until the mixture is smooth.”',
    options: ['Grill', 'Whisk', 'Slice', 'Roast'],
    correctIndex: 1,
    explanation: 'Un, süt ve yumurtayı pürüzsüz olana kadar çırpmak “whisk” fiiliyle ifade edilir.',
  },
  {
    id: 'kit-q7',
    stem: 'A: “_______ do you cook meatballs?”\nB: “I usually grill them because grilled food is tastier.”',
    options: ['How', 'When', 'Who', 'Where'],
    correctIndex: 0,
    explanation: 'Pişirme yöntemi sorulduğu için soru “How do you cook...?” (Nasıl pişirirsin?) olmalıdır.',
  },
  {
    id: 'kit-q8',
    stem: '“Sprinkle some grated cheese over the pizza before you put it into the oven.” What does “sprinkle” mean?',
    options: ['Serpmek', 'Haşlamak', 'Süzmek', 'Yoğurmak'],
    correctIndex: 0,
    explanation: '“sprinkle” küçük miktarlarda serpmek anlamına gelir.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function InTheKitchenPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: InTheKitchenPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [vocabTab, setVocabTab] = useState<'methods' | 'prep' | 'tools' | 'taste'>('methods');
  const [recipeId, setRecipeId] = useState(RECIPES[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [showTr, setShowTr] = useState(true);
  const [pickedOrder, setPickedOrder] = useState<string[]>([]);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('eng-3');
  const activeVocab = KITCHEN_VOCAB[vocabTab];
  const activeRecipe = RECIPES.find((r) => r.id === recipeId) ?? RECIPES[0];
  const activeStep = activeRecipe.steps[stepIdx] ?? activeRecipe.steps[0];

  const isOrderComplete = pickedOrder.length === CORRECT_ORDER.length;
  const isOrderCorrect =
    isOrderComplete &&
    pickedOrder.every((id, i) => id === CORRECT_ORDER[i]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const handleToggleOrderStep = (id: string) => {
    setPickedOrder((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-3' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İngilizce · 3. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>İngilizce</span>
                <span aria-hidden="true">·</span>
                <span>Unit 3</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Unit 3 — In the Kitchen
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Pişirme yöntemlerini, mutfak hazırlık fiillerini ve araçlarını, sıralama
                bağlaçlarını (<strong>First, Second, Next, Then, After that, Finally</strong>)
                ve tat sıfatlarını etkileşimli tarif sıralayıcıyla birlikte öğren.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                31 Anahtar Kelime · Tarif Sıralayıcı · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('eng-3')}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            </div>
          </div>

          <div className="h-56 border-t border-slate-200 bg-indigo-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-indigo-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-indigo-50/70 p-8 text-center">
                <UtensilsCrossed className="h-8 w-8 text-[#4338CA]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Unit 3 — In the Kitchen
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Recipes · Methods · Linkers
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Güneşli mutfak tezgâhı, kesme tahtasında domates ve limon, karıştırma kabı, tencere ve merdane illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Vocabulary */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">01. Vocabulary</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Pişirme Fiilleri, Araçlar ve Tat Sıfatları
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            {(['methods', 'prep', 'tools', 'taste'] as const).map((key) => {
              const active = vocabTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVocabTab(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {KITCHEN_VOCAB[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{activeVocab.desc}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {activeVocab.items.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.term}
                </span>
                <span className="text-xs font-medium text-[#4338CA]">
                  {item.meaning}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                “{item.example}”
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Recipe Walkthrough & Ordering Challenge */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">02. Process & Linkers</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Tarif Adımları ve Sıralama Bağlaçları
          </h2>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {RECIPES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRecipeId(r.id);
                    setStepIdx(0);
                  }}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    recipeId === r.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {r.title} ({r.prepTime})
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowTr((prev) => !prev)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {showTr ? 'Türkçe Çeviriyi Gizle' : 'Türkçe Çeviriyi Göster'}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ingredients (Malzemeler)</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                {activeRecipe.ingredients.map((ing, idx) => (
                  <li key={ing} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-1.5">
                {activeRecipe.steps.map((s, idx) => (
                  <button
                    key={s.linker}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors tabular-nums ${
                      idx === stepIdx
                        ? 'border-[#4338CA] bg-indigo-50 text-[#4338CA] dark:bg-indigo-950/40'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {idx + 1}. {s.linker.replace(',', '')}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">
                    Step {stepIdx + 1} / {activeRecipe.steps.length}
                  </span>
                  <span>
                    Verbs: <strong className="text-[#4338CA]">{activeStep.verb}</strong>
                  </span>
                </div>
                <p className="mt-2.5 text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  <span className="text-[#0F2D59] dark:text-amber-400">{activeStep.linker}</span> {activeStep.en}
                </p>
                {showTr && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{activeStep.tr}</p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((p) => p - 1)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Önceki Adım
                </button>
                <button
                  type="button"
                  disabled={stepIdx === activeRecipe.steps.length - 1}
                  onClick={() => setStepIdx((p) => p + 1)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73] disabled:opacity-40"
                >
                  Sonraki Adım
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Order Challenge */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Tarif Sıralama Alıştırması: Homemade Lemonade
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Cümlelere doğru sırayla tıklayarak limonata tarifini oluştur.
              </p>
            </div>
            {pickedOrder.length > 0 && (
              <button
                type="button"
                onClick={() => setPickedOrder([])}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SCRAMBLED_STEPS.map((st) => {
              const orderPos = pickedOrder.indexOf(st.id);
              const selected = orderPos !== -1;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleToggleOrderStep(st.id)}
                  className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                    selected
                      ? 'border-[#0F2D59] bg-blue-50/50 text-slate-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums ${
                      selected
                        ? 'bg-[#0F2D59] text-white'
                        : 'border border-slate-300 text-slate-400 dark:border-slate-700'
                    }`}
                  >
                    {selected ? orderPos + 1 : '·'}
                  </span>
                  <span>{st.text}</span>
                </button>
              );
            })}
          </div>

          {isOrderComplete && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${
                isOrderCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-red-200 bg-red-50 text-red-900 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-200'
              }`}
            >
              {isOrderCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span>Harika! Sıralama doğru: First → Second → Next → Finally.</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                  <span>Sıralama hatalı. Bağlaçlara dikkat ederek tekrar dene (First → Second → Next → Finally).</span>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Tool & Method Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">03. Quick Practice</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Araç, Fiil ve Yöntem Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {DRILL_ITEMS.length}
            </span>
            {drillAnswered > 0 && (
              <button
                type="button"
                onClick={() => setDrillAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {DRILL_ITEMS.map((item, idx) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    Item {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed ${
                      correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">04. Mini Quiz</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çözümlü Konu Testi (8 Soru)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {quizAnswered}/{TOPIC_QUIZ.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{quizCorrect}</strong>
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Testi Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TOPIC_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  Soru {idx + 1} / {TOPIC_QUIZ.length}
                </p>
                <p className="mt-1.5 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{correct ? 'Doğru!' : 'Yanlış.'}</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'teen-life' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Unit 2 — Teen Life
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'ingilizce' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'phone-internet' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Unit 4 & 5 — On the Phone & Internet
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
