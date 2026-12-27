import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT7_SHEETS = {
  basics: '/src/assets/images/u7_grid_basics_1798358092986.jpg',
  outerwear: '/src/assets/images/u7_grid_outerwear_1798111316748.jpg',
  setsColour: '/src/assets/images/u7_grid_sets_colour_1798111317625.jpg',
  actions: '/src/assets/images/u7_grid_actions_1798358093361.jpg',
} as const;

export const UNIT7_GRAMMAR_BANNER = '/src/assets/images/u7_grid_sets_colour_1798111317625.jpg';

export type Unit7SheetKey = keyof typeof UNIT7_SHEETS;

export const UNIT7_PHOTO_MAP: Record<string, { sheet: Unit7SheetKey; quad: SheetQuadrant }> = {
  dress: { sheet: 'basics', quad: 'tl' },
  socks: { sheet: 'basics', quad: 'tr' },
  'T-shirt': { sheet: 'basics', quad: 'bl' },
  trousers: { sheet: 'basics', quad: 'br' },
  shorts: { sheet: 'outerwear', quad: 'tl' },
  shoes: { sheet: 'outerwear', quad: 'tr' },
  coat: { sheet: 'outerwear', quad: 'bl' },
  cardigan: { sheet: 'outerwear', quad: 'br' },
  tracksuit: { sheet: 'setsColour', quad: 'tl' },
  clothes: { sheet: 'setsColour', quad: 'tr' },
  colour: { sheet: 'setsColour', quad: 'bl' },
  clean: { sheet: 'setsColour', quad: 'br' },
  wear: { sheet: 'actions', quad: 'tl' },
  'put on': { sheet: 'actions', quad: 'tr' },
  'take off': { sheet: 'actions', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 7 sheet */
export const UNIT7_VOCAB: VocabEntry[] = [
  { id: 701, word: 'dress', ipa: '/dres/', pos: 'n.', definitionEn: 'A one-piece piece of clothing worn by a girl or woman', meaningVi: 'Váy liền', example: "Look, this is Rosy's dress.", exampleVi: 'Nhìn kìa, đây là chiếc váy liền của Rosy.', visualType: 'noun', visualValue: 'dress' },
  { id: 702, word: 'socks', ipa: '/sɒks/', pos: 'n.', definitionEn: 'Soft garments worn on the feet inside shoes', meaningVi: 'Đôi tất', example: 'Are these her white socks?', exampleVi: 'Đây có phải đôi tất trắng của cô ấy không?', visualType: 'noun', visualValue: 'socks' },
  { id: 703, word: 'T-shirt', ipa: '/ˈtiː.ʃɜːt/', pos: 'n.', definitionEn: 'A short-sleeved casual cotton top', meaningVi: 'Áo phông', example: 'His T-shirt is green and orange.', exampleVi: 'Áo phông của anh ấy màu xanh lá và cam.', visualType: 'noun', visualValue: 'T-shirt' },
  { id: 704, word: 'trousers', ipa: '/ˈtraʊ.zəz/', pos: 'n.', definitionEn: 'A garment covering the body from the waist to the ankles', meaningVi: 'Quần dài', example: "They aren't his trousers.", exampleVi: 'Chúng không phải là quần dài của anh ấy.', visualType: 'noun', visualValue: 'trousers' },
  { id: 705, word: 'shorts', ipa: '/ʃɔːts/', pos: 'n.', definitionEn: 'Short trousers that end above the knees', meaningVi: 'Quần đùi, quần short', example: "They're my orange shorts!", exampleVi: 'Chúng là chiếc quần đùi màu cam của mình!', visualType: 'noun', visualValue: 'shorts' },
  { id: 706, word: 'shoes', ipa: '/ʃuːz/', pos: 'n.', definitionEn: 'Coverings worn on the feet outdoors', meaningVi: 'Đôi giày', example: 'Put on your black shoes.', exampleVi: 'Hãy đi đôi giày màu đen của con vào.', visualType: 'noun', visualValue: 'shoes' },
  { id: 707, word: 'coat', ipa: '/kəʊt/', pos: 'n.', definitionEn: 'A warm outer garment with sleeves worn outdoors', meaningVi: 'Áo khoác dáng dài', example: 'Put on your coat, please.', exampleVi: 'Làm ơn mặc áo khoác vào nhé.', visualType: 'noun', visualValue: 'coat' },
  { id: 708, word: 'cardigan', ipa: '/ˈkɑː.dɪ.ɡən/', pos: 'n.', definitionEn: 'A knitted jacket fastened at the front with buttons', meaningVi: 'Áo len cài cúc', example: 'She has got a pink cardigan.', exampleVi: 'Cô ấy có một chiếc áo len cài cúc màu hồng.', visualType: 'noun', visualValue: 'cardigan' },
  { id: 709, word: 'tracksuit', ipa: '/ˈtræk.sjuːt/', pos: 'n.', definitionEn: 'A warm loose jacket and trousers worn for sport', meaningVi: 'Bộ đồ thể thao', example: "Where's my tracksuit?", exampleVi: 'Bộ đồ thể thao của mình đâu rồi?', visualType: 'noun', visualValue: 'tracksuit' },
  { id: 710, word: 'clothes', ipa: '/kləʊðz/', pos: 'n.', definitionEn: 'Items worn to cover the body', meaningVi: 'Quần áo', example: 'Help! Put away the clothes.', exampleVi: 'Giúp với! Hãy cất gọn quần áo đi.', visualType: 'noun', visualValue: 'clothes' },
  { id: 711, word: 'wear', ipa: '/weər/', pos: 'v.', definitionEn: 'To have clothing or shoes on your body', meaningVi: 'Mặc', example: 'I wear my favourite dress.', exampleVi: 'Mình mặc chiếc váy yêu thích của mình.', visualType: 'noun', visualValue: 'wear' },
  { id: 712, word: 'put on', ipa: '/pʊt ɒn/', pos: 'phr. v.', definitionEn: 'To place clothing or shoes onto your body', meaningVi: 'Mặc vào, đi vào', example: 'Put on your coat, it is cold.', exampleVi: 'Mặc áo khoác vào đi, trời lạnh rồi.', visualType: 'noun', visualValue: 'put on' },
  { id: 713, word: 'take off', ipa: '/teɪk ɒf/', pos: 'phr. v.', definitionEn: 'To remove clothing or shoes from your body', meaningVi: 'Cởi ra', example: 'Take off your shoes at home.', exampleVi: 'Hãy cởi giày khi ở nhà.', visualType: 'noun', visualValue: 'take off' },
  { id: 714, word: 'colour', ipa: '/ˈkʌl.ər/', pos: 'n.', definitionEn: 'Red, blue, green, yellow, and other shades', meaningVi: 'Màu sắc', example: 'What colour are these trousers?', exampleVi: 'Chiếc quần dài này màu gì?', visualType: 'noun', visualValue: 'colour' },
  { id: 715, word: 'clean', ipa: '/kliːn/', pos: 'adj.', definitionEn: 'Free from dirt or marks; fresh and neat', meaningVi: 'Sạch sẽ', example: 'My white socks are clean.', exampleVi: 'Đôi tất trắng của mình rất sạch sẽ.', visualType: 'noun', visualValue: 'clean' },
];

export const UNIT7_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u7c1', phrase: "Rosy's dress", ipa: '/ˈrəʊ.ziz dres/', category: 'Possessive', definitionEn: 'The dress that belongs to Rosy', meaningVi: 'Chiếc váy của Rosy', example: "Look, this is Rosy's dress.", exampleVi: 'Nhìn kìa, đây là chiếc váy của Rosy.' },
  { id: 'u7c2', phrase: 'her white socks', ipa: '/hɜː waɪt sɒks/', category: 'Clothing', definitionEn: 'White socks belonging to a girl or woman', meaningVi: 'Đôi tất trắng của cô ấy', example: 'Are these her white socks?', exampleVi: 'Đây có phải đôi tất trắng của cô ấy không?' },
  { id: 'u7c3', phrase: 'his T-shirt', ipa: '/hɪz ˈtiː.ʃɜːt/', category: 'Clothing', definitionEn: 'A T-shirt belonging to a boy or man', meaningVi: 'Áo phông của anh ấy', example: 'His T-shirt is green and orange.', exampleVi: 'Áo phông của anh ấy màu xanh lá và cam.' },
  { id: 'u7c4', phrase: 'his trousers', ipa: '/hɪz ˈtraʊ.zəz/', category: 'Clothing', definitionEn: 'Long trousers belonging to a boy or man', meaningVi: 'Quần dài của anh ấy', example: "Are these his trousers? No, they aren't.", exampleVi: 'Đây có phải quần dài của anh ấy không? Không phải.' },
  { id: 'u7c5', phrase: 'my orange shorts', ipa: '/maɪ ˈɒr.ɪndʒ ʃɔːts/', category: 'Clothing', definitionEn: 'Orange shorts that belong to me', meaningVi: 'Quần đùi màu cam của mình', example: "They're my orange shorts!", exampleVi: 'Chúng là chiếc quần đùi màu cam của mình!' },
  { id: 'u7c6', phrase: 'black shoes', ipa: '/blæk ʃuːz/', category: 'Clothing', definitionEn: 'A pair of shoes that are black', meaningVi: 'Đôi giày màu đen', example: 'Put on your black shoes for school.', exampleVi: 'Đi đôi giày màu đen để đi học nhé.' },
  { id: 'u7c7', phrase: 'put on your coat', ipa: '/pʊt ɒn jɔː kəʊt/', category: 'Action', definitionEn: 'Wear your warm coat before going out', meaningVi: 'Mặc áo khoác vào', example: 'Put on your coat, it is cold outside.', exampleVi: 'Mặc áo khoác vào đi, ngoài trời lạnh lắm.' },
  { id: 'u7c8', phrase: 'a pink cardigan', ipa: '/ə pɪŋk ˈkɑː.dɪ.ɡən/', category: 'Clothing', definitionEn: 'A pink knitted button-up jacket', meaningVi: 'Chiếc áo len cài cúc màu hồng', example: 'She has got a pink cardigan.', exampleVi: 'Cô ấy có một chiếc áo len cài cúc màu hồng.' },
  { id: 'u7c9', phrase: 'blue tracksuit', ipa: '/bluː ˈtræk.sjuːt/', category: 'Clothing', definitionEn: 'A matching blue sports jacket and trousers', meaningVi: 'Bộ đồ thể thao màu xanh dương', example: 'He wears a blue tracksuit for PE.', exampleVi: 'Anh ấy mặc bộ đồ thể thao xanh dương khi học thể dục.' },
  { id: 'u7c10', phrase: 'put away the clothes', ipa: '/pʊt əˈweɪ ðə kləʊðz/', category: 'Action', definitionEn: 'Tidy and fold clothes into the wardrobe', meaningVi: 'Cất gọn quần áo', example: 'Help Mum put away the clothes.', exampleVi: 'Hãy giúp mẹ cất gọn quần áo nhé.' },
  { id: 'u7c11', phrase: 'take off your shoes', ipa: '/teɪk ɒf jɔː ʃuːz/', category: 'Action', definitionEn: 'Remove your shoes when coming indoors', meaningVi: 'Cởi giày ra', example: 'Take off your shoes at the front door.', exampleVi: 'Cởi giày ra ở cửa chính nhé.' },
  { id: 'u7c12', phrase: 'wear a dress', ipa: '/weər ə dres/', category: 'Action', definitionEn: 'Be dressed in a dress', meaningVi: 'Mặc váy liền', example: 'She likes to wear a dress to the party.', exampleVi: 'Cô ấy thích mặc váy đến bữa tiệc.' },
  { id: 'u7c13', phrase: 'favourite clothes', ipa: '/ˈfeɪ.vər.ɪt kləʊðz/', category: 'Expression', definitionEn: 'The clothes you love wearing the most', meaningVi: 'Quần áo yêu thích', example: 'I wear my favourite clothes on Sunday.', exampleVi: 'Mình mặc bộ quần áo yêu thích vào Chủ nhật.' },
  { id: 'u7c14', phrase: 'what colour', ipa: '/wɒt ˈkʌl.ər/', category: 'Grammar', definitionEn: 'Question phrase asking about the shade of something', meaningVi: 'Màu gì', example: 'What colour are these trousers?', exampleVi: 'Chiếc quần dài này màu gì?' },
  { id: 'u7c15', phrase: 'clean socks', ipa: '/kliːn sɒks/', category: 'Clothing', definitionEn: 'Freshly washed, spotless socks', meaningVi: 'Đôi tất sạch sẽ', example: 'Put on your clean socks every morning.', exampleVi: 'Đi đôi tất sạch sẽ mỗi buổi sáng nhé.' },
  { id: 'u7c16', phrase: 'this is her dress', ipa: '/ðɪs ɪz hɜː dres/', category: 'Grammar', definitionEn: 'Pointing to one dress belonging to her', meaningVi: 'Đây là chiếc váy của cô ấy', example: 'This is her dress on the bed.', exampleVi: 'Đây là chiếc váy của cô ấy ở trên giường.' },
  { id: 'u7c17', phrase: 'these are his shorts', ipa: '/ðiːz ɑː hɪz ʃɔːts/', category: 'Grammar', definitionEn: 'Pointing to shorts (plural) belonging to him', meaningVi: 'Đây là quần đùi của anh ấy', example: 'These are his shorts from football.', exampleVi: 'Đây là quần đùi đá bóng của anh ấy.' },
  { id: 'u7c18', phrase: 'Yes, they are.', ipa: '/jes ðeɪ ɑː/', category: 'Grammar', definitionEn: 'Positive short answer for plural items', meaningVi: 'Đúng rồi, đúng là chúng.', example: 'Are these her shoes? Yes, they are.', exampleVi: 'Đây có phải giày của cô ấy không? Đúng rồi.' },
  { id: 'u7c19', phrase: "No, they aren't.", ipa: '/nəʊ ðeɪ ɑːnt/', category: 'Grammar', definitionEn: 'Negative short answer for plural items', meaningVi: 'Không, không phải chúng.', example: "Are these his trousers? No, they aren't.", exampleVi: 'Đây có phải quần dài của anh ấy không? Không phải.' },
  { id: 'u7c20', phrase: 'green and orange', ipa: '/ɡriːn ənd ˈɒr.ɪndʒ/', category: 'Colour', definitionEn: 'A bright mix of green and orange colours', meaningVi: 'Màu xanh lá và màu cam', example: 'His T-shirt is green and orange.', exampleVi: 'Áo phông của anh ấy màu xanh lá và cam.' },
];

export const UNIT7_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u7t1', promptVi: 'Đây là chiếc váy liền của Rosy.', tokens: ['This', 'is', "Rosy's", 'dress.'], sentence: "This is Rosy's dress." },
  { id: 'u7t2', promptVi: 'Đây có phải quần dài của anh ấy không?', tokens: ['Are', 'these', 'his', 'trousers?'], sentence: 'Are these his trousers?' },
  { id: 'u7t3', promptVi: 'Không, chúng không phải.', tokens: ['No,', 'they', "aren't."], sentence: "No, they aren't." },
  { id: 'u7t4', promptVi: 'Đây là đôi tất trắng của cô ấy.', tokens: ['These', 'are', 'her', 'white socks.'], sentence: 'These are her white socks.' },
  { id: 'u7t5', promptVi: 'Hãy mặc áo khoác vào nhé.', tokens: ['Put', 'on', 'your', 'coat.'], sentence: 'Put on your coat.' },
  { id: 'u7t6', promptVi: 'Hãy cởi giày của bạn ra.', tokens: ['Take', 'off', 'your', 'shoes.'], sentence: 'Take off your shoes.' },
  { id: 'u7t7', promptVi: 'Áo phông của anh ấy màu xanh lá.', tokens: ['His', 'T-shirt', 'is', 'green.'], sentence: 'His T-shirt is green.' },
  { id: 'u7t8', promptVi: 'Đôi tất trắng của mình sạch sẽ.', tokens: ['My', 'white socks', 'are', 'clean.'], sentence: 'My white socks are clean.' },
];

export const UNIT7_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u7-col-1',
    title: 'Set 1: Clothes & Ownership',
    questions: [
      { id: 'u7cq1', question: 'Nghĩa đúng của "her white socks" là gì?', options: ['Đôi tất trắng của cô ấy', 'Đôi giày đen của anh ấy', 'Áo phông của cô ấy', 'Quần dài của bố'], answer: 'Đôi tất trắng của cô ấy', explanationEn: 'Her = belonging to a girl/woman; white socks = white coverings for feet.', explanationVi: 'her = của cô ấy; white socks = đôi tất trắng.' },
      { id: 'u7cq2', question: 'Chọn cụm từ chỉ "quần đùi màu cam của mình":', options: ['my orange shorts', 'his green T-shirt', 'her pink cardigan', 'clean white socks'], answer: 'my orange shorts', explanationEn: 'My = belonging to me; orange shorts = shorts that are orange.', explanationVi: 'my = của mình; orange shorts = quần đùi màu cam.' },
      { id: 'u7cq3', question: '"His T-shirt is green and orange." nghĩa là:', options: ['Áo phông của anh ấy màu xanh lá và cam.', 'Áo khoác của cô ấy màu hồng.', 'Quần dài của anh ấy màu xanh.', 'Giày của mình màu đen.'], answer: 'Áo phông của anh ấy màu xanh lá và cam.', explanationEn: 'His T-shirt = the T-shirt of a boy/man.', explanationVi: 'His T-shirt = áo phông của anh ấy; green and orange = xanh lá và cam.' },
      { id: 'u7cq4', question: 'Cụm từ nào chỉ "chiếc váy của Rosy"?', options: ["Rosy's dress", 'his trousers', 'blue tracksuit', 'clean socks'], answer: "Rosy's dress", explanationEn: "Rosy's dress uses possessive 's.", explanationVi: "Rosy's dress = chiếc váy liền của Rosy." },
      { id: 'u7cq5', question: 'Hoàn thành câu: "She has got a ___."', options: ['pink cardigan', 'put on', 'take off', 'what colour'], answer: 'pink cardigan', explanationEn: 'A singular article "a" requires a singular noun phrase.', explanationVi: 'Sau "a" cần cụm danh từ số ít: a pink cardigan (chiếc áo len cài cúc màu hồng).' },
    ],
  },
  {
    id: 'u7-col-2',
    title: 'Set 2: Dressing Actions',
    questions: [
      { id: 'u7cq6', question: '"Put on your coat." nghĩa là gì?', options: ['Hãy mặc áo khoác vào.', 'Hãy cởi áo khoác ra.', 'Hãy gấp quần áo.', 'Áo khoác của mình sạch rồi.'], answer: 'Hãy mặc áo khoác vào.', explanationEn: 'Put on = place clothes onto your body.', explanationVi: 'put on = mặc vào (ngược nghĩa với take off).' },
      { id: 'u7cq7', question: 'Khi về đến nhà, bạn nên nói câu nào?', options: ['Take off your shoes.', 'Wear a coat in bed.', 'What colour is the coat?', 'Put on your tracksuit.'], answer: 'Take off your shoes.', explanationEn: 'Take off your shoes = remove your shoes indoors.', explanationVi: 'take off your shoes = cởi giày ra.' },
      { id: 'u7cq8', question: 'Cụm từ "put away the clothes" có nghĩa là:', options: ['Cất gọn quần áo', 'Mặc quần áo mới', 'Mua quần áo', 'Giặt đôi tất'], answer: 'Cất gọn quần áo', explanationEn: 'Put away = tidy things back into their place.', explanationVi: 'put away the clothes = cất gọn quần áo vào tủ.' },
      { id: 'u7cq9', question: 'Chọn từ đúng: "I ___ my favourite dress."', options: ['wear', 'colour', 'clean', 'trousers'], answer: 'wear', explanationEn: 'Wear is the verb for having clothes on.', explanationVi: 'Cần động từ "wear" (mặc) sau chủ ngữ "I".' },
      { id: 'u7cq10', question: 'Nghĩa đúng của "clean socks" là:', options: ['Đôi tất sạch sẽ', 'Bộ đồ thể thao', 'Chiếc quần dài', 'Đôi giày đen'], answer: 'Đôi tất sạch sẽ', explanationEn: 'Clean means free from dirt.', explanationVi: 'clean = sạch sẽ; socks = đôi tất.' },
    ],
  },
  {
    id: 'u7-col-3',
    title: 'Set 3: Colour & Sports',
    questions: [
      { id: 'u7cq11', question: 'Hỏi màu sắc của chiếc quần dài:', options: ['What colour are these trousers?', 'Where are my shoes?', 'Is this her dress?', 'Put on your coat.'], answer: 'What colour are these trousers?', explanationEn: 'What colour asks about the colour of something.', explanationVi: 'Dùng "What colour are these trousers?" để hỏi màu sắc.' },
      { id: 'u7cq12', question: 'Từ nào chỉ "bộ đồ thể thao màu xanh dương"?', options: ['blue tracksuit', 'black shoes', 'pink cardigan', 'white socks'], answer: 'blue tracksuit', explanationEn: 'Tracksuit = matching sports top and trousers.', explanationVi: 'blue tracksuit = bộ đồ thể thao màu xanh dương.' },
      { id: 'u7cq13', question: 'Chọn nghĩa của "black shoes":', options: ['Đôi giày màu đen', 'Đôi tất màu trắng', 'Áo khoác dáng dài', 'Quần đùi màu cam'], answer: 'Đôi giày màu đen', explanationEn: 'Black = màu đen; shoes = đôi giày.', explanationVi: 'black shoes = đôi giày màu đen.' },
      { id: 'u7cq14', question: '"favourite clothes" nghĩa là:', options: ['Quần áo yêu thích', 'Quần áo bẩn', 'Đôi giày cũ', 'Cửa hàng quần áo'], answer: 'favourite clothes', explanationEn: 'Favourite = liked best of all.', explanationVi: 'favourite = yêu thích nhất; clothes = quần áo.' },
      { id: 'u7cq15', question: 'Trả lời khẳng định cho "Are these her shoes?":', options: ['Yes, they are.', 'Yes, it is.', "No, it isn't.", 'Yes, she is.'], answer: 'Yes, they are.', explanationEn: 'Shoes are plural, so answer with "they are".', explanationVi: 'shoes là số nhiều nên trả lời: Yes, they are.' },
    ],
  },
  {
    id: 'u7-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u7cq16', question: 'Chọn cặp từ trái nghĩa đúng:', options: ['put on – take off', 'dress – coat', 'socks – shoes', 'green – orange'], answer: 'put on – take off', explanationEn: 'Put on (mặc vào) is the opposite of take off (cởi ra).', explanationVi: 'put on (mặc vào) trái nghĩa với take off (cởi ra).' },
      { id: 'u7cq17', question: 'Trả lời phủ định cho "Are these his trousers?":', options: ["No, they aren't.", "No, it isn't.", "No, he isn't.", "No, she isn't."], answer: "No, they aren't.", explanationEn: 'Trousers take plural pronoun "they".', explanationVi: "trousers luôn là số nhiều => No, they aren't." },
      { id: 'u7cq18', question: 'Câu nào dùng đúng "This is" và "These are"?', options: ['This is her dress.', 'These is her dress.', 'This are his shorts.', 'These is his shoes.'], answer: 'This is her dress.', explanationEn: 'Dress is singular -> This is her dress.', explanationVi: 'dress là số ít nên dùng "This is".' },
      { id: 'u7cq19', question: 'Cụm từ nào chỉ "quần dài của anh ấy"?', options: ['his trousers', 'her dress', 'my coat', 'your T-shirt'], answer: 'his trousers', explanationEn: 'His = belonging to him; trousers = long pants.', explanationVi: 'his trousers = quần dài của anh ấy.' },
      { id: 'u7cq20', question: 'Nghĩa đúng của "cardigan" là:', options: ['Áo len cài cúc', 'Bộ đồ thể thao', 'Váy liền', 'Đôi tất'], answer: 'Áo len cài cúc', explanationEn: 'A cardigan is a knitted sweater/jacket with buttons.', explanationVi: 'cardigan = áo len cài cúc.' },
    ],
  },
];

export const UNIT7_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u7-gr-1',
    title: 'Set 1: His vs. Her',
    focus: 'Possessive Adjectives (his / her)',
    questions: [
      { id: 'u7gq1', question: 'Billy is a boy. These are ___ trousers.', options: ['his', 'her', 'she', 'he'], answer: 'his', explanationEn: 'Use "his" for something belonging to a boy or man.', explanationVi: 'Billy là con trai nên dùng tính từ sở hữu "his".' },
      { id: 'u7gq2', question: 'Rosy is a girl. This is ___ dress.', options: ['her', 'his', 'him', 'he'], answer: 'her', explanationEn: 'Use "her" for something belonging to a girl or woman.', explanationVi: 'Rosy là con gái nên dùng tính từ sở hữu "her".' },
      { id: 'u7gq3', question: 'Dad has a black coat. It is ___ coat.', options: ['his', 'her', 'she', 'they'], answer: 'his', explanationEn: 'Dad is male -> use "his".', explanationVi: 'Dad là nam nên dùng "his coat".' },
      { id: 'u7gq4', question: 'Mum has a pink cardigan. This is ___ cardigan.', options: ['her', 'his', 'it', 'their'], answer: 'her', explanationEn: 'Mum is female -> use "her".', explanationVi: 'Mum là nữ nên dùng "her cardigan".' },
      { id: 'u7gq5', question: 'Look at Tim! ___ T-shirt is green and orange.', options: ['His', 'Her', 'She', 'They'], answer: 'His', explanationEn: 'Tim is a boy -> His T-shirt.', explanationVi: 'Tim là con trai nên dùng "His".' },
      { id: 'u7gq6', question: 'Look at Anna! ___ white socks are clean.', options: ['Her', 'His', 'He', 'It'], answer: 'Her', explanationEn: 'Anna is a girl -> Her white socks.', explanationVi: 'Anna là con gái nên dùng "Her".' },
      { id: 'u7gq7', question: 'Are these ___ shorts? Yes, they belong to Billy.', options: ['his', 'her', 'she', 'we'], answer: 'his', explanationEn: 'Billy -> his shorts.', explanationVi: 'Quần đùi của Billy => his shorts.' },
      { id: 'u7gq8', question: 'Is this ___ dress? Yes, it belongs to Rosy.', options: ['her', 'his', 'he', 'they'], answer: 'her', explanationEn: 'Rosy -> her dress.', explanationVi: 'Váy của Rosy => her dress.' },
      { id: 'u7gq9', question: 'Grandpa wears a tracksuit. That is ___ blue tracksuit.', options: ['his', 'her', 'she', 'you'], answer: 'his', explanationEn: 'Grandpa is male -> his.', explanationVi: 'Grandpa là ông nên dùng "his".' },
      { id: 'u7gq10', question: 'Grandma has black shoes. These are ___ shoes.', options: ['her', 'his', 'he', 'it'], answer: 'her', explanationEn: 'Grandma is female -> her.', explanationVi: 'Grandma là bà nên dùng "her".' },
    ],
  },
  {
    id: 'u7-gr-2',
    title: 'Set 2: This is vs. These are',
    focus: 'Singular & Plural Clothes',
    questions: [
      { id: 'u7gq11', question: '___ is her dress.', options: ['This', 'These', 'Are', 'They'], answer: 'This', explanationEn: 'Dress is singular -> This is.', explanationVi: 'dress là danh từ số ít nên dùng "This is".' },
      { id: 'u7gq12', question: '___ are his trousers.', options: ['These', 'This', 'Is', 'It'], answer: 'These', explanationEn: 'Trousers is always plural -> These are.', explanationVi: 'trousers luôn ở dạng số nhiều nên dùng "These are".' },
      { id: 'u7gq13', question: '___ are her white socks.', options: ['These', 'This', 'Is', 'Am'], answer: 'These', explanationEn: 'Socks is plural -> These are.', explanationVi: 'socks là số nhiều (đôi tất) nên dùng "These are".' },
      { id: 'u7gq14', question: '___ is his green T-shirt.', options: ['This', 'These', 'Are', 'They'], answer: 'This', explanationEn: 'T-shirt is singular -> This is.', explanationVi: 'T-shirt là số ít nên dùng "This is".' },
      { id: 'u7gq15', question: '___ are my orange shorts.', options: ['These', 'This', 'Is', 'He'], answer: 'These', explanationEn: 'Shorts is plural -> These are.', explanationVi: 'shorts là số nhiều nên dùng "These are".' },
      { id: 'u7gq16', question: '___ is her pink cardigan.', options: ['This', 'These', 'Are', 'They'], answer: 'This', explanationEn: 'Cardigan is singular -> This is.', explanationVi: 'cardigan là số ít nên dùng "This is".' },
      { id: 'u7gq17', question: '___ are his black shoes.', options: ['These', 'This', 'Is', 'It'], answer: 'These', explanationEn: 'Shoes is plural -> These are.', explanationVi: 'shoes là số nhiều nên dùng "These are".' },
      { id: 'u7gq18', question: '___ is my warm coat.', options: ['This', 'These', 'Are', 'We'], answer: 'This', explanationEn: 'Coat is singular -> This is.', explanationVi: 'coat là số ít nên dùng "This is".' },
      { id: 'u7gq19', question: 'This ___ his tracksuit and these ___ his socks.', options: ['is / are', 'are / is', 'is / is', 'are / are'], answer: 'is / are', explanationEn: 'Tracksuit is singular (is); socks is plural (are).', explanationVi: 'tracksuit số ít dùng "is", socks số nhiều dùng "are".' },
      { id: 'u7gq20', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ['These are his shorts.', 'This are his shorts.', 'These is his dress.', 'This are her coat.'], answer: 'These are his shorts.', explanationEn: 'Shorts takes plural "These are".', explanationVi: 'shorts là số nhiều nên phải đi với "These are".' },
    ],
  },
  {
    id: 'u7-gr-3',
    title: 'Set 3: Are these...? Short Answers',
    focus: 'Yes, they are. / No, they aren’t.',
    questions: [
      { id: 'u7gq21', question: '___ these his trousers?', options: ['Are', 'Is', 'Am', 'Do'], answer: 'Are', explanationEn: 'Plural question starts with Are these...?', explanationVi: 'Câu hỏi số nhiều với "these" phải bắt đầu bằng "Are".' },
      { id: 'u7gq22', question: 'Are these her socks? — Yes, ___.', options: ['they are', 'it is', 'she is', 'we are'], answer: 'they are', explanationEn: 'Short answer for plural items uses "they are".', explanationVi: 'Với đồ vật số nhiều (socks), trả lời khẳng định: Yes, they are.' },
      { id: 'u7gq23', question: "Are these his shoes? — No, ___.", options: ["they aren't", "it isn't", "he isn't", "they is"], answer: "they aren't", explanationEn: "Negative short answer for plural items: No, they aren't.", explanationVi: "Trả lời phủ định số nhiều: No, they aren't." },
      { id: 'u7gq24', question: '___ this her dress?', options: ['Is', 'Are', 'Am', 'Do'], answer: 'Is', explanationEn: 'Singular question starts with Is this...?', explanationVi: 'dress là số ít nên hỏi: Is this her dress?' },
      { id: 'u7gq25', question: 'Is this his coat? — Yes, ___.', options: ['it is', 'they are', 'he is', 'it are'], answer: 'it is', explanationEn: 'Singular item takes "it is".', explanationVi: 'coat là số ít nên trả lời: Yes, it is.' },
      { id: 'u7gq26', question: "Are these Billy's shorts? — No, ___ his shorts.", options: ["they aren't", "it isn't", "he isn't", "she isn't"], answer: "they aren't", explanationEn: "Shorts is plural -> they aren't.", explanationVi: "shorts là số nhiều => No, they aren't his shorts." },
      { id: 'u7gq27', question: '___ colour are these trousers?', options: ['What', 'Where', 'Who', 'Is'], answer: 'What', explanationEn: 'Use "What colour...?" to ask about colours.', explanationVi: 'Hỏi màu sắc dùng "What colour...?"' },
      { id: 'u7gq28', question: "Are these your white socks? — Yes, they ___.", options: ['are', 'is', 'am', "aren't"], answer: 'are', explanationEn: 'Positive short answer: Yes, they are.', explanationVi: 'Sau "Yes, they" luôn dùng "are".' },
      { id: 'u7gq29', question: "Are these his trousers? — No, they ___. They're Dad's.", options: ["aren't", 'are', "isn't", 'is'], answer: "aren't", explanationEn: "Negative short answer: No, they aren't.", explanationVi: "Sau \"No, they\" phải dùng \"aren't\"." },
      { id: 'u7gq30', question: 'Chọn câu hỏi đúng cho "trousers":', options: ['Are these his trousers?', 'Is this his trousers?', 'Are this his trousers?', 'Is these his trousers?'], answer: 'Are these his trousers?', explanationEn: 'Trousers is plural -> Are these...?', explanationVi: 'trousers luôn dùng với "Are these...?"' },
    ],
  },
  {
    id: 'u7-gr-4',
    title: 'Set 4: Unit 7 Mastery Challenge',
    focus: 'Full Clothes Grammar Review',
    questions: [
      { id: 'u7gq31', question: 'Chọn câu ĐÚNG hoàn toàn:', options: ["Are these his trousers? No, they aren't.", "Is these his trousers? No, it isn't.", "Are this his trousers? Yes, it is.", "Are these he trousers? No, they aren't."], answer: "Are these his trousers? No, they aren't.", explanationEn: 'Correct plural question and negative short answer.', explanationVi: "Đúng cấu trúc số nhiều: Are these his trousers? — No, they aren't." },
      { id: 'u7gq32', question: 'Hoàn thành: "___ on your coat and ___ off your shoes."', options: ['Put / take', 'Take / wear', 'Wear / put', 'Clean / put'], answer: 'Put / take', explanationEn: 'put on = mặc vào; take off = cởi ra.', explanationVi: 'put on your coat (mặc áo khoác vào), take off your shoes (cởi giày ra).' },
      { id: 'u7gq33', question: 'Sắp xếp câu: "her / are / socks / These / white"', options: ['These are her white socks.', 'These her are white socks.', 'Are these white her socks.', 'Her socks white are these.'], answer: 'These are her white socks.', explanationEn: 'Order: These + are + possessive + adjective + noun.', explanationVi: 'Trật tự chuẩn: These are + her + white + socks.' },
      { id: 'u7gq34', question: 'Từ nào KHÔNG ở dạng số nhiều?', options: ['dress', 'trousers', 'shorts', 'socks'], answer: 'dress', explanationEn: 'Dress is singular; trousers, shorts, and socks are plural.', explanationVi: 'dress (váy liền) là danh từ số ít; 3 từ còn lại luôn ở dạng số nhiều.' },
      { id: 'u7gq35', question: 'This is ___ T-shirt. He likes green.', options: ['his', 'her', 'their', 'she'], answer: 'his', explanationEn: 'The pronoun "He" matches possessive "his".', explanationVi: 'Câu sau có "He" nên dùng "his".' },
      { id: 'u7gq36', question: 'These are ___ shoes. She wears them to school.', options: ['her', 'his', 'he', 'him'], answer: 'her', explanationEn: 'The pronoun "She" matches possessive "her".', explanationVi: 'Câu sau có "She" nên dùng "her".' },
      { id: 'u7gq37', question: '___ my orange shorts!', options: ["They're", "It's", "He's", "She's"], answer: "They're", explanationEn: "Shorts is plural -> They're (= They are).", explanationVi: "shorts là số nhiều nên dùng \"They're\" (= They are)." },
      { id: 'u7gq38', question: '___ Rosy\'s dress.', options: ["It's", "They're", "We're", "I'm"], answer: "It's", explanationEn: "Dress is singular -> It's (= It is).", explanationVi: "dress là số ít nên dùng \"It's\" (= It is)." },
      { id: 'u7gq39', question: 'Chọn câu hỏi màu sắc đúng:', options: ['What colour is her cardigan?', 'What colour are her cardigan?', 'Where colour is her cardigan?', 'Is colour her cardigan?'], answer: 'What colour is her cardigan?', explanationEn: 'Cardigan is singular -> What colour is...?', explanationVi: 'cardigan là số ít nên dùng "What colour is...?"' },
      { id: 'u7gq40', question: 'Dịch: "Mẹ ơi, đây có phải đôi tất trắng của con không?"', options: ['Mum, are these my white socks?', 'Mum, is this my white socks?', 'Mum, these are my white dress?', 'Mum, where is my shoes?'], answer: 'Mum, are these my white socks?', explanationEn: 'Correct question with plural "are these my white socks?".', explanationVi: 'Câu hỏi đúng: Mum, are these my white socks?' },
    ],
  },
];
