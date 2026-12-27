import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT1_SHEETS = {
  stationery: '/src/assets/images/u1_grid_stationery_1798025929460.jpg',
  bagsBooks: '/src/assets/images/u1_grid_bags_books_1798025929510.jpg',
  roomParts: '/src/assets/images/u1_grid_room_parts_1798025931058.jpg',
  furniture: '/src/assets/images/u1_grid_furniture_1798025931761.jpg',
} as const;

export type Unit1SheetKey = keyof typeof UNIT1_SHEETS;

export const UNIT1_PHOTO_MAP: Record<string, { sheet: Unit1SheetKey; quad: SheetQuadrant }> = {
  pen: { sheet: 'stationery', quad: 'tl' },
  pencil: { sheet: 'stationery', quad: 'tr' },
  eraser: { sheet: 'stationery', quad: 'bl' },
  ruler: { sheet: 'stationery', quad: 'br' },
  book: { sheet: 'bagsBooks', quad: 'tl' },
  bag: { sheet: 'bagsBooks', quad: 'tr' },
  folder: { sheet: 'bagsBooks', quad: 'bl' },
  'pencil case': { sheet: 'bagsBooks', quad: 'br' },
  door: { sheet: 'roomParts', quad: 'tl' },
  window: { sheet: 'roomParts', quad: 'tr' },
  classroom: { sheet: 'roomParts', quad: 'bl' },
  school: { sheet: 'roomParts', quad: 'br' },
  table: { sheet: 'furniture', quad: 'tl' },
  chair: { sheet: 'furniture', quad: 'tr' },
  picture: { sheet: 'furniture', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 1 sheet */
export const UNIT1_VOCAB: VocabEntry[] = [
  { id: 101, word: 'pen', ipa: '/pen/', pos: 'n.', definitionEn: 'An instrument used for writing with ink', meaningVi: 'Bút mực', example: 'This is my blue pen.', exampleVi: 'Đây là cây bút mực màu xanh của mình.', visualType: 'noun', visualValue: 'pen' },
  { id: 102, word: 'pencil', ipa: '/ˈpen.səl/', pos: 'n.', definitionEn: 'An instrument with graphite used for writing or drawing', meaningVi: 'Bút chì', example: 'Write your name with a pencil.', exampleVi: 'Hãy viết tên của bạn bằng bút chì.', visualType: 'noun', visualValue: 'pencil' },
  { id: 103, word: 'eraser', ipa: '/ɪˈreɪ.zər/', pos: 'n.', definitionEn: 'A piece of rubber used to remove pencil marks', meaningVi: 'Cục tẩy', example: 'Can I borrow your eraser?', exampleVi: 'Mình có thể mượn cục tẩy của bạn không?', visualType: 'noun', visualValue: 'eraser' },
  { id: 104, word: 'ruler', ipa: '/ˈruː.lər/', pos: 'n.', definitionEn: 'A flat strip used to measure distance or draw straight lines', meaningVi: 'Thước kẻ', example: 'Use a ruler to draw a straight line.', exampleVi: 'Dùng thước kẻ để vẽ một đường thẳng.', visualType: 'noun', visualValue: 'ruler' },
  { id: 105, word: 'book', ipa: '/bʊk/', pos: 'n.', definitionEn: 'A written or printed work consisting of pages', meaningVi: 'Quyển sách', example: 'Open your Class Book to page ten.', exampleVi: 'Mở sách Class Book trang mười.', visualType: 'noun', visualValue: 'book' },
  { id: 106, word: 'bag', ipa: '/bæɡ/', pos: 'n.', definitionEn: 'A flexible container used for carrying things', meaningVi: 'Cặp sách, túi', example: 'Put your books in your school bag.', exampleVi: 'Cất sách vào cặp sách của bạn.', visualType: 'noun', visualValue: 'bag' },
  { id: 107, word: 'folder', ipa: '/ˈfəʊl.dər/', pos: 'n.', definitionEn: 'A folding cover for holding loose papers', meaningVi: 'Bìa kẹp tài liệu', example: 'This is a blue folder for my papers.', exampleVi: 'Đây là chiếc bìa kẹp màu xanh cho giấy tờ của mình.', visualType: 'noun', visualValue: 'folder' },
  { id: 108, word: 'door', ipa: '/dɔːr/', pos: 'n.', definitionEn: 'A hinged barrier used to close an entrance', meaningVi: 'Cánh cửa', example: 'Please close the door.', exampleVi: 'Làm ơn đóng cửa lại nhé.', visualType: 'noun', visualValue: 'door' },
  { id: 109, word: 'window', ipa: '/ˈwɪn.dəʊ/', pos: 'n.', definitionEn: 'An opening in a wall to let light and air in', meaningVi: 'Cửa sổ', example: 'Look out of the window.', exampleVi: 'Hãy nhìn ra ngoài cửa sổ kìa.', visualType: 'noun', visualValue: 'window' },
  { id: 110, word: 'classroom', ipa: '/ˈklɑːs.ruːm/', pos: 'n.', definitionEn: 'A room in a school where lessons take place', meaningVi: 'Phòng học', example: 'Our classroom is bright and clean.', exampleVi: 'Phòng học của chúng mình sáng và sạch sẽ.', visualType: 'noun', visualValue: 'classroom' },
  { id: 111, word: 'table', ipa: '/ˈteɪ.bəl/', pos: 'n.', definitionEn: 'A piece of furniture with a flat top and legs', meaningVi: 'Cái bàn', example: 'Put your pencil case on the table.', exampleVi: 'Đặt hộp bút của bạn lên trên bàn.', visualType: 'noun', visualValue: 'table' },
  { id: 112, word: 'chair', ipa: '/tʃeər/', pos: 'n.', definitionEn: 'A seat for one person, with a back', meaningVi: 'Cái ghế', example: 'Sit down on your chair.', exampleVi: 'Hãy ngồi xuống ghế của bạn.', visualType: 'noun', visualValue: 'chair' },
  { id: 113, word: 'school', ipa: '/skuːl/', pos: 'n.', definitionEn: 'A place where children go to learn', meaningVi: 'Trường học', example: 'I go to school every morning.', exampleVi: 'Mình đi học mỗi buổi sáng.', visualType: 'noun', visualValue: 'school' },
  { id: 114, word: 'picture', ipa: '/ˈpɪk.tʃər/', pos: 'n.', definitionEn: 'A painting, drawing, or photograph', meaningVi: 'Bức tranh', example: 'Draw a picture of your family.', exampleVi: 'Vẽ một bức tranh về gia đình của bạn.', visualType: 'noun', visualValue: 'picture' },
  { id: 115, word: 'pencil case', ipa: '/ˈpen.səl keɪs/', pos: 'n.', definitionEn: 'A small container for pens and pencils', meaningVi: 'Hộp bút', example: 'My pencil case is in my bag.', exampleVi: 'Hộp bút của mình ở trong cặp sách.', visualType: 'noun', visualValue: 'pencil case' },
];

export const UNIT1_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u1c1', phrase: "What's this?", ipa: '/wɒts ðɪs/', category: 'Question', definitionEn: 'Ask about a nearby singular object', meaningVi: 'Đây là cái gì?', example: "What's this? It's a pen.", exampleVi: 'Đây là cái gì? Nó là cây bút mực.' },
  { id: 'u1c2', phrase: "It's a pen.", ipa: '/ɪts ə pen/', category: 'Answer (a)', definitionEn: 'Identify a singular object starting with a consonant sound', meaningVi: 'Đó là một cây bút mực.', example: "Look! It's a pen.", exampleVi: 'Nhìn kìa! Đó là một cây bút mực.' },
  { id: 'u1c3', phrase: "It's an eraser.", ipa: '/ɪts æn ɪˈreɪ.zər/', category: 'Answer (an)', definitionEn: 'Use "an" before a vowel sound (a, e, i, o, u)', meaningVi: 'Đó là một cục tẩy.', example: "What's this? It's an eraser.", exampleVi: 'Đây là cái gì? Đó là một cục tẩy.' },
  { id: 'u1c4', phrase: 'a blue folder', ipa: '/ə bluː ˈfəʊl.dər/', category: 'Colour + Noun', definitionEn: 'Place the colour word before the noun', meaningVi: 'Một chiếc bìa kẹp màu xanh dương', example: "It's a blue folder.", exampleVi: 'Đó là chiếc bìa kẹp màu xanh dương.' },
  { id: 'u1c5', phrase: 'open your book', ipa: '/ˈəʊ.pən jɔːr bʊk/', category: 'Command', definitionEn: 'Instruction to start reading pages', meaningVi: 'Mở sách ra', example: 'Open your book to page ten.', exampleVi: 'Mở sách ra trang mười.' },
  { id: 'u1c6', phrase: 'close the door', ipa: '/kləʊz ðə dɔːr/', category: 'Command', definitionEn: 'Instruction to shut the door politely', meaningVi: 'Đóng cửa lại', example: 'Please close the door.', exampleVi: 'Làm ơn đóng cửa lại.' },
  { id: 'u1c7', phrase: 'sit down', ipa: '/sɪt daʊn/', category: 'Command', definitionEn: 'Take a seat on your chair', meaningVi: 'Ngồi xuống', example: 'Sit down on your chair.', exampleVi: 'Hãy ngồi xuống ghế của bạn.' },
  { id: 'u1c8', phrase: 'school bag', ipa: '/skuːl bæɡ/', category: 'Compound Noun', definitionEn: 'A bag used to carry books to school', meaningVi: 'Cặp sách đi học', example: 'Put your books in your school bag.', exampleVi: 'Cất sách vào cặp đi học.' },
  { id: 'u1c9', phrase: 'pencil case', ipa: '/ˈpen.səl keɪs/', category: 'Compound Noun', definitionEn: 'A zipper case for pens and pencils', meaningVi: 'Hộp bút', example: 'My pencil case is in my bag.', exampleVi: 'Hộp bút của mình ở trong cặp.' },
  { id: 'u1c10', phrase: 'draw a straight line', ipa: '/drɔː ə streɪt laɪn/', category: 'Action', definitionEn: 'Make a neat line using a ruler', meaningVi: 'Vẽ một đường thẳng', example: 'Use a ruler to draw a straight line.', exampleVi: 'Dùng thước kẻ để vẽ đường thẳng.' },
  { id: 'u1c11', phrase: 'draw a picture', ipa: '/drɔː ə ˈpɪk.tʃər/', category: 'Action', definitionEn: 'Create art with a pencil or crayons', meaningVi: 'Vẽ một bức tranh', example: 'Draw a picture of your family.', exampleVi: 'Vẽ một bức tranh về gia đình.' },
  { id: 'u1c12', phrase: 'go to school', ipa: '/ɡəʊ tuː skuːl/', category: 'Routine', definitionEn: 'Travel to school for lessons', meaningVi: 'Đi học', example: 'I go to school every morning.', exampleVi: 'Mình đi học mỗi buổi sáng.' },
  { id: 'u1c13', phrase: 'look out of the window', ipa: '/lʊk aʊt ɒv ðə ˈwɪn.dəʊ/', category: 'Action', definitionEn: 'Look outside through the glass window', meaningVi: 'Nhìn ra ngoài cửa sổ', example: 'Look out of the window.', exampleVi: 'Hãy nhìn ra ngoài cửa sổ.' },
  { id: 'u1c14', phrase: 'write your name', ipa: '/raɪt jɔːr neɪm/', category: 'Action', definitionEn: 'Put your name on paper with a pen or pencil', meaningVi: 'Viết tên của bạn', example: 'Write your name with a pencil.', exampleVi: 'Viết tên bạn bằng bút chì.' },
  { id: 'u1c15', phrase: 'borrow your eraser', ipa: '/ˈbɒr.əʊ jɔːr ɪˈreɪ.zər/', category: 'Polite', definitionEn: 'Ask to use a friend’s rubber briefly', meaningVi: 'Mượn cục tẩy của bạn', example: 'Can I borrow your eraser?', exampleVi: 'Mình mượn cục tẩy của bạn được không?' },
  { id: 'u1c16', phrase: 'bright and clean', ipa: '/braɪt ænd kliːn/', category: 'Description', definitionEn: 'Full of light and tidy', meaningVi: 'Sáng sủa và sạch sẽ', example: 'Our classroom is bright and clean.', exampleVi: 'Phòng học của chúng mình sáng và sạch.' },
  { id: 'u1c17', phrase: 'on the table', ipa: '/ɒn ðə ˈteɪ.bəl/', category: 'Preposition', definitionEn: 'Resting on top of the table', meaningVi: 'Ở trên bàn', example: 'Put your pencil case on the table.', exampleVi: 'Đặt hộp bút lên trên bàn.' },
  { id: 'u1c18', phrase: 'in my bag', ipa: '/ɪn maɪ bæɡ/', category: 'Preposition', definitionEn: 'Stored inside my school bag', meaningVi: 'Ở trong cặp của mình', example: 'My pencil case is in my bag.', exampleVi: 'Hộp bút ở trong cặp của mình.' },
  { id: 'u1c19', phrase: 'with a pencil', ipa: '/wɪð ə ˈpen.səl/', category: 'Preposition', definitionEn: 'Using a pencil to write or draw', meaningVi: 'Bằng bút chì', example: 'Write your name with a pencil.', exampleVi: 'Viết tên bạn bằng bút chì.' },
  { id: 'u1c20', phrase: 'every morning', ipa: '/ˈev.ri ˈmɔː.nɪŋ/', category: 'Time Phrase', definitionEn: 'Happening each day in the morning', meaningVi: 'Mỗi buổi sáng', example: 'I go to school every morning.', exampleVi: 'Mình đi học mỗi buổi sáng.' },
];

export const UNIT1_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u1t1', promptVi: 'Đây là cái gì?', sentence: "What's this", tokens: ["What's", 'this'] },
  { id: 'u1t2', promptVi: 'Nó là một cây bút mực.', sentence: "It's a pen", tokens: ["It's", 'a', 'pen'] },
  { id: 'u1t3', promptVi: 'Nó là một cục tẩy.', sentence: "It's an eraser", tokens: ["It's", 'an', 'eraser'] },
  { id: 'u1t4', promptVi: 'Nó là chiếc bìa kẹp màu xanh.', sentence: "It's a blue folder", tokens: ["It's", 'a', 'blue', 'folder'] },
  { id: 'u1t5', promptVi: 'Hãy đóng cửa lại.', sentence: 'Please close the door', tokens: ['Please', 'close', 'the', 'door'] },
  { id: 'u1t6', promptVi: 'Ngồi xuống ghế của bạn.', sentence: 'Sit down on your chair', tokens: ['Sit', 'down', 'on', 'your', 'chair'] },
  { id: 'u1t7', promptVi: 'Mình đi học mỗi sáng.', sentence: 'I go to school', tokens: ['I', 'go', 'to', 'school'] },
  { id: 'u1t8', promptVi: 'Đây là quyển sách của mình.', sentence: 'This is my book', tokens: ['This', 'is', 'my', 'book'] },
];

export const UNIT1_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u1-col-1',
    title: 'Set 1 · Classroom Commands',
    questions: [
      { id: 'u1c1-1', question: 'Teacher wants you to shut the door politely:', options: ['Please close the door.', 'Open your book.', 'Go to school.', 'Draw a picture.'], answer: 'Please close the door.', explanationEn: '"Please close the door." asks politely to shut the door.', explanationVi: '"Please close the door." nghĩa là làm ơn đóng cửa lại.' },
      { id: 'u1c1-2', question: 'Complete: "___ your Class Book to page ten."', options: ['Open', 'Sit', 'Close', 'Look'], answer: 'Open', explanationEn: 'We say "Open your book" to start reading.', explanationVi: 'Ta nói "Open your book" để mở sách.' },
      { id: 'u1c1-3', question: 'Complete: "Sit ___ on your chair."', options: ['down', 'out', 'in', 'with'], answer: 'down', explanationEn: '"Sit down" means to take a seat.', explanationVi: '"Sit down" nghĩa là ngồi xuống.' },
      { id: 'u1c1-4', question: 'Complete: "Look ___ of the window."', options: ['out', 'down', 'on', 'at'], answer: 'out', explanationEn: '"Look out of the window" means look outside.', explanationVi: '"Look out of the window" nghĩa là nhìn ra ngoài cửa sổ.' },
      { id: 'u1c1-5', question: 'Which phrase means "Mình mượn cục tẩy nhé"?', options: ['Can I borrow your eraser?', 'Close the door.', 'Draw a straight line.', 'Sit down.'], answer: 'Can I borrow your eraser?', explanationEn: '"Can I borrow your eraser?" is polite.', explanationVi: 'Dùng "Can I borrow your eraser?" khi hỏi mượn cục tẩy.' },
    ],
  },
  {
    id: 'u1-col-2',
    title: 'Set 2 · Writing & Drawing',
    questions: [
      { id: 'u1c2-1', question: 'Use a ___ to draw a straight line.', options: ['ruler', 'door', 'chair', 'bag'], answer: 'ruler', explanationEn: 'A ruler helps draw straight lines.', explanationVi: 'Dùng thước kẻ (ruler) để vẽ đường thẳng.' },
      { id: 'u1c2-2', question: 'Write your name ___ a pencil.', options: ['with', 'in', 'under', 'out'], answer: 'with', explanationEn: 'We say "write with a pencil".', explanationVi: 'Ta nói "write with a pencil" (viết bằng bút chì).' },
      { id: 'u1c2-3', question: 'Draw a ___ of your family.', options: ['picture', 'door', 'school', 'table'], answer: 'picture', explanationEn: 'The collocation is "draw a picture".', explanationVi: 'Cụm từ đúng là "draw a picture" (vẽ tranh).' },
      { id: 'u1c2-4', question: 'Which item holds pens and pencils?', options: ['pencil case', 'window', 'chair', 'door'], answer: 'pencil case', explanationEn: 'A pencil case holds pens and pencils.', explanationVi: 'Hộp bút (pencil case) dùng để đựng bút.' },
      { id: 'u1c2-5', question: 'Complete: "This is my ___ pen."', options: ['blue', 'door', 'chair', 'sit'], answer: 'blue', explanationEn: 'Place a colour adjective before the noun.', explanationVi: 'Tính từ chỉ màu đứng trước danh từ: "blue pen".' },
    ],
  },
  {
    id: 'u1-col-3',
    title: 'Set 3 · In & On the Classroom',
    questions: [
      { id: 'u1c3-1', question: 'Put your pencil case ___ the table.', options: ['on', 'with', 'out', 'to'], answer: 'on', explanationEn: 'Objects rest "on the table".', explanationVi: 'Vật đặt phía trên mặt bàn dùng "on the table".' },
      { id: 'u1c3-2', question: 'My pencil case is ___ my bag.', options: ['in', 'on', 'down', 'out'], answer: 'in', explanationEn: 'Objects inside a bag use "in my bag".', explanationVi: 'Ở bên trong cặp dùng "in my bag".' },
      { id: 'u1c3-3', question: 'Put your books in your ___ bag.', options: ['school', 'eraser', 'door', 'picture'], answer: 'school', explanationEn: 'The compound noun is "school bag".', explanationVi: 'Cụm danh từ đúng là "school bag" (cặp sách đi học).' },
      { id: 'u1c3-4', question: 'Our classroom is bright and ___.', options: ['clean', 'pen', 'ruler', 'blue'], answer: 'clean', explanationEn: '"bright and clean" describes a tidy room.', explanationVi: '"bright and clean" nghĩa là sáng sủa và sạch sẽ.' },
      { id: 'u1c3-5', question: 'I go to school every ___.', options: ['morning', 'table', 'folder', 'eraser'], answer: 'morning', explanationEn: '"every morning" tells when we go to school.', explanationVi: '"every morning" nghĩa là mỗi buổi sáng.' },
    ],
  },
  {
    id: 'u1-col-4',
    title: 'Set 4 · What’s this? Patterns',
    questions: [
      { id: 'u1c4-1', question: 'Complete: "___ this? It’s a pen."', options: ["What's", 'How', 'Who', 'Where'], answer: "What's", explanationEn: 'We ask "What\'s this?" to identify an object.', explanationVi: 'Hỏi nhận biết đồ vật dùng "What\'s this?".' },
      { id: 'u1c4-2', question: 'Choose the right answer: "What\'s this?"', options: ["It's an eraser.", "I'm fine.", 'Yes, please.', 'Goodbye!'], answer: "It's an eraser.", explanationEn: 'Answer with "It\'s a/an + noun".', explanationVi: 'Trả lời mẫu "It\'s an eraser."' },
      { id: 'u1c4-3', question: 'Which phrase is correct?', options: ['a blue folder', 'folder blue a', 'an blue folder', 'blue a folder'], answer: 'a blue folder', explanationEn: 'Article + colour + noun: "a blue folder".', explanationVi: 'Trật tự đúng: a + màu sắc + danh từ.' },
      { id: 'u1c4-4', question: 'Complete: "It\'s ___ eraser."', options: ['an', 'a', 'two', 'my'], answer: 'an', explanationEn: '"eraser" starts with vowel "e", so use "an".', explanationVi: '"eraser" bắt đầu bằng nguyên âm "e" nên dùng "an".' },
      { id: 'u1c4-5', question: 'Complete: "This is a blue ___ for my papers."', options: ['folder', 'chair', 'door', 'school'], answer: 'folder', explanationEn: 'A folder holds loose papers neatly.', explanationVi: 'Bìa kẹp (folder) dùng để đựng giấy tờ.' },
    ],
  },
];

export const UNIT1_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u1-gr-1',
    title: 'Set 1 · What’s this? (10 Qs)',
    focus: "What's this? → It's...",
    questions: [
      { id: 'u1g1-1', question: '___ this? — It’s a pen.', options: ["What's", "Who's", "How's", "Where's"], answer: "What's", explanationEn: 'Use "What\'s this?" to ask what a singular object is.', explanationVi: 'Dùng "What\'s this?" để hỏi đây là đồ vật gì.' },
      { id: 'u1g1-2', question: 'What’s ___? — It’s a book.', options: ['this', 'are', 'you', 'my'], answer: 'this', explanationEn: '"this" points to one nearby object.', explanationVi: '"this" dùng để chỉ 1 vật ở gần.' },
      { id: 'u1g1-3', question: 'What’s this? — ___ a ruler.', options: ["It's", 'I am', 'She is', 'They are'], answer: "It's", explanationEn: 'Reply to "What\'s this?" with "It\'s...".', explanationVi: 'Câu trả lời luôn bắt đầu bằng "It\'s...".' },
      { id: 'u1g1-4', question: 'What’s this? — It’s ___ chair.', options: ['a', 'an', 'are', 'is'], answer: 'a', explanationEn: '"chair" begins with consonant sound "ch".', explanationVi: '"chair" bắt đầu bằng phụ âm nên dùng "a".' },
      { id: 'u1g1-5', question: 'What’s this? — It’s ___ eraser.', options: ['an', 'a', 'is', 'am'], answer: 'an', explanationEn: '"eraser" begins with vowel "e".', explanationVi: '"eraser" bắt đầu bằng nguyên âm "e" nên dùng "an".' },
      { id: 'u1g1-6', question: 'What ___ this?', options: ["'s", 'are', 'am', 'be'], answer: "'s", explanationEn: "Formula: What + 's + this?", explanationVi: "Cấu trúc chuẩn: What + 's + this?" },
      { id: 'u1g1-7', question: "It ___ a pencil case.", options: ["'s", 'are', 'am', 'an'], answer: "'s", explanationEn: "Short form of 'It is' is 'It's'.", explanationVi: "Dạng rút gọn của 'It is' là 'It's'." },
      { id: 'u1g1-8', question: 'What’s this? — It’s a ___ .', options: ['pencil', 'pencils', 'two pens', 'red'], answer: 'pencil', explanationEn: 'Use a SINGULAR noun after "a/an".', explanationVi: 'Sau "a/an" luôn là danh từ SỐ ÍT.' },
      { id: 'u1g1-9', question: 'Pick the correct question:', options: ["What's this?", 'What this is?', "What's are?", 'Is what this?'], answer: "What's this?", explanationEn: "Correct order: What's + this?", explanationVi: "Trật tự đúng: What's + this?" },
      { id: 'u1g1-10', question: 'Pick the correct answer to "What’s this?":', options: ["It's a bag.", "I'm seven.", "I'm fine.", 'Goodbye!'], answer: "It's a bag.", explanationEn: "Use 'It's a/an + object'.", explanationVi: "Trả lời nhận diện đồ vật: 'It's a bag.'" },
    ],
  },
  {
    id: 'u1-gr-2',
    title: 'Set 2 · A vs An Rules (10 Qs)',
    focus: 'Vowels (a,e,i,o,u) vs Consonants',
    questions: [
      { id: 'u1g2-1', question: 'Choose: It’s ___ eraser.', options: ['an', 'a', 'is', 'are'], answer: 'an', explanationEn: '"e" is a vowel → use "an".', explanationVi: '"e" là nguyên âm nên dùng "an".' },
      { id: 'u1g2-2', question: 'Choose: It’s ___ pen.', options: ['a', 'an', 'are', 'two'], answer: 'a', explanationEn: '"p" is a consonant → use "a".', explanationVi: '"p" là phụ âm nên dùng "a".' },
      { id: 'u1g2-3', question: 'Choose: It’s ___ folder.', options: ['a', 'an', 'am', 'are'], answer: 'a', explanationEn: '"f" is a consonant → use "a".', explanationVi: '"f" là phụ âm nên dùng "a".' },
      { id: 'u1g2-4', question: 'Choose: It’s ___ orange bag.', options: ['an', 'a', 'is', 'at'], answer: 'an', explanationEn: '"orange" starts with vowel "o" → use "an"!', explanationVi: '"orange" bắt đầu bằng nguyên âm "o" nên dùng "an".' },
      { id: 'u1g2-5', question: 'Choose: It’s ___ apple.', options: ['an', 'a', 'are', 'on'], answer: 'an', explanationEn: '"a" is a vowel → use "an".', explanationVi: '"apple" bắt đầu bằng nguyên âm "a" nên dùng "an".' },
      { id: 'u1g2-6', question: 'Choose: It’s ___ window.', options: ['a', 'an', 'am', 'in'], answer: 'a', explanationEn: '"w" is a consonant → use "a".', explanationVi: '"w" là phụ âm nên dùng "a".' },
      { id: 'u1g2-7', question: 'Choose: It’s ___ door.', options: ['a', 'an', 'are', 'on'], answer: 'a', explanationEn: '"d" is a consonant → use "a".', explanationVi: '"d" là phụ âm nên dùng "a".' },
      { id: 'u1g2-8', question: 'Choose: It’s ___ ink pen.', options: ['an', 'a', 'is', 'to'], answer: 'an', explanationEn: '"ink" starts with vowel "i" → use "an".', explanationVi: '"ink" bắt đầu bằng nguyên âm "i" nên dùng "an".' },
      { id: 'u1g2-9', question: 'Which 5 letters are English vowels?', options: ['a, e, i, o, u', 'a, b, c, d, e', 'p, q, r, s, t', 'b, c, d, f, g'], answer: 'a, e, i, o, u', explanationEn: 'The 5 vowel letters are a, e, i, o, u.', explanationVi: '5 nguyên âm tiếng Anh: a, e, i, o, u.' },
      { id: 'u1g2-10', question: 'Choose: It’s ___ table.', options: ['a', 'an', 'am', 'in'], answer: 'a', explanationEn: '"t" is a consonant → use "a".', explanationVi: '"t" là phụ âm nên dùng "a".' },
    ],
  },
  {
    id: 'u1-gr-3',
    title: 'Set 3 · Colour + Noun (10 Qs)',
    focus: "It's a blue folder",
    questions: [
      { id: 'u1g3-1', question: 'Put in order: It’s ___ .', options: ['a blue folder', 'a folder blue', 'blue a folder', 'folder a blue'], answer: 'a blue folder', explanationEn: 'Order: a/an + colour + noun.', explanationVi: 'Trật tự chuẩn: a/an + màu sắc + danh từ.' },
      { id: 'u1g3-2', question: 'Put in order: This is my ___ .', options: ['blue pen', 'pen blue', 'a pen blue', 'blue a pen'], answer: 'blue pen', explanationEn: 'Colour adjective goes before the noun.', explanationVi: 'Màu sắc đứng trước danh từ: "blue pen".' },
      { id: 'u1g3-3', question: 'Choose: It’s ___ yellow pencil.', options: ['a', 'an', 'are', 'is'], answer: 'a', explanationEn: '"yellow" starts with consonant sound "y".', explanationVi: '"yellow" bắt đầu bằng phụ âm /j/ nên dùng "a".' },
      { id: 'u1g3-4', question: 'Choose: It’s ___ red bag.', options: ['a', 'an', 'on', 'in'], answer: 'a', explanationEn: '"red" starts with consonant "r".', explanationVi: '"red" bắt đầu bằng phụ âm nên dùng "a".' },
      { id: 'u1g3-5', question: 'Choose: It’s ___ pink eraser.', options: ['a', 'an', 'is', 'at'], answer: 'a', explanationEn: 'Careful! "pink" starts with "p" (consonant), so say "a pink eraser"!', explanationVi: 'Cẩn thận! Từ liền sau là "pink" (phụ âm "p"), nên dùng "a pink eraser".' },
      { id: 'u1g3-6', question: 'Choose: It’s ___ green ruler.', options: ['a', 'an', 'are', 'am'], answer: 'a', explanationEn: '"green" starts with consonant "g".', explanationVi: '"green" bắt đầu bằng phụ âm "g" nên dùng "a".' },
      { id: 'u1g3-7', question: 'Choose: It’s ___ orange ruler.', options: ['an', 'a', 'is', 'my'], answer: 'an', explanationEn: 'The word right after the article is "orange" (vowel "o").', explanationVi: 'Từ liền sau là "orange" (nguyên âm "o") nên dùng "an".' },
      { id: 'u1g3-8', question: 'Translate: "Đó là một chiếc bìa kẹp màu xanh dương."', options: ["It's a blue folder.", "It's an blue folder.", "It's a folder blue.", "What's this?"], answer: "It's a blue folder.", explanationEn: 'Correct: "It\'s a blue folder."', explanationVi: 'Đáp án đúng: "It\'s a blue folder."' },
      { id: 'u1g3-9', question: 'Translate: "Đây là một quyển sách màu vàng."', options: ["It's a yellow book.", "It's an yellow book.", "It's book yellow.", "I am yellow."], answer: "It's a yellow book.", explanationEn: '"yellow" takes "a" and comes before "book".', explanationVi: 'Đáp án đúng: "It\'s a yellow book."' },
      { id: 'u1g3-10', question: 'Which sentence is 100% correct?', options: ["It's a pink pencil case.", "It's an pink pencil case.", "It's a pencil case pink.", "It are a pink pencil case."], answer: "It's a pink pencil case.", explanationEn: "Singular 'It's a' + colour + noun.", explanationVi: "Câu chuẩn ngữ pháp: 'It's a pink pencil case.'" },
    ],
  },
  {
    id: 'u1-gr-4',
    title: 'Set 4 · Classroom Mastery (10 Qs)',
    focus: 'Mixed Review (Unit 1)',
    questions: [
      { id: 'u1g4-1', question: 'What is "a room in a school where lessons take place"?', options: ['classroom', 'eraser', 'pencil', 'ruler'], answer: 'classroom', explanationEn: 'Lessons happen in a classroom.', explanationVi: 'Phòng học trong tiếng Anh là "classroom".' },
      { id: 'u1g4-2', question: 'What is "a seat for one person, with a back"?', options: ['chair', 'table', 'door', 'bag'], answer: 'chair', explanationEn: 'You sit on a chair.', explanationVi: 'Cái ghế có tựa lưng là "chair".' },
      { id: 'u1g4-3', question: 'What removes pencil marks?', options: ['eraser', 'pen', 'book', 'window'], answer: 'eraser', explanationEn: 'An eraser removes pencil marks.', explanationVi: 'Cục tẩy (eraser) dùng để tẩy nét bút chì.' },
      { id: 'u1g4-4', question: 'What lets light and air into a room?', options: ['window', 'folder', 'pencil case', 'chair'], answer: 'window', explanationEn: 'A window lets light and air in.', explanationVi: 'Cửa sổ (window) giúp đón ánh sáng và gió.' },
      { id: 'u1g4-5', question: 'Complete: "___ your books in your school bag."', options: ['Put', 'Sit', 'Look', 'Go'], answer: 'Put', explanationEn: '"Put your books in..." means place inside.', explanationVi: '"Put your books in..." nghĩa là cất sách vào cặp.' },
      { id: 'u1g4-6', question: 'Complete: "What’s this? — ___ a school bag."', options: ["It's", 'Its', 'Is', 'It'], answer: "It's", explanationEn: '"It\'s" = "It is".', explanationVi: '"It\'s" có dấu nháy đơn là viết tắt của "It is".' },
      { id: 'u1g4-7', question: 'Choose the right article: It’s ___ picture.', options: ['a', 'an', 'am', 'are'], answer: 'a', explanationEn: '"picture" begins with consonant "p".', explanationVi: '"picture" bắt đầu bằng phụ âm "p" nên dùng "a".' },
      { id: 'u1g4-8', question: 'Choose the right article: It’s ___ classroom.', options: ['a', 'an', 'are', 'is'], answer: 'a', explanationEn: '"classroom" begins with consonant "c".', explanationVi: '"classroom" bắt đầu bằng phụ âm "c" nên dùng "a".' },
      { id: 'u1g4-9', question: 'Choose the right article: It’s ___ open book.', options: ['an', 'a', 'is', 'on'], answer: 'an', explanationEn: '"open" starts with vowel "o" → "an open book"!', explanationVi: '"open" bắt đầu bằng nguyên âm "o" nên dùng "an open book".' },
      { id: 'u1g4-10', question: 'Pick the best reply to "Can I borrow your eraser?"', options: ['Yes, here you are!', "It's a blue door.", 'Close the window.', 'Good morning!'], answer: 'Yes, here you are!', explanationEn: '"Yes, here you are!" is polite when sharing.', explanationVi: 'Trả lời lịch sự khi cho mượn đồ: "Yes, here you are!"' },
    ],
  },
];
