import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT9_SHEETS = {
  lunch: '/src/assets/images/u9_grid_lunch_1798359053555.jpg',
  fruitsA: '/src/assets/images/u9_grid_fruits_a_1798359054802.jpg',
  fruitsB: '/src/assets/images/u9_grid_fruits_b_1798359055143.jpg',
  extra: '/src/assets/images/u9_grid_extra_1798359056072.jpg',
} as const;

export const UNIT9_GRAMMAR_BANNER = '/src/assets/images/u9_grammar_banner_1798359056182.jpg';

export type Unit9SheetKey = keyof typeof UNIT9_SHEETS;

export const UNIT9_PHOTO_MAP: Record<string, { sheet: Unit9SheetKey; quad: SheetQuadrant }> = {
  'lunch box': { sheet: 'lunch', quad: 'tl' },
  sandwich: { sheet: 'lunch', quad: 'tr' },
  drink: { sheet: 'lunch', quad: 'bl' },
  biscuit: { sheet: 'lunch', quad: 'br' },
  apple: { sheet: 'fruitsA', quad: 'tl' },
  banana: { sheet: 'fruitsA', quad: 'tr' },
  pear: { sheet: 'fruitsA', quad: 'bl' },
  orange: { sheet: 'fruitsA', quad: 'br' },
  tomato: { sheet: 'fruitsB', quad: 'tl' },
  grapes: { sheet: 'fruitsB', quad: 'tr' },
  pineapple: { sheet: 'fruitsB', quad: 'bl' },
  cherries: { sheet: 'fruitsB', quad: 'br' },
  egg: { sheet: 'extra', quad: 'tl' },
  share: { sheet: 'extra', quad: 'tr' },
  lunchtime: { sheet: 'extra', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 9 sheet */
export const UNIT9_VOCAB: VocabEntry[] = [
  { id: 901, word: 'lunch box', ipa: '/ˈlʌntʃ bɒks/', pos: 'n.', definitionEn: 'A box used to carry a lunch meal', meaningVi: 'Hộp cơm trưa', example: 'Open your lunch box!', exampleVi: 'Hãy mở hộp cơm trưa của bạn ra nào!', visualType: 'noun', visualValue: 'lunch box' },
  { id: 902, word: 'sandwich', ipa: '/ˈsæn.wɪdʒ/', pos: 'n.', definitionEn: 'Food made of filling between two slices of bread', meaningVi: 'Bánh mì kẹp', example: "I've got two sandwiches.", exampleVi: 'Mình có hai cái bánh mì kẹp.', visualType: 'noun', visualValue: 'sandwich' },
  { id: 903, word: 'drink', ipa: '/drɪŋk/', pos: 'n.', definitionEn: 'A liquid taken into the mouth to swallow', meaningVi: 'Đồ uống', example: "I've got a cold drink.", exampleVi: 'Mình có một cốc đồ uống mát lạnh.', visualType: 'noun', visualValue: 'drink' },
  { id: 904, word: 'apple', ipa: '/ˈæp.əl/', pos: 'n.', definitionEn: 'A hard round fruit with red/green skin', meaningVi: 'Quả táo', example: "I've got an apple.", exampleVi: 'Mình có một quả táo.', visualType: 'noun', visualValue: 'apple' },
  { id: 905, word: 'banana', ipa: '/bəˈnɑː.nə/', pos: 'n.', definitionEn: 'A long yellow fruit with soft sweet flesh', meaningVi: 'Quả chuối', example: "I've got a banana.", exampleVi: 'Mình có một quả chuối.', visualType: 'noun', visualValue: 'banana' },
  { id: 906, word: 'biscuit', ipa: '/ˈbɪs.kɪt/', pos: 'n.', definitionEn: 'A small flat crisp sweet cake', meaningVi: 'Bánh quy', example: 'This is a tasty biscuit.', exampleVi: 'Đây là một chiếc bánh quy ngon.', visualType: 'noun', visualValue: 'biscuit' },
  { id: 907, word: 'tomato', ipa: '/təˈmɑː.təʊ/', pos: 'n.', definitionEn: 'A soft red fruit eaten as a vegetable', meaningVi: 'Quả cà chua', example: "I've got a tomato.", exampleVi: 'Mình có một quả cà chua.', visualType: 'noun', visualValue: 'tomato' },
  { id: 908, word: 'pear', ipa: '/peər/', pos: 'n.', definitionEn: 'A sweet juicy fruit tapering towards the stem', meaningVi: 'Quả lê', example: "I've got a juicy pear.", exampleVi: 'Mình có một quả lê mọng nước.', visualType: 'noun', visualValue: 'pear' },
  { id: 909, word: 'grapes', ipa: '/ɡreɪps/', pos: 'n.', definitionEn: 'Small sweet green or purple berries', meaningVi: 'Quả nho', example: "I've got some grapes.", exampleVi: 'Mình có một ít quả nho.', visualType: 'noun', visualValue: 'grapes' },
  { id: 910, word: 'pineapple', ipa: '/ˈpaɪnˌæp.əl/', pos: 'n.', definitionEn: 'A large tropical fruit with tough spiky skin', meaningVi: 'Quả dứa', example: "I've got a yellow pineapple.", exampleVi: 'Mình có một quả dứa màu vàng.', visualType: 'noun', visualValue: 'pineapple' },
  { id: 911, word: 'cherries', ipa: '/ˈtʃer.iz/', pos: 'n.', definitionEn: 'Small round soft red fruits', meaningVi: 'Quả anh đào', example: 'I have got three cherries.', exampleVi: 'Mình có ba quả anh đào.', visualType: 'noun', visualValue: 'cherries' },
  { id: 912, word: 'egg', ipa: '/eg/', pos: 'n.', definitionEn: 'An oval body produced by birds eaten as food', meaningVi: 'Quả trứng', example: "I haven't got an egg.", exampleVi: 'Mình không có quả trứng nào.', visualType: 'noun', visualValue: 'egg' },
  { id: 913, word: 'orange', ipa: '/ˈɒr.ɪndʒ/', pos: 'n.', definitionEn: 'A round citrus fruit with thick orange skin', meaningVi: 'Quả cam', example: 'This is an orange.', exampleVi: 'Đây là một quả cam.', visualType: 'noun', visualValue: 'orange' },
  { id: 914, word: 'share', ipa: '/ʃeər/', pos: 'v.', definitionEn: 'To give a portion of your food to others', meaningVi: 'Chia sẻ', example: 'I am happy to share with you.', exampleVi: 'Mình rất vui khi được chia sẻ với bạn.', visualType: 'noun', visualValue: 'share' },
  { id: 915, word: 'lunchtime', ipa: '/ˈlʌntʃ.taɪm/', pos: 'n.', definitionEn: 'The hour when lunch is eaten', meaningVi: 'Giờ ăn trưa', example: "It's lunchtime, let's open our boxes.", exampleVi: 'Đến giờ ăn trưa rồi, chúng mình cùng mở hộp cơm nhé.', visualType: 'noun', visualValue: 'lunchtime' },
];

export const UNIT9_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u9c1', phrase: 'open your lunch box', ipa: '/ˈəʊ.pən jɔː ˈlʌntʃ bɒks/', category: 'Action', definitionEn: 'Lift the lid of your lunch box to eat', meaningVi: 'Mở hộp cơm trưa của bạn ra', example: "It's lunchtime! Open your lunch box!", exampleVi: 'Đến giờ ăn trưa rồi! Mở hộp cơm trưa ra nào!' },
  { id: 'u9c2', phrase: "I've got a sandwich", ipa: '/aɪv ɡɒt ə ˈsæn.wɪdʒ/', category: 'Grammar', definitionEn: 'Saying you have one sandwich for lunch', meaningVi: 'Mình có một cái bánh mì kẹp', example: "I've got a sandwich and two drinks.", exampleVi: 'Mình có một cái bánh mì kẹp và hai đồ uống.' },
  { id: 'u9c3', phrase: 'two drinks', ipa: '/tuː drɪŋks/', category: 'Food', definitionEn: 'Two bottles, cups, or boxes of drink', meaningVi: 'Hai đồ uống', example: "I've got a sandwich and two drinks.", exampleVi: 'Mình có một cái bánh mì kẹp và hai đồ uống.' },
  { id: 'u9c4', phrase: 'a cold drink', ipa: '/ə kəʊld drɪŋk/', category: 'Food', definitionEn: 'A chilled refreshing beverage', meaningVi: 'Một đồ uống mát lạnh', example: "I've got a cold drink in my bag.", exampleVi: 'Mình có một đồ uống mát lạnh trong cặp.' },
  { id: 'u9c5', phrase: 'an apple', ipa: '/ən ˈæp.əl/', category: 'Article', definitionEn: 'Use "an" before vowel sound /æ/', meaningVi: 'Một quả táo', example: "I've got an apple, but I haven't got a banana.", exampleVi: 'Mình có một quả táo, nhưng mình không có quả chuối nào.' },
  { id: 'u9c6', phrase: 'a banana', ipa: '/ə bəˈnɑː.nə/', category: 'Article', definitionEn: 'Use "a" before consonant sound /b/', meaningVi: 'Một quả chuối', example: "I haven't got a banana today.", exampleVi: 'Hôm nay mình không có quả chuối nào.' },
  { id: 'u9c7', phrase: 'a tasty biscuit', ipa: '/ə ˈteɪ.sti ˈbɪs.kɪt/', category: 'Food', definitionEn: 'A delicious crisp sweet biscuit', meaningVi: 'Một chiếc bánh quy ngon', example: 'This is a tasty biscuit for you.', exampleVi: 'Đây là chiếc bánh quy ngon dành cho bạn.' },
  { id: 'u9c8', phrase: 'a red tomato', ipa: '/ə red təˈmɑː.təʊ/', category: 'Food', definitionEn: 'A bright ripe red tomato', meaningVi: 'Một quả cà chua đỏ', example: "I've got a red tomato in my sandwich.", exampleVi: 'Mình có một quả cà chua đỏ trong bánh mì kẹp.' },
  { id: 'u9c9', phrase: 'a juicy pear', ipa: '/ə ˈdʒuː.si peər/', category: 'Food', definitionEn: 'A sweet pear full of fresh juice', meaningVi: 'Một quả lê mọng nước', example: "I've got a juicy pear for lunch.", exampleVi: 'Mình có một quả lê mọng nước cho bữa trưa.' },
  { id: 'u9c10', phrase: 'some grapes', ipa: '/sʌm ɡreɪps/', category: 'Food', definitionEn: 'A small bunch of sweet grapes', meaningVi: 'Một ít quả nho', example: "I've got some grapes and two biscuits.", exampleVi: 'Mình có một ít nho và hai cái bánh quy.' },
  { id: 'u9c11', phrase: 'a yellow pineapple', ipa: '/ə ˈjel.əʊ ˈpaɪnˌæp.əl/', category: 'Food', definitionEn: 'A sweet golden tropical pineapple', meaningVi: 'Một quả dứa màu vàng', example: "I've got a yellow pineapple on the table.", exampleVi: 'Mình có một quả dứa màu vàng trên bàn.' },
  { id: 'u9c12', phrase: 'three cherries', ipa: '/θriː ˈtʃer.iz/', category: 'Food', definitionEn: 'Three small glossy red cherries', meaningVi: 'Ba quả anh đào', example: 'I have got three cherries in my box.', exampleVi: 'Mình có ba quả anh đào trong hộp.' },
  { id: 'u9c13', phrase: 'an egg', ipa: '/ən eg/', category: 'Article', definitionEn: 'Use "an" before vowel sound /e/', meaningVi: 'Một quả trứng', example: "I haven't got an egg today.", exampleVi: 'Hôm nay mình không có quả trứng nào.' },
  { id: 'u9c14', phrase: 'an orange', ipa: '/ən ˈɒr.ɪndʒ/', category: 'Article', definitionEn: 'Use "an" before vowel sound /ɒ/', meaningVi: 'Một quả cam', example: 'This is an orange from my lunch box.', exampleVi: 'Đây là một quả cam từ hộp cơm của mình.' },
  { id: 'u9c15', phrase: 'share with you', ipa: '/ʃeər wɪð juː/', category: 'Expression', definitionEn: 'Kind phrase when giving some of your food to a friend', meaningVi: 'Chia sẻ với bạn', example: 'I am happy to share with you.', exampleVi: 'Mình rất vui khi được chia sẻ với bạn.' },
  { id: 'u9c16', phrase: "it's lunchtime", ipa: '/ɪts ˈlʌntʃ.taɪm/', category: 'Expression', definitionEn: 'Announcement that it is time to eat lunch', meaningVi: 'Đến giờ ăn trưa rồi', example: "It's lunchtime, let's open our boxes.", exampleVi: 'Đến giờ ăn trưa rồi, chúng mình cùng mở hộp nhé.' },
  { id: 'u9c17', phrase: "I haven't got", ipa: '/aɪ ˈhæv.ənt ɡɒt/', category: 'Grammar', definitionEn: 'Negative phrase meaning I do not have', meaningVi: 'Mình không có', example: "I haven't got my lunch box today.", exampleVi: 'Hôm nay mình không mang hộp cơm trưa.' },
  { id: 'u9c18', phrase: 'two sandwiches', ipa: '/tuː ˈsæn.wɪdʒ.ɪz/', category: 'Food', definitionEn: 'Plural form of sandwich (add -es)', meaningVi: 'Hai cái bánh mì kẹp', example: "I've got two sandwiches in my lunch box.", exampleVi: 'Mình có hai cái bánh mì kẹp trong hộp cơm.' },
  { id: 'u9c19', phrase: 'my lunch box', ipa: '/maɪ ˈlʌntʃ bɒks/', category: 'Possessive', definitionEn: 'The lunch box that belongs to me', meaningVi: 'Hộp cơm trưa của mình', example: "Oh no! I haven't got my lunch box today.", exampleVi: 'Ôi không! Hôm nay mình không có hộp cơm trưa.' },
  { id: 'u9c20', phrase: 'have got', ipa: '/hæv ɡɒt/', category: 'Grammar', definitionEn: 'Used to express possession of food or things', meaningVi: 'Có (sở hữu)', example: "I've got a pear and an apple.", exampleVi: 'Mình có một quả lê và một quả táo.' },
];

export const UNIT9_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u9t1', promptVi: 'Mình có một cái bánh mì kẹp và hai đồ uống.', tokens: ["I've got", 'a sandwich', 'and', 'two drinks.'], sentence: "I've got a sandwich and two drinks." },
  { id: 'u9t2', promptVi: 'Mình có một quả táo.', tokens: ["I've", 'got', 'an', 'apple.'], sentence: "I've got an apple." },
  { id: 'u9t3', promptVi: 'Mình không có hộp cơm trưa hôm nay.', tokens: ["I haven't", 'got', 'my lunch box', 'today.'], sentence: "I haven't got my lunch box today." },
  { id: 'u9t4', promptVi: 'Hãy mở hộp cơm trưa của bạn ra!', tokens: ['Open', 'your', 'lunch', 'box!'], sentence: 'Open your lunch box!' },
  { id: 'u9t5', promptVi: 'Mình không có quả trứng nào.', tokens: ['I', "haven't got", 'an', 'egg.'], sentence: "I haven't got an egg." },
  { id: 'u9t6', promptVi: 'Mình có một ít quả nho.', tokens: ["I've", 'got', 'some', 'grapes.'], sentence: "I've got some grapes." },
  { id: 'u9t7', promptVi: 'Đây là một quả cam.', tokens: ['This', 'is', 'an', 'orange.'], sentence: 'This is an orange.' },
  { id: 'u9t8', promptVi: 'Mình rất vui khi được chia sẻ với bạn.', tokens: ['I am', 'happy', 'to share', 'with you.'], sentence: 'I am happy to share with you.' },
];

export const UNIT9_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u9-col-1',
    title: 'Set 1: Lunch Box Basics',
    questions: [
      { id: 'u9cq1', question: 'Nghĩa đúng của "open your lunch box" là gì?', options: ['Mở hộp cơm trưa của bạn ra', 'Đóng cửa chính lại', 'Đi lấy đôi tất sạch', 'Mặc áo khoác vào'], answer: 'Mở hộp cơm trưa của bạn ra', explanationEn: 'Open = lift open; lunch box = box carrying lunch.', explanationVi: 'open your lunch box = mở hộp cơm trưa của bạn ra.' },
      { id: 'u9cq2', question: 'Chọn cụm từ chỉ "một đồ uống mát lạnh":', options: ['a cold drink', 'a tasty biscuit', 'a juicy pear', 'an orange'], answer: 'a cold drink', explanationEn: 'Cold drink = a refreshing chilled beverage.', explanationVi: 'cold = mát lạnh; drink = đồ uống.' },
      { id: 'u9cq3', question: '"I\'ve got a sandwich and two drinks." nghĩa là:', options: ['Mình có một bánh mì kẹp và hai đồ uống.', 'Mình không có quả chuối nào.', 'Mình có ba quả anh đào.', 'Đây là một quả cam.'], answer: 'Mình có một bánh mì kẹp và hai đồ uống.', explanationEn: 'Sandwich = bánh mì kẹp; two drinks = hai đồ uống.', explanationVi: "I've got = mình có; a sandwich and two drinks = một bánh mì kẹp và hai đồ uống." },
      { id: 'u9cq4', question: 'Số nhiều đúng của "sandwich" là:', options: ['two sandwiches', 'two sandwichs', 'a sandwiches', 'two sandwich'], answer: 'two sandwiches', explanationEn: 'Nouns ending in -ch add -es in plural form.', explanationVi: 'sandwich tận cùng là -ch nên thêm -es: two sandwiches.' },
      { id: 'u9cq5', question: 'Hoàn thành: "This is a ___ biscuit."', options: ['tasty', 'open', 'share', 'today'], answer: 'tasty', explanationEn: 'Tasty is an adjective describing good-tasting food.', explanationVi: 'tasty (ngon) bổ nghĩa cho danh từ biscuit (bánh quy).' },
    ],
  },
  {
    id: 'u9-col-2',
    title: 'Set 2: Fruits & Articles',
    questions: [
      { id: 'u9cq6', question: 'Chọn mạo từ đúng trước "apple":', options: ['an apple', 'a apple', 'some apple', 'two apple'], answer: 'an apple', explanationEn: 'Use "an" before vowel sound /æ/ in apple.', explanationVi: 'apple bắt đầu bằng nguyên âm nên dùng "an apple".' },
      { id: 'u9cq7', question: 'Chọn mạo từ đúng trước "orange":', options: ['an orange', 'a orange', 'an banana', 'a egg'], answer: 'an orange', explanationEn: 'Orange starts with vowel sound /ɒ/ -> an orange.', explanationVi: 'orange bắt đầu bằng nguyên âm nên dùng "an orange".' },
      { id: 'u9cq8', question: 'Chọn mạo từ đúng trước "egg":', options: ['an egg', 'a egg', 'an pear', 'a apple'], answer: 'an egg', explanationEn: 'Egg starts with vowel sound /e/ -> an egg.', explanationVi: 'egg bắt đầu bằng nguyên âm nên dùng "an egg".' },
      { id: 'u9cq9', question: '"a juicy pear" nghĩa là gì?', options: ['Một quả lê mọng nước', 'Một quả dứa vàng', 'Một quả cà chua đỏ', 'Một quả chuối chín'], answer: 'Một quả lê mọng nước', explanationEn: 'Juicy = full of juice; pear = quả lê.', explanationVi: 'juicy = mọng nước; pear = quả lê.' },
      { id: 'u9cq10', question: 'Nghĩa đúng của "a yellow pineapple" là:', options: ['Một quả dứa màu vàng', 'Một quả táo màu đỏ', 'Một ít quả nho', 'Ba quả anh đào'], answer: 'Một quả dứa màu vàng', explanationEn: 'Yellow = màu vàng; pineapple = quả dứa.', explanationVi: 'pineapple = quả dứa; yellow = màu vàng.' },
    ],
  },
  {
    id: 'u9-col-3',
    title: 'Set 3: Sharing at Lunchtime',
    questions: [
      { id: 'u9cq11', question: 'Hoàn thành: "I am happy to ___ with you."', options: ['share', 'drink', 'open', 'lunch box'], answer: 'share', explanationEn: 'To share with you = to kindly give some food to a friend.', explanationVi: 'share with you = chia sẻ với bạn.' },
      { id: 'u9cq12', question: '"It\'s lunchtime, let\'s open our boxes." nghĩa là:', options: ['Đến giờ ăn trưa rồi, cùng mở hộp cơm nhé.', 'Mình không mang hộp cơm hôm nay.', 'Mình có một quả cà chua.', 'Mình có ba quả anh đào.'], answer: 'Đến giờ ăn trưa rồi, cùng mở hộp cơm nhé.', explanationEn: 'Lunchtime = the time to eat lunch.', explanationVi: "It's lunchtime = đến giờ ăn trưa rồi." },
      { id: 'u9cq13', question: 'Cụm từ nào chỉ "một ít quả nho"?', options: ['some grapes', 'an orange', 'a banana', 'three cherries'], answer: 'some grapes', explanationEn: 'Use "some" with plural fruit like grapes.', explanationVi: 'some grapes = một ít quả nho.' },
      { id: 'u9cq14', question: 'Nghĩa đúng của "three cherries" là:', options: ['Ba quả anh đào', 'Ba quả trứng', 'Ba quả lê', 'Ba quả cà chua'], answer: 'Ba quả anh đào', explanationEn: 'Cherries = small round red fruits (quả anh đào).', explanationVi: 'three cherries = ba quả anh đào.' },
      { id: 'u9cq15', question: 'Khi quên hộp cơm trưa, bạn nói:', options: ["I haven't got my lunch box today.", "I've got a red tomato.", 'This is a tasty biscuit.', 'Open your lunch box!'], answer: "I haven't got my lunch box today.", explanationEn: "Use I haven't got when you do not have something.", explanationVi: "I haven't got my lunch box today. = Hôm nay mình không mang hộp cơm trưa." },
    ],
  },
  {
    id: 'u9-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u9cq16', question: 'Từ nào là "quả cà chua đỏ"?', options: ['a red tomato', 'a cold drink', 'a tasty biscuit', 'a yellow banana'], answer: 'a red tomato', explanationEn: 'Tomato = quả cà chua.', explanationVi: 'red tomato = quả cà chua đỏ.' },
      { id: 'u9cq17', question: 'Chọn cặp từ trái nghĩa ngữ pháp:', options: ["I've got – I haven't got", 'apple – banana', 'pear – orange', 'sandwich – biscuit'], answer: "I've got – I haven't got", explanationEn: "Positive I've got vs. negative I haven't got.", explanationVi: "I've got (có) đối lập với I haven't got (không có)." },
      { id: 'u9cq18', question: 'Câu nào dùng ĐÚNG "a" và "an"?', options: ["I've got an apple and a banana.", "I've got a apple and an banana.", "I've got an pear and a egg.", "I've got a orange and a egg."], answer: "I've got an apple and a banana.", explanationEn: 'an apple (vowel sound) + a banana (consonant sound).', explanationVi: 'apple dùng "an", banana dùng "a".' },
      { id: 'u9cq19', question: 'Chọn nghĩa đúng của "biscuit":', options: ['Bánh quy', 'Bánh mì kẹp', 'Đồ uống', 'Quả trứng'], answer: 'Bánh quy', explanationEn: 'Biscuit = small crisp sweet baked treat.', explanationVi: 'biscuit = bánh quy.' },
      { id: 'u9cq20', question: 'Nghĩa đúng của "I\'ve got a banana." là:', options: ['Mình có một quả chuối.', 'Mình không có quả chuối.', 'Mình có một quả lê.', 'Mình thích chia sẻ.'], answer: 'Mình có một quả chuối.', explanationEn: "I've got = I have got (mình có).", explanationVi: "I've got a banana = Mình có một quả chuối." },
    ],
  },
];

export const UNIT9_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u9-gr-1',
    title: "Set 1: I've got vs. I haven't got",
    focus: 'Expressing Food Possession',
    questions: [
      { id: 'u9gq1', question: 'I ___ got a sandwich and two drinks.', options: ["'ve", 'is', 'am', 'are'], answer: "'ve", explanationEn: "Positive form: I + 've + got + [food item].", explanationVi: "Cấu trúc khẳng định: I + 've + got + [món ăn]." },
      { id: 'u9gq2', question: "I ___ got my lunch box today. (không có)", options: ["haven't", "'ve", "isn't", "aren't"], answer: "haven't", explanationEn: "Negative form: I + haven't + got + [item].", explanationVi: "Cấu trúc phủ định: I + haven't + got + [đồ vật]." },
      { id: 'u9gq3', question: "I've got an apple, ___ I haven't got a banana.", options: ['but', 'is', 'are', 'an'], answer: 'but', explanationEn: 'Use "but" to connect a positive and negative fact.', explanationVi: 'Dùng "but" (nhưng) để nối ý có và không có.' },
      { id: 'u9gq4', question: "I've ___ a cold drink.", options: ['got', 'get', 'getting', 'gots'], answer: 'got', explanationEn: "Fixed structure: I've got (= I have got).", explanationVi: "Luôn đi kèm \"got\" trong cấu trúc I've got." },
      { id: 'u9gq5', question: "I ___ an egg. Oh no! (✗)", options: ["haven't got", "'ve got", 'is got', 'am got'], answer: "haven't got", explanationEn: "Cross mark (✗) means negative: I haven't got.", explanationVi: "Dấu (✗) nghĩa là không có => I haven't got an egg." },
      { id: 'u9gq6', question: 'I ___ a juicy pear! (✓)', options: ["'ve got", "haven't got", "isn't", 'am'], answer: "'ve got", explanationEn: "Check mark (✓) means positive: I've got.", explanationVi: "Dấu (✓) nghĩa là có => I've got a juicy pear." },
      { id: 'u9gq7', question: "Dạng viết đầy đủ của \"I've got\" là:", options: ['I have got', 'I has got', 'I am got', 'I had got'], answer: 'I have got', explanationEn: "I've = I have.", explanationVi: "I've là viết tắt của I have." },
      { id: 'u9gq8', question: "Dạng viết đầy đủ của \"I haven't got\" là:", options: ['I have not got', 'I has not got', 'I am not got', 'I do not got'], answer: 'I have not got', explanationEn: "haven't = have not.", explanationVi: "haven't là viết tắt của have not." },
      { id: 'u9gq9', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["I've got two sandwiches.", "I's got two sandwiches.", 'I have two got sandwiches.', "I haven't two got drinks."], answer: "I've got two sandwiches.", explanationEn: "Correct pattern: I've got + [food items].", explanationVi: "Cấu trúc đúng: I've got + two sandwiches." },
      { id: 'u9gq10', question: 'Sắp xếp câu: "got / haven\'t / egg / I / an / ."', options: ["I haven't got an egg.", "Haven't I got an egg.", "I got haven't an egg.", "An egg haven't I got."], answer: "I haven't got an egg.", explanationEn: "Negative order: I + haven't + got + an + egg.", explanationVi: "Thứ tự chuẩn: I + haven't + got + an + egg." },
    ],
  },
  {
    id: 'u9-gr-2',
    title: 'Set 2: Articles a vs. an',
    focus: 'Vowel & Consonant Sounds',
    questions: [
      { id: 'u9gq11', question: "I've got ___ apple.", options: ['an', 'a', 'two', 'are'], answer: 'an', explanationEn: '"apple" starts with vowel sound /æ/ -> use "an".', explanationVi: 'apple bắt đầu bằng nguyên âm (a) nên dùng "an".' },
      { id: 'u9gq12', question: "I've got ___ orange.", options: ['an', 'a', 'two', 'is'], answer: 'an', explanationEn: '"orange" starts with vowel sound /ɒ/ -> use "an".', explanationVi: 'orange bắt đầu bằng nguyên âm (o) nên dùng "an".' },
      { id: 'u9gq13', question: "I haven't got ___ egg.", options: ['an', 'a', 'three', 'are'], answer: 'an', explanationEn: '"egg" starts with vowel sound /e/ -> use "an".', explanationVi: 'egg bắt đầu bằng nguyên âm (e) nên dùng "an".' },
      { id: 'u9gq14', question: "I've got ___ sandwich.", options: ['a', 'an', 'two', 'some'], answer: 'a', explanationEn: '"sandwich" starts with consonant sound /s/ -> use "a".', explanationVi: 'sandwich bắt đầu bằng phụ âm (s) nên dùng "a".' },
      { id: 'u9gq15', question: "I've got ___ banana.", options: ['a', 'an', 'two', 'are'], answer: 'a', explanationEn: '"banana" starts with consonant sound /b/ -> use "a".', explanationVi: 'banana bắt đầu bằng phụ âm (b) nên dùng "a".' },
      { id: 'u9gq16', question: "I've got ___ pear.", options: ['a', 'an', 'three', 'some'], answer: 'a', explanationEn: '"pear" starts with consonant sound /p/ -> use "a".', explanationVi: 'pear bắt đầu bằng phụ âm (p) nên dùng "a".' },
      { id: 'u9gq17', question: "I've got ___ tomato.", options: ['a', 'an', 'two', 'are'], answer: 'a', explanationEn: '"tomato" starts with consonant sound /t/ -> use "a".', explanationVi: 'tomato bắt đầu bằng phụ âm (t) nên dùng "a".' },
      { id: 'u9gq18', question: 'This is ___ tasty biscuit.', options: ['a', 'an', 'two', 'some'], answer: 'a', explanationEn: '"tasty" starts with consonant sound /t/ -> use "a".', explanationVi: 'Từ ngay sau mạo từ là "tasty" (phụ âm t) nên dùng "a".' },
      { id: 'u9gq19', question: "I've got ___ yellow pineapple.", options: ['a', 'an', 'three', 'is'], answer: 'a', explanationEn: '"yellow" starts with consonant sound /j/ -> use "a".', explanationVi: 'yellow bắt đầu bằng phụ âm (y) nên dùng "a".' },
      { id: 'u9gq20', question: 'Nhóm từ nào đều đi với "an"?', options: ['apple, orange, egg', 'pear, banana, sandwich', 'tomato, biscuit, drink', 'pineapple, pear, lunch box'], answer: 'apple, orange, egg', explanationEn: 'All three start with vowel sounds (a, o, e).', explanationVi: 'Cả 3 từ apple, orange, egg đều bắt đầu bằng nguyên âm nên dùng "an".' },
    ],
  },
  {
    id: 'u9-gr-3',
    title: 'Set 3: Singular vs. Plural Food',
    focus: 'a / an vs. numbers / some',
    questions: [
      { id: 'u9gq21', question: "I've got ___ grapes.", options: ['some', 'a', 'an', 'is'], answer: 'some', explanationEn: '"grapes" is plural -> use "some", not "a/an".', explanationVi: 'grapes là số nhiều nên dùng "some" (một ít), không dùng "a/an".' },
      { id: 'u9gq22', question: 'I have got three ___.', options: ['cherries', 'cherry', 'a cherry', 'an cherry'], answer: 'cherries', explanationEn: 'With number "three", use plural "cherries".', explanationVi: 'Sau số đếm "three" cần danh từ số nhiều: cherries.' },
      { id: 'u9gq23', question: "I've got two ___.", options: ['sandwiches', 'sandwich', 'a sandwich', 'an sandwich'], answer: 'sandwiches', explanationEn: 'Number "two" requires plural "sandwiches".', explanationVi: 'Sau "two" cần danh từ số nhiều: sandwiches.' },
      { id: 'u9gq24', question: "I've got a sandwich and two ___.", options: ['drinks', 'drink', 'a drink', 'an drink'], answer: 'drinks', explanationEn: 'Plural of drink is drinks.', explanationVi: 'Sau "two" dùng số nhiều: two drinks.' },
      { id: 'u9gq25', question: 'Câu nào ĐÚNG?', options: ["I've got some grapes.", "I've got a grapes.", "I've got an grapes.", "I've got a two drinks."], answer: "I've got some grapes.", explanationEn: 'Never put "a/an" before plural nouns.', explanationVi: 'Không dùng "a/an" trước danh từ số nhiều (grapes).' },
      { id: 'u9gq26', question: '___ your lunch box!', options: ['Open', 'Opens', 'Opening', 'An'], answer: 'Open', explanationEn: 'Use base verb "Open" for a command.', explanationVi: 'Câu mệnh lệnh bắt đầu bằng động từ nguyên thể: Open your lunch box!' },
      { id: 'u9gq27', question: "I've got ___ apple and ___ pear.", options: ['an / a', 'a / an', 'a / a', 'an / an'], answer: 'an / a', explanationEn: 'apple -> an; pear -> a.', explanationVi: 'apple (nguyên âm) => an; pear (phụ âm) => a.' },
      { id: 'u9gq28', question: "I've got ___ banana and ___ orange.", options: ['a / an', 'an / a', 'a / a', 'an / an'], answer: 'a / an', explanationEn: 'banana -> a; orange -> an.', explanationVi: 'banana (phụ âm) => a; orange (nguyên âm) => an.' },
      { id: 'u9gq29', question: 'I am happy to ___ with you.', options: ['share', 'shares', 'sharing', 'egg'], answer: 'share', explanationEn: 'After "happy to", use the base verb (share).', explanationVi: 'Sau "happy to" dùng động từ nguyên thể: share.' },
      { id: 'u9gq30', question: 'Chọn câu sai cần sửa:', options: ["I've got a egg.", "I've got an egg.", "I've got a tomato.", "I've got an apple."], answer: "I've got a egg.", explanationEn: '"egg" starts with vowel sound -> must be "an egg".', explanationVi: '"egg" bắt đầu bằng nguyên âm nên phải sửa thành "an egg".' },
    ],
  },
  {
    id: 'u9-gr-4',
    title: 'Set 4: Unit 9 Mastery Challenge',
    focus: 'Full Lunchtime Grammar Review',
    questions: [
      { id: 'u9gq31', question: 'Chọn câu ĐÚNG hoàn toàn:', options: ["I've got an apple, but I haven't got a banana.", "I've got a apple, but I haven't got an banana.", "I haven't an apple got.", "I've a pear got."], answer: "I've got an apple, but I haven't got a banana.", explanationEn: "Correct use of I've got, I haven't got, an apple, and a banana.", explanationVi: "Đúng hoàn toàn cấu trúc có/không có và mạo từ an/a." },
      { id: 'u9gq32', question: 'Hoàn thành: "It\'s ___, let\'s open our boxes."', options: ['lunchtime', 'egg', 'share', 'banana'], answer: 'lunchtime', explanationEn: 'Lunchtime = the time to eat lunch.', explanationVi: "It's lunchtime = Đến giờ ăn trưa rồi." },
      { id: 'u9gq33', question: 'Dịch: "Mình có một cái bánh mì kẹp và hai đồ uống."', options: ["I've got a sandwich and two drinks.", "I haven't got a sandwich and two drinks.", "I've got two sandwiches and a drink.", 'This is a tasty biscuit.'], answer: "I've got a sandwich and two drinks.", explanationEn: 'Matches Unit 9 key grammar example.', explanationVi: "Câu chuẩn Unit 9: I've got a sandwich and two drinks." },
      { id: 'u9gq34', question: 'Dịch: "Hôm nay mình không mang hộp cơm trưa."', options: ["I haven't got my lunch box today.", "I've got my lunch box today.", 'Open your lunch box!', "It's lunchtime."], answer: "I haven't got my lunch box today.", explanationEn: "Negative possession: I haven't got my lunch box today.", explanationVi: "I haven't got my lunch box today. = Hôm nay mình không có hộp cơm trưa." },
      { id: 'u9gq35', question: "___ got an orange and a biscuit.", options: ["I've", "I'm", "She're", "It've"], answer: "I've", explanationEn: "I've got = I have got.", explanationVi: "Đi với \"got\" phải dùng \"I've\"." },
      { id: 'u9gq36', question: 'Chọn mạo từ đúng: "I haven\'t got ___ pineapple."', options: ['a', 'an', 'two', 'some'], answer: 'a', explanationEn: '"pineapple" starts with consonant sound /p/ -> a.', explanationVi: 'pineapple bắt đầu bằng phụ âm (p) nên dùng "a".' },
      { id: 'u9gq37', question: 'Từ nào KHÔNG dùng với "an"?', options: ['tomato', 'apple', 'orange', 'egg'], answer: 'tomato', explanationEn: 'Tomato starts with consonant /t/ -> a tomato.', explanationVi: 'tomato dùng "a"; 3 từ còn lại đều bắt đầu bằng nguyên âm nên dùng "an".' },
      { id: 'u9gq38', question: 'Sắp xếp: "got / an / I\'ve / orange / ."', options: ["I've got an orange.", "An orange I've got.", "Got I've an orange.", "I've an orange got."], answer: "I've got an orange.", explanationEn: "Order: I've + got + an + orange.", explanationVi: "Trật tự chuẩn: I've got an orange." },
      { id: 'u9gq39', question: 'Khi bạn chia sẻ đồ ăn cho bạn bè, bạn nói:', options: ['I am happy to share with you.', "I haven't got a banana.", 'Are these his trousers?', 'Is she in the kitchen?'], answer: 'I am happy to share with you.', explanationEn: 'Kind sharing expression from Unit 9.', explanationVi: 'I am happy to share with you. = Mình rất vui khi được chia sẻ với bạn.' },
      { id: 'u9gq40', question: 'Ghép đúng: "I\'ve got ___ grapes and ___ cherries."', options: ['some / three', 'a / an', 'an / a', 'is / are'], answer: 'some / three', explanationEn: 'Both grapes and cherries are plural nouns.', explanationVi: 'grapes và cherries đều là số nhiều nên chọn some / three.' },
    ],
  },
];
