import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT12_SHEETS = {
  foodA: '/src/assets/images/u12_grid_food_a_1798367891836.jpg',
  drinksA: '/src/assets/images/u12_grid_drinks_a_1798367892679.jpg',
  drinksB: '/src/assets/images/u12_grid_drinks_b_1798367895438.jpg',
  feelings: '/src/assets/images/u12_grid_feelings_clean_1798367927228.jpg',
} as const;

export const UNIT12_GRAMMAR_BANNER = '/src/assets/images/u12_grammar_banner_1798367896360.jpg';

export type Unit12SheetKey = keyof typeof UNIT12_SHEETS;

export const UNIT12_PHOTO_MAP: Record<string, { sheet: Unit12SheetKey; quad: SheetQuadrant }> = {
  meat: { sheet: 'foodA', quad: 'tl' },
  rice: { sheet: 'foodA', quad: 'tr' },
  'ice cream': { sheet: 'foodA', quad: 'bl' },
  yogurt: { sheet: 'foodA', quad: 'br' },
  bread: { sheet: 'drinksA', quad: 'tl' },
  milk: { sheet: 'drinksA', quad: 'tr' },
  juice: { sheet: 'drinksA', quad: 'bl' },
  water: { sheet: 'drinksA', quad: 'br' },
  'hot chocolate': { sheet: 'drinksB', quad: 'tl' },
  tea: { sheet: 'drinksB', quad: 'tr' },
  carrots: { sheet: 'drinksB', quad: 'bl' },
  fish: { sheet: 'drinksB', quad: 'br' },
  dinner: { sheet: 'feelings', quad: 'tl' },
  thirsty: { sheet: 'feelings', quad: 'tr' },
  hungry: { sheet: 'feelings', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 12 sheet */
export const UNIT12_VOCAB: VocabEntry[] = [
  { id: 1201, word: 'meat', ipa: '/miːt/', pos: 'n.', definitionEn: 'Animal flesh used as food', meaningVi: 'Thịt', example: 'I eat meat and rice for dinner.', exampleVi: 'Mình ăn thịt và cơm cho bữa tối.', visualType: 'noun', visualValue: 'meat' },
  { id: 1202, word: 'rice', ipa: '/raɪs/', pos: 'n.', definitionEn: 'White or brown grain cooked as staple food', meaningVi: 'Cơm, gạo', example: 'Do you like rice?', exampleVi: 'Bạn có thích cơm không?', visualType: 'noun', visualValue: 'rice' },
  { id: 1203, word: 'ice cream', ipa: '/ˌaɪs ˈkriːm/', pos: 'n.', definitionEn: 'Sweet frozen food made from milk fat', meaningVi: 'Kem', example: 'I like vanilla ice cream.', exampleVi: 'Mình thích kem vani.', visualType: 'noun', visualValue: 'ice cream' },
  { id: 1204, word: 'yogurt', ipa: '/ˈjɒɡ.ət/', pos: 'n.', definitionEn: 'Thick sour dairy food made from milk', meaningVi: 'Sữa chua', example: 'I like yogurt for dessert.', exampleVi: 'Mình thích sữa chua cho món tráng miệng.', visualType: 'noun', visualValue: 'yogurt' },
  { id: 1205, word: 'bread', ipa: '/bred/', pos: 'n.', definitionEn: 'Staple food made from baked flour dough', meaningVi: 'Bánh mì', example: 'Pass me the fresh bread.', exampleVi: 'Đưa cho mình bánh mì tươi nhé.', visualType: 'noun', visualValue: 'bread' },
  { id: 1206, word: 'milk', ipa: '/mɪlk/', pos: 'n.', definitionEn: 'Nutritious white liquid produced by cows', meaningVi: 'Sữa', example: 'Drink your glass of milk.', exampleVi: 'Hãy uống cốc sữa của con đi.', visualType: 'noun', visualValue: 'milk' },
  { id: 1207, word: 'juice', ipa: '/dʒuːs/', pos: 'n.', definitionEn: 'Liquid extracted from fruits or vegetables', meaningVi: 'Nước trái cây', example: "I don't like orange juice.", exampleVi: 'Mình không thích nước cam.', visualType: 'noun', visualValue: 'juice' },
  { id: 1208, word: 'water', ipa: '/ˈwɔː.tər/', pos: 'n.', definitionEn: 'Clear liquid essential for drinking', meaningVi: 'Nước lọc', example: 'Can I have some cold water?', exampleVi: 'Cho mình xin ít nước lạnh được không?', visualType: 'noun', visualValue: 'water' },
  { id: 1209, word: 'hot chocolate', ipa: '/hɒt ˈtʃɒk.lət/', pos: 'n.', definitionEn: 'A warm drink made with hot milk and chocolate', meaningVi: 'Ca cao nóng', example: 'I love hot chocolate!', exampleVi: 'Mình rất thích ca cao nóng!', visualType: 'noun', visualValue: 'hot chocolate' },
  { id: 1210, word: 'tea', ipa: '/tiː/', pos: 'n.', definitionEn: 'Hot drink made by infusing dried leaves', meaningVi: 'Trà', example: 'My mum drinks hot tea.', exampleVi: 'Mẹ mình uống trà nóng.', visualType: 'noun', visualValue: 'tea' },
  { id: 1211, word: 'carrots', ipa: '/ˈkær.əts/', pos: 'n.', definitionEn: 'Orange crunchy root vegetables', meaningVi: 'Củ cà rốt', example: 'Do you like carrots? Yes, I do.', exampleVi: 'Bạn có thích cà rốt không? Có, mình thích.', visualType: 'noun', visualValue: 'carrots' },
  { id: 1212, word: 'fish', ipa: '/fɪʃ/', pos: 'n.', definitionEn: 'Creature living in water eaten as food', meaningVi: 'Cá', example: 'I like eating fresh fish.', exampleVi: 'Mình thích ăn cá tươi.', visualType: 'noun', visualValue: 'fish' },
  { id: 1213, word: 'dinner', ipa: '/ˈdɪn.ər/', pos: 'n.', definitionEn: 'The main evening meal of the day', meaningVi: 'Bữa tối', example: "What's for dinner tonight?", exampleVi: 'Tối nay ăn gì vậy?', visualType: 'noun', visualValue: 'dinner' },
  { id: 1214, word: 'thirsty', ipa: '/ˈθɜː.sti/', pos: 'adj.', definitionEn: 'Feeling a need to drink liquid', meaningVi: 'Khát nước', example: 'I am thirsty after running.', exampleVi: 'Mình khát nước sau khi chạy.', visualType: 'noun', visualValue: 'thirsty' },
  { id: 1215, word: 'hungry', ipa: '/ˈhʌŋ.ɡri/', pos: 'adj.', definitionEn: 'Feeling a need to eat food', meaningVi: 'Đói bụng', example: 'Are you hungry? Eat a biscuit.', exampleVi: 'Bạn có đói không? Ăn một chiếc bánh quy đi.', visualType: 'noun', visualValue: 'hungry' },
];

export const UNIT12_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u12c1', phrase: 'Do you like carrots?', ipa: '/duː juː laɪk ˈkær.əts/', category: 'Question', definitionEn: 'Asking if someone likes carrots', meaningVi: 'Bạn có thích cà rốt không?', example: 'Do you like carrots? Yes, I do.', exampleVi: 'Bạn có thích cà rốt không? Có, mình thích.' },
  { id: 'u12c2', phrase: 'Do you like meat?', ipa: '/duː juː laɪk miːt/', category: 'Question', definitionEn: 'Asking if someone likes meat', meaningVi: 'Bạn có thích thịt không?', example: "Do you like meat? No, I don't.", exampleVi: 'Bạn có thích thịt không? Không, mình không thích.' },
  { id: 'u12c3', phrase: 'What do you like?', ipa: '/wɒt duː juː laɪk/', category: 'Question', definitionEn: 'Asking about someone’s favourite food or drink', meaningVi: 'Bạn thích món gì?', example: 'What do you like? I like yogurt and hot chocolate.', exampleVi: 'Bạn thích gì? Mình thích sữa chua và ca cao nóng.' },
  { id: 'u12c4', phrase: 'Yes, I do.', ipa: '/jes aɪ duː/', category: 'Short Answer', definitionEn: 'Positive answer to a "Do you like...?" question', meaningVi: 'Có, mình có thích.', example: 'Do you like rice? Yes, I do.', exampleVi: 'Bạn có thích cơm không? Có, mình thích.' },
  { id: 'u12c5', phrase: "No, I don't.", ipa: '/nəʊ aɪ dəʊnt/', category: 'Short Answer', definitionEn: 'Negative answer to a "Do you like...?" question', meaningVi: 'Không, mình không thích.', example: "Do you like juice? No, I don't.", exampleVi: 'Bạn có thích nước trái cây không? Không, mình không thích.' },
  { id: 'u12c6', phrase: 'meat and rice', ipa: '/miːt ənd raɪs/', category: 'Food', definitionEn: 'A classic dinner pair of meat served with rice', meaningVi: 'Thịt và cơm', example: 'I eat meat and rice for dinner.', exampleVi: 'Mình ăn thịt và cơm cho bữa tối.' },
  { id: 'u12c7', phrase: 'for dinner', ipa: '/fɔː ˈdɪn.ər/', category: 'Meal', definitionEn: 'As part of the evening meal', meaningVi: 'Cho bữa tối', example: "What's for dinner tonight?", exampleVi: 'Tối nay có món gì cho bữa tối?' },
  { id: 'u12c8', phrase: 'vanilla ice cream', ipa: '/vəˈnɪl.ə ˌaɪs ˈkriːm/', category: 'Dessert', definitionEn: 'Creamy white ice cream with vanilla flavour', meaningVi: 'Kem vani', example: 'I like vanilla ice cream.', exampleVi: 'Mình thích kem vani.' },
  { id: 'u12c9', phrase: 'yogurt for dessert', ipa: '/ˈjɒɡ.ət fɔː dɪˈzɜːt/', category: 'Dessert', definitionEn: 'Eating yogurt after the main meal', meaningVi: 'Sữa chua làm món tráng miệng', example: 'I like yogurt for dessert.', exampleVi: 'Mình thích sữa chua cho món tráng miệng.' },
  { id: 'u12c10', phrase: 'fresh bread', ipa: '/freʃ bred/', category: 'Food', definitionEn: 'Soft, newly baked bread', meaningVi: 'Bánh mì tươi', example: 'Pass me the fresh bread.', exampleVi: 'Đưa cho mình ổ bánh mì tươi nhé.' },
  { id: 'u12c11', phrase: 'glass of milk', ipa: '/ɡlɑːs əv mɪlk/', category: 'Drink', definitionEn: 'A cup/glass filled with milk', meaningVi: 'Một cốc sữa', example: 'Drink your glass of milk.', exampleVi: 'Hãy uống cốc sữa của con đi.' },
  { id: 'u12c12', phrase: 'orange juice', ipa: '/ˈɒr.ɪndʒ dʒuːs/', category: 'Drink', definitionEn: 'Sweet juice pressed from oranges', meaningVi: 'Nước cam', example: "I don't like orange juice.", exampleVi: 'Mình không thích nước cam.' },
  { id: 'u12c13', phrase: 'cold water', ipa: '/kəʊld ˈwɔː.tər/', category: 'Drink', definitionEn: 'Cool fresh water for drinking', meaningVi: 'Nước lạnh', example: 'Can I have some cold water?', exampleVi: 'Cho mình xin ít nước lạnh được không?' },
  { id: 'u12c14', phrase: 'hot tea', ipa: '/hɒt tiː/', category: 'Drink', definitionEn: 'Warm brewed tea', meaningVi: 'Trà nóng', example: 'My mum drinks hot tea.', exampleVi: 'Mẹ mình uống trà nóng.' },
  { id: 'u12c15', phrase: 'fresh fish', ipa: '/freʃ fɪʃ/', category: 'Food', definitionEn: 'Newly caught or cooked tasty fish', meaningVi: 'Cá tươi', example: 'I like eating fresh fish.', exampleVi: 'Mình thích ăn cá tươi.' },
  { id: 'u12c16', phrase: 'love hot chocolate', ipa: '/lʌv hɒt ˈtʃɒk.lət/', category: 'Preference', definitionEn: 'Really enjoy warm chocolate drink', meaningVi: 'Rất thích ca cao nóng', example: 'I love hot chocolate!', exampleVi: 'Mình rất thích ca cao nóng!' },
  { id: 'u12c17', phrase: 'thirsty after running', ipa: '/ˈθɜː.sti ˈɑːf.tər ˈrʌn.ɪŋ/', category: 'Feeling', definitionEn: 'Wanting a drink after exercise', meaningVi: 'Khát nước sau khi chạy', example: 'I am thirsty after running.', exampleVi: 'Mình khát nước sau khi chạy.' },
  { id: 'u12c18', phrase: 'Are you hungry?', ipa: '/ɑː juː ˈhʌŋ.ɡri/', category: 'Question', definitionEn: 'Asking if someone wants to eat food', meaningVi: 'Bạn có đói không?', example: 'Are you hungry? Eat a biscuit.', exampleVi: 'Bạn có đói không? Ăn bánh quy đi.' },
  { id: 'u12c19', phrase: "What's for dinner tonight?", ipa: '/wɒts fɔː ˈdɪn.ər təˈnaɪt/', category: 'Expression', definitionEn: 'Asking what meal will be served this evening', meaningVi: 'Tối nay ăn món gì?', example: "What's for dinner tonight?", exampleVi: 'Tối nay nhà mình ăn gì?' },
  { id: 'u12c20', phrase: 'pass me the bread', ipa: '/pɑːs miː ðə bred/', category: 'Expression', definitionEn: 'Politely asking someone to hand over the bread', meaningVi: 'Đưa cho mình bánh mì', example: 'Pass me the fresh bread, please.', exampleVi: 'Làm ơn đưa cho mình bánh mì tươi nhé.' },
];

export const UNIT12_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u12t1', promptVi: 'Bạn có thích cà rốt không? Có, mình thích.', tokens: ['Do you', 'like carrots?', 'Yes,', 'I do.'], sentence: 'Do you like carrots? Yes, I do.' },
  { id: 'u12t2', promptVi: 'Bạn có thích thịt không? Không, mình không thích.', tokens: ['Do you', 'like meat?', 'No,', "I don't."], sentence: "Do you like meat? No, I don't." },
  { id: 'u12t3', promptVi: 'Mình thích sữa chua và ca cao nóng.', tokens: ['I like', 'yogurt', 'and', 'hot chocolate.'], sentence: 'I like yogurt and hot chocolate.' },
  { id: 'u12t4', promptVi: 'Mình ăn thịt và cơm cho bữa tối.', tokens: ['I eat', 'meat and rice', 'for', 'dinner.'], sentence: 'I eat meat and rice for dinner.' },
  { id: 'u12t5', promptVi: 'Cho mình xin ít nước lạnh được không?', tokens: ['Can I', 'have some', 'cold', 'water?'], sentence: 'Can I have some cold water?' },
  { id: 'u12t6', promptVi: 'Mình rất khát nước sau khi chạy.', tokens: ['I am', 'thirsty', 'after', 'running.'], sentence: 'I am thirsty after running.' },
  { id: 'u12t7', promptVi: 'Tối nay có món gì cho bữa tối?', tokens: ["What's", 'for', 'dinner', 'tonight?'], sentence: "What's for dinner tonight?" },
  { id: 'u12t8', promptVi: 'Hãy uống cốc sữa của con đi.', tokens: ['Drink', 'your', 'glass of', 'milk.'], sentence: 'Drink your glass of milk.' },
];

export const UNIT12_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u12-col-1',
    title: 'Set 1: Food Preferences Q&A',
    questions: [
      { id: 'u12cq1', question: 'Nghĩa đúng của "Do you like carrots?" là gì?', options: ['Bạn có thích cà rốt không?', 'Bạn có đói bụng không?', 'Tối nay ăn gì?', 'Đưa mình bánh mì nhé.'], answer: 'Bạn có thích cà rốt không?', explanationEn: 'Do you like + food = asking about food preference.', explanationVi: 'Do you like carrots? = Bạn có thích cà rốt không?' },
      { id: 'u12cq2', question: 'Trả lời khẳng định cho "Do you like rice?" là:', options: ['Yes, I do.', "No, I don't.", 'Yes, I am.', 'I eat dinner.'], answer: 'Yes, I do.', explanationEn: 'Short positive answer to "Do you...?" is "Yes, I do."', explanationVi: 'Câu trả lời đồng ý là: Yes, I do.' },
      { id: 'u12cq3', question: 'Trả lời phủ định cho "Do you like meat?" là:', options: ["No, I don't.", 'Yes, I do.', "No, I'm not.", 'Pass me the bread.'], answer: "No, I don't.", explanationEn: "Short negative answer to \"Do you...?\" is \"No, I don't.\"", explanationVi: "Câu trả lời không đồng ý là: No, I don't." },
      { id: 'u12cq4', question: 'Câu "What do you like?" có nghĩa là:', options: ['Bạn thích món gì?', 'Bạn có khát nước không?', 'Mẹ bạn uống gì?', 'Đây là bữa tối.'], answer: 'Bạn thích món gì?', explanationEn: 'What do you like? asks about favourite food/drink.', explanationVi: 'What do you like? = Bạn thích gì?' },
      { id: 'u12cq5', question: 'Chọn câu hỏi đúng cho "Tối nay ăn món gì?"', options: ["What's for dinner tonight?", 'Are you hungry?', 'Do you like fish?', 'Drink your milk.'], answer: "What's for dinner tonight?", explanationEn: "What's for dinner tonight? asks about tonight's meal.", explanationVi: "What's for dinner tonight? = Tối nay ăn gì?" },
    ],
  },
  {
    id: 'u12-col-2',
    title: 'Set 2: Dinner & Desserts',
    questions: [
      { id: 'u12cq6', question: 'Nghĩa đúng của "meat and rice" là:', options: ['Thịt và cơm', 'Cá tươi', 'Bánh mì tươi', 'Kem vani'], answer: 'Thịt và cơm', explanationEn: 'meat = thịt; rice = cơm.', explanationVi: 'meat and rice = thịt và cơm.' },
      { id: 'u12cq7', question: 'Cụm từ nào chỉ "sữa chua làm món tráng miệng"?', options: ['yogurt for dessert', 'vanilla ice cream', 'fresh fish', 'cold water'], answer: 'yogurt for dessert', explanationEn: 'dessert = sweet food eaten at the end of a meal.', explanationVi: 'yogurt for dessert = sữa chua tráng miệng.' },
      { id: 'u12cq8', question: 'Nghĩa của "vanilla ice cream" là:', options: ['Kem vani', 'Sữa chua', 'Ca cao nóng', 'Nước cam'], answer: 'Kem vani', explanationEn: 'vanilla = hương vani; ice cream = kem.', explanationVi: 'vanilla ice cream = kem vani.' },
      { id: 'u12cq9', question: 'Chọn nghĩa đúng của "fresh bread":', options: ['Bánh mì tươi', 'Trà nóng', 'Nước lạnh', 'Cá tươi'], answer: 'Bánh mì tươi', explanationEn: 'fresh = mới ra lò, tươi ngon; bread = bánh mì.', explanationVi: 'fresh bread = bánh mì tươi.' },
      { id: 'u12cq10', question: '"I like eating fresh fish." nghĩa là:', options: ['Mình thích ăn cá tươi.', 'Mình thích uống trà nóng.', 'Mình ăn thịt và cơm.', 'Bạn có đói không?'], answer: 'Mình thích ăn cá tươi.', explanationEn: 'fresh fish = cá tươi.', explanationVi: 'fresh fish = cá tươi.' },
    ],
  },
  {
    id: 'u12-col-3',
    title: 'Set 3: Drinks & Requests',
    questions: [
      { id: 'u12cq11', question: 'Nghĩa đúng của "glass of milk" là:', options: ['Một cốc sữa', 'Một cốc nước cam', 'Một tách trà nóng', 'Một cốc nước lạnh'], answer: 'Một cốc sữa', explanationEn: 'glass of milk = a glass filled with milk.', explanationVi: 'glass of milk = một cốc sữa.' },
      { id: 'u12cq12', question: 'Chọn cụm từ chỉ "nước cam":', options: ['orange juice', 'cold water', 'hot tea', 'hot chocolate'], answer: 'orange juice', explanationEn: 'juice extracted from oranges.', explanationVi: 'orange juice = nước ép cam.' },
      { id: 'u12cq13', question: 'Khi khát nước sau khi chạy, bạn muốn uống gì?', options: ['cold water', 'fresh bread', 'meat and rice', 'carrots'], answer: 'cold water', explanationEn: 'cold water cools you down when thirsty.', explanationVi: 'cold water = nước lạnh.' },
      { id: 'u12cq14', question: 'Nghĩa của "love hot chocolate" là:', options: ['Rất thích ca cao nóng', 'Uống trà nóng', 'Không thích nước cam', 'Đói bụng'], answer: 'Rất thích ca cao nóng', explanationEn: 'love = like very much.', explanationVi: 'I love hot chocolate = Mình rất thích ca cao nóng.' },
      { id: 'u12cq15', question: 'Cụm từ "pass me the bread" nghĩa là:', options: ['Đưa cho mình bánh mì', 'Mua giúp mình sữa', 'Uống trà đi', 'Ăn cà rốt đi'], answer: 'Đưa cho mình bánh mì', explanationEn: 'pass me = hand something to me.', explanationVi: 'pass me the bread = đưa cho mình bánh mì.' },
    ],
  },
  {
    id: 'u12-col-4',
    title: 'Set 4: Feelings & Review',
    questions: [
      { id: 'u12cq16', question: '"thirsty after running" nghĩa là gì?', options: ['Khát nước sau khi chạy', 'Đói bụng trước bữa tối', 'Rất thích kem vani', 'Không thích cá'], answer: 'Khát nước sau khi chạy', explanationEn: 'thirsty = needing a drink.', explanationVi: 'thirsty = khát nước.' },
      { id: 'u12cq17', question: 'Nếu bạn "hungry", bạn nên làm gì?', options: ['Eat dinner', 'Drink hot tea only', 'Run faster', 'Sleep'], answer: 'Eat dinner', explanationEn: 'When hungry, you need to eat food.', explanationVi: 'hungry = đói bụng nên cần ăn thức ăn.' },
      { id: 'u12cq18', question: 'Chọn đồ uống NÓNG (hot drink):', options: ['hot tea', 'ice cream', 'cold water', 'orange juice'], answer: 'hot tea', explanationEn: 'Tea and hot chocolate are hot drinks.', explanationVi: 'hot tea = trà nóng.' },
      { id: 'u12cq19', question: 'Nghĩa đúng của "for dinner" là:', options: ['Cho bữa tối', 'Cho bữa sáng', 'Cho bữa trưa', 'Món tráng miệng'], answer: 'Cho bữa tối', explanationEn: 'dinner = the main evening meal.', explanationVi: 'for dinner = cho bữa tối.' },
      { id: 'u12cq20', question: 'Cụm nào dùng để hỏi lịch sự "Bạn có đói không?"', options: ['Are you hungry?', 'Do you like milk?', 'What is your name?', 'Pass me the bread.'], answer: 'Are you hungry?', explanationEn: 'Are you + adjective (hungry/thirsty)?', explanationVi: 'Are you hungry? = Bạn có đói không?' },
    ],
  },
];

export const UNIT12_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u12-gr-1',
    title: 'Set 1: Do you like...?',
    focus: 'Yes/No Questions',
    questions: [
      { id: 'u12gq1', question: '___ you like carrots?', options: ['Do', 'Does', 'Are', 'Is'], answer: 'Do', explanationEn: 'With subject "you", form questions using "Do".', explanationVi: 'Chủ ngữ "you" dùng trợ động từ "Do" ở đầu câu hỏi.' },
      { id: 'u12gq2', question: 'Do you ___ rice?', options: ['like', 'likes', 'liking', 'liked'], answer: 'like', explanationEn: 'After "Do you", use the base verb "like".', explanationVi: 'Sau "Do you" luôn dùng động từ nguyên mẫu "like".' },
      { id: 'u12gq3', question: 'Do ___ like hot chocolate?', options: ['you', 'he', 'she', 'it'], answer: 'you', explanationEn: '"Do" pairs with "you" (not he/she/it).', explanationVi: '"Do" đi với chủ ngữ "you" (còn he/she/it đi với Does).' },
      { id: 'u12gq4', question: 'Do you like ___ ? (củ cà rốt - số nhiều)', options: ['carrots', 'carrot', 'a carrot', 'carroting'], answer: 'carrots', explanationEn: 'General food preferences use plural countable nouns: carrots.', explanationVi: 'Khi hỏi sở thích chung với danh từ đếm được, dùng số nhiều: carrots.' },
      { id: 'u12gq5', question: 'Chọn câu hỏi ĐÚNG ngữ pháp:', options: ['Do you like meat?', 'Do you likes meat?', 'Are you like meat?', 'Like you do meat?'], answer: 'Do you like meat?', explanationEn: 'Formula: Do + you + like + [food item]?', explanationVi: 'Công thức chuẩn: Do + you + like + [món ăn]?' },
      { id: 'u12gq6', question: 'Do you like orange ___ ?', options: ['juice', 'hungry', 'thirsty', 'dinner'], answer: 'juice', explanationEn: 'Orange juice is a drink noun.', explanationVi: 'orange juice = nước cam.' },
      { id: 'u12gq7', question: 'Do you like ___ cream?', options: ['ice', 'hot', 'cold', 'fresh'], answer: 'ice', explanationEn: 'Compound noun: ice cream.', explanationVi: 'ice cream = kem.' },
      { id: 'u12gq8', question: '___ you like fresh bread?', options: ['Do', 'Am', 'Is', 'Have'], answer: 'Do', explanationEn: 'Use "Do" to ask about likes and dislikes.', explanationVi: 'Hỏi về sở thích ăn uống bắt đầu bằng "Do you like...?"' },
      { id: 'u12gq9', question: 'Do you like ___ and rice?', options: ['fish', 'thirsty', 'hungry', 'drink'], answer: 'fish', explanationEn: 'Fish is a food item that pairs with rice.', explanationVi: 'fish (cá) là món ăn đi kèm với cơm (rice).' },
      { id: 'u12gq10', question: 'Chọn từ còn thiếu: "Do you like ___?" (sữa chua)', options: ['yogurt', 'tea', 'water', 'milk'], answer: 'yogurt', explanationEn: 'yogurt = sữa chua.', explanationVi: 'yogurt có nghĩa là sữa chua.' },
    ],
  },
  {
    id: 'u12-gr-2',
    title: "Set 2: Yes, I do. / No, I don't.",
    focus: 'Short Answers',
    questions: [
      { id: 'u12gq11', question: 'Do you like carrots? — Yes, I ___.', options: ['do', 'am', 'like', 'does'], answer: 'do', explanationEn: 'Repeat the auxiliary "do" in short answers: Yes, I do.', explanationVi: 'Câu hỏi bắt đầu bằng Do thì trả lời bằng do: Yes, I do.' },
      { id: 'u12gq12', question: "Do you like meat? — No, I ___.", options: ["don't", "am not", "isn't", "doesn't"], answer: "don't", explanationEn: "Negative short answer: No, I don't.", explanationVi: "Phủ định câu hỏi Do you...? trả lời: No, I don't." },
      { id: 'u12gq13', question: 'Chọn câu trả lời ĐÚNG cho "Do you like milk?"', options: ['Yes, I do.', 'Yes, I am.', 'Yes, it is.', 'Yes, I have.'], answer: 'Yes, I do.', explanationEn: 'Match the question verb "Do" with "Yes, I do."', explanationVi: 'Câu hỏi dùng "Do you..." → trả lời "Yes, I do."' },
      { id: 'u12gq14', question: 'Chọn câu trả lời PHỦ ĐỊNH đúng:', options: ["No, I don't.", "No, I'm not.", "No, I don't do.", "No, I haven't."], answer: "No, I don't.", explanationEn: "Standard short negative answer: No, I don't.", explanationVi: "Dạng ngắn đúng là: No, I don't." },
      { id: 'u12gq15', question: "Dạng đầy đủ của \"don't\" là:", options: ['do not', 'does not', 'did not', 'are not'], answer: 'do not', explanationEn: "don't = do not.", explanationVi: "don't viết tắt của \"do not\"." },
      { id: 'u12gq16', question: 'Do you like hot tea? — ___, I do.', options: ['Yes', 'No', 'Not', 'What'], answer: 'Yes', explanationEn: '"I do" is positive, so start with "Yes".', explanationVi: 'Đuôi câu khẳng định "I do" đi với "Yes".' },
      { id: 'u12gq17', question: "Do you like fish? — ___, I don't.", options: ['No', 'Yes', 'Do', 'What'], answer: 'No', explanationEn: "\"I don't\" is negative, so start with \"No\".", explanationVi: "Đuôi câu phủ định \"I don't\" đi với \"No\"." },
      { id: 'u12gq18', question: 'Are you hungry? — Yes, I ___. (Cẩn thận bẫy!)', options: ['am', 'do', "don't", 'like'], answer: 'am', explanationEn: 'Questions with "Are you...?" are answered with "Yes, I am."', explanationVi: 'Câu hỏi bắt đầu bằng "Are you...?" trả lời bằng "Yes, I am." (không phải do).' },
      { id: 'u12gq19', question: 'Are you thirsty? — No, I ___.', options: ["'m not", "don't", "isn't", 'do'], answer: "'m not", explanationEn: "Negative short answer to \"Are you...?\" is \"No, I'm not.\"", explanationVi: "Phủ định của \"Are you...?\" là \"No, I'm not.\"" },
      { id: 'u12gq20', question: 'Do you like bread? — Yes, I do. I ___ fresh bread!', options: ['love', 'am', 'does', 'are'], answer: 'love', explanationEn: 'Love expresses strong positive preference.', explanationVi: 'I love fresh bread = Mình rất thích bánh mì tươi.' },
    ],
  },
  {
    id: 'u12-gr-3',
    title: 'Set 3: What do you like?',
    focus: 'Wh- Questions',
    questions: [
      { id: 'u12gq21', question: '___ do you like? — I like yogurt.', options: ['What', 'Where', 'Who', 'How'], answer: 'What', explanationEn: 'Use "What" to ask which food or drink someone likes.', explanationVi: 'Dùng "What" để hỏi thích món gì.' },
      { id: 'u12gq22', question: 'What ___ you like? — I like hot chocolate.', options: ['do', 'are', 'is', 'does'], answer: 'do', explanationEn: 'Structure: What + do + you + like?', explanationVi: 'Công thức chuẩn: What + do + you + like?' },
      { id: 'u12gq23', question: 'What do you like? — I ___ ice cream and milk.', options: ['like', 'likes', 'am', 'do'], answer: 'like', explanationEn: 'Answer formula: I + like + [food item].', explanationVi: 'Trả lời: I + like + [món ăn / đồ uống].' },
      { id: 'u12gq24', question: 'What do you ___ ? — I like rice and fish.', options: ['like', 'eat', 'hungry', 'thirsty'], answer: 'like', explanationEn: 'Key Unit 12 Wh- question: What do you like?', explanationVi: 'Câu hỏi trọng tâm Unit 12: What do you like?' },
      { id: 'u12gq25', question: 'Chọn câu trả lời phù hợp cho "What do you like?"', options: ['I like yogurt and hot chocolate.', 'Yes, I do.', "No, I don't.", "No, I'm not."], answer: 'I like yogurt and hot chocolate.', explanationEn: 'Wh- questions need specific information, not Yes/No.', explanationVi: 'Câu hỏi Wh- (What...) không trả lời Yes/No mà nêu rõ món thích.' },
      { id: 'u12gq26', question: "What's for ___ tonight? — Meat and rice!", options: ['dinner', 'milk', 'thirsty', 'hungry'], answer: 'dinner', explanationEn: 'dinner = the evening meal.', explanationVi: 'for dinner = cho bữa tối.' },
      { id: 'u12gq27', question: 'I like yogurt ___ hot chocolate.', options: ['and', 'but', 'is', 'do'], answer: 'and', explanationEn: 'Use "and" to join two foods you like.', explanationVi: 'Dùng "and" (và) để nối hai món mình đều thích.' },
      { id: 'u12gq28', question: "I like milk, ___ I don't like orange juice.", options: ['but', 'and', 'do', 'am'], answer: 'but', explanationEn: 'Use "but" to contrast a like and a dislike.', explanationVi: 'Dùng "but" (nhưng) khi nối một món thích và một món không thích.' },
      { id: 'u12gq29', question: 'Can I have some cold ___ ? I am thirsty.', options: ['water', 'bread', 'meat', 'carrots'], answer: 'water', explanationEn: 'Drink water when you are thirsty.', explanationVi: 'Khát nước (thirsty) thì uống nước lạnh (cold water).' },
      { id: 'u12gq30', question: 'Are you hungry? Eat a ___ or some bread.', options: ['biscuit', 'water', 'milk', 'tea'], answer: 'biscuit', explanationEn: 'When hungry, eat food such as a biscuit or bread.', explanationVi: 'Đói bụng (hungry) thì ăn bánh quy (biscuit) hoặc bánh mì (bread).' },
    ],
  },
  {
    id: 'u12-gr-4',
    title: 'Set 4: Unit 12 Mastery Mix',
    focus: 'Full Grammar Review',
    questions: [
      { id: 'u12gq31', question: 'Chọn câu hỏi ĐÚNG khi muốn biết sở thích về kem:', options: ['Do you like ice cream?', 'Does you like ice cream?', 'Are you like ice cream?', 'Do you ice cream like?'], answer: 'Do you like ice cream?', explanationEn: 'Do + you + like + [food item]?', explanationVi: 'Do you like ice cream? = Bạn có thích kem không?' },
      { id: 'u12gq32', question: 'I ___ thirsty after running.', options: ['am', 'do', 'like', 'is'], answer: 'am', explanationEn: 'Use "am" with "I" and an adjective (thirsty).', explanationVi: 'I + am + tính từ (thirsty / hungry).' },
      { id: 'u12gq33', question: 'My mum ___ hot tea.', options: ['drinks', 'drink', 'is drink', 'do'], answer: 'drinks', explanationEn: 'Third-person singular "My mum" adds -s: drinks.', explanationVi: 'Chủ ngữ số ít "My mum" thêm -s vào động từ: drinks.' },
      { id: 'u12gq34', question: 'Pass me the fresh ___, please.', options: ['bread', 'thirsty', 'hungry', 'do'], answer: 'bread', explanationEn: 'Pass me + food noun.', explanationVi: 'bread = bánh mì.' },
      { id: 'u12gq35', question: 'Chọn từ là TÍNH TỪ (adjective):', options: ['hungry', 'meat', 'rice', 'yogurt'], answer: 'hungry', explanationEn: 'hungry and thirsty are adjectives describing feelings.', explanationVi: 'hungry (đói bụng) là tính từ.' },
      { id: 'u12gq36', question: 'Từ nào là ĐỒ UỐNG (drink)?', options: ['hot chocolate', 'bread', 'carrots', 'fish'], answer: 'hot chocolate', explanationEn: 'hot chocolate, milk, juice, water, tea are drinks.', explanationVi: 'hot chocolate (ca cao nóng) là đồ uống.' },
      { id: 'u12gq37', question: 'What do you like? — ___ like fresh fish.', options: ['I', 'Do', 'Are', 'My'], answer: 'I', explanationEn: 'Subject "I" matches base verb "like".', explanationVi: 'I like fresh fish = Mình thích cá tươi.' },
      { id: 'u12gq38', question: "I don't ___ orange juice.", options: ['like', 'likes', 'am', 'do'], answer: 'like', explanationEn: "Use base verb \"like\" after \"don't\".", explanationVi: "Sau \"don't\" dùng động từ nguyên mẫu \"like\"." },
      { id: 'u12gq39', question: 'Chọn cặp hỏi – đáp ĐÚNG:', options: ["Do you like carrots? — Yes, I do.", 'Do you like carrots? — Yes, I am.', 'What do you like? — Yes, I do.', 'Are you thirsty? — No, I do.'], answer: 'Do you like carrots? — Yes, I do.', explanationEn: 'Yes/No question with "Do you...?" matches "Yes, I do."', explanationVi: 'Do you like carrots? — Yes, I do. là cặp hỏi đáp chính xác.' },
      { id: 'u12gq40', question: 'Chọn câu hoàn chỉnh đúng nhất:', options: ['I eat meat and rice for dinner.', 'I eat thirsty and milk for dinner.', 'Do you like for dinner meat?', 'What do you hungry?'], answer: 'I eat meat and rice for dinner.', explanationEn: 'Subject + verb + food items + for dinner.', explanationVi: 'I eat meat and rice for dinner. (Mình ăn thịt và cơm cho bữa tối.)' },
    ],
  },
];
