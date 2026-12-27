import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT13_SHEETS = {
  furniture: '/src/assets/images/u13_grid_furniture_1798369325327.jpg',
  bedding: '/src/assets/images/u13_grid_bedding_1798369324852.jpg',
} as const;

export const UNIT13_GRAMMAR_BANNER = '/src/assets/images/u13_grammar_banner_1798369325560.jpg';

export type Unit13SheetKey = keyof typeof UNIT13_SHEETS;

export const UNIT13_PHOTO_MAP: Record<string, { sheet: Unit13SheetKey; quad: SheetQuadrant }> = {
  rug: { sheet: 'furniture', quad: 'tl' },
  bed: { sheet: 'furniture', quad: 'tr' },
  cupboard: { sheet: 'furniture', quad: 'bl' },
  shelf: { sheet: 'furniture', quad: 'br' },
  pillow: { sheet: 'bedding', quad: 'tl' },
  blanket: { sheet: 'bedding', quad: 'tr' },
  tidy: { sheet: 'bedding', quad: 'bl' },
};

/** Exact 17 vocabulary words transcribed from S.K.G Unit 13 sheet */
export const UNIT13_VOCAB: VocabEntry[] = [
  { id: 1301, word: 'rug', ipa: '/rʌɡ/', pos: 'n.', definitionEn: 'A piece of thick fabric used as floor covering', meaningVi: 'Thảm trải sàn', example: "There's a doll on the rug.", exampleVi: 'Có một con búp bê trên thảm trải sàn.', visualType: 'noun', visualValue: 'rug' },
  { id: 1302, word: 'bed', ipa: '/bed/', pos: 'n.', definitionEn: 'A piece of furniture for sleeping on', meaningVi: 'Cái giường', example: 'There are books under the bed.', exampleVi: 'Có những quyển sách ở dưới giường.', visualType: 'noun', visualValue: 'bed' },
  { id: 1303, word: 'cupboard', ipa: '/ˈkʌb.əd/', pos: 'n.', definitionEn: 'A furniture piece with doors for storage', meaningVi: 'Tủ ly / Tủ đồ', example: "There's a cupboard in my bedroom.", exampleVi: 'Có một cái tủ đồ trong phòng ngủ của mình.', visualType: 'noun', visualValue: 'cupboard' },
  { id: 1304, word: 'shelf', ipa: '/ʃelf/', pos: 'n.', definitionEn: 'A flat board on a wall to place things', meaningVi: 'Giá sách, kệ', example: 'There is a ruler on the shelf.', exampleVi: 'Có một cái thước kẻ trên kệ.', visualType: 'noun', visualValue: 'shelf' },
  { id: 1305, word: 'pillow', ipa: '/ˈpɪl.əʊ/', pos: 'n.', definitionEn: 'A soft cushion for resting the head in bed', meaningVi: 'Cái gối', example: 'There are three pillows on the bed.', exampleVi: 'Có ba cái gối trên giường.', visualType: 'noun', visualValue: 'pillow' },
  { id: 1306, word: 'blanket', ipa: '/ˈblæŋ.kɪt/', pos: 'n.', definitionEn: 'A large warm cover used on a bed', meaningVi: 'Cái chăn (mền)', example: "There's a warm blanket on my bed.", exampleVi: 'Có một chiếc chăn ấm trên giường mình.', visualType: 'noun', visualValue: 'blanket' },
  { id: 1307, word: 'eleven', ipa: '/ɪˈlev.ən/', pos: 'num.', definitionEn: 'The number 11', meaningVi: 'Số 11', example: 'There are eleven books.', exampleVi: 'Có mười một quyển sách.', visualType: 'number', visualValue: '11' },
  { id: 1308, word: 'twelve', ipa: '/twelv/', pos: 'num.', definitionEn: 'The number 12', meaningVi: 'Số 12', example: 'I can see twelve stars.', exampleVi: 'Mình có thể thấy mười hai ngôi sao.', visualType: 'number', visualValue: '12' },
  { id: 1309, word: 'thirteen', ipa: '/ˌθɜːˈtiːn/', pos: 'num.', definitionEn: 'The number 13', meaningVi: 'Số 13', example: 'There are thirteen toys.', exampleVi: 'Có mười ba món đồ chơi.', visualType: 'number', visualValue: '13' },
  { id: 1310, word: 'fourteen', ipa: '/ˌfɔːˈtiːn/', pos: 'num.', definitionEn: 'The number 14', meaningVi: 'Số 14', example: 'Fourteen kids are in the room.', exampleVi: 'Mười bốn bạn nhỏ ở trong phòng.', visualType: 'number', visualValue: '14' },
  { id: 1311, word: 'fifteen', ipa: '/ˌfɪfˈtiːn/', pos: 'num.', definitionEn: 'The number 15', meaningVi: 'Số 15', example: 'Count fifteen balls.', exampleVi: 'Hãy đếm mười lăm quả bóng.', visualType: 'number', visualValue: '15' },
  { id: 1312, word: 'sixteen', ipa: '/ˌsɪkˈstiːn/', pos: 'num.', definitionEn: 'The number 16', meaningVi: 'Số 16', example: 'She has sixteen pencils.', exampleVi: 'Cô ấy có mười sáu cái bút chì.', visualType: 'number', visualValue: '16' },
  { id: 1313, word: 'seventeen', ipa: '/ˌsev.ənˈtiːn/', pos: 'num.', definitionEn: 'The number 17', meaningVi: 'Số 17', example: 'Seventeen birds are in the tree.', exampleVi: 'Mười bảy con chim ở trên cây.', visualType: 'number', visualValue: '17' },
  { id: 1314, word: 'eighteen', ipa: '/ˌeɪˈtiːn/', pos: 'num.', definitionEn: 'The number 18', meaningVi: 'Số 18', example: 'He has got eighteen cars.', exampleVi: 'Cậu ấy có mười tám chiếc ô tô đồ chơi.', visualType: 'number', visualValue: '18' },
  { id: 1315, word: 'nineteen', ipa: '/ˌnaɪnˈtiːn/', pos: 'num.', definitionEn: 'The number 19', meaningVi: 'Số 19', example: 'Read page nineteen.', exampleVi: 'Hãy đọc trang mười chín.', visualType: 'number', visualValue: '19' },
  { id: 1316, word: 'twenty', ipa: '/ˈtwen.ti/', pos: 'num.', definitionEn: 'The number 20', meaningVi: 'Số 20', example: 'There are twenty pupils.', exampleVi: 'Có hai mươi học sinh.', visualType: 'number', visualValue: '20' },
  { id: 1317, word: 'tidy', ipa: '/ˈtaɪ.di/', pos: 'adj.', definitionEn: 'Neat, clean and well-arranged', meaningVi: 'Gọn gàng', example: 'My bedroom is tidy now.', exampleVi: 'Phòng ngủ của mình bây giờ rất gọn gàng.', visualType: 'noun', visualValue: 'tidy' },
];

export const UNIT13_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u13c1', phrase: "There's a doll on the rug.", ipa: '/ðeəz ə dɒl ɒn ðə rʌɡ/', category: 'Singular', definitionEn: 'One doll is resting on top of the floor rug', meaningVi: 'Có một con búp bê trên thảm trải sàn.', example: "Look! There's a doll on the rug.", exampleVi: 'Nhìn kìa! Có một con búp bê trên thảm.' },
  { id: 'u13c2', phrase: 'There are books under the bed.', ipa: '/ðeər ɑː bʊks ˈʌn.dər ðə bed/', category: 'Plural', definitionEn: 'Several books are lying beneath the bed', meaningVi: 'Có những quyển sách ở dưới giường.', example: 'There are three books under the bed.', exampleVi: 'Có ba quyển sách ở dưới giường.' },
  { id: 'u13c3', phrase: 'in the cupboard', ipa: '/ɪn ðə ˈkʌb.əd/', category: 'Preposition', definitionEn: 'Stored inside the wardrobe or cupboard', meaningVi: 'Ở trong tủ đồ', example: 'There are twenty shoes in the cupboard.', exampleVi: 'Có hai mươi chiếc giày ở trong tủ đồ.' },
  { id: 'u13c4', phrase: 'on the shelf', ipa: '/ɒn ðə ʃelf/', category: 'Preposition', definitionEn: 'Placed on top of a wall shelf', meaningVi: 'Ở trên kệ sách', example: 'There is a ruler on the shelf.', exampleVi: 'Có một cái thước kẻ trên kệ.' },
  { id: 'u13c5', phrase: 'under the bed', ipa: '/ˈʌn.dər ðə bed/', category: 'Preposition', definitionEn: 'Located beneath the bed frame', meaningVi: 'Ở dưới gầm giường', example: 'Put your toys away, not under the bed.', exampleVi: 'Cất đồ chơi đi, đừng để dưới gầm giường.' },
  { id: 'u13c6', phrase: 'on the rug', ipa: '/ɒn ðə rʌɡ/', category: 'Preposition', definitionEn: 'Sitting or lying on the floor rug', meaningVi: 'Ở trên thảm trải sàn', example: 'Let’s sit on the rug and read.', exampleVi: 'Chúng mình ngồi trên thảm đọc sách nhé.' },
  { id: 'u13c7', phrase: 'three pillows on the bed', ipa: '/θriː ˈpɪl.əʊz ɒn ðə bed/', category: 'Bedroom', definitionEn: 'Three soft cushions arranged on the bed', meaningVi: 'Ba cái gối trên giường', example: 'There are three pillows on the bed.', exampleVi: 'Có ba cái gối trên giường.' },
  { id: 'u13c8', phrase: 'a warm blanket', ipa: '/ə wɔːm ˈblæŋ.kɪt/', category: 'Bedroom', definitionEn: 'A cosy cover that keeps you warm at night', meaningVi: 'Một chiếc chăn ấm', example: "There's a warm blanket on my bed.", exampleVi: 'Có một chiếc chăn ấm trên giường mình.' },
  { id: 'u13c9', phrase: 'in my bedroom', ipa: '/ɪn maɪ ˈbed.ruːm/', category: 'Preposition', definitionEn: 'Inside my sleeping room', meaningVi: 'Trong phòng ngủ của mình', example: "There's a cupboard in my bedroom.", exampleVi: 'Có một cái tủ đồ trong phòng ngủ mình.' },
  { id: 'u13c10', phrase: 'tidy now', ipa: '/ˈtaɪ.di naʊ/', category: 'Description', definitionEn: 'Neat and clean at the present moment', meaningVi: 'Gọn gàng rồi', example: 'My bedroom is tidy now.', exampleVi: 'Phòng ngủ của mình giờ gọn gàng rồi.' },
  { id: 'u13c11', phrase: 'eleven books', ipa: '/ɪˈlev.ən bʊks/', category: 'Numbers 11–20', definitionEn: 'A quantity of 11 books', meaningVi: 'Mười một quyển sách', example: 'There are eleven books on the desk.', exampleVi: 'Có mười một quyển sách trên bàn.' },
  { id: 'u13c12', phrase: 'twelve stars', ipa: '/twelv stɑːz/', category: 'Numbers 11–20', definitionEn: 'A group of 12 stars', meaningVi: 'Mười hai ngôi sao', example: 'I can see twelve stars.', exampleVi: 'Mình thấy mười hai ngôi sao.' },
  { id: 'u13c13', phrase: 'thirteen toys', ipa: '/ˌθɜːˈtiːn tɔɪz/', category: 'Numbers 11–20', definitionEn: 'A set of 13 toys', meaningVi: 'Mười ba món đồ chơi', example: 'There are thirteen toys in the box.', exampleVi: 'Có mười ba món đồ chơi trong hộp.' },
  { id: 'u13c14', phrase: 'fourteen kids', ipa: '/ˌfɔːˈtiːn kɪdz/', category: 'Numbers 11–20', definitionEn: 'A group of 14 children', meaningVi: 'Mười bốn bạn nhỏ', example: 'Fourteen kids are in the room.', exampleVi: 'Có mười bốn bạn nhỏ trong phòng.' },
  { id: 'u13c15', phrase: 'fifteen balls', ipa: '/ˌfɪfˈtiːn bɔːlz/', category: 'Numbers 11–20', definitionEn: 'A count of 15 balls', meaningVi: 'Mười lăm quả bóng', example: 'Count fifteen balls with me.', exampleVi: 'Hãy đếm mười lăm quả bóng cùng mình.' },
  { id: 'u13c16', phrase: 'sixteen pencils', ipa: '/ˌsɪkˈstiːn ˈpen.səlz/', category: 'Numbers 11–20', definitionEn: '16 pencils in total', meaningVi: 'Mười sáu cái bút chì', example: 'She has sixteen pencils.', exampleVi: 'Cô ấy có mười sáu cái bút chì.' },
  { id: 'u13c17', phrase: 'seventeen birds', ipa: '/ˌsev.ənˈtiːn bɜːdz/', category: 'Numbers 11–20', definitionEn: '17 birds together', meaningVi: 'Mười bảy con chim', example: 'Seventeen birds are in the tree.', exampleVi: 'Mười bảy con chim ở trên cây.' },
  { id: 'u13c18', phrase: 'eighteen cars', ipa: '/ˌeɪˈtiːn kɑːz/', category: 'Numbers 11–20', definitionEn: '18 toy cars', meaningVi: 'Mười tám chiếc ô tô', example: 'He has got eighteen cars.', exampleVi: 'Cậu ấy có mười tám chiếc ô tô.' },
  { id: 'u13c19', phrase: 'page nineteen', ipa: '/peɪdʒ ˌnaɪnˈtiːn/', category: 'Numbers 11–20', definitionEn: 'Page number 19 in a book', meaningVi: 'Trang mười chín', example: 'Please read page nineteen.', exampleVi: 'Làm ơn đọc trang mười chín.' },
  { id: 'u13c20', phrase: 'twenty shoes', ipa: '/ˈtwen.ti ʃuːz/', category: 'Numbers 11–20', definitionEn: '20 shoes in total (ten pairs)', meaningVi: 'Hai mươi chiếc giày', example: 'There are twenty shoes in the cupboard.', exampleVi: 'Có hai mươi chiếc giày trong tủ.' },
];

export const UNIT13_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u13t1', promptVi: 'Có một con búp bê trên thảm trải sàn.', tokens: ["There's", 'a doll', 'on', 'the rug.'], sentence: "There's a doll on the rug." },
  { id: 'u13t2', promptVi: 'Có ba quyển sách ở dưới giường.', tokens: ['There are', 'three books', 'under', 'the bed.'], sentence: 'There are three books under the bed.' },
  { id: 'u13t3', promptVi: 'Có hai mươi chiếc giày trong tủ đồ.', tokens: ['There are', 'twenty shoes', 'in', 'the cupboard.'], sentence: 'There are twenty shoes in the cupboard.' },
  { id: 'u13t4', promptVi: 'Có ba cái gối ở trên giường.', tokens: ['There are', 'three pillows', 'on', 'the bed.'], sentence: 'There are three pillows on the bed.' },
  { id: 'u13t5', promptVi: 'Có một chiếc chăn ấm trên giường mình.', tokens: ["There's", 'a warm blanket', 'on', 'my bed.'], sentence: "There's a warm blanket on my bed." },
  { id: 'u13t6', promptVi: 'Có một cái thước kẻ ở trên kệ.', tokens: ['There is', 'a ruler', 'on', 'the shelf.'], sentence: 'There is a ruler on the shelf.' },
  { id: 'u13t7', promptVi: 'Phòng ngủ của mình bây giờ gọn gàng rồi.', tokens: ['My', 'bedroom', 'is', 'tidy now.'], sentence: 'My bedroom is tidy now.' },
  { id: 'u13t8', promptVi: 'Mười bảy con chim ở trên cây.', tokens: ['Seventeen', 'birds', 'are in', 'the tree.'], sentence: 'Seventeen birds are in the tree.' },
];

export const UNIT13_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u13-col-1',
    title: 'Set 1: Bedroom Positions',
    questions: [
      { id: 'u13cq1', question: 'Nghĩa đúng của "on the rug" là:', options: ['Ở trên thảm trải sàn', 'Ở trong tủ đồ', 'Ở dưới giường', 'Ở trên kệ sách'], answer: 'Ở trên thảm trải sàn', explanationEn: 'on the rug = resting on top of the floor rug.', explanationVi: 'on the rug = ở trên thảm trải sàn.' },
      { id: 'u13cq2', question: 'Cụm từ nào nghĩa là "ở trong tủ đồ"?', options: ['in the cupboard', 'on the shelf', 'under the bed', 'on the rug'], answer: 'in the cupboard', explanationEn: 'in the cupboard = inside the wardrobe/cupboard.', explanationVi: 'in the cupboard = ở trong tủ đồ.' },
      { id: 'u13cq3', question: 'Nghĩa đúng của "on the shelf" là:', options: ['Ở trên kệ sách', 'Ở dưới giường', 'Trong phòng ngủ', 'Gọn gàng rồi'], answer: 'Ở trên kệ sách', explanationEn: 'shelf = wall board for placing books or things.', explanationVi: 'on the shelf = ở trên giá sách / kệ.' },
      { id: 'u13cq4', question: 'Chọn nghĩa đúng của "under the bed":', options: ['Ở dưới gầm giường', 'Ở trên giường', 'Ở trong tủ', 'Trên thảm'], answer: 'Ở dưới gầm giường', explanationEn: 'under = beneath/below.', explanationVi: 'under the bed = ở dưới gầm giường.' },
      { id: 'u13cq5', question: '"My bedroom is tidy now." nghĩa là gì?', options: ['Phòng ngủ của mình giờ gọn gàng rồi.', 'Phòng ngủ của mình rất bừa bộn.', 'Có một cái giường trong phòng.', 'Đọc trang mười chín nhé.'], answer: 'Phòng ngủ của mình giờ gọn gàng rồi.', explanationEn: 'tidy = neat, clean and well-arranged.', explanationVi: 'tidy now = gọn gàng rồi.' },
    ],
  },
  {
    id: 'u13-col-2',
    title: 'Set 2: Bed & Furniture',
    questions: [
      { id: 'u13cq6', question: 'Nghĩa của "a warm blanket" là:', options: ['Một chiếc chăn ấm', 'Ba cái gối', 'Một tấm thảm', 'Một cái tủ đồ'], answer: 'Một chiếc chăn ấm', explanationEn: 'blanket = warm cover used on a bed.', explanationVi: 'a warm blanket = một chiếc chăn ấm.' },
      { id: 'u13cq7', question: 'Cụm từ nào nghĩa là "ba cái gối trên giường"?', options: ['three pillows on the bed', 'a doll on the rug', 'twenty shoes in the cupboard', 'a ruler on the shelf'], answer: 'three pillows on the bed', explanationEn: 'pillow = soft cushion for your head.', explanationVi: 'three pillows on the bed = ba cái gối trên giường.' },
      { id: 'u13cq8', question: 'Câu nào mô tả "Có một con búp bê trên thảm"?', options: ["There's a doll on the rug.", 'There are books under the bed.', 'There are eleven books.', 'He has got eighteen cars.'], answer: "There's a doll on the rug.", explanationEn: "Singular item uses \"There's a...\".", explanationVi: "There's a doll on the rug. = Có một con búp bê trên thảm." },
      { id: 'u13cq9', question: 'Nghĩa của "in my bedroom" là:', options: ['Trong phòng ngủ của mình', 'Dưới giường của mình', 'Trên bàn học', 'Trong hộp bút'], answer: 'Trong phòng ngủ của mình', explanationEn: 'bedroom = the room for sleeping.', explanationVi: 'in my bedroom = trong phòng ngủ của mình.' },
      { id: 'u13cq10', question: 'Đồ vật nào thường đặt đầu lên khi ngủ?', options: ['pillow', 'cupboard', 'rug', 'shelf'], answer: 'pillow', explanationEn: 'You rest your head on a pillow in bed.', explanationVi: 'pillow = cái gối.' },
    ],
  },
  {
    id: 'u13-col-3',
    title: 'Set 3: Numbers 11–15',
    questions: [
      { id: 'u13cq11', question: '"eleven books" là bao nhiêu quyển sách?', options: ['11', '12', '13', '14'], answer: '11', explanationEn: 'eleven = 11.', explanationVi: 'eleven = số 11.' },
      { id: 'u13cq12', question: 'Cụm từ nào nghĩa là "mười hai ngôi sao"?', options: ['twelve stars', 'thirteen toys', 'fifteen balls', 'eleven books'], answer: 'twelve stars', explanationEn: 'twelve = 12.', explanationVi: 'twelve stars = mười hai ngôi sao.' },
      { id: 'u13cq13', question: '"thirteen toys" nghĩa là:', options: ['Mười ba món đồ chơi', 'Mười bốn bạn nhỏ', 'Mười lăm quả bóng', 'Mười sáu bút chì'], answer: 'Mười ba món đồ chơi', explanationEn: 'thirteen = 13.', explanationVi: 'thirteen toys = mười ba món đồ chơi.' },
      { id: 'u13cq14', question: 'Số 14 trong "fourteen kids" là:', options: ['14', '15', '12', '19'], answer: '14', explanationEn: 'fourteen = 14.', explanationVi: 'fourteen = số 14.' },
      { id: 'u13cq15', question: 'Chọn cụm từ chỉ "15 quả bóng":', options: ['fifteen balls', 'fourteen kids', 'sixteen pencils', 'twenty shoes'], answer: 'fifteen balls', explanationEn: 'fifteen = 15.', explanationVi: 'fifteen balls = mười lăm quả bóng.' },
    ],
  },
  {
    id: 'u13-col-4',
    title: 'Set 4: Numbers 16–20',
    questions: [
      { id: 'u13cq16', question: '"sixteen pencils" là bao nhiêu bút chì?', options: ['16', '17', '18', '19'], answer: '16', explanationEn: 'sixteen = 16.', explanationVi: 'sixteen = số 16.' },
      { id: 'u13cq17', question: 'Chọn cụm từ chỉ "mười bảy con chim":', options: ['seventeen birds', 'eighteen cars', 'sixteen pencils', 'twenty pupils'], answer: 'seventeen birds', explanationEn: 'seventeen = 17.', explanationVi: 'seventeen birds = mười bảy con chim.' },
      { id: 'u13cq18', question: '"eighteen cars" nghĩa là:', options: ['18 chiếc ô tô', '19 chiếc ô tô', '16 chiếc ô tô', '20 chiếc ô tô'], answer: '18 chiếc ô tô', explanationEn: 'eighteen = 18.', explanationVi: 'eighteen cars = mười tám chiếc ô tô.' },
      { id: 'u13cq19', question: 'Cụm từ "page nineteen" nghĩa là:', options: ['Trang mười chín', 'Trang hai mươi', 'Trang mười tám', 'Trang mười sáu'], answer: 'Trang mười chín', explanationEn: 'nineteen = 19.', explanationVi: 'page nineteen = trang 19.' },
      { id: 'u13cq20', question: '"twenty shoes" là bao nhiêu chiếc giày?', options: ['20', '18', '12', '15'], answer: '20', explanationEn: 'twenty = 20.', explanationVi: 'twenty shoes = hai mươi chiếc giày.' },
    ],
  },
];

export const UNIT13_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u13-gr-1',
    title: "Set 1: There's a / an...",
    focus: 'Singular Form',
    questions: [
      { id: 'u13gq1', question: "___ a doll on the rug.", options: ["There's", 'There are', 'They are', 'These are'], answer: "There's", explanationEn: 'One singular noun (a doll) uses "There\'s" (There is).', explanationVi: "Danh từ số ít (a doll) đi với \"There's\"." },
      { id: 'u13gq2', question: "There's ___ cupboard in my bedroom.", options: ['a', 'an', 'two', 'three'], answer: 'a', explanationEn: 'cupboard starts with a consonant sound, so use "a".', explanationVi: '"cupboard" bắt đầu bằng phụ âm nên dùng "a".' },
      { id: 'u13gq3', question: 'There ___ a ruler on the shelf.', options: ['is', 'are', 'am', 'do'], answer: 'is', explanationEn: 'Singular subject "a ruler" takes "is".', explanationVi: 'Danh từ số ít "a ruler" dùng "There is".' },
      { id: 'u13gq4', question: "There's a warm ___ on my bed.", options: ['blanket', 'blankets', 'pillows', 'books'], answer: 'blanket', explanationEn: "After \"There's a warm\", use a singular noun: blanket.", explanationVi: "Sau \"There's a\" là danh từ số ít: blanket." },
      { id: 'u13gq5', question: "There's ___ orange pillow on the bed.", options: ['an', 'a', 'are', 'two'], answer: 'an', explanationEn: 'Use "an" before vowel sound: an orange pillow.', explanationVi: '"orange" bắt đầu bằng nguyên âm nên dùng "an".' },
      { id: 'u13gq6', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["There's a doll on the rug.", 'There are a doll on the rug.', "There's three dolls on the rug.", 'There is dolls on the rug.'], answer: "There's a doll on the rug.", explanationEn: "Singular: There's + a/an + singular noun + place.", explanationVi: "Cấu trúc số ít chuẩn: There's + a/an + danh từ số ít + vị trí." },
      { id: 'u13gq7', question: "There's a rug ___ the floor.", options: ['on', 'in', 'under', 'tidy'], answer: 'on', explanationEn: 'A rug lies on top of the floor.', explanationVi: 'Thảm trải "trên" sàn nhà: on the floor.' },
      { id: 'u13gq8', question: "___ is a bed in my room.", options: ['There', 'They', 'These', 'You'], answer: 'There', explanationEn: 'Use "There is" to say something exists in a place.', explanationVi: 'Dùng "There is..." để nói có một vật gì đó.' },
      { id: 'u13gq9', question: "Dạng đầy đủ của \"There's\" là:", options: ['There is', 'There are', 'They are', 'There has'], answer: 'There is', explanationEn: "There's = There is.", explanationVi: "There's là viết tắt của \"There is\"." },
      { id: 'u13gq10', question: "There's a toy box on the ___.", options: ['shelf', 'eleven', 'twelve', 'tidy'], answer: 'shelf', explanationEn: 'Place a toy box on a noun (shelf).', explanationVi: 'on the shelf = ở trên kệ.' },
    ],
  },
  {
    id: 'u13-gr-2',
    title: 'Set 2: There are...',
    focus: 'Plural Form',
    questions: [
      { id: 'u13gq11', question: '___ three books under the bed.', options: ['There are', "There's", 'There is', 'It is'], answer: 'There are', explanationEn: 'Plural noun (three books) uses "There are".', explanationVi: 'Danh từ số nhiều (three books) dùng "There are".' },
      { id: 'u13gq12', question: 'There ___ twenty shoes in the cupboard.', options: ['are', 'is', "'s", 'am'], answer: 'are', explanationEn: 'Plural nouns (twenty shoes) take "are".', explanationVi: 'Số lượng 20 (số nhiều) đi với "are".' },
      { id: 'u13gq13', question: 'There are three ___ on the bed.', options: ['pillows', 'pillow', 'a pillow', 'blanket'], answer: 'pillows', explanationEn: 'After "There are three", use plural noun with -s: pillows.', explanationVi: 'Sau "There are three" dùng danh từ số nhiều: pillows.' },
      { id: 'u13gq14', question: 'There are eleven ___ on the shelf.', options: ['books', 'book', 'a book', 'shelf'], answer: 'books', explanationEn: '11 is plural -> books.', explanationVi: '11 là số nhiều nên danh từ thêm -s: books.' },
      { id: 'u13gq15', question: 'There are thirteen ___ in the box.', options: ['toys', 'toy', 'a toy', 'bed'], answer: 'toys', explanationEn: '13 toys (plural).', explanationVi: '13 món đồ chơi: thirteen toys.' },
      { id: 'u13gq16', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ['There are twenty pupils.', "There's twenty pupils.", 'There is twenty pupil.', 'There are a pupil.'], answer: 'There are twenty pupils.', explanationEn: 'Plural: There + are + number + plural noun.', explanationVi: 'Cấu trúc số nhiều: There + are + số lượng + danh từ số nhiều.' },
      { id: 'u13gq17', question: 'There are fourteen ___ in the room.', options: ['kids', 'kid', 'a kid', 'blanket'], answer: 'kids', explanationEn: '14 kids (plural).', explanationVi: '14 bạn nhỏ: fourteen kids.' },
      { id: 'u13gq18', question: '___ are seventeen birds in the tree.', options: ['There', 'This', 'That', 'He'], answer: 'There', explanationEn: 'There are + plural noun + location.', explanationVi: 'Dùng "There are" để diễn tả có nhiều vật.' },
      { id: 'u13gq19', question: 'There are ___ under the bed. (những quyển sách)', options: ['books', 'book', 'a book', 'tidy'], answer: 'books', explanationEn: '"There are" always takes a plural noun.', explanationVi: 'Sau "There are" luôn là danh từ số nhiều.' },
      { id: 'u13gq20', question: 'There ___ fifteen balls on the rug.', options: ['are', 'is', 'am', 'do'], answer: 'are', explanationEn: 'fifteen balls is plural -> are.', explanationVi: 'fifteen balls là số nhiều nên dùng "are".' },
    ],
  },
  {
    id: 'u13-gr-3',
    title: 'Set 3: Numbers 11–20',
    focus: 'Spelling & Counting',
    questions: [
      { id: 'u13gq21', question: 'Cách viết đúng của số 11 là:', options: ['eleven', 'elewen', 'twevel', 'elven'], answer: 'eleven', explanationEn: '11 = eleven.', explanationVi: 'Số 11 viết là eleven.' },
      { id: 'u13gq22', question: 'Cách viết đúng của số 12 là:', options: ['twelve', 'twelwe', 'twenty', 'two'], answer: 'twelve', explanationEn: '12 = twelve.', explanationVi: 'Số 12 viết là twelve.' },
      { id: 'u13gq23', question: 'Số tiếp theo sau twelve (12) là:', options: ['thirteen', 'fourteen', 'eleven', 'fifteen'], answer: 'thirteen', explanationEn: '12 -> 13 (thirteen).', explanationVi: 'Sau 12 (twelve) là 13 (thirteen).' },
      { id: 'u13gq24', question: 'Số đứng giữa thirteen (13) và fifteen (15) là:', options: ['fourteen', 'sixteen', 'twelve', 'seventeen'], answer: 'fourteen', explanationEn: '13, 14 (fourteen), 15.', explanationVi: 'Giữa 13 và 15 là 14 (fourteen).' },
      { id: 'u13gq25', question: 'Cách viết đúng của số 15 là:', options: ['fifteen', 'fiveteen', 'fifty', 'fourteen'], answer: 'fifteen', explanationEn: '15 = fifteen (not fiveteen).', explanationVi: 'Số 15 viết là fifteen (chú ý: f-i-f-t-e-e-n).' },
      { id: 'u13gq26', question: '10 + 6 = ___', options: ['sixteen', 'seventeen', 'sixty', 'fourteen'], answer: 'sixteen', explanationEn: '10 + 6 = 16 (sixteen).', explanationVi: '10 + 6 = 16 (sixteen).' },
      { id: 'u13gq27', question: '10 + 7 = ___', options: ['seventeen', 'sixteen', 'eighteen', 'seventy'], answer: 'seventeen', explanationEn: '10 + 7 = 17 (seventeen).', explanationVi: '10 + 7 = 17 (seventeen).' },
      { id: 'u13gq28', question: 'Cách viết đúng của số 18 là:', options: ['eighteen', 'eightteen', 'eighty', 'nineteen'], answer: 'eighteen', explanationEn: '18 = eighteen (only one "t").', explanationVi: 'Số 18 viết là eighteen (chỉ 1 chữ t).' },
      { id: 'u13gq29', question: 'Số đứng trước twenty (20) là:', options: ['nineteen', 'eighteen', 'seventeen', 'eleven'], answer: 'nineteen', explanationEn: '19 (nineteen) comes right before 20 (twenty).', explanationVi: 'Trước 20 (twenty) là 19 (nineteen).' },
      { id: 'u13gq30', question: '10 + 10 = ___', options: ['twenty', 'twelve', 'nineteen', 'eighteen'], answer: 'twenty', explanationEn: '10 + 10 = 20 (twenty).', explanationVi: '10 + 10 = 20 (twenty).' },
    ],
  },
  {
    id: 'u13-gr-4',
    title: 'Set 4: Unit 13 Mastery Mix',
    focus: 'Full Grammar Review',
    questions: [
      { id: 'u13gq31', question: "___ a pillow and a blanket? (chỉ vật số ít đầu tiên)", options: ["There's", 'There are', 'They are', 'Are there'], answer: "There's", explanationEn: "When the first noun is singular (a pillow), use \"There's\".", explanationVi: "Danh từ đứng ngay sau là số ít (a pillow) nên dùng \"There's\"." },
      { id: 'u13gq32', question: 'There are ___ shoes in the cupboard. (20)', options: ['twenty', 'twelve', 'two', 'nineteen'], answer: 'twenty', explanationEn: '20 = twenty.', explanationVi: '20 viết là twenty.' },
      { id: 'u13gq33', question: 'My bedroom ___ tidy now.', options: ['is', 'are', 'am', 'do'], answer: 'is', explanationEn: 'Singular subject "My bedroom" takes "is".', explanationVi: '"My bedroom" là số ít nên dùng "is".' },
      { id: 'u13gq34', question: 'Chọn TÍNH TỪ (adjective) trong Unit 13:', options: ['tidy', 'rug', 'pillow', 'blanket'], answer: 'tidy', explanationEn: 'tidy describes a neat room.', explanationVi: 'tidy (gọn gàng) là tính từ.' },
      { id: 'u13gq35', question: 'Chọn giới từ đúng: There are books ___ the bed. (dưới giường)', options: ['under', 'in', 'on', 'to'], answer: 'under', explanationEn: 'under = below/beneath.', explanationVi: 'under the bed = ở dưới gầm giường.' },
      { id: 'u13gq36', question: "There's a cupboard ___ my bedroom.", options: ['in', 'on', 'under', 'are'], answer: 'in', explanationEn: 'Furniture is located IN a room.', explanationVi: 'Đồ đạc ở "trong" phòng: in my bedroom.' },
      { id: 'u13gq37', question: 'She has sixteen ___.', options: ['pencils', 'pencil', 'a pencil', 'shelf'], answer: 'pencils', explanationEn: '16 takes a plural noun: pencils.', explanationVi: '16 là số nhiều → pencils.' },
      { id: 'u13gq38', question: 'He has got ___ cars. (18)', options: ['eighteen', 'eight', 'eighty', 'sixteen'], answer: 'eighteen', explanationEn: '18 = eighteen.', explanationVi: '18 = eighteen.' },
      { id: 'u13gq39', question: 'Chọn câu SAI ngữ pháp:', options: ["There's three books on the shelf.", "There's a doll on the rug.", 'There are three pillows on the bed.', 'My bedroom is tidy now.'], answer: "There's three books on the shelf.", explanationEn: "Use \"There are\" with plural \"three books\", not \"There's\".", explanationVi: "Với số nhiều \"three books\" phải dùng \"There are\", không dùng \"There's\"." },
      { id: 'u13gq40', question: 'Chọn câu hoàn chỉnh đúng nhất:', options: ['There are twenty shoes in the cupboard.', 'There is twenty shoe in the cupboard.', 'There are a doll on the rug.', 'My bedroom are tidy now.'], answer: 'There are twenty shoes in the cupboard.', explanationEn: 'Plural formula: There are + 20 + plural noun + place.', explanationVi: 'There are twenty shoes in the cupboard. là câu chuẩn nhất.' },
    ],
  },
];
