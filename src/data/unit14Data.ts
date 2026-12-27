import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT14_SHEETS = {
  actions1: '/src/assets/images/u14_grid_actions1_1798369907803.jpg',
  actions2: '/src/assets/images/u14_grid_actions2_1798369909199.jpg',
  actions3: '/src/assets/images/u14_grid_actions3_1798369909321.jpg',
  extra: '/src/assets/images/u14_grid_extra_1798369910777.jpg',
} as const;

export const UNIT14_GRAMMAR_BANNER = '/src/assets/images/u14_grammar_banner_1798369909954.jpg';

export type Unit14SheetKey = keyof typeof UNIT14_SHEETS;

export const UNIT14_PHOTO_MAP: Record<string, { sheet: Unit14SheetKey; quad: SheetQuadrant }> = {
  fly: { sheet: 'actions1', quad: 'tl' },
  run: { sheet: 'actions1', quad: 'tr' },
  swim: { sheet: 'actions1', quad: 'bl' },
  climb: { sheet: 'actions1', quad: 'br' },
  write: { sheet: 'actions2', quad: 'tl' },
  read: { sheet: 'actions2', quad: 'tr' },
  sing: { sheet: 'actions2', quad: 'bl' },
  dance: { sheet: 'actions2', quad: 'br' },
  talk: { sheet: 'actions3', quad: 'tl' },
  walk: { sheet: 'actions3', quad: 'tr' },
  'action figure': { sheet: 'actions3', quad: 'bl' },
  clever: { sheet: 'actions3', quad: 'br' },
  fast: { sheet: 'extra', quad: 'tl' },
  high: { sheet: 'extra', quad: 'tr' },
  football: { sheet: 'extra', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 14 sheet */
export const UNIT14_VOCAB: VocabEntry[] = [
  { id: 1401, word: 'fly', ipa: '/flaɪ/', pos: 'v.', definitionEn: 'To move through the air using wings or power', meaningVi: 'Bay', example: 'Action Boy can fly!', exampleVi: 'Action Boy có thể bay!', visualType: 'noun', visualValue: 'fly' },
  { id: 1402, word: 'run', ipa: '/rʌn/', pos: 'v.', definitionEn: 'To move at speed faster than walking', meaningVi: 'Chạy', example: 'It can run very fast.', exampleVi: 'Nó có thể chạy rất nhanh.', visualType: 'noun', visualValue: 'run' },
  { id: 1403, word: 'swim', ipa: '/swɪm/', pos: 'v.', definitionEn: 'To propel body through water', meaningVi: 'Bơi', example: 'A seal can swim well.', exampleVi: 'Một con hải cẩu có thể bơi giỏi.', visualType: 'noun', visualValue: 'swim' },
  { id: 1404, word: 'climb', ipa: '/klaɪm/', pos: 'v.', definitionEn: 'To go up using hands and feet', meaningVi: 'Leo, trèo', example: 'Monkeys can climb trees.', exampleVi: 'Những chú khỉ có thể leo cây.', visualType: 'noun', visualValue: 'climb' },
  { id: 1405, word: 'write', ipa: '/raɪt/', pos: 'v.', definitionEn: 'To mark letters/words on paper', meaningVi: 'Viết', example: 'I can write with my pen.', exampleVi: 'Mình có thể viết bằng bút của mình.', visualType: 'noun', visualValue: 'write' },
  { id: 1406, word: 'read', ipa: '/riːd/', pos: 'v.', definitionEn: 'To look at and understand written words', meaningVi: 'Đọc', example: "He can't read yet.", exampleVi: 'Cậu ấy chưa thể đọc được.', visualType: 'noun', visualValue: 'read' },
  { id: 1407, word: 'sing', ipa: '/sɪŋ/', pos: 'v.', definitionEn: 'To make musical sounds with voice', meaningVi: 'Hát', example: "Let's sing a song together.", exampleVi: 'Chúng mình cùng hát một bài hát nhé.', visualType: 'noun', visualValue: 'sing' },
  { id: 1408, word: 'dance', ipa: '/dɑːns/', pos: 'v.', definitionEn: 'To move rhythmically to music', meaningVi: 'Nhảy, múa', example: 'She can dance gracefully.', exampleVi: 'Cô ấy có thể nhảy múa rất duyên dáng.', visualType: 'noun', visualValue: 'dance' },
  { id: 1409, word: 'talk', ipa: '/tɔːk/', pos: 'v.', definitionEn: 'To speak words to express thoughts', meaningVi: 'Nói chuyện', example: 'Can he talk? Yes, he can.', exampleVi: 'Cậu ấy có biết nói chuyện không? Có.', visualType: 'noun', visualValue: 'talk' },
  { id: 1410, word: 'walk', ipa: '/wɔːk/', pos: 'v.', definitionEn: 'To move on foot at moderate pace', meaningVi: 'Đi bộ', example: 'We walk to school every day.', exampleVi: 'Chúng mình đi bộ đến trường mỗi ngày.', visualType: 'noun', visualValue: 'walk' },
  { id: 1411, word: 'action figure', ipa: '/ˈæk.ʃən ˌfɪɡ.ər/', pos: 'n.', definitionEn: 'A toy character that can move its limbs', meaningVi: 'Mô hình nhân vật', example: 'Action Boy is my toy action figure.', exampleVi: 'Action Boy là mô hình nhân vật đồ chơi của mình.', visualType: 'noun', visualValue: 'action figure' },
  { id: 1412, word: 'clever', ipa: '/ˈklev.ər/', pos: 'adj.', definitionEn: 'Quick to understand and learn', meaningVi: 'Thông minh, khéo léo', example: 'Action Boy is very clever.', exampleVi: 'Action Boy rất thông minh.', visualType: 'noun', visualValue: 'clever' },
  { id: 1413, word: 'fast', ipa: '/fɑːst/', pos: 'adv./adj.', definitionEn: 'Moving at high speed', meaningVi: 'Nhanh', example: 'He can run fast.', exampleVi: 'Cậu ấy có thể chạy nhanh.', visualType: 'noun', visualValue: 'fast' },
  { id: 1414, word: 'high', ipa: '/haɪ/', pos: 'adv./adj.', definitionEn: 'Reaching far above the ground', meaningVi: 'Cao', example: 'Action Boy can fly high.', exampleVi: 'Action Boy có thể bay cao.', visualType: 'noun', visualValue: 'high' },
  { id: 1415, word: 'football', ipa: '/ˈfʊt.bɔːl/', pos: 'n.', definitionEn: 'A sport game played with a round ball', meaningVi: 'Môn bóng đá', example: 'Can he play football?', exampleVi: 'Cậu ấy có thể chơi bóng đá không?', visualType: 'noun', visualValue: 'football' },
];

export const UNIT14_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u14c1', phrase: 'can fly high', ipa: '/kæn flaɪ haɪ/', category: 'Ability', definitionEn: 'Able to move far up in the sky', meaningVi: 'Có thể bay cao', example: 'Action Boy can fly high.', exampleVi: 'Action Boy có thể bay cao.' },
  { id: 'u14c2', phrase: 'can run fast', ipa: '/kæn rʌn fɑːst/', category: 'Ability', definitionEn: 'Able to run at very high speed', meaningVi: 'Có thể chạy nhanh', example: 'He can run fast in the park.', exampleVi: 'Cậu ấy có thể chạy nhanh trong công viên.' },
  { id: 'u14c3', phrase: 'swim well', ipa: '/swɪm wel/', category: 'Ability', definitionEn: 'Able to move smoothly through water', meaningVi: 'Bơi giỏi', example: 'A seal can swim well.', exampleVi: 'Một con hải cẩu có thể bơi giỏi.' },
  { id: 'u14c4', phrase: 'climb trees', ipa: '/klaɪm triːz/', category: 'Action', definitionEn: 'Go up tree trunks using hands and feet', meaningVi: 'Leo trèo cây', example: 'Monkeys can climb trees.', exampleVi: 'Những chú khỉ có thể leo cây.' },
  { id: 'u14c5', phrase: 'write with my pen', ipa: '/raɪt wɪð maɪ pen/', category: 'Action', definitionEn: 'Form letters on paper using a pen', meaningVi: 'Viết bằng bút của mình', example: 'I can write with my pen.', exampleVi: 'Mình có thể viết bằng bút của mình.' },
  { id: 'u14c6', phrase: "can't read yet", ipa: '/kɑːnt riːd jet/', category: 'Negative', definitionEn: 'Not able to read at this moment', meaningVi: 'Chưa thể đọc được', example: "He can't read yet.", exampleVi: 'Cậu ấy chưa thể đọc được.' },
  { id: 'u14c7', phrase: 'sing a song', ipa: '/sɪŋ ə sɒŋ/', category: 'Action', definitionEn: 'Use your voice to perform music', meaningVi: 'Hát một bài hát', example: "Let's sing a song together.", exampleVi: 'Chúng mình cùng hát một bài hát nhé.' },
  { id: 'u14c8', phrase: 'dance gracefully', ipa: '/dɑːns ˈɡreɪs.fəl.i/', category: 'Action', definitionEn: 'Move to music in a smooth, pretty way', meaningVi: 'Nhảy múa duyên dáng', example: 'She can dance gracefully.', exampleVi: 'Cô ấy có thể nhảy múa rất duyên dáng.' },
  { id: 'u14c9', phrase: 'walk to school', ipa: '/wɔːk tuː skuːl/', category: 'Daily Life', definitionEn: 'Go to school on foot', meaningVi: 'Đi bộ đến trường', example: 'We walk to school every day.', exampleVi: 'Chúng mình đi bộ đến trường mỗi ngày.' },
  { id: 'u14c10', phrase: 'play football', ipa: '/pleɪ ˈfʊt.bɔːl/', category: 'Sport', definitionEn: 'Take part in a game of football', meaningVi: 'Chơi bóng đá', example: 'Can he play football? Yes, he can.', exampleVi: 'Cậu ấy biết chơi bóng đá không? Có.' },
  { id: 'u14c11', phrase: 'toy action figure', ipa: '/tɔɪ ˈæk.ʃən ˌfɪɡ.ər/', category: 'Toy', definitionEn: 'A small hero doll that moves its arms and legs', meaningVi: 'Mô hình nhân vật đồ chơi', example: 'Action Boy is my toy action figure.', exampleVi: 'Action Boy là mô hình nhân vật đồ chơi của mình.' },
  { id: 'u14c12', phrase: 'very clever', ipa: '/ˈver.i ˈklev.ər/', category: 'Description', definitionEn: 'Very smart and quick to learn', meaningVi: 'Rất thông minh', example: 'Action Boy is very clever.', exampleVi: 'Action Boy rất thông minh.' },
  { id: 'u14c13', phrase: "can't swim", ipa: '/kɑːnt swɪm/', category: 'Negative', definitionEn: 'Unable to move through water', meaningVi: 'Không biết bơi', example: "She can't swim and it can't talk.", exampleVi: 'Cô ấy không biết bơi và nó không biết nói.' },
  { id: 'u14c14', phrase: "can't talk", ipa: '/kɑːnt tɔːk/', category: 'Negative', definitionEn: 'Unable to speak words', meaningVi: 'Không thể nói chuyện', example: "A toy can't talk.", exampleVi: 'Đồ chơi không thể nói chuyện.' },
  { id: 'u14c15', phrase: 'Can he talk?', ipa: '/kæn hiː tɔːk/', category: 'Question', definitionEn: 'Asking if a boy or male character can speak', meaningVi: 'Cậu ấy có thể nói chuyện không?', example: 'Can he talk? Yes, he can.', exampleVi: 'Cậu ấy có biết nói không? Có.' },
  { id: 'u14c16', phrase: 'Yes, he can.', ipa: '/jes hiː kæn/', category: 'Short Answer', definitionEn: 'Positive short answer for a boy', meaningVi: 'Có, cậu ấy có thể.', example: 'Can he play football? Yes, he can.', exampleVi: 'Cậu ấy biết đá bóng không? Có.' },
  { id: 'u14c17', phrase: "No, she can't.", ipa: '/nəʊ ʃiː kɑːnt/', category: 'Short Answer', definitionEn: 'Negative short answer for a girl', meaningVi: 'Không, cô ấy không thể.', example: "Can she fly? No, she can't.", exampleVi: 'Cô ấy có thể bay không? Không.' },
  { id: 'u14c18', phrase: 'fly and run', ipa: '/flaɪ ænd rʌn/', category: 'Ability', definitionEn: 'Two hero powers combined with "and"', meaningVi: 'Bay và chạy', example: 'Action Boy can fly and he can run.', exampleVi: 'Action Boy có thể bay và chạy.' },
  { id: 'u14c19', phrase: 'sing a song together', ipa: '/sɪŋ ə sɒŋ təˈɡeð.ər/', category: 'Action', definitionEn: 'Sing music together as a group', meaningVi: 'Cùng nhau hát một bài hát', example: "Let's sing a song together!", exampleVi: 'Cùng nhau hát một bài hát nào!' },
  { id: 'u14c20', phrase: 'every day', ipa: '/ˈev.ri deɪ/', category: 'Daily Life', definitionEn: 'Happening each and every day', meaningVi: 'Mỗi ngày', example: 'We walk to school every day.', exampleVi: 'Chúng mình đi bộ đến trường mỗi ngày.' },
];

export const UNIT14_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u14t1', promptVi: 'Action Boy có thể bay và cậu ấy có thể chạy.', tokens: ['Action Boy', 'can fly', 'and he', 'can run.'], sentence: 'Action Boy can fly and he can run.' },
  { id: 'u14t2', promptVi: 'Cô ấy không biết bơi và nó không thể nói.', tokens: ['She', "can't swim", 'and it', "can't talk."], sentence: "She can't swim and it can't talk." },
  { id: 'u14t3', promptVi: 'Cậu ấy có thể chơi bóng đá không? Có.', tokens: ['Can he', 'play football?', 'Yes,', 'he can.'], sentence: 'Can he play football? Yes, he can.' },
  { id: 'u14t4', promptVi: 'Những chú khỉ có thể leo cây.', tokens: ['Monkeys', 'can', 'climb', 'trees.'], sentence: 'Monkeys can climb trees.' },
  { id: 'u14t5', promptVi: 'Một con hải cẩu có thể bơi giỏi.', tokens: ['A seal', 'can', 'swim', 'well.'], sentence: 'A seal can swim well.' },
  { id: 'u14t6', promptVi: 'Mình có thể viết bằng bút của mình.', tokens: ['I', 'can write', 'with', 'my pen.'], sentence: 'I can write with my pen.' },
  { id: 'u14t7', promptVi: 'Chúng mình đi bộ đến trường mỗi ngày.', tokens: ['We', 'walk', 'to school', 'every day.'], sentence: 'We walk to school every day.' },
  { id: 'u14t8', promptVi: 'Action Boy là mô hình đồ chơi của mình.', tokens: ['Action Boy', 'is my', 'toy', 'action figure.'], sentence: 'Action Boy is my toy action figure.' },
];

export const UNIT14_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u14-col-1',
    title: 'Set 1: Hero Abilities',
    questions: [
      { id: 'u14cq1', question: 'Nghĩa đúng của "can fly high" là:', options: ['Có thể bay cao', 'Có thể chạy nhanh', 'Bơi giỏi', 'Leo cây'], answer: 'Có thể bay cao', explanationEn: 'fly = move in the air; high = far above the ground.', explanationVi: 'can fly high = có thể bay cao.' },
      { id: 'u14cq2', question: 'Cụm từ nào nghĩa là "có thể chạy nhanh"?', options: ['can run fast', 'swim well', 'walk to school', 'sing a song'], answer: 'can run fast', explanationEn: 'run = move fast on foot; fast = at high speed.', explanationVi: 'can run fast = có thể chạy nhanh.' },
      { id: 'u14cq3', question: 'Nghĩa của "swim well" là:', options: ['Bơi giỏi', 'Hát hay', 'Nhảy đẹp', 'Đọc nhanh'], answer: 'Bơi giỏi', explanationEn: 'well = in a good way.', explanationVi: 'swim well = bơi giỏi.' },
      { id: 'u14cq4', question: 'Chọn cụm từ đúng cho "leo trèo cây":', options: ['climb trees', 'play football', 'fly high', 'sing a song'], answer: 'climb trees', explanationEn: 'Monkeys can climb trees.', explanationVi: 'climb trees = leo trèo cây.' },
      { id: 'u14cq5', question: '"Action Boy is very clever." nghĩa là:', options: ['Action Boy rất thông minh.', 'Action Boy không biết bơi.', 'Action Boy đang đi bộ.', 'Action Boy thích bóng đá.'], answer: 'Action Boy rất thông minh.', explanationEn: 'clever = smart, quick to understand.', explanationVi: 'very clever = rất thông minh, khéo léo.' },
    ],
  },
  {
    id: 'u14-col-2',
    title: 'Set 2: Everyday Actions',
    questions: [
      { id: 'u14cq6', question: 'Nghĩa đúng của "write with my pen" là:', options: ['Viết bằng bút của mình', 'Đọc sách ở nhà', 'Đi bộ đến trường', 'Chơi bóng đá'], answer: 'Viết bằng bút của mình', explanationEn: 'write = mark letters/words on paper.', explanationVi: 'write with my pen = viết bằng bút của mình.' },
      { id: 'u14cq7', question: 'Cụm từ nào nghĩa là "hát một bài hát"?', options: ['sing a song', 'dance gracefully', 'climb trees', 'talk well'], answer: 'sing a song', explanationEn: 'sing a song = make music with your voice.', explanationVi: 'sing a song = hát một bài hát.' },
      { id: 'u14cq8', question: 'Nghĩa của "dance gracefully" là:', options: ['Nhảy múa duyên dáng', 'Chạy thật nhanh', 'Bơi dưới nước', 'Nói chuyện vui'], answer: 'Nhảy múa duyên dáng', explanationEn: 'dance = move rhythmically to music.', explanationVi: 'dance gracefully = nhảy múa duyên dáng.' },
      { id: 'u14cq9', question: 'Cụm từ nào nghĩa là "đi bộ đến trường"?', options: ['walk to school', 'run fast', 'play football', 'read a book'], answer: 'walk to school', explanationEn: 'walk to school = go to school on foot.', explanationVi: 'walk to school = đi bộ đến trường.' },
      { id: 'u14cq10', question: '"every day" nghĩa là gì?', options: ['Mỗi ngày', 'Mỗi năm', 'Hôm qua', 'Ngày mai'], answer: 'Mỗi ngày', explanationEn: 'every day = each day.', explanationVi: 'every day = mỗi ngày.' },
    ],
  },
  {
    id: 'u14-col-3',
    title: 'Set 3: Can’t & Questions',
    questions: [
      { id: 'u14cq11', question: 'Nghĩa của "can\'t read yet" là:', options: ['Chưa thể đọc được', 'Đọc rất giỏi', 'Chưa thể chạy', 'Có thể viết'], answer: 'Chưa thể đọc được', explanationEn: "can't read yet = unable to read at this time.", explanationVi: "can't read yet = chưa thể đọc được." },
      { id: 'u14cq12', question: 'Chọn câu hỏi "Cậu ấy có thể nói chuyện không?":', options: ['Can he talk?', 'Can she fly?', 'Can he swim?', 'Can you read?'], answer: 'Can he talk?', explanationEn: 'talk = speak words.', explanationVi: 'Can he talk? = Cậu ấy có thể nói chuyện không?' },
      { id: 'u14cq13', question: 'Trả lời đồng ý cho "Can he play football?":', options: ['Yes, he can.', "No, she can't.", 'Yes, it is.', "No, I don't."], answer: 'Yes, he can.', explanationEn: 'Match pronoun "he" and modal "can".', explanationVi: 'Câu hỏi "Can he...?" trả lời khẳng định là "Yes, he can."' },
      { id: 'u14cq14', question: 'Trả lời phủ định cho "Can she fly?":', options: ["No, she can't.", 'Yes, he can.', "No, he doesn't.", "No, I'm not."], answer: "No, she can't.", explanationEn: 'Match pronoun "she" and negative modal "can\'t".', explanationVi: 'Câu hỏi "Can she...?" trả lời phủ định là "No, she can\'t."' },
      { id: 'u14cq15', question: 'Cụm từ nào nghĩa là "không thể nói chuyện"?', options: ["can't talk", "can't swim", 'climb trees', 'run fast'], answer: "can't talk", explanationEn: "can't talk = cannot speak.", explanationVi: "can't talk = không thể nói chuyện." },
    ],
  },
  {
    id: 'u14-col-4',
    title: 'Set 4: Toys & Sports',
    questions: [
      { id: 'u14cq16', question: 'Nghĩa của "play football" là:', options: ['Chơi bóng đá', 'Chơi bóng rổ', 'Chạy nhanh', 'Leo cây'], answer: 'Chơi bóng đá', explanationEn: 'football = a sport played with a round ball.', explanationVi: 'play football = chơi bóng đá.' },
      { id: 'u14cq17', question: 'Cụm từ nào nghĩa là "mô hình nhân vật đồ chơi"?', options: ['toy action figure', 'clever boy', 'fly and run', 'swim well'], answer: 'toy action figure', explanationEn: 'action figure = toy hero with movable limbs.', explanationVi: 'toy action figure = mô hình nhân vật đồ chơi.' },
      { id: 'u14cq18', question: 'Nghĩa của "fly and run" là:', options: ['Bay và chạy', 'Bơi và hát', 'Đọc và viết', 'Đi bộ và nhảy'], answer: 'Bay và chạy', explanationEn: 'fly = bay, run = chạy.', explanationVi: 'fly and run = bay và chạy.' },
      { id: 'u14cq19', question: '"Let\'s sing a song together!" nghĩa là:', options: ['Cùng nhau hát một bài hát nào!', 'Cùng chơi bóng đá nào!', 'Cùng đi bộ đến trường nào!', 'Cùng viết bài nào!'], answer: 'Cùng nhau hát một bài hát nào!', explanationEn: 'together = with each other.', explanationVi: 'sing a song together = cùng nhau hát một bài hát.' },
      { id: 'u14cq20', question: 'Con vật nào hợp nhất với "can climb trees"?', options: ['monkey', 'seal', 'fish', 'rug'], answer: 'monkey', explanationEn: 'Monkeys are great at climbing trees.', explanationVi: 'Khỉ (monkey) leo cây rất giỏi.' },
    ],
  },
];

export const UNIT14_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u14-gr-1',
    title: 'Set 1: Positive (can + V)',
    focus: 'Expressing Ability',
    questions: [
      { id: 'u14gq1', question: 'Action Boy ___ fly and he can run.', options: ['can', 'is', 'are', 'do'], answer: 'can', explanationEn: 'Use modal verb "can" + base verb to show ability.', explanationVi: 'Dùng "can" + động từ nguyên thể để diễn tả khả năng.' },
      { id: 'u14gq2', question: 'A seal can ___ well.', options: ['swim', 'swims', 'swimming', 'to swim'], answer: 'swim', explanationEn: 'Always use the base verb after "can": can swim.', explanationVi: 'Sau "can" luôn là động từ nguyên mẫu không chia: can swim.' },
      { id: 'u14gq3', question: 'Monkeys can ___ trees.', options: ['climb', 'climbs', 'climbing', 'climbed'], answer: 'climb', explanationEn: 'Modal "can" is followed by base verb "climb".', explanationVi: 'Sau "can" là động từ nguyên thể "climb".' },
      { id: 'u14gq4', question: 'He can ___ very fast.', options: ['run', 'runs', 'running', 'to run'], answer: 'run', explanationEn: 'Do not add -s after "can": He can run.', explanationVi: 'Không thêm -s sau "can": He can run fast.' },
      { id: 'u14gq5', question: 'I can ___ with my pen.', options: ['write', 'writes', 'writing', 'wrote'], answer: 'write', explanationEn: 'I + can + base verb (write).', explanationVi: 'Cấu trúc: I + can + write.' },
      { id: 'u14gq6', question: 'She can ___ gracefully.', options: ['dance', 'dances', 'dancing', 'danced'], answer: 'dance', explanationEn: 'She + can + dance.', explanationVi: 'Sau "can" luôn dùng động từ nguyên thể: dance.' },
      { id: 'u14gq7', question: 'Action Boy can fly ___.', options: ['high', 'clever', 'football', 'tree'], answer: 'high', explanationEn: '"high" is an adverb describing how high he flies.', explanationVi: 'fly high = bay cao.' },
      { id: 'u14gq8', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ['He can play football.', 'He cans play football.', 'He can plays football.', 'He can to play football.'], answer: 'He can play football.', explanationEn: 'Never add -s to "can" or the verb after it.', explanationVi: '"can" không thêm -s và động từ sau "can" để nguyên mẫu.' },
      { id: 'u14gq9', question: 'It can ___ fast.', options: ['run', 'fast', 'clever', 'football'], answer: 'run', explanationEn: 'We need a base verb after "can": run.', explanationVi: 'Cần động từ nguyên mẫu sau "can": run.' },
      { id: 'u14gq10', question: 'Action Boy ___ very clever.', options: ['is', 'can', 'are', 'do'], answer: 'is', explanationEn: 'Use "is" before an adjective (clever), not "can".', explanationVi: 'Trước tính từ (clever) dùng "is", không dùng "can".' },
    ],
  },
  {
    id: 'u14-gr-2',
    title: "Set 2: Negative (can't + V)",
    focus: 'Cannot / Unable To',
    questions: [
      { id: 'u14gq11', question: "She ___ swim and it can't talk.", options: ["can't", 'can', "isn't", "don't"], answer: "can't", explanationEn: "Use \"can't\" for something a person cannot do.", explanationVi: "Dùng \"can't\" để diễn tả không thể làm gì." },
      { id: 'u14gq12', question: 'Dạng đầy đủ của "can\'t" là:', options: ['cannot', 'can not to', 'do not', 'is not'], answer: 'cannot', explanationEn: "can't = cannot.", explanationVi: "can't là dạng viết tắt của \"cannot\"." },
      { id: 'u14gq13', question: "He can't ___ yet.", options: ['read', 'reads', 'reading', 'to read'], answer: 'read', explanationEn: "After \"can't\", use the base verb: read.", explanationVi: "Sau \"can't\" dùng động từ nguyên thể: read." },
      { id: 'u14gq14', question: "A toy ___ talk.", options: ["can't", 'can', 'is', 'are'], answer: "can't", explanationEn: "Toys are unable to speak -> can't talk.", explanationVi: "Đồ chơi không biết nói: can't talk." },
      { id: 'u14gq15', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["She can't fly.", "She can't flies.", "She doesn't can fly.", "She can't to fly."], answer: "She can't fly.", explanationEn: "Negative: Subject + can't + base verb.", explanationVi: "Cấu trúc phủ định: S + can't + động từ nguyên thể." },
      { id: 'u14gq16', question: "A fish can't ___ trees.", options: ['climb', 'climbs', 'climbing', 'swims'], answer: 'climb', explanationEn: "A fish can swim, but it can't climb trees.", explanationVi: 'Cá không thể leo cây: climb.' },
      { id: 'u14gq17', question: "Birds can fly, but penguins ___ fly.", options: ["can't", 'can', 'are', 'do'], answer: "can't", explanationEn: "Penguins cannot fly -> can't.", explanationVi: 'Chim cánh cụt không thể bay → can\'t.' },
      { id: 'u14gq18', question: "My baby brother can't ___ football yet.", options: ['play', 'plays', 'playing', 'played'], answer: 'play', explanationEn: "can't + base verb (play).", explanationVi: "Sau \"can't\" là động từ nguyên thể \"play\"." },
      { id: 'u14gq19', question: "It ___ talk, but it can run fast.", options: ["can't", 'can', 'is', 'has'], answer: "can't", explanationEn: 'Contrast with "but": unable to talk, able to run.', explanationVi: 'Đối lập với vế sau (nhưng chạy nhanh) → can\'t.' },
      { id: 'u14gq20', question: "I can't swim, ___ I can sing well.", options: ['but', 'to', 'in', 'on'], answer: 'but', explanationEn: 'Use "but" to join a negative and positive ability.', explanationVi: 'Dùng "but" (nhưng) để nối hai khả năng đối lập.' },
    ],
  },
  {
    id: 'u14-gr-3',
    title: 'Set 3: Questions (Can + S + V?)',
    focus: 'Yes/No Questions & Short Answers',
    questions: [
      { id: 'u14gq21', question: '___ he play football? Yes, he can.', options: ['Can', 'Is', 'Does', 'Do'], answer: 'Can', explanationEn: 'Start ability questions with "Can + subject + base verb?".', explanationVi: 'Câu hỏi về khả năng bắt đầu bằng "Can + chủ ngữ + V?".' },
      { id: 'u14gq22', question: 'Can he talk? Yes, he ___.', options: ['can', "can't", 'is', 'does'], answer: 'can', explanationEn: 'Yes + pronoun + can.', explanationVi: 'Trả lời khẳng định: Yes, he can.' },
      { id: 'u14gq23', question: "Can she fly? No, she ___.", options: ["can't", 'can', "isn't", "doesn't"], answer: "can't", explanationEn: "No + pronoun + can't.", explanationVi: "Trả lời phủ định: No, she can't." },
      { id: 'u14gq24', question: 'Can monkeys ___ trees? Yes, they can.', options: ['climb', 'climbs', 'climbing', 'to climb'], answer: 'climb', explanationEn: 'Can + subject + base verb (climb).', explanationVi: 'Sau "Can + S" là động từ nguyên thể.' },
      { id: 'u14gq25', question: 'Can a seal swim? Yes, ___ can.', options: ['it', 'he', 'she', 'we'], answer: 'it', explanationEn: 'Use pronoun "it" for a singular animal (a seal).', explanationVi: 'Dùng đại từ "it" thay cho "a seal".' },
      { id: 'u14gq26', question: 'Chọn câu hỏi ĐÚNG ngữ pháp:', options: ['Can he run fast?', 'He can run fast?', 'Can he runs fast?', 'Does he can run fast?'], answer: 'Can he run fast?', explanationEn: 'Put "Can" first, then subject, then base verb.', explanationVi: 'Đảo "Can" lên đầu câu hỏi, giữ nguyên thể động từ.' },
      { id: 'u14gq27', question: 'Can you sing a song? Yes, ___ can.', options: ['I', 'he', 'she', 'it'], answer: 'I', explanationEn: 'Questions with "you" are answered with "I".', explanationVi: 'Hỏi "you" → trả lời "I".' },
      { id: 'u14gq28', question: "Can Action Boy swim? No, ___ can't.", options: ['he', 'she', 'they', 'we'], answer: 'he', explanationEn: 'Action Boy is male -> use pronoun "he".', explanationVi: 'Action Boy là nhân vật nam → dùng "he".' },
      { id: 'u14gq29', question: 'Can they dance? Yes, ___ can.', options: ['they', 'he', 'she', 'it'], answer: 'they', explanationEn: 'Keep the same pronoun "they" in the answer.', explanationVi: 'Hỏi "they" → trả lời "Yes, they can."' },
      { id: 'u14gq30', question: 'Can she write with a pen? Yes, she ___.', options: ['can', "can't", 'is', 'has'], answer: 'can', explanationEn: 'Positive short answer matches "Yes": can.', explanationVi: 'Câu trả lời có "Yes" nên đi với "can".' },
    ],
  },
  {
    id: 'u14-gr-4',
    title: 'Set 4: Unit 14 Mastery Mix',
    focus: 'Full Grammar Review',
    questions: [
      { id: 'u14gq31', question: 'Action Boy can fly ___ he can run.', options: ['and', 'under', 'on', 'in'], answer: 'and', explanationEn: 'Use "and" to connect two similar positive abilities.', explanationVi: 'Dùng "and" để nối 2 khả năng cùng khẳng định.' },
      { id: 'u14gq32', question: 'We ___ to school every day.', options: ['walk', 'can', 'clever', 'high'], answer: 'walk', explanationEn: 'Daily habit verb: walk to school.', explanationVi: 'walk to school = đi bộ đến trường.' },
      { id: 'u14gq33', question: 'Chọn ĐỘNG TỪ (verb) trong Unit 14:', options: ['swim', 'clever', 'football', 'action figure'], answer: 'swim', explanationEn: 'swim is an action verb.', explanationVi: 'swim (bơi) là động từ.' },
      { id: 'u14gq34', question: 'Chọn TÍNH TỪ (adjective) trong Unit 14:', options: ['clever', 'run', 'climb', 'write'], answer: 'clever', explanationEn: 'clever describes a smart person or toy.', explanationVi: 'clever (thông minh) là tính từ.' },
      { id: 'u14gq35', question: 'Chọn DANH TỪ (noun) trong Unit 14:', options: ['football', 'fly', 'dance', 'sing'], answer: 'football', explanationEn: 'football is the name of a sport.', explanationVi: 'football (môn bóng đá) là danh từ.' },
      { id: 'u14gq36', question: 'Action Boy is my toy ___.', options: ['action figure', 'climb', 'sing', 'fast'], answer: 'action figure', explanationEn: 'Action Boy is a toy action figure.', explanationVi: 'action figure = mô hình nhân vật đồ chơi.' },
      { id: 'u14gq37', question: "Let's ___ a song together!", options: ['sing', 'swim', 'run', 'climb'], answer: 'sing', explanationEn: 'We sing a song.', explanationVi: 'sing a song = hát một bài hát.' },
      { id: 'u14gq38', question: 'Can he play ___? Yes, he can.', options: ['football', 'clever', 'high', 'fast'], answer: 'football', explanationEn: 'play football = play the sport.', explanationVi: 'play football = chơi bóng đá.' },
      { id: 'u14gq39', question: 'Chọn câu SAI ngữ pháp:', options: ['Action Boy cans fly high.', 'Action Boy can fly high.', "She can't swim.", 'Can he play football?'], answer: 'Action Boy cans fly high.', explanationEn: 'Never add -s to "can": say "can fly", not "cans fly".', explanationVi: 'Không bao giờ thêm -s vào "can" (phải viết "can fly").' },
      { id: 'u14gq40', question: 'Chọn câu hoàn chỉnh đúng nhất:', options: ['Can he play football? Yes, he can.', 'Can he plays football? Yes, he can.', 'He can to fly and run.', "She can't swims well."], answer: 'Can he play football? Yes, he can.', explanationEn: 'Correct question + base verb + matching short answer.', explanationVi: 'Can he play football? Yes, he can. là câu chuẩn nhất.' },
    ],
  },
];
