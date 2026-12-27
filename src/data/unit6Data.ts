import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT6_SHEETS = {
  parents: '/src/assets/images/u6_grid_parents_1798110585247.jpg',
  relatives: '/src/assets/images/u6_grid_relatives_1798110585762.jpg',
  objects: '/src/assets/images/u6_grid_objects_1798110587668.jpg',
  actions: '/src/assets/images/u6_grid_actions_1798110585690.jpg',
} as const;

export const UNIT6_GRAMMAR_BANNER = '/src/assets/images/u6_grammar_banner_1798110588504.jpg';

export type Unit6SheetKey = keyof typeof UNIT6_SHEETS;

export const UNIT6_PHOTO_MAP: Record<string, { sheet: Unit6SheetKey; quad: SheetQuadrant }> = {
  mum: { sheet: 'parents', quad: 'tl' },
  dad: { sheet: 'parents', quad: 'tr' },
  grandma: { sheet: 'parents', quad: 'bl' },
  grandpa: { sheet: 'parents', quad: 'br' },
  aunt: { sheet: 'relatives', quad: 'tl' },
  uncle: { sheet: 'relatives', quad: 'tr' },
  cousin: { sheet: 'relatives', quad: 'bl' },
  people: { sheet: 'relatives', quad: 'br' },
  umbrella: { sheet: 'objects', quad: 'tl' },
  hat: { sheet: 'objects', quad: 'tr' },
  shoulders: { sheet: 'objects', quad: 'bl' },
  photo: { sheet: 'objects', quad: 'br' },
  love: { sheet: 'actions', quad: 'tl' },
  help: { sheet: 'actions', quad: 'tr' },
  find: { sheet: 'actions', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 6 sheet */
export const UNIT6_VOCAB: VocabEntry[] = [
  { id: 601, word: 'mum', ipa: '/mʌm/', pos: 'n.', definitionEn: 'Mother', meaningVi: 'Mẹ', example: 'Mum is reading a book.', exampleVi: 'Mẹ đang đọc một quyển sách.', visualType: 'noun', visualValue: 'mum' },
  { id: 602, word: 'dad', ipa: '/dæd/', pos: 'n.', definitionEn: 'Father', meaningVi: 'Bố', example: 'Dad is in the garden.', exampleVi: 'Bố đang ở trong vườn.', visualType: 'noun', visualValue: 'dad' },
  { id: 603, word: 'grandma', ipa: '/ˈɡræn.mɑː/', pos: 'n.', definitionEn: 'Grandmother', meaningVi: 'Bà', example: "This is Grandma's umbrella.", exampleVi: 'Đây là cái ô của bà.', visualType: 'noun', visualValue: 'grandma' },
  { id: 604, word: 'grandpa', ipa: '/ˈɡræn.pɑː/', pos: 'n.', definitionEn: 'Grandfather', meaningVi: 'Ông', example: "Grandpa's hat is on Dad's shoulders.", exampleVi: 'Cái mũ của ông ở trên vai bố.', visualType: 'noun', visualValue: 'grandpa' },
  { id: 605, word: 'aunt', ipa: '/ɑːnt/', pos: 'n.', definitionEn: 'The sister of your father or mother', meaningVi: 'Cô, dì, bác gái', example: 'My aunt lives near our house.', exampleVi: 'Dì của mình sống gần nhà chúng mình.', visualType: 'noun', visualValue: 'aunt' },
  { id: 606, word: 'uncle', ipa: '/ˈʌŋ.kəl/', pos: 'n.', definitionEn: 'The brother of your father or mother', meaningVi: 'Chú, bác, cậu', example: 'Uncle Tom plays football with me.', exampleVi: 'Chú Tom chơi đá bóng với mình.', visualType: 'noun', visualValue: 'uncle' },
  { id: 607, word: 'cousin', ipa: '/ˈkʌz.ən/', pos: 'n.', definitionEn: 'A child of your aunt or uncle', meaningVi: 'Anh/chị/em họ', example: 'Danny is my cousin.', exampleVi: 'Danny là anh họ của mình.', visualType: 'noun', visualValue: 'cousin' },
  { id: 608, word: 'umbrella', ipa: '/ʌmˈbrel.ə/', pos: 'n.', definitionEn: 'A portable canopy for protection against rain', meaningVi: 'Cái ô (dù)', example: "This is Grandma's red umbrella.", exampleVi: 'Đây là chiếc ô màu đỏ của bà.', visualType: 'noun', visualValue: 'umbrella' },
  { id: 609, word: 'hat', ipa: '/hæt/', pos: 'n.', definitionEn: 'A shaped covering for the head', meaningVi: 'Cái mũ', example: "Grandpa's hat is in the tree.", exampleVi: 'Cái mũ của ông ở trên cây.', visualType: 'noun', visualValue: 'hat' },
  { id: 610, word: 'shoulders', ipa: '/ˈʃəʊl.dəz/', pos: 'n.', definitionEn: 'The joints connecting arms to the body', meaningVi: 'Vai', example: "Grandpa's hat is on Dad's shoulders.", exampleVi: 'Cái mũ của ông ở trên vai bố.', visualType: 'noun', visualValue: 'shoulders' },
  { id: 611, word: 'people', ipa: '/ˈpiː.pəl/', pos: 'n.', definitionEn: 'Human beings in general', meaningVi: 'Con người', example: 'Here are more people in my family.', exampleVi: 'Đây là thêm nhiều người trong gia đình mình.', visualType: 'noun', visualValue: 'people' },
  { id: 612, word: 'love', ipa: '/lʌv/', pos: 'n./v.', definitionEn: 'Strong affection or care', meaningVi: 'Tình yêu thương', example: 'Lots of love for my family.', exampleVi: 'Thật nhiều yêu thương dành cho gia đình mình.', visualType: 'noun', visualValue: 'love' },
  { id: 613, word: 'help', ipa: '/help/', pos: 'v.', definitionEn: 'To assist or support someone', meaningVi: 'Giúp đỡ', example: 'My family helps me every day.', exampleVi: 'Gia đình giúp đỡ mình mỗi ngày.', visualType: 'noun', visualValue: 'help' },
  { id: 614, word: 'photo', ipa: '/ˈfəʊ.təʊ/', pos: 'n.', definitionEn: 'A picture taken with a camera', meaningVi: 'Bức ảnh', example: 'This is a photo of my family.', exampleVi: 'Đây là bức ảnh gia đình của mình.', visualType: 'noun', visualValue: 'photo' },
  { id: 615, word: 'find', ipa: '/faɪnd/', pos: 'v.', definitionEn: 'To discover or locate something', meaningVi: 'Tìm thấy', example: "Let's find Grandma and the others.", exampleVi: 'Chúng mình cùng tìm bà và mọi người nhé.', visualType: 'noun', visualValue: 'find' },
];

export const UNIT6_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u6c1', phrase: "Mum's book", ipa: '/mʌmz bʊk/', category: 'Possessive', definitionEn: 'The book that belongs to Mum', meaningVi: 'Quyển sách của mẹ', example: "This is Mum's book on the table.", exampleVi: 'Đây là quyển sách của mẹ ở trên bàn.' },
  { id: 'u6c2', phrase: "Billy's teddy", ipa: '/ˈbɪl.iz ˈted.i/', category: 'Possessive', definitionEn: 'The teddy bear that belongs to Billy', meaningVi: 'Gấu bông của Billy', example: "It's Billy's teddy under the chair.", exampleVi: 'Đó là gấu bông của Billy ở dưới ghế.' },
  { id: 'u6c3', phrase: "Grandma's umbrella", ipa: '/ˈɡræn.mɑːz ʌmˈbrel.ə/', category: 'Possessive', definitionEn: 'The umbrella owned by Grandma', meaningVi: 'Cái ô của bà', example: "Look at Grandma's red umbrella.", exampleVi: 'Hãy nhìn chiếc ô màu đỏ của bà kìa.' },
  { id: 'u6c4', phrase: "Grandpa's hat", ipa: '/ˈɡræn.pɑːz hæt/', category: 'Possessive', definitionEn: 'The hat owned by Grandpa', meaningVi: 'Cái mũ của ông', example: "Grandpa's hat is in the tree.", exampleVi: 'Cái mũ của ông ở trên cây.' },
  { id: 'u6c5', phrase: "Dad's shoulders", ipa: '/dædz ˈʃəʊl.dəz/', category: 'Possessive', definitionEn: 'Both shoulders of Dad', meaningVi: 'Đôi vai của bố', example: "The baby sits on Dad's shoulders.", exampleVi: 'Em bé ngồi trên vai của bố.' },
  { id: 'u6c6', phrase: 'reading a book', ipa: '/ˈriː.dɪŋ ə bʊk/', category: 'Action', definitionEn: 'Looking at pages and reading words', meaningVi: 'Đang đọc sách', example: 'Mum is reading a book in the living room.', exampleVi: 'Mẹ đang đọc sách trong phòng khách.' },
  { id: 'u6c7', phrase: 'in the garden', ipa: '/ɪn ðə ˈɡɑː.dən/', category: 'Place', definitionEn: 'Inside the outdoor home garden', meaningVi: 'Ở trong vườn', example: 'Dad is watering plants in the garden.', exampleVi: 'Bố đang tưới cây ở trong vườn.' },
  { id: 'u6c8', phrase: 'lives near our house', ipa: '/lɪvz nɪər aʊə haʊs/', category: 'Family', definitionEn: 'Has a home close to our house', meaningVi: 'Sống gần nhà chúng mình', example: 'My aunt lives near our house.', exampleVi: 'Dì mình sống gần nhà chúng mình.' },
  { id: 'u6c9', phrase: 'plays football with me', ipa: '/pleɪz ˈfʊt.bɔːl wɪð miː/', category: 'Family', definitionEn: 'Enjoys playing football together', meaningVi: 'Chơi đá bóng với mình', example: 'Uncle Tom plays football with me.', exampleVi: 'Chú Tom chơi đá bóng với mình.' },
  { id: 'u6c10', phrase: 'my cousin', ipa: '/maɪ ˈkʌz.ən/', category: 'Family', definitionEn: 'The child of my aunt or uncle', meaningVi: 'Anh/chị/em họ của mình', example: 'Danny is my cousin and my best friend.', exampleVi: 'Danny là anh họ và bạn thân của mình.' },
  { id: 'u6c11', phrase: 'a red umbrella', ipa: '/ə red ʌmˈbrel.ə/', category: 'Object', definitionEn: 'An umbrella that is bright red', meaningVi: 'Một chiếc ô màu đỏ', example: 'Grandma has a red umbrella.', exampleVi: 'Bà có một chiếc ô màu đỏ.' },
  { id: 'u6c12', phrase: 'in the tree', ipa: '/ɪn ðə triː/', category: 'Place', definitionEn: 'Caught high up in the tree branches', meaningVi: 'Ở trên cây', example: "Look! Grandpa's hat is in the tree.", exampleVi: 'Nhìn kìa! Cái mũ của ông ở trên cây.' },
  { id: 'u6c13', phrase: 'more people', ipa: '/mɔː ˈpiː.pəl/', category: 'Family', definitionEn: 'Additional family members or friends', meaningVi: 'Thêm nhiều người', example: 'Here are more people in my family.', exampleVi: 'Đây là thêm nhiều người trong gia đình mình.' },
  { id: 'u6c14', phrase: 'lots of love', ipa: '/lɒts əv lʌv/', category: 'Expression', definitionEn: 'Warm affection for family members', meaningVi: 'Thật nhiều yêu thương', example: 'Lots of love for my family.', exampleVi: 'Thật nhiều yêu thương cho gia đình mình.' },
  { id: 'u6c15', phrase: 'helps me every day', ipa: '/helps miː ˈev.ri deɪ/', category: 'Action', definitionEn: 'Supports and cares for me daily', meaningVi: 'Giúp đỡ mình mỗi ngày', example: 'My family helps me every day.', exampleVi: 'Gia đình giúp đỡ mình mỗi ngày.' },
  { id: 'u6c16', phrase: 'a photo of my family', ipa: '/ə ˈfəʊ.təʊ əv maɪ ˈfæm.ə.li/', category: 'Object', definitionEn: 'A picture showing my family together', meaningVi: 'Một bức ảnh gia đình mình', example: 'This is a photo of my family.', exampleVi: 'Đây là một bức ảnh gia đình của mình.' },
  { id: 'u6c17', phrase: "let's find", ipa: '/lets faɪnd/', category: 'Expression', definitionEn: 'Invite someone to search together', meaningVi: 'Chúng mình cùng tìm nhé', example: "Let's find Grandma and the others.", exampleVi: 'Chúng mình cùng tìm bà và mọi người nhé.' },
  { id: 'u6c18', phrase: "Look at Dad's hat!", ipa: '/lʊk æt dædz hæt/', category: 'Grammar', definitionEn: 'Point out Dad’s hat with excitement', meaningVi: 'Hãy nhìn cái mũ của bố kìa!', example: "Look at Dad's hat on the table!", exampleVi: 'Hãy nhìn cái mũ của bố trên bàn kìa!' },
  { id: 'u6c19', phrase: "It's Grandma's umbrella", ipa: '/ɪts ˈɡræn.mɑːz ʌmˈbrel.ə/', category: 'Grammar', definitionEn: 'Identify Grandma as the owner', meaningVi: 'Đó là cái ô của bà', example: "Is this yours? No, it's Grandma's umbrella.", exampleVi: 'Cái này của bạn à? Không, đó là ô của bà.' },
  { id: 'u6c20', phrase: "aunt's bag", ipa: '/ɑːnts bæɡ/', category: 'Possessive', definitionEn: 'The bag that belongs to my aunt', meaningVi: 'Chiếc túi của dì', example: "This is my aunt's bag in the kitchen.", exampleVi: 'Đây là chiếc túi của dì mình trong bếp.' },
];

export const UNIT6_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u6t1', promptVi: 'Đây là quyển sách của mẹ.', tokens: ['This', 'is', "Mum's", 'book.'], sentence: "This is Mum's book." },
  { id: 'u6t2', promptVi: 'Đó là cái ô của bà.', tokens: ["It's", "Grandma's", 'red', 'umbrella.'], sentence: "It's Grandma's red umbrella." },
  { id: 'u6t3', promptVi: 'Hãy nhìn cái mũ của bố!', tokens: ['Look', 'at', "Dad's", 'hat!'], sentence: "Look at Dad's hat!" },
  { id: 'u6t4', promptVi: 'Mẹ đang đọc một quyển sách.', tokens: ['Mum', 'is', 'reading', 'a book.'], sentence: 'Mum is reading a book.' },
  { id: 'u6t5', promptVi: 'Bố đang ở trong vườn.', tokens: ['Dad', 'is', 'in', 'the garden.'], sentence: 'Dad is in the garden.' },
  { id: 'u6t6', promptVi: 'Danny là anh họ của mình.', tokens: ['Danny', 'is', 'my', 'cousin.'], sentence: 'Danny is my cousin.' },
  { id: 'u6t7', promptVi: 'Đây là bức ảnh gia đình mình.', tokens: ['This', 'is', 'a photo', 'of my family.'], sentence: 'This is a photo of my family.' },
  { id: 'u6t8', promptVi: 'Cái mũ của ông ở trên vai bố.', tokens: ["Grandpa's hat", 'is on', "Dad's", 'shoulders.'], sentence: "Grandpa's hat is on Dad's shoulders." },
];

export const UNIT6_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u6-col-1',
    title: 'Set 1: Family & Possessive',
    questions: [
      { id: 'u6cq1', question: 'Nghĩa đúng của "Mum\'s book" là gì?', options: ['Quyển sách của mẹ', 'Quyển sách của bố', 'Cái mũ của mẹ', 'Gấu bông của bà'], answer: 'Quyển sách của mẹ', explanationEn: "Mum's + book means the book belongs to Mum.", explanationVi: "Sở hữu cách Mum's + book nghĩa là quyển sách của mẹ." },
      { id: 'u6cq2', question: 'Chọn cụm từ chỉ "Cái ô của bà":', options: ["Grandma's umbrella", "Grandpa's hat", "Billy's teddy", "Dad's shoulders"], answer: "Grandma's umbrella", explanationEn: "Grandma's umbrella belongs to Grandma.", explanationVi: "Grandma's umbrella nghĩa là cái ô của bà." },
      { id: 'u6cq3', question: 'Cụm từ nào nói "Gấu bông của Billy"?', options: ["Billy's teddy", "Mum's book", "aunt's bag", "Dad's hat"], answer: "Billy's teddy", explanationEn: "Billy's teddy means Billy owns the teddy bear.", explanationVi: "Billy's teddy diễn tả con gấu bông thuộc về Billy." },
      { id: 'u6cq4', question: '"Dad\'s shoulders" nghĩa là gì?', options: ['Đôi vai của bố', 'Đôi tay của bố', 'Cái mũ của ông', 'Bức ảnh gia đình'], answer: 'Đôi vai của bố', explanationEn: 'Shoulders connect the arms to the body.', explanationVi: "shoulders = vai, Dad's shoulders = đôi vai của bố." },
      { id: 'u6cq5', question: 'Hoàn thành câu: "This is ___ of my family."', options: ['a photo', 'a hat', 'a tree', 'an umbrella'], answer: 'a photo', explanationEn: 'Fixed phrase: a photo of my family.', explanationVi: 'Cụm chuẩn: a photo of my family (một bức ảnh gia đình mình).' },
    ],
  },
  {
    id: 'u6-col-2',
    title: 'Set 2: Family Actions',
    questions: [
      { id: 'u6cq6', question: '"Mum is reading a book." nghĩa là:', options: ['Mẹ đang đọc sách.', 'Mẹ đang ở trong vườn.', 'Bố đang chơi bóng.', 'Bà đang tìm gấu bông.'], answer: 'Mẹ đang đọc sách.', explanationEn: 'Reading a book means enjoying a book.', explanationVi: 'reading a book = đang đọc một quyển sách.' },
      { id: 'u6cq7', question: 'Cụm từ nào có nghĩa "ở trong vườn"?', options: ['in the garden', 'in the tree', 'on the slide', 'under the chair'], answer: 'in the garden', explanationEn: 'In the garden = inside the garden.', explanationVi: 'in the garden = ở trong khu vườn.' },
      { id: 'u6cq8', question: '"Uncle Tom plays football with me." nghĩa là:', options: ['Chú Tom chơi đá bóng với mình.', 'Anh họ sống gần nhà mình.', 'Ông giúp mình mỗi ngày.', 'Dì tặng mình một chiếc ô.'], answer: 'Chú Tom chơi đá bóng với mình.', explanationEn: 'Plays football with me = plays together with me.', explanationVi: 'plays football with me = chơi đá bóng cùng mình.' },
      { id: 'u6cq9', question: 'Nghĩa đúng của "helps me every day" là:', options: ['Giúp đỡ mình mỗi ngày', 'Chơi với mình mỗi ngày', 'Tìm thấy bà mỗi ngày', 'Đọc sách mỗi ngày'], answer: 'Giúp đỡ mình mỗi ngày', explanationEn: 'Help = assist or support someone.', explanationVi: 'help = giúp đỡ; every day = mỗi ngày.' },
      { id: 'u6cq10', question: 'Hoàn thành: "___ Grandma and the others."', options: ["Let's find", 'Look at', 'Lots of', 'More people'], answer: "Let's find", explanationEn: "Use Let's find when searching for someone.", explanationVi: "Let's find Grandma and the others. = Chúng mình cùng tìm bà và mọi người nhé." },
    ],
  },
  {
    id: 'u6-col-3',
    title: 'Set 3: Warm Expressions',
    questions: [
      { id: 'u6cq11', question: '"Lots of love for my family." nghĩa là:', options: ['Thật nhiều yêu thương cho gia đình mình.', 'Thêm nhiều người trong nhà.', 'Đây là anh họ của mình.', 'Hãy nhìn cái mũ của ông.'], answer: 'Thật nhiều yêu thương cho gia đình mình.', explanationEn: 'Lots of love shows strong affection.', explanationVi: 'lots of love = thật nhiều tình yêu thương.' },
      { id: 'u6cq12', question: 'Cụm từ nào chỉ "Cô, dì, bác gái" sống gần nhà?', options: ['My aunt lives near our house.', 'Uncle Tom plays football.', 'Danny is my cousin.', 'Dad is in the garden.'], answer: 'My aunt lives near our house.', explanationEn: 'Aunt = sister of your mum or dad.', explanationVi: 'aunt = cô/dì/bác gái; lives near our house = sống gần nhà chúng mình.' },
      { id: 'u6cq13', question: '"Here are more people in my family." có từ "more people" nghĩa là:', options: ['Thêm nhiều người', 'Ít người hơn', 'Cái ô màu đỏ', 'Một bức ảnh đẹp'], answer: 'Thêm nhiều người', explanationEn: 'More people = additional human beings.', explanationVi: 'more = thêm nhiều; people = con người.' },
      { id: 'u6cq14', question: 'Cụm từ chỉ "anh/chị/em họ của mình":', options: ['my cousin', 'my grandma', 'my grandpa', 'my mum'], answer: 'my cousin', explanationEn: 'A cousin is a child of your aunt or uncle.', explanationVi: 'cousin nghĩa là anh, chị hoặc em họ.' },
      { id: 'u6cq15', question: 'Nghĩa đúng của "Look at Dad\'s hat!" là:', options: ['Hãy nhìn cái mũ của bố kìa!', 'Đây là ô của mẹ.', 'Đó là gấu bông của Billy.', 'Bức ảnh này thật đẹp!'], answer: "Look at Dad's hat!", explanationEn: "Look at + Dad's hat calls attention to Dad's hat.", explanationVi: "Look at + Dad's hat = Hãy nhìn cái mũ của bố!" },
    ],
  },
  {
    id: 'u6-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u6cq16', question: '"Grandpa\'s hat is in the tree." nghĩa là:', options: ['Cái mũ của ông ở trên cây.', 'Cái ô của bà ở trong nhà.', 'Cái mũ của bố trên vai.', 'Gấu bông ở dưới ghế.'], answer: 'Cái mũ của ông ở trên cây.', explanationEn: 'In the tree = caught among the tree branches.', explanationVi: "Grandpa's hat = mũ của ông; in the tree = ở trên cây." },
      { id: 'u6cq17', question: 'Chọn từ chỉ "chiếc ô màu đỏ":', options: ['a red umbrella', 'a straw hat', 'a family photo', 'a teddy bear'], answer: 'a red umbrella', explanationEn: 'Red describes the colour of the umbrella.', explanationVi: 'red = đỏ, umbrella = cái ô.' },
      { id: 'u6cq18', question: 'Cụm từ nào chỉ "chiếc túi của dì"?', options: ["aunt's bag", "uncle's ball", "Grandpa's hat", "Mum's book"], answer: "aunt's bag", explanationEn: "Add 's to aunt before bag.", explanationVi: "aunt's bag = chiếc túi của dì/cô." },
      { id: 'u6cq19', question: 'Nghĩa của "It\'s Grandma\'s umbrella." là:', options: ['Đó là cái ô của bà.', 'Đây là mũ của ông.', 'Đó là sách của mẹ.', 'Mẹ đang ở trong vườn.'], answer: "It's Grandma's umbrella.", explanationEn: "It's = It is.", explanationVi: "It's + Grandma's umbrella = Đó là chiếc ô của bà." },
      { id: 'u6cq20', question: 'Chọn cặp từ gia đình đúng:', options: ['aunt – uncle', 'hat – tree', 'photo – love', 'find – shoulders'], answer: 'aunt – uncle', explanationEn: 'Aunt and uncle are the matching family pair.', explanationVi: 'aunt (cô/dì/bác gái) đi cặp với uncle (chú/bác/cậu).' },
    ],
  },
];

export const UNIT6_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u6-gr-1',
    title: "Set 1: Possessive 's Basics",
    focus: "Using 's for Ownership",
    questions: [
      { id: 'u6gq1', question: 'This is ___ book.', options: ["Mum's", 'Mum', 'Mums', "Mum'"], answer: "Mum's", explanationEn: "Add 's after Mum to show ownership.", explanationVi: "Thêm 's sau tên người thân (Mum) để chỉ sở hữu: Mum's book = sách của mẹ." },
      { id: 'u6gq2', question: "It's ___ teddy.", options: ["Billy's", 'Billy', 'is Billy', 'Billy s'], answer: "Billy's", explanationEn: "Structure: It's + [Name]'s + [noun].", explanationVi: "Cấu trúc: It's + [Name]'s + [noun]. => It's Billy's teddy." },
      { id: 'u6gq3', question: 'Look at ___ hat!', options: ["Dad's", 'Dad', 'Dads', 'a Dad'], answer: "Dad's", explanationEn: "Dad's hat means the hat belongs to Dad.", explanationVi: "Dad's hat = cái mũ của bố." },
      { id: 'u6gq4', question: 'This is ___ umbrella.', options: ["Grandma's", 'Grandma', 'Grandmas', 'my Grandma'], answer: "Grandma's", explanationEn: "Use Grandma's before umbrella.", explanationVi: "Dùng sở hữu cách Grandma's umbrella = cái ô của bà." },
      { id: 'u6gq5', question: "___ hat is on Dad's shoulders.", options: ["Grandpa's", 'Grandpa', 'Grandpas', 'is Grandpa'], answer: "Grandpa's", explanationEn: "Grandpa's hat is the subject of the sentence.", explanationVi: "Grandpa's hat = cái mũ của ông." },
      { id: 'u6gq6', question: 'Chọn câu đúng ngữ pháp:', options: ["It's Grandma's umbrella.", "It's Grandma umbrella.", "Its Grandma's umbrella.", "Is Grandma's umbrella."], answer: "It's Grandma's umbrella.", explanationEn: "Need both It's (= It is) and Grandma's.", explanationVi: "Câu đầy đủ cần It's + [Name]'s + [noun]." },
      { id: 'u6gq7', question: 'Hoàn thành: "This is my ___ bag."', options: ["aunt's", 'aunt', 'aunts', 'aunt is'], answer: "aunt's", explanationEn: "Possessive 's attaches to aunt.", explanationVi: "my aunt's bag = chiếc túi của dì mình." },
      { id: 'u6gq8', question: '___ ball is in the net.', options: ["Uncle's", 'Uncle', 'Uncles', 'An uncle'], answer: "Uncle's", explanationEn: "Uncle's ball shows the ball belongs to Uncle.", explanationVi: "Uncle's ball = quả bóng của chú/bác." },
      { id: 'u6gq9', question: 'That is my ___ photo.', options: ["cousin's", 'cousin', 'cousins', 'cousin is'], answer: "cousin's", explanationEn: "my cousin's photo = photo of my cousin.", explanationVi: "my cousin's photo = bức ảnh của anh/chị/em họ mình." },
      { id: 'u6gq10', question: 'Trong câu "Mum\'s book", dấu \'s thể hiện điều gì?', options: ['Quyền sở hữu (của)', 'Số nhiều', 'Thì quá khứ', 'Câu hỏi'], answer: 'Quyền sở hữu (của)', explanationEn: "Apostrophe s ('s) after a person shows ownership.", explanationVi: "Possessive 's diễn tả đồ vật thuộc về ai đó (của mẹ)." },
    ],
  },
  {
    id: 'u6-gr-2',
    title: "Set 2: This is / It's + 's",
    focus: 'Sentence Patterns',
    questions: [
      { id: 'u6gq11', question: "This ___ Mum's book and this ___ Billy's teddy.", options: ['is / is', 'are / are', 'am / is', 'is / are'], answer: 'is / is', explanationEn: 'Both book and teddy are singular nouns.', explanationVi: "book và teddy là danh từ số ít nên dùng 'is'." },
      { id: 'u6gq12', question: "Look! ___ Grandma's red umbrella.", options: ["It's", 'Its', 'They are', "I'm"], answer: "It's", explanationEn: "It's is the short form of It is.", explanationVi: "It's (= It is) + Grandma's red umbrella = Đó là chiếc ô màu đỏ của bà." },
      { id: 'u6gq13', question: 'Hoàn thành: "___ at Dad\'s hat!"', options: ['Look', 'Looks', 'Looking', 'See'], answer: 'Look', explanationEn: 'Imperative phrase: Look at + noun!', explanationVi: "Câu cảm thán/mệnh lệnh: Look at Dad's hat! (Hãy nhìn cái mũ của bố kìa!)." },
      { id: 'u6gq14', question: "Whose book is this? — It's ___ book.", options: ["Mum's", 'Mum', 'Mums', 'her is'], answer: "Mum's", explanationEn: "Answer Whose questions with possessive 's.", explanationVi: "Trả lời cho câu hỏi của ai: It's Mum's book." },
      { id: 'u6gq15', question: 'Chọn câu dịch đúng: "Đây là gấu bông của Billy."', options: ["This is Billy's teddy.", "This is Billy teddy.", "This is teddy's Billy.", 'Billy is teddy.'], answer: "This is Billy's teddy.", explanationEn: "Person + 's comes before the object.", explanationVi: "Thứ tự đúng: [Người] + 's + [Đồ vật] => Billy's teddy." },
      { id: 'u6gq16', question: 'Chọn câu sai cần sửa:', options: ["It's Dad hat.", "It's Dad's hat.", "This is Mum's book.", "Look at Grandpa's hat!"], answer: "It's Dad hat.", explanationEn: "Missing possessive 's after Dad.", explanationVi: "Thiếu dấu sở hữu cách 's sau Dad. Phải sửa thành Dad's hat." },
      { id: 'u6gq17', question: 'Đặt đúng thứ tự: "umbrella / Grandma\'s / It\'s"', options: ["It's Grandma's umbrella.", "Grandma's It's umbrella.", "Umbrella it's Grandma's.", "It's umbrella Grandma's."], answer: "It's Grandma's umbrella.", explanationEn: "Pattern: It's + [Name]'s + [noun].", explanationVi: "Cấu trúc chuẩn: It's + [Name]'s + [noun]." },
      { id: 'u6gq18', question: 'Hoàn thành: "Grandpa\'s hat is on ___ shoulders."', options: ["Dad's", 'Dad', 'Dads', 'him'], answer: "Dad's", explanationEn: "on Dad's shoulders = on the shoulders of Dad.", explanationVi: "on Dad's shoulders = trên vai của bố." },
      { id: 'u6gq19', question: 'Chọn đáp án đúng: "___ is my aunt\'s red hat."', options: ['This', 'These', 'Are', 'Am'], answer: 'This', explanationEn: 'Use This is for a single object near you.', explanationVi: "my aunt's red hat là số ít nên dùng 'This is'." },
      { id: 'u6gq20', question: 'Dịch sang tiếng Anh: "Đó là ô của bà."', options: ["It's Grandma's umbrella.", "It's umbrella's Grandma.", "This is Grandpa's hat.", "That is Mum's book."], answer: "It's Grandma's umbrella.", explanationEn: "Grandma's umbrella = the umbrella of Grandma.", explanationVi: "Grandma's umbrella = ô của bà." },
    ],
  },
  {
    id: 'u6-gr-3',
    title: 'Set 3: Family Vocabulary + Grammar',
    focus: 'Family Members in Context',
    questions: [
      { id: 'u6gq21', question: "My mother's mother is my ___.", options: ['grandma', 'grandpa', 'aunt', 'cousin'], answer: 'grandma', explanationEn: 'Your mother’s mother is your grandmother (grandma).', explanationVi: 'Mẹ của mẹ là bà (grandma).' },
      { id: 'u6gq22', question: "My father's father is my ___.", options: ['grandpa', 'grandma', 'uncle', 'dad'], answer: 'grandpa', explanationEn: 'Your father’s father is your grandfather (grandpa).', explanationVi: 'Bố của bố là ông (grandpa).' },
      { id: 'u6gq23', question: 'The sister of your mum or dad is your ___.', options: ['aunt', 'uncle', 'cousin', 'grandma'], answer: 'aunt', explanationEn: 'Aunt = sister of your parent.', explanationVi: 'Chị/em gái của bố hoặc mẹ là cô/dì/bác gái (aunt).' },
      { id: 'u6gq24', question: 'The brother of your mum or dad is your ___.', options: ['uncle', 'aunt', 'cousin', 'grandpa'], answer: 'uncle', explanationEn: 'Uncle = brother of your parent.', explanationVi: 'Anh/em trai của bố hoặc mẹ là chú/bác/cậu (uncle).' },
      { id: 'u6gq25', question: 'A child of your aunt or uncle is your ___.', options: ['cousin', 'brother', 'mum', 'dad'], answer: 'cousin', explanationEn: 'Cousin = child of your aunt or uncle.', explanationVi: 'Con của cô/dì/chú/bác/cậu là anh/chị/em họ (cousin).' },
      { id: 'u6gq26', question: 'This is my ___ umbrella. She uses it in the rain.', options: ["grandma's", "grandpa's", "uncle's", "dad's"], answer: "grandma's", explanationEn: 'The pronoun "She" matches Grandma.', explanationVi: "Câu sau có 'She' (bà ấy) nên chọn Grandma's." },
      { id: 'u6gq27', question: 'This is my ___ hat. He wears it in the garden.', options: ["dad's", "mum's", "aunt's", "grandma's"], answer: "dad's", explanationEn: 'The pronoun "He" matches Dad.', explanationVi: "Câu sau có 'He' (ông/bố ấy) nên chọn Dad's." },
      { id: 'u6gq28', question: 'Mum is reading ___ book.', options: ["Grandma's", 'Grandma', 'Grandmas', 'a Grandma'], answer: "Grandma's", explanationEn: "Grandma's book shows ownership.", explanationVi: "Sở hữu cách: Grandma's book = quyển sách của bà." },
      { id: 'u6gq29', question: "Let's ___ a photo of our family!", options: ['find', 'umbrella', 'hat', 'shoulders'], answer: 'find', explanationEn: "Let's is followed by a base verb (find).", explanationVi: "Let's + động từ nguyên thể (find = tìm)." },
      { id: 'u6gq30', question: 'My family ___ me every day.', options: ['helps', 'help is', 'helping', 'hat'], answer: 'helps', explanationEn: 'Singular collective subject "My family" takes helps.', explanationVi: 'Chủ ngữ số ít My family đi với động từ thêm -s: helps.' },
    ],
  },
  {
    id: 'u6-gr-4',
    title: 'Set 4: Unit 6 Mastery Challenge',
    focus: 'Full Possessive & Family Review',
    questions: [
      { id: 'u6gq31', question: 'Chọn câu đúng hoàn toàn:', options: ["This is Mum's book and this is Billy's teddy.", 'This is Mum book and this is Billy teddy.', "This is book's Mum and teddy's Billy.", "These is Mum's book and Billy's teddy."], answer: "This is Mum's book and this is Billy's teddy.", explanationEn: "Both clauses correctly use [Name]'s + [noun].", explanationVi: "Đúng cấu trúc sở hữu cách cho cả hai vế: Mum's book & Billy's teddy." },
      { id: 'u6gq32', question: 'Ghép từ: "[Name] + ___ + [noun]"', options: ["'s", 'are', 'is', 'the'], answer: "'s", explanationEn: "Formula for possessive 's.", explanationVi: "Công thức sở hữu cách: [Name/Person] + 's + [noun]." },
      { id: 'u6gq33', question: 'Which word is correct? "It\'s ___ red umbrella."', options: ["Grandma's", 'Grandma is', 'Grandmas', 'Grandma'], answer: "Grandma's", explanationEn: "Possessive 's comes before adjective + noun.", explanationVi: "Grandma's đứng trước tính từ + danh từ (red umbrella)." },
      { id: 'u6gq34', question: "Where is Grandpa's hat? — It's on ___ shoulders.", options: ["Dad's", 'Dad', 'Dads', 'Daddy'], answer: "Dad's", explanationEn: "Dad's shoulders shows possession.", explanationVi: "on Dad's shoulders = ở trên vai bố." },
      { id: 'u6gq35', question: 'Câu nào KHÔNG dùng sở hữu cách đúng?', options: ["Look at hat's Dad!", "Look at Dad's hat!", "It's Billy's teddy.", "This is Mum's book."], answer: "Look at hat's Dad!", explanationEn: "The owner always comes before 's and the noun.", explanationVi: "Bị đảo ngược vị trí! Phải là người đứng trước đồ vật: Dad's hat." },
      { id: 'u6gq36', question: 'Chọn nghĩa đúng của "Billy\'s teddy":', options: ['Con gấu bông của Billy', 'Bạn của gấu bông', 'Quyển sách của Billy', 'Cái ô của Billy'], answer: 'Con gấu bông của Billy', explanationEn: "Billy's teddy = the teddy belonging to Billy.", explanationVi: "Billy's teddy = con gấu bông của Billy." },
      { id: 'u6gq37', question: 'Hoàn thành câu: "Danny is my cousin. This is ___ ball."', options: ["Danny's", 'Danny', 'Dannys', 'Dannies'], answer: "Danny's", explanationEn: "Add 's to the name Danny.", explanationVi: "Quả bóng của Danny => Danny's ball." },
      { id: 'u6gq38', question: 'Hoàn thành câu: "Look at ___ photo!"', options: ["aunt's", 'aunt', 'aunts', 'an aunt'], answer: "aunt's", explanationEn: "aunt's photo = the photo belonging to my aunt.", explanationVi: "bức ảnh của dì => aunt's photo." },
      { id: 'u6gq39', question: 'Trong câu "Grandpa\'s hat is in the tree.", chủ ngữ là gì?', options: ["Grandpa's hat", 'the tree', 'is in', 'Grandpa'], answer: "Grandpa's hat", explanationEn: "Grandpa's hat is the singular noun phrase subject.", explanationVi: "Grandpa's hat (chiếc mũ của ông) là chủ ngữ số ít, đi với 'is'." },
      { id: 'u6gq40', question: 'Chọn câu kết ấm áp cho Unit 6:', options: ['Lots of love for my family!', "No, it isn't a hat.", "Where's the frisbee?", "He's a pilot."], answer: 'Lots of love for my family!', explanationEn: 'Warm closing sentence from Unit 6.', explanationVi: 'Lots of love for my family! = Thật nhiều yêu thương dành cho gia đình mình!' },
    ],
  },
];
