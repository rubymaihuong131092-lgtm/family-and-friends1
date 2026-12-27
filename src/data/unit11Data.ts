import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT11_SHEETS = {
  animalsA: '/src/assets/images/u11_grid_animals_a_1798365119283.jpg',
  animalsB: '/src/assets/images/u11_grid_animals_b_1798365117673.jpg',
  adj: '/src/assets/images/u11_grid_adj_1798365120497.jpg',
  zoo: '/src/assets/images/u11_grid_zoo_clean_1798365150770.jpg',
} as const;

export const UNIT11_GRAMMAR_BANNER = '/src/assets/images/u11_grammar_banner_1798365123317.jpg';

export type Unit11SheetKey = keyof typeof UNIT11_SHEETS;

export const UNIT11_PHOTO_MAP: Record<string, { sheet: Unit11SheetKey; quad: SheetQuadrant }> = {
  elephant: { sheet: 'animalsA', quad: 'tl' },
  giraffe: { sheet: 'animalsA', quad: 'tr' },
  monkey: { sheet: 'animalsA', quad: 'bl' },
  tiger: { sheet: 'animalsA', quad: 'br' },
  snake: { sheet: 'animalsB', quad: 'tl' },
  parrot: { sheet: 'animalsB', quad: 'tr' },
  'polar bear': { sheet: 'animalsB', quad: 'bl' },
  seal: { sheet: 'animalsB', quad: 'br' },
  tall: { sheet: 'adj', quad: 'tl' },
  short: { sheet: 'adj', quad: 'tr' },
  funny: { sheet: 'adj', quad: 'bl' },
  little: { sheet: 'adj', quad: 'br' },
  zoo: { sheet: 'zoo', quad: 'tl' },
  growl: { sheet: 'zoo', quad: 'tr' },
  animal: { sheet: 'zoo', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 11 sheet */
export const UNIT11_VOCAB: VocabEntry[] = [
  { id: 1101, word: 'elephant', ipa: '/ˈel.ɪ.fənt/', pos: 'n.', definitionEn: 'A very large gray mammal with a trunk', meaningVi: 'Con voi', example: "I don't like elephants. They're big!", exampleVi: 'Mình không thích voi. Chúng to lớn lắm!', visualType: 'noun', visualValue: 'elephant' },
  { id: 1102, word: 'giraffe', ipa: '/dʒɪˈrɑːf/', pos: 'n.', definitionEn: 'A very tall African mammal with a long neck', meaningVi: 'Hươu cao cổ', example: "Look at the giraffes! They're tall.", exampleVi: 'Hãy nhìn những chú hươu cao cổ kìa! Chúng thật cao.', visualType: 'noun', visualValue: 'giraffe' },
  { id: 1103, word: 'monkey', ipa: '/ˈmʌŋ.ki/', pos: 'n.', definitionEn: 'A wild animal with a long tail that climbs trees', meaningVi: 'Con khỉ', example: "I like monkeys! They're little.", exampleVi: 'Mình thích khỉ! Chúng nhỏ bé.', visualType: 'noun', visualValue: 'monkey' },
  { id: 1104, word: 'tiger', ipa: '/ˈtaɪ.ɡər/', pos: 'n.', definitionEn: 'A large wild cat with orange and black stripes', meaningVi: 'Con hổ', example: 'Hear the tigers growl!', exampleVi: 'Hãy nghe tiếng những chú hổ gầm!', visualType: 'noun', visualValue: 'tiger' },
  { id: 1105, word: 'snake', ipa: '/sneɪk/', pos: 'n.', definitionEn: 'A long reptile without legs', meaningVi: 'Con rắn', example: 'This snake is long and green.', exampleVi: 'Con rắn này dài và có màu xanh lá.', visualType: 'noun', visualValue: 'snake' },
  { id: 1106, word: 'parrot', ipa: '/ˈpær.ət/', pos: 'n.', definitionEn: 'A tropical bird with bright feathers', meaningVi: 'Con vẹt', example: 'The parrot is colorful.', exampleVi: 'Chú vẹt đầy màu sắc.', visualType: 'noun', visualValue: 'parrot' },
  { id: 1107, word: 'polar bear', ipa: '/ˈpəʊ.lər beər/', pos: 'n.', definitionEn: 'A large white bear living in Arctic regions', meaningVi: 'Gấu bắc cực', example: 'Polar bears like cold weather.', exampleVi: 'Gấu bắc cực thích thời tiết lạnh.', visualType: 'noun', visualValue: 'polar bear' },
  { id: 1108, word: 'seal', ipa: '/siːl/', pos: 'n.', definitionEn: 'A fish-eating sea mammal with flippers', meaningVi: 'Hải cẩu', example: 'The seal can swim in water.', exampleVi: 'Hải cẩu có thể bơi trong nước.', visualType: 'noun', visualValue: 'seal' },
  { id: 1109, word: 'tall', ipa: '/tɔːl/', pos: 'adj.', definitionEn: 'Measuring a large height from top to bottom', meaningVi: 'Cao', example: 'Giraffes are very tall.', exampleVi: 'Hươu cao cổ rất cao.', visualType: 'noun', visualValue: 'tall' },
  { id: 1110, word: 'short', ipa: '/ʃɔːt/', pos: 'adj.', definitionEn: 'Measuring small height', meaningVi: 'Thấp, ngắn', example: 'He is quite short.', exampleVi: 'Cậu ấy khá thấp.', visualType: 'noun', visualValue: 'short' },
  { id: 1111, word: 'funny', ipa: '/ˈfʌn.i/', pos: 'adj.', definitionEn: 'Providing fun or causing laughter', meaningVi: 'Hài hước', example: 'Monkeys are very funny.', exampleVi: 'Những chú khỉ rất hài hước.', visualType: 'noun', visualValue: 'funny' },
  { id: 1112, word: 'zoo', ipa: '/zuː/', pos: 'n.', definitionEn: 'A place where live wild animals are kept for people to see', meaningVi: 'Vườn thú', example: "Let's go to the zoo!", exampleVi: 'Hãy cùng đi vườn thú nào!', visualType: 'noun', visualValue: 'zoo' },
  { id: 1113, word: 'growl', ipa: '/ɡraʊl/', pos: 'v.', definitionEn: 'To make a low rough sound of anger/warning', meaningVi: 'Gầm, gừ', example: 'Listen to the tiger growl.', exampleVi: 'Hãy lắng nghe tiếng hổ gầm.', visualType: 'noun', visualValue: 'growl' },
  { id: 1114, word: 'animal', ipa: '/ˈæn.ɪ.məl/', pos: 'n.', definitionEn: 'A living creature that can move independently', meaningVi: 'Động vật', example: 'I like zoo animals.', exampleVi: 'Mình thích các loài động vật trong vườn thú.', visualType: 'noun', visualValue: 'animal' },
  { id: 1115, word: 'little', ipa: '/ˈlɪt.əl/', pos: 'adj.', definitionEn: 'Small in size', meaningVi: 'Nhỏ bé', example: 'Monkeys are little and I am little too.', exampleVi: 'Những chú khỉ nhỏ bé và mình cũng nhỏ bé.', visualType: 'noun', visualValue: 'little' },
];

export const UNIT11_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u11c1', phrase: 'I like monkeys', ipa: '/aɪ laɪk ˈmʌŋ.kiz/', category: 'Preference', definitionEn: 'Saying you enjoy monkeys (plural noun)', meaningVi: 'Mình thích khỉ', example: "I like monkeys because they're funny.", exampleVi: 'Mình thích khỉ vì chúng hài hước.' },
  { id: 'u11c2', phrase: "I don't like elephants", ipa: '/aɪ dəʊnt laɪk ˈel.ɪ.fənts/', category: 'Preference', definitionEn: 'Saying you do not like elephants', meaningVi: 'Mình không thích voi', example: "I don't like elephants; they're big!", exampleVi: 'Mình không thích voi; chúng to lớn lắm!' },
  { id: 'u11c3', phrase: 'go to the zoo', ipa: '/ɡəʊ tə ðə zuː/', category: 'Place', definitionEn: 'Visit the park where wild animals live', meaningVi: 'Đi tới vườn thú', example: "Let's go to the zoo today!", exampleVi: 'Hôm nay chúng mình cùng đi vườn thú nhé!' },
  { id: 'u11c4', phrase: 'zoo animals', ipa: '/zuː ˈæn.ɪ.məlz/', category: 'Animals', definitionEn: 'Wild creatures living in a zoo', meaningVi: 'Động vật trong vườn thú', example: 'I like zoo animals very much.', exampleVi: 'Mình rất thích động vật trong vườn thú.' },
  { id: 'u11c5', phrase: 'look at the giraffes', ipa: '/lʊk æt ðə dʒɪˈrɑːfs/', category: 'Expression', definitionEn: 'Pointing out tall giraffes to someone', meaningVi: 'Hãy nhìn những chú hươu cao cổ', example: "Look at the giraffes! They're tall.", exampleVi: 'Hãy nhìn hươu cao cổ kìa! Chúng thật cao.' },
  { id: 'u11c6', phrase: "they're tall", ipa: '/ðeər tɔːl/', category: 'Description', definitionEn: 'They are very high in height', meaningVi: 'Chúng cao', example: "Look at the giraffes! They're tall.", exampleVi: 'Hãy nhìn hươu cao cổ kìa! Chúng cao lắm.' },
  { id: 'u11c7', phrase: "they're big", ipa: '/ðeər bɪɡ/', category: 'Description', definitionEn: 'They are large in size', meaningVi: 'Chúng to lớn', example: "I don't like elephants; they're big!", exampleVi: 'Mình không thích voi; chúng rất to!' },
  { id: 'u11c8', phrase: "they're funny", ipa: '/ðeər ˈfʌn.i/', category: 'Description', definitionEn: 'They make people laugh', meaningVi: 'Chúng hài hước', example: "I like monkeys because they're funny.", exampleVi: 'Mình thích khỉ vì chúng rất hài hước.' },
  { id: 'u11c9', phrase: "they're little", ipa: '/ðeər ˈlɪt.əl/', category: 'Description', definitionEn: 'They are small in size', meaningVi: 'Chúng nhỏ bé', example: "I like monkeys! They're little.", exampleVi: 'Mình thích khỉ! Chúng nhỏ bé.' },
  { id: 'u11c10', phrase: "I'm little too", ipa: '/aɪm ˈlɪt.əl tuː/', category: 'Description', definitionEn: 'Saying you are also small', meaningVi: 'Mình cũng nhỏ bé', example: 'Monkeys are little and I am little too.', exampleVi: 'Những chú khỉ nhỏ bé và mình cũng nhỏ bé.' },
  { id: 'u11c11', phrase: 'hear the tigers growl', ipa: '/hɪər ðə ˈtaɪ.ɡəz ɡraʊl/', category: 'Action', definitionEn: 'Listen to the low loud sound of tigers', meaningVi: 'Nghe tiếng hổ gầm', example: 'Hear the tigers growl at the zoo!', exampleVi: 'Hãy nghe tiếng hổ gầm ở vườn thú!' },
  { id: 'u11c12', phrase: 'long and green snake', ipa: '/lɒŋ ənd ɡriːn sneɪk/', category: 'Animals', definitionEn: 'A snake that has a long green body', meaningVi: 'Con rắn dài và xanh', example: 'This snake is long and green.', exampleVi: 'Con rắn này dài và màu xanh lá.' },
  { id: 'u11c13', phrase: 'colorful parrot', ipa: '/ˈkʌl.ə.fəl ˈpær.ət/', category: 'Animals', definitionEn: 'A bright bird with many colours', meaningVi: 'Con vẹt đầy màu sắc', example: 'The parrot is colorful and loud.', exampleVi: 'Chú vẹt đầy màu sắc và kêu to.' },
  { id: 'u11c14', phrase: 'white polar bear', ipa: '/waɪt ˈpəʊ.lər beər/', category: 'Animals', definitionEn: 'A large white bear from icy regions', meaningVi: 'Con gấu bắc cực trắng', example: 'Polar bears like cold weather.', exampleVi: 'Gấu bắc cực thích thời tiết lạnh.' },
  { id: 'u11c15', phrase: 'swim in water', ipa: '/swɪm ɪn ˈwɔː.tər/', category: 'Action', definitionEn: 'Move through water using flippers', meaningVi: 'Bơi trong nước', example: 'The seal can swim in water.', exampleVi: 'Hải cẩu có thể bơi dưới nước.' },
  { id: 'u11c16', phrase: 'quite short', ipa: '/kwaɪt ʃɔːt/', category: 'Description', definitionEn: 'Fairly small in height', meaningVi: 'Khá thấp', example: 'He is quite short next to the giraffe.', exampleVi: 'Cậu ấy khá thấp khi đứng cạnh hươu cao cổ.' },
  { id: 'u11c17', phrase: 'I like parrots', ipa: '/aɪ laɪk ˈpær.əts/', category: 'Preference', definitionEn: 'Expressing fondness for parrots', meaningVi: 'Mình thích vẹt', example: "I like parrots; they're colorful!", exampleVi: 'Mình thích vẹt; chúng nhiều màu sắc lắm!' },
  { id: 'u11c18', phrase: "I don't like snakes", ipa: '/aɪ dəʊnt laɪk sneɪks/', category: 'Preference', definitionEn: 'Expressing dislike for snakes', meaningVi: 'Mình không thích rắn', example: "I don't like snakes. They're long!", exampleVi: 'Mình không thích rắn. Chúng dài lắm!' },
  { id: 'u11c19', phrase: 'cold weather', ipa: '/kəʊld ˈweð.ər/', category: 'Nature', definitionEn: 'Low temperature climate', meaningVi: 'Thời tiết lạnh', example: 'Polar bears like cold weather.', exampleVi: 'Gấu bắc cực thích thời tiết lạnh.' },
  { id: 'u11c20', phrase: 'listen to the tiger', ipa: '/ˈlɪs.ən tə ðə ˈtaɪ.ɡər/', category: 'Expression', definitionEn: 'Pay attention to the sound a tiger makes', meaningVi: 'Lắng nghe con hổ', example: 'Listen to the tiger growl.', exampleVi: 'Hãy lắng nghe tiếng con hổ gầm.' },
];

export const UNIT11_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u11t1', promptVi: 'Mình thích khỉ vì chúng hài hước.', tokens: ['I like', 'monkeys', 'because', "they're funny."], sentence: "I like monkeys because they're funny." },
  { id: 'u11t2', promptVi: 'Mình không thích voi. Chúng to lắm!', tokens: ["I don't", 'like elephants.', "They're", 'big!'], sentence: "I don't like elephants. They're big!" },
  { id: 'u11t3', promptVi: 'Hãy nhìn hươu cao cổ! Chúng thật cao.', tokens: ['Look at', 'the giraffes!', "They're", 'tall.'], sentence: "Look at the giraffes! They're tall." },
  { id: 'u11t4', promptVi: 'Hãy cùng đi vườn thú nào!', tokens: ["Let's", 'go', 'to the', 'zoo!'], sentence: "Let's go to the zoo!" },
  { id: 'u11t5', promptVi: 'Con rắn này dài và xanh lá.', tokens: ['This snake', 'is long', 'and', 'green.'], sentence: 'This snake is long and green.' },
  { id: 'u11t6', promptVi: 'Gấu bắc cực thích thời tiết lạnh.', tokens: ['Polar bears', 'like', 'cold', 'weather.'], sentence: 'Polar bears like cold weather.' },
  { id: 'u11t7', promptVi: 'Hải cẩu có thể bơi trong nước.', tokens: ['The seal', 'can swim', 'in', 'water.'], sentence: 'The seal can swim in water.' },
  { id: 'u11t8', promptVi: 'Hãy lắng nghe tiếng hổ gầm.', tokens: ['Listen', 'to the', 'tiger', 'growl.'], sentence: 'Listen to the tiger growl.' },
];

export const UNIT11_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u11-col-1',
    title: 'Set 1: Likes & Dislikes',
    questions: [
      { id: 'u11cq1', question: 'Nghĩa đúng của "I like monkeys" là gì?', options: ['Mình thích khỉ', 'Mình không thích voi', 'Hãy nhìn hươu cao cổ', 'Đi tới vườn thú'], answer: 'Mình thích khỉ', explanationEn: 'I like + plural noun = expressing preference.', explanationVi: 'I like monkeys = Mình thích những chú khỉ.' },
      { id: 'u11cq2', question: 'Chọn câu tiếng Anh đúng cho "Mình không thích voi":', options: ["I don't like elephants", 'I like elephants', "They're funny", 'Look at the tigers'], answer: "I don't like elephants", explanationEn: "Use \"don't like\" for negative preference.", explanationVi: "I don't like elephants = Mình không thích voi." },
      { id: 'u11cq3', question: '"I don\'t like snakes." nghĩa là:', options: ['Mình không thích rắn.', 'Mình thích vẹt.', 'Con rắn dài lắm.', 'Hãy đi vườn thú.'], answer: 'Mình không thích rắn.', explanationEn: 'Snakes = plural form of snake.', explanationVi: "I don't like snakes = Mình không thích rắn." },
      { id: 'u11cq4', question: 'Chọn cụm từ phù hợp: "I like ___ because they\'re colorful!"', options: ['parrots', 'growl', 'tall', 'short'], answer: 'parrots', explanationEn: 'Parrots are colorful tropical birds.', explanationVi: 'parrots (những chú vẹt) có lông đầy màu sắc.' },
      { id: 'u11cq5', question: 'Nghĩa đúng của "go to the zoo" là:', options: ['Đi tới vườn thú', 'Bơi trong nước', 'Nghe tiếng hổ gầm', 'Động vật hoang dã'], answer: 'Đi tới vườn thú', explanationEn: 'Zoo = a place to see wild animals.', explanationVi: 'go to the zoo = đi tới vườn thú.' },
    ],
  },
  {
    id: 'u11-col-2',
    title: 'Set 2: Describing Animals',
    questions: [
      { id: 'u11cq6', question: '"They\'re tall." thường dùng để mô tả con vật nào?', options: ['giraffes', 'seals', 'snakes', 'parrots'], answer: 'giraffes', explanationEn: 'Giraffes have very long necks and are tall.', explanationVi: 'giraffes (hươu cao cổ) rất cao.' },
      { id: 'u11cq7', question: 'Nghĩa của "they\'re funny" là:', options: ['Chúng hài hước', 'Chúng to lớn', 'Chúng thấp', 'Chúng gầm gừ'], answer: 'Chúng hài hước', explanationEn: 'Funny = causing laughter and fun.', explanationVi: "they're funny = chúng rất hài hước." },
      { id: 'u11cq8', question: 'Chọn cụm đúng cho "Con rắn dài và xanh lá":', options: ['long and green snake', 'white polar bear', 'colorful parrot', 'quite short'], answer: 'long and green snake', explanationEn: 'A snake is long and green.', explanationVi: 'long and green snake = con rắn dài và xanh.' },
      { id: 'u11cq9', question: 'Con vật nào có cụm từ "white polar bear"?', options: ['Gấu bắc cực trắng', 'Con voi xám', 'Con hổ vằn cam', 'Con hải cẩu'], answer: 'Gấu bắc cực trắng', explanationEn: 'Polar bears live in Arctic snow and are white.', explanationVi: 'white polar bear = gấu bắc cực màu trắng.' },
      { id: 'u11cq10', question: 'Trái nghĩa với "they\'re big" là:', options: ["they're little", "they're tall", "they're funny", 'cold weather'], answer: "they're little", explanationEn: 'Big (large) is opposite to little (small).', explanationVi: 'big (to lớn) trái nghĩa với little (nhỏ bé).' },
    ],
  },
  {
    id: 'u11-col-3',
    title: 'Set 3: Actions & Places',
    questions: [
      { id: 'u11cq11', question: '"hear the tigers growl" nghĩa là gì?', options: ['Nghe tiếng hổ gầm', 'Nhìn hươu cao cổ', 'Đi tới vườn thú', 'Hải cẩu bơi trong nước'], answer: 'Nghe tiếng hổ gầm', explanationEn: 'Growl = low rough roaring sound.', explanationVi: 'growl = gầm, gừ.' },
      { id: 'u11cq12', question: 'Chọn cụm từ chỉ "bơi trong nước":', options: ['swim in water', 'go to the zoo', 'cold weather', 'listen to the tiger'], answer: 'swim in water', explanationEn: 'Seals can swim well in water.', explanationVi: 'swim in water = bơi trong nước.' },
      { id: 'u11cq13', question: 'Gấu bắc cực thích điều gì?', options: ['cold weather', 'tall giraffes', 'funny monkeys', 'green snakes'], answer: 'cold weather', explanationEn: 'Polar bears live in cold Arctic regions.', explanationVi: 'cold weather = thời tiết lạnh.' },
      { id: 'u11cq14', question: 'Cụm từ "zoo animals" nghĩa là:', options: ['Động vật trong vườn thú', 'Đi tới vườn thú', 'Con voi to lớn', 'Thời tiết lạnh'], answer: 'Động vật trong vườn thú', explanationEn: 'Zoo animals = animals kept in a zoo.', explanationVi: 'zoo animals = các loài động vật ở vườn thú.' },
      { id: 'u11cq15', question: 'Hoàn thành: "___ at the giraffes!"', options: ['Look', 'Swim', 'Growl', 'Short'], answer: 'Look', explanationEn: 'Expression: Look at + noun.', explanationVi: 'Look at the giraffes = Hãy nhìn hươu cao cổ.' },
    ],
  },
  {
    id: 'u11-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u11cq16', question: 'Nghĩa đúng của "I\'m little too" là:', options: ['Mình cũng nhỏ bé', 'Chúng rất cao', 'Mình không thích voi', 'Con vẹt nhiều màu'], answer: 'Mình cũng nhỏ bé', explanationEn: "I'm = I am; too = also.", explanationVi: "I'm little too = mình cũng nhỏ bé." },
      { id: 'u11cq17', question: 'Chọn nghĩa đúng của "quite short":', options: ['Khá thấp', 'Rất cao', 'Hài hước', 'To lớn'], answer: 'Khá thấp', explanationEn: 'Short = small in height.', explanationVi: 'quite short = khá thấp.' },
      { id: 'u11cq18', question: 'Con vật nào biết bay và có "colorful feathers"?', options: ['parrot', 'seal', 'elephant', 'tiger'], answer: 'parrot', explanationEn: 'Parrots are colorful tropical birds.', explanationVi: 'parrot = con vẹt.' },
      { id: 'u11cq19', question: '"Listen to the tiger" đi kèm động từ nào?', options: ['growl', 'swim', 'tall', 'funny'], answer: 'growl', explanationEn: 'Tigers growl loudly.', explanationVi: 'Listen to the tiger growl = Lắng nghe con hổ gầm.' },
      { id: 'u11cq20', question: 'Chọn cặp từ trái nghĩa đúng:', options: ['tall – short', 'tiger – growl', 'zoo – animal', 'parrot – seal'], answer: 'tall – short', explanationEn: 'Tall (cao) is opposite to short (thấp).', explanationVi: 'tall (cao) trái nghĩa với short (thấp).' },
    ],
  },
];

export const UNIT11_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u11-gr-1',
    title: "Set 1: I like / I don't like",
    focus: 'Expressing Preferences',
    questions: [
      { id: 'u11gq1', question: 'I ___ monkeys because they are funny.', options: ['like', 'likes', 'liking', 'am'], answer: 'like', explanationEn: 'With subject "I", use base verb "like".', explanationVi: 'Chủ ngữ "I" đi với động từ nguyên mẫu "like".' },
      { id: 'u11gq2', question: "I ___ like elephants. They're big!", options: ["don't", "doesn't", "isn't", "aren't"], answer: "don't", explanationEn: "Negative with \"I\" uses \"don't + like\".", explanationVi: "Phủ định sở thích với \"I\" dùng \"don't like\"." },
      { id: 'u11gq3', question: 'I like ___ . (nhiều chú khỉ)', options: ['monkeys', 'a monkey', 'monkey', 'monkeying'], answer: 'monkeys', explanationEn: 'Use plural nouns after "I like" for general preferences.', explanationVi: 'Sau "I like" dùng danh từ số nhiều khi nói sở thích chung.' },
      { id: 'u11gq4', question: "I don't like ___ . (nhiều con rắn)", options: ['snakes', 'snake', 'a snake', 'snaking'], answer: 'snakes', explanationEn: "Use plural noun after \"I don't like\".", explanationVi: "Sau \"I don't like\" dùng danh từ số nhiều: snakes." },
      { id: 'u11gq5', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ['I like giraffes.', 'I likes giraffes.', 'I am like giraffes.', 'I like giraffe very.'], answer: 'I like giraffes.', explanationEn: 'Formula: I + like + [plural noun].', explanationVi: 'Cấu trúc đúng: I + like + [danh từ số nhiều].' },
      { id: 'u11gq6', question: "Dạng đầy đủ của \"don't\" là:", options: ['do not', 'does not', 'did not', 'is not'], answer: 'do not', explanationEn: "don't = do not.", explanationVi: "don't là dạng viết tắt của \"do not\"." },
      { id: 'u11gq7', question: "I don't like ___ . They're big and gray.", options: ['elephants', 'parrots', 'little', 'funny'], answer: 'elephants', explanationEn: 'Elephants are big and gray animals.', explanationVi: 'elephants (những con voi) to và có màu xám.' },
      { id: 'u11gq8', question: 'I ___ parrots! They are colorful.', options: ['like', 'am', 'is', 'has'], answer: 'like', explanationEn: 'Say "I like parrots!" to show you enjoy them.', explanationVi: 'I like parrots = Mình thích vẹt.' },
      { id: 'u11gq9', question: "___ don't like tigers.", options: ['I', 'He', 'She', 'It'], answer: 'I', explanationEn: "Use \"don't\" with \"I\".", explanationVi: "\"don't\" đi với \"I\" (I don't like tigers)." },
      { id: 'u11gq10', question: 'Hoàn thành: "I like polar ___ ."', options: ['bears', 'bear', 'seal', 'zoo'], answer: 'bears', explanationEn: 'Plural of polar bear is polar bears.', explanationVi: 'Số nhiều của polar bear là polar bears.' },
    ],
  },
  {
    id: 'u11-gr-2',
    title: "Set 2: They're / I'm + Adjective",
    focus: 'Describing Animals & Self',
    questions: [
      { id: 'u11gq11', question: "Look at the giraffes! ___ tall.", options: ["They're", "I'm", "It's", "She's"], answer: "They're", explanationEn: "Giraffes is plural, so use \"They're\" (= They are).", explanationVi: "giraffes số nhiều nên dùng \"They're\" (= They are)." },
      { id: 'u11gq12', question: "I like monkeys! ___ funny.", options: ["They're", "He's", "It's", "I'm"], answer: "They're", explanationEn: "Monkeys is plural, so describe them with \"They're\".", explanationVi: "monkeys là số nhiều nên dùng \"They're\"." },
      { id: 'u11gq13', question: "Monkeys are little and ___ little too.", options: ["I'm", "They're", "He's", "She's"], answer: "I'm", explanationEn: "Use \"I'm\" (= I am) to describe yourself.", explanationVi: "Nói về bản thân dùng \"I'm\" (= I am)." },
      { id: 'u11gq14', question: "Dạng đầy đủ của \"They're\" là:", options: ['They are', 'They is', 'They am', 'They has'], answer: 'They are', explanationEn: "They're = They are.", explanationVi: "They're là viết tắt của \"They are\"." },
      { id: 'u11gq15', question: "I don't like elephants. They're ___ !", options: ['big', 'little', 'zoo', 'growl'], answer: 'big', explanationEn: 'Elephants are very large (big).', explanationVi: 'big = to lớn (mô tả kích thước voi).' },
      { id: 'u11gq16', question: "The parrot ___ colorful.", options: ['is', 'are', 'am', "don't"], answer: 'is', explanationEn: 'Singular subject "The parrot" uses "is".', explanationVi: 'Chủ ngữ số ít "The parrot" đi với "is".' },
      { id: 'u11gq17', question: "Giraffes ___ very tall.", options: ['are', 'is', 'am', 'like'], answer: 'are', explanationEn: 'Plural subject "Giraffes" uses "are".', explanationVi: 'Chủ ngữ số nhiều "Giraffes" đi với "are".' },
      { id: 'u11gq18', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["They're funny.", "They're a funny.", 'They is funny.', 'They am funny.'], answer: "They're funny.", explanationEn: "Do not put 'a' before an adjective alone: They're funny.", explanationVi: "Tính từ đứng sau \"They're\" không dùng mạo từ 'a'." },
      { id: 'u11gq19', question: "I'm ___ (= I am small).", options: ['little', 'zoo', 'elephant', 'growl'], answer: 'little', explanationEn: 'Little = small in size.', explanationVi: 'little = nhỏ bé.' },
      { id: 'u11gq20', question: "This snake is long and ___ .", options: ['green', 'short', 'tall', 'bear'], answer: 'green', explanationEn: 'Green describes the colour of the snake.', explanationVi: 'This snake is long and green (dài và xanh lá).' },
    ],
  },
  {
    id: 'u11-gr-3',
    title: 'Set 3: Singular vs. Plural',
    focus: 'Animal Nouns & Verbs',
    questions: [
      { id: 'u11gq21', question: 'Chọn dạng số nhiều đúng của "monkey":', options: ['monkeys', 'monkeyes', 'monkies', 'monkey'], answer: 'monkeys', explanationEn: 'Add -s to vowel + y nouns: monkeys.', explanationVi: 'Thêm -s vào sau monkey: monkeys.' },
      { id: 'u11gq22', question: 'Chọn dạng số nhiều đúng của "elephant":', options: ['elephants', 'elephantes', 'elephant', 'elephantz'], answer: 'elephants', explanationEn: 'Add -s: elephants.', explanationVi: 'Số nhiều của elephant là elephants.' },
      { id: 'u11gq23', question: 'Chọn dạng số nhiều đúng của "tiger":', options: ['tigers', 'tigeres', 'tiger', 'tigerss'], answer: 'tigers', explanationEn: 'Add -s: tigers.', explanationVi: 'Số nhiều của tiger là tigers.' },
      { id: 'u11gq24', question: 'Chọn từ đúng: "Listen to the tiger ___ ."', options: ['growl', 'growls', 'tall', 'funny'], answer: 'growl', explanationEn: 'Pattern: listen to + object + base verb.', explanationVi: 'listen to + danh từ + động từ nguyên mẫu (growl).' },
      { id: 'u11gq25', question: 'The seal ___ swim in water.', options: ['can', 'are', 'like', 'tall'], answer: 'can', explanationEn: 'Use "can" to express ability.', explanationVi: 'can + động từ nguyên mẫu diễn tả khả năng.' },
      { id: 'u11gq26', question: "Look at the ___ ! They're tall.", options: ['giraffes', 'giraffe', 'a giraffe', 'zoo'], answer: 'giraffes', explanationEn: '"They\'re" refers to plural "giraffes".', explanationVi: "Câu sau có \"They're\" nên phải chọn danh từ số nhiều: giraffes." },
      { id: 'u11gq27', question: "I like ___ animals.", options: ['zoo', 'growl', 'tall', 'funny'], answer: 'zoo', explanationEn: 'zoo animals = animals at the zoo.', explanationVi: 'I like zoo animals = Mình thích động vật vườn thú.' },
      { id: 'u11gq28', question: "___ go to the zoo!", options: ["Let's", 'I', 'They', 'He'], answer: "Let's", explanationEn: "Use \"Let's\" to make a friendly suggestion.", explanationVi: "Let's go to the zoo = Hãy cùng đi vườn thú nào!" },
      { id: 'u11gq29', question: 'Polar bears ___ cold weather.', options: ['like', 'likes', 'is', 'am'], answer: 'like', explanationEn: 'Plural subject "Polar bears" takes "like".', explanationVi: 'Chủ ngữ số nhiều "Polar bears" đi với "like".' },
      { id: 'u11gq30', question: 'He is quite ___ (không cao).', options: ['short', 'tall', 'long', 'funny'], answer: 'short', explanationEn: 'Short is the opposite of tall.', explanationVi: 'short = thấp (trái nghĩa với tall).' },
    ],
  },
  {
    id: 'u11-gr-4',
    title: 'Set 4: Unit 11 Mastery Mix',
    focus: 'Full Grammar Review',
    questions: [
      { id: 'u11gq31', question: "I like monkeys ___ they're funny.", options: ['because', 'and not', 'is', 'to'], answer: 'because', explanationEn: 'Use "because" to give a reason.', explanationVi: 'because = bởi vì (nêu lý do).' },
      { id: 'u11gq32', question: "I ___ like snakes; they're scary!", options: ["don't", 'am', "isn't", 'not'], answer: "don't", explanationEn: "Use \"don't like\" for dislike.", explanationVi: "I don't like snakes = Mình không thích rắn." },
      { id: 'u11gq33', question: 'Chọn câu ĐÚNG:', options: ["Look at the giraffes! They're tall.", "Look at the giraffe! They're tall.", "Look at giraffes! It's tall.", "Look at the giraffes! I'm tall."], answer: "Look at the giraffes! They're tall.", explanationEn: "Plural \"giraffes\" matches \"They're tall\".", explanationVi: "Danh từ số nhiều \"giraffes\" đi với đại từ \"They're\"." },
      { id: 'u11gq34', question: "I don't like elephants. They ___ big.", options: ['are', 'is', 'am', 'has'], answer: 'are', explanationEn: 'They + are + big.', explanationVi: 'They luôn đi với động từ to be "are".' },
      { id: 'u11gq35', question: "The tiger can ___ loudly.", options: ['growl', 'short', 'tall', 'zoo'], answer: 'growl', explanationEn: 'Tigers make a growling sound.', explanationVi: 'con hổ có thể gầm to (growl).' },
      { id: 'u11gq36', question: 'Chọn câu mô tả con vẹt đúng:', options: ['The parrot is colorful.', 'The parrot are colorful.', 'Parrot is are colorful.', 'I like growl parrot.'], answer: 'The parrot is colorful.', explanationEn: 'Singular subject "The parrot" uses "is".', explanationVi: 'The parrot (số ít) + is + colorful.' },
      { id: 'u11gq37', question: "___ like seals. They're cute!", options: ['I', 'He', 'She', 'It'], answer: 'I', explanationEn: 'Use "I" with base verb "like".', explanationVi: 'Chủ ngữ "I" đi với động từ "like".' },
      { id: 'u11gq38', question: 'Từ nào là TÍNH TỪ (adjective)?', options: ['funny', 'elephant', 'zoo', 'growl'], answer: 'funny', explanationEn: 'Funny describes a quality; elephant/zoo are nouns; growl is a verb.', explanationVi: 'funny (hài hước) là tính từ.' },
      { id: 'u11gq39', question: 'Từ nào là ĐỘNG TỪ (verb)?', options: ['growl', 'snake', 'tall', 'animal'], answer: 'growl', explanationEn: 'Growl is an action (making a low sound).', explanationVi: 'growl (gầm, gừ) là động từ.' },
      { id: 'u11gq40', question: 'Chọn câu hoàn chỉnh đúng nhất:', options: ["I like monkeys because they're little.", "I like monkey because it's are little.", "I don't monkeys because tall.", "They're like monkeys funny."], answer: "I like monkeys because they're little.", explanationEn: "I + like + plural noun + because + they're + adjective.", explanationVi: "Câu chuẩn: I like monkeys because they're little." },
    ],
  },
];
