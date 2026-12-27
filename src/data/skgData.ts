import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';

export const SKG_BRAND = {
  logoPath: '/assets/aistudio/Logo_.1__1__c5961142.png',
  centerName: 'TRUNG TÂM NGOẠI NGỮ S.K.G',
  tagline: 'Success Knowledge Gateway',
  address: 'LƯƠNG BẰNG - HƯNG YÊN',
  hotline: '0968041392',
  course: 'Family and Friends 1 — Starter Unit & Unit 1',
} as const;

export const SKG_PHOTOS = {
  heroBanner: '/src/assets/images/skg_hero_banner_1798024143492.jpg',
  greetingFriends: '/src/assets/images/skg_greeting_friends_1798024143922.jpg',
  numbersBlocks: '/src/assets/images/skg_numbers_blocks_1798024143932.jpg',
  coloursPalette: '/src/assets/images/skg_colours_palette_1798024145799.jpg',
  classroomObjects: '/src/assets/images/skg_classroom_objects_1798024145980.jpg',
  farewellWave: '/src/assets/images/skg_farewell_wave_1798024146191.jpg',
} as const;

export const VOCAB_SHEETS = {
  greetings: '/src/assets/images/vocab_grid_greetings_1798024334821.jpg',
  name1to3: '/src/assets/images/vocab_grid_name_1to3_1798024334015.jpg',
  n4to7: '/src/assets/images/vocab_grid_4to7_1798024337218.jpg',
  n8to10Red: '/src/assets/images/vocab_grid_8to10_red_1798024337859.jpg',
  colours: '/src/assets/images/vocab_grid_colours_1798024337656.jpg',
} as const;

export type SheetKey = keyof typeof VOCAB_SHEETS;
export type SheetQuadrant = 'tl' | 'tr' | 'bl' | 'br';

export const VOCAB_PHOTO_MAP: Record<string, { sheet: SheetKey; quad: SheetQuadrant }> = {
  hello: { sheet: 'greetings', quad: 'tl' },
  goodbye: { sheet: 'greetings', quad: 'tr' },
  fine: { sheet: 'greetings', quad: 'bl' },
  'thank you': { sheet: 'greetings', quad: 'br' },
  name: { sheet: 'name1to3', quad: 'tl' },
  one: { sheet: 'name1to3', quad: 'tr' },
  two: { sheet: 'name1to3', quad: 'bl' },
  three: { sheet: 'name1to3', quad: 'br' },
  four: { sheet: 'n4to7', quad: 'tl' },
  five: { sheet: 'n4to7', quad: 'tr' },
  six: { sheet: 'n4to7', quad: 'bl' },
  seven: { sheet: 'n4to7', quad: 'br' },
  eight: { sheet: 'n8to10Red', quad: 'tl' },
  nine: { sheet: 'n8to10Red', quad: 'tr' },
  ten: { sheet: 'n8to10Red', quad: 'bl' },
  red: { sheet: 'n8to10Red', quad: 'br' },
  blue: { sheet: 'colours', quad: 'tl' },
  green: { sheet: 'colours', quad: 'tr' },
  yellow: { sheet: 'colours', quad: 'bl' },
  pink: { sheet: 'colours', quad: 'br' },
};

/** Exact 20 vocabulary words transcribed from S.K.G Starter Unit sheet */
export const STARTER_VOCAB: VocabEntry[] = [
  { id: 1, word: 'hello', ipa: '/həˈləʊ/', pos: 'excl.', definitionEn: 'Used as a greeting when meeting someone', meaningVi: 'Xin chào', example: 'Hello, my name is Tim.', exampleVi: 'Xin chào, tên mình là Tim.', visualType: 'greeting', visualValue: 'HI!' },
  { id: 2, word: 'goodbye', ipa: '/ˌɡʊdˈbaɪ/', pos: 'excl.', definitionEn: 'Used when leaving someone', meaningVi: 'Tạm biệt', example: 'Goodbye, see you tomorrow!', exampleVi: 'Tạm biệt, hẹn gặp lại bạn ngày mai!', visualType: 'greeting', visualValue: 'BYE' },
  { id: 3, word: 'fine', ipa: '/faɪn/', pos: 'adj.', definitionEn: 'Good, healthy or in a satisfactory state', meaningVi: 'Khỏe, tốt', example: 'I am fine, thank you.', exampleVi: 'Mình khỏe, cảm ơn bạn.', visualType: 'greeting', visualValue: 'OK' },
  { id: 4, word: 'thank you', ipa: '/ˈθæŋk juː/', pos: 'phrase', definitionEn: 'Polite expression used to show gratitude', meaningVi: 'Cảm ơn bạn', example: 'Thank you for helping me.', exampleVi: 'Cảm ơn bạn đã giúp mình.', visualType: 'greeting', visualValue: 'THX' },
  { id: 5, word: 'name', ipa: '/neɪm/', pos: 'n.', definitionEn: 'The word that a person or thing is known by', meaningVi: 'Tên', example: 'My name is Rosy.', exampleVi: 'Tên mình là Rosy.', visualType: 'noun', visualValue: 'NAME' },
  { id: 6, word: 'one', ipa: '/wʌn/', pos: 'num.', definitionEn: 'The number 1', meaningVi: 'Số một', example: 'I have got one cat.', exampleVi: 'Mình có một con mèo.', visualType: 'number', visualValue: '1' },
  { id: 7, word: 'two', ipa: '/tuː/', pos: 'num.', definitionEn: 'The number 2', meaningVi: 'Số hai', example: 'There are two apples on the table.', exampleVi: 'Có hai quả táo ở trên bàn.', visualType: 'number', visualValue: '2' },
  { id: 8, word: 'three', ipa: '/θriː/', pos: 'num.', definitionEn: 'The number 3', meaningVi: 'Số ba', example: 'She has three red pens.', exampleVi: 'Bạn ấy có ba cây bút mực đỏ.', visualType: 'number', visualValue: '3' },
  { id: 9, word: 'four', ipa: '/fɔːr/', pos: 'num.', definitionEn: 'The number 4', meaningVi: 'Số bốn', example: 'Look at the four dogs in the park.', exampleVi: 'Hãy nhìn bốn chú chó trong công viên.', visualType: 'number', visualValue: '4' },
  { id: 10, word: 'five', ipa: '/faɪv/', pos: 'num.', definitionEn: 'The number 5', meaningVi: 'Số năm', example: 'I am five years old.', exampleVi: 'Mình năm tuổi.', visualType: 'number', visualValue: '5' },
  { id: 11, word: 'six', ipa: '/sɪks/', pos: 'num.', definitionEn: 'The number 6', meaningVi: 'Số sáu', example: 'He has got six books.', exampleVi: 'Cậu ấy có sáu quyển sách.', visualType: 'number', visualValue: '6' },
  { id: 12, word: 'seven', ipa: '/ˈsev.ən/', pos: 'num.', definitionEn: 'The number 7', meaningVi: 'Số bảy', example: 'Rosy is seven today.', exampleVi: 'Hôm nay Rosy bảy tuổi.', visualType: 'number', visualValue: '7' },
  { id: 13, word: 'eight', ipa: '/eɪt/', pos: 'num.', definitionEn: 'The number 8', meaningVi: 'Số tám', example: 'There are eight birds in the sky.', exampleVi: 'Có tám chú chim trên bầu trời.', visualType: 'number', visualValue: '8' },
  { id: 14, word: 'nine', ipa: '/naɪn/', pos: 'num.', definitionEn: 'The number 9', meaningVi: 'Số chín', example: 'I can see nine stars.', exampleVi: 'Mình nhìn thấy chín ngôi sao.', visualType: 'number', visualValue: '9' },
  { id: 15, word: 'ten', ipa: '/ten/', pos: 'num.', definitionEn: 'The number 10', meaningVi: 'Số mười', example: 'Count from one to ten.', exampleVi: 'Hãy đếm từ một đến mười.', visualType: 'number', visualValue: '10' },
  { id: 16, word: 'red', ipa: '/red/', pos: 'adj./n.', definitionEn: 'Having the colour of blood or a strawberry', meaningVi: 'Màu đỏ', example: 'This apple is bright red.', exampleVi: 'Quả táo này có màu đỏ tươi.', visualType: 'color', visualValue: '#dc2626' },
  { id: 17, word: 'blue', ipa: '/bluː/', pos: 'adj./n.', definitionEn: 'Having the colour of a clear sky', meaningVi: 'Màu xanh dương', example: 'The sky is blue and bright.', exampleVi: 'Bầu trời xanh dương và sáng.', visualType: 'color', visualValue: '#2563eb' },
  { id: 18, word: 'green', ipa: '/ɡriːn/', pos: 'adj./n.', definitionEn: 'Having the colour of fresh grass', meaningVi: 'Màu xanh lá cây', example: 'The leaves are green.', exampleVi: 'Những chiếc lá có màu xanh lá cây.', visualType: 'color', visualValue: '#16a34a' },
  { id: 19, word: 'yellow', ipa: '/ˈjel.əʊ/', pos: 'adj./n.', definitionEn: 'Having the colour of lemons or ripe bananas', meaningVi: 'Màu vàng', example: 'The sun is big and yellow.', exampleVi: 'Mặt trời to và có màu vàng.', visualType: 'color', visualValue: '#eab308' },
  { id: 20, word: 'pink', ipa: '/pɪŋk/', pos: 'adj./n.', definitionEn: 'Having a pale red colour', meaningVi: 'Màu hồng', example: 'She wears a pink dress.', exampleVi: 'Bạn ấy mặc chiếc váy màu hồng.', visualType: 'color', visualValue: '#ec4899' },
];

export const COLLOCATIONS_DATA: CollocationEntry[] = [
  { id: 'c1', phrase: 'How are you?', ipa: '/haʊ ɑːr juː/', category: 'Greeting', definitionEn: 'Ask about someone’s health or mood', meaningVi: 'Bạn có khỏe không?', example: 'Hello, Tim! How are you?', exampleVi: 'Chào Tim! Bạn có khỏe không?' },
  { id: 'c2', phrase: "I'm fine, thank you.", ipa: '/aɪm faɪn θæŋk juː/', category: 'Greeting', definitionEn: 'Polite answer saying you feel well', meaningVi: 'Mình khỏe, cảm ơn bạn.', example: "I'm fine, thank you. And you?", exampleVi: 'Mình khỏe, cảm ơn bạn. Còn bạn?' },
  { id: 'c3', phrase: "What's your name?", ipa: '/wɒts jɔːr neɪm/', category: 'Personal Info', definitionEn: 'Ask someone to tell their name', meaningVi: 'Tên của bạn là gì?', example: "Hi! What's your name?", exampleVi: 'Chào bạn! Tên của bạn là gì?' },
  { id: 'c4', phrase: "My name's Rosy.", ipa: '/maɪ neɪmz ˈrəʊ.zi/', category: 'Personal Info', definitionEn: 'Introduce your own name', meaningVi: 'Tên mình là Rosy.', example: "Hello! My name's Rosy.", exampleVi: 'Xin chào! Tên mình là Rosy.' },
  { id: 'c5', phrase: 'How old are you?', ipa: '/haʊ əʊld ɑːr juː/', category: 'Personal Info', definitionEn: 'Ask about someone’s age', meaningVi: 'Bạn bao nhiêu tuổi?', example: 'How old are you, Billy?', exampleVi: 'Billy ơi, em bao nhiêu tuổi?' },
  { id: 'c6', phrase: "I'm seven.", ipa: '/aɪm ˈsev.ən/', category: 'Personal Info', definitionEn: 'State your age politely', meaningVi: 'Mình bảy tuổi.', example: "I'm seven years old.", exampleVi: 'Mình bảy tuổi rồi.' },
  { id: 'c7', phrase: 'see you tomorrow', ipa: '/siː juː təˈmɒr.əʊ/', category: 'Farewell', definitionEn: 'Say goodbye until the next day', meaningVi: 'Hẹn gặp lại vào ngày mai', example: 'Goodbye, see you tomorrow!', exampleVi: 'Tạm biệt, hẹn gặp lại ngày mai!' },
  { id: 'c8', phrase: 'count from one to ten', ipa: '/kaʊnt frɒm wʌn tuː ten/', category: 'Numbers', definitionEn: 'Say numbers 1 through 10 in order', meaningVi: 'Đếm từ một đến mười', example: 'Can you count from one to ten?', exampleVi: 'Bạn có thể đếm từ một đến mười không?' },
  { id: 'c9', phrase: 'bright red', ipa: '/braɪt red/', category: 'Colours', definitionEn: 'A strong, vivid red colour', meaningVi: 'Đỏ tươi', example: 'This apple is bright red.', exampleVi: 'Quả táo này có màu đỏ tươi.' },
  { id: 'c10', phrase: 'blue and bright', ipa: '/bluː ænd braɪt/', category: 'Colours', definitionEn: 'Clear, shiny blue', meaningVi: 'Xanh dương và sáng rực', example: 'The sky is blue and bright.', exampleVi: 'Bầu trời xanh dương và sáng.' },
  { id: 'c11', phrase: 'years old', ipa: '/jɪəz əʊld/', category: 'Numbers', definitionEn: 'Used after a number to give age', meaningVi: 'Tuổi', example: 'I am five years old.', exampleVi: 'Mình năm tuổi.' },
  { id: 'c12', phrase: 'in the sky', ipa: '/ɪn ðə skaɪ/', category: 'Everyday', definitionEn: 'Up above in the air', meaningVi: 'Trên bầu trời', example: 'There are eight birds in the sky.', exampleVi: 'Có tám chú chim trên bầu trời.' },
  { id: 'c13', phrase: 'on the table', ipa: '/ɒn ðə ˈteɪ.bəl/', category: 'Everyday', definitionEn: 'Resting on top of a table', meaningVi: 'Ở trên bàn', example: 'There are two apples on the table.', exampleVi: 'Có hai quả táo ở trên bàn.' },
  { id: 'c14', phrase: 'in the park', ipa: '/ɪn ðə pɑːrk/', category: 'Everyday', definitionEn: 'Inside the park area', meaningVi: 'Ở trong công viên', example: 'Look at the four dogs in the park.', exampleVi: 'Nhìn bốn chú chó trong công viên.' },
  { id: 'c15', phrase: 'thank you for helping', ipa: '/ˈθæŋk juː fɔːr ˈhel.pɪŋ/', category: 'Polite', definitionEn: 'Thank someone for their help', meaningVi: 'Cảm ơn đã giúp đỡ', example: 'Thank you for helping me.', exampleVi: 'Cảm ơn bạn đã giúp mình.' },
  { id: 'c16', phrase: 'nice to meet you', ipa: '/naɪs tuː miːt juː/', category: 'Greeting', definitionEn: 'Polite phrase when meeting a new friend', meaningVi: 'Rất vui được gặp bạn', example: 'Hello, Tim! Nice to meet you.', exampleVi: 'Chào Tim! Rất vui được gặp bạn.' },
  { id: 'c17', phrase: "What's this?", ipa: '/wɒts ðɪs/', category: 'Unit 1 Structure', definitionEn: 'Ask what a nearby singular object is', meaningVi: 'Đây là cái gì?', example: "What's this? It's a pen.", exampleVi: 'Đây là cái gì? Nó là cây bút mực.' },
  { id: 'c18', phrase: "It's a pen.", ipa: '/ɪts ə pen/', category: 'Unit 1 Structure', definitionEn: 'Identify a singular noun starting with a consonant sound', meaningVi: 'Đó là một cây bút mực.', example: "Look! It's a pen.", exampleVi: 'Nhìn kìa! Đó là một cây bút mực.' },
  { id: 'c19', phrase: "It's an eraser.", ipa: '/ɪts æn ɪˈreɪ.zər/', category: 'Unit 1 Structure', definitionEn: 'Use "an" before a vowel sound (a, e, i, o, u)', meaningVi: 'Đó là một cục tẩy.', example: "What's this? It's an eraser.", exampleVi: 'Đây là cái gì? Đó là một cục tẩy.' },
  { id: 'c20', phrase: "a blue folder", ipa: '/ə bluː ˈfəʊl.dər/', category: 'Unit 1 Structure', definitionEn: 'Colour adjective placed before a singular noun', meaningVi: 'Một chiếc bìa kẹp màu xanh dương', example: "It's a blue folder.", exampleVi: 'Đó là một chiếc bìa kẹp màu xanh dương.' },
];

export const TRAIN_SENTENCES: TrainSentence[] = [
  { id: 't1', promptVi: 'Xin chào, tên mình là Tim.', sentence: 'Hello my name is Tim', tokens: ['Hello', 'my', 'name', 'is', 'Tim'] },
  { id: 't2', promptVi: 'Mình khỏe, cảm ơn bạn.', sentence: 'I am fine thank you', tokens: ['I', 'am', 'fine', 'thank', 'you'] },
  { id: 't3', promptVi: 'Bạn bao nhiêu tuổi?', sentence: 'How old are you', tokens: ['How', 'old', 'are', 'you'] },
  { id: 't4', promptVi: 'Mình bảy tuổi.', sentence: 'I am seven years old', tokens: ['I', 'am', 'seven', 'years', 'old'] },
  { id: 't5', promptVi: 'Tên của bạn là gì?', sentence: "What's your name", tokens: ["What's", 'your', 'name'] },
  { id: 't6', promptVi: 'Đây là một cây bút mực.', sentence: "It's a pen", tokens: ["It's", 'a', 'pen'] },
  { id: 't7', promptVi: 'Đây là một cục tẩy.', sentence: "It's an eraser", tokens: ["It's", 'an', 'eraser'] },
  { id: 't8', promptVi: 'Đó là một bìa kẹp màu xanh.', sentence: "It's a blue folder", tokens: ["It's", 'a', 'blue', 'folder'] },
];

export const COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'col-set-1',
    title: 'Set 1 · Greetings & Personal Info',
    questions: [
      { id: 'cs1-1', question: 'Someone asks: "How are you?" What is the best polite answer?', options: ["I'm fine, thank you.", "It's a blue folder.", 'Count from one to ten.', 'Goodbye!'], answer: "I'm fine, thank you.", explanationEn: 'We reply "I\'m fine, thank you." when someone asks how we feel.', explanationVi: 'Khi được hỏi thăm sức khỏe, ta trả lời lịch sự: "I\'m fine, thank you."' },
      { id: 'cs1-2', question: 'Choose the right question to ask a new friend’s name:', options: ["What's your name?", 'How old are you?', "What's this?", 'How are you?'], answer: "What's your name?", explanationEn: '"What\'s your name?" asks for someone’s name.', explanationVi: '"What\'s your name?" dùng để hỏi tên.' },
      { id: 'cs1-3', question: 'Complete the farewell: "Goodbye, ___ tomorrow!"', options: ['see you', 'thank you', 'years old', 'how old'], answer: 'see you', explanationEn: '"See you tomorrow!" is a friendly goodbye.', explanationVi: 'Cụm tự nhiên là "see you tomorrow!" (hẹn gặp lại ngày mai).' },
      { id: 'cs1-4', question: 'Which phrase means "Mình bảy tuổi"?', options: ["I'm seven.", "My name's seven.", "It's seven.", 'Seven you.'], answer: "I'm seven.", explanationEn: 'We use "I\'m + [age]" to tell our age.', explanationVi: 'Nói tuổi dùng cấu trúc "I\'m + số tuổi."' },
      { id: 'cs1-5', question: 'When meeting someone new, you politely say:', options: ['Nice to meet you.', 'On the table.', 'In the sky.', 'Bright red.'], answer: 'Nice to meet you.', explanationEn: '"Nice to meet you." greets a new friend warmly.', explanationVi: 'Cụm "Nice to meet you." dùng khi mới gặp gỡ.' },
      { id: 'cs1-6', question: 'Complete: "Thank you ___ helping me."', options: ['for', 'to', 'on', 'in'], answer: 'for', explanationEn: 'We always say "thank you for + V-ing".', explanationVi: 'Sau "thank you" dùng giới từ "for".' },
      { id: 'cs1-7', question: 'How do you ask about someone’s age?', options: ['How old are you?', "What's your name?", 'Where are you?', 'How are you?'], answer: 'How old are you?', explanationEn: '"How old are you?" asks for age.', explanationVi: '"How old are you?" nghĩa là Bạn bao nhiêu tuổi?' },
      { id: 'cs1-8', question: 'Complete: "My ___ Rosy."', options: ["name's", 'old', 'fine', 'five'], answer: "name's", explanationEn: '"name\'s" is short for "name is".', explanationVi: '"My name\'s Rosy." là dạng rút gọn của "My name is Rosy."' },
    ],
  },
  {
    id: 'col-set-2',
    title: 'Set 2 · Numbers, Colours & Places',
    questions: [
      { id: 'cs2-1', question: 'Complete: "Count ___ one to ten."', options: ['from', 'on', 'for', 'at'], answer: 'from', explanationEn: 'The collocation is "count from [A] to [B]".', explanationVi: 'Cụm đúng là "count from one to ten" (đếm từ 1 đến 10).' },
      { id: 'cs2-2', question: 'Complete: "This apple is ___ red."', options: ['bright', 'old', 'fine', 'seven'], answer: 'bright', explanationEn: '"bright red" describes a vivid red colour.', explanationVi: '"bright red" có nghĩa là màu đỏ tươi.' },
      { id: 'cs2-3', question: 'Complete: "There are eight birds ___."', options: ['in the sky', 'on the sky', 'for the sky', 'at the sky'], answer: 'in the sky', explanationEn: 'Birds fly "in the sky".', explanationVi: 'Cụm giới từ chuẩn là "in the sky" (trên bầu trời).' },
      { id: 'cs2-4', question: 'Complete: "There are two apples ___."', options: ['on the table', 'in the table', 'from the table', 'for the table'], answer: 'on the table', explanationEn: 'Things resting on top use "on the table".', explanationVi: 'Đồ vật đặt trên mặt bàn dùng "on the table".' },
      { id: 'cs2-5', question: 'Complete: "Look at the four dogs ___."', options: ['in the park', 'on the sky', 'years old', 'bright red'], answer: 'in the park', explanationEn: 'Dogs playing inside the park are "in the park".', explanationVi: 'Ở trong công viên là "in the park".' },
      { id: 'cs2-6', question: 'Complete: "I am five ___."', options: ['years old', 'year name', 'fine old', 'blue old'], answer: 'years old', explanationEn: 'For ages above 1, say "[number] years old".', explanationVi: 'Cụm đầy đủ chỉ tuổi là "five years old".' },
      { id: 'cs2-7', question: 'Complete: "The sky is ___."', options: ['blue and bright', 'yellow and pen', 'red and name', 'pink and ten'], answer: 'blue and bright', explanationEn: '"blue and bright" is a natural descriptive pair.', explanationVi: '"blue and bright" nghĩa là xanh dương và sáng sủa.' },
      { id: 'cs2-8', question: 'Which collocation means "hẹn gặp lại vào ngày mai"?', options: ['see you tomorrow', 'thank you', 'how old are you', 'bright red'], answer: 'see you tomorrow', explanationEn: '"see you tomorrow" is used when parting for the day.', explanationVi: '"see you tomorrow" nghĩa là hẹn gặp lại ngày mai.' },
    ],
  },
  {
    id: 'col-set-3',
    title: 'Set 3 · Unit 1 Classroom Expressions',
    questions: [
      { id: 'cs3-1', question: 'Which question asks about a single object in your hand?', options: ["What's this?", 'How old are you?', 'How are you?', "What's your name?"], answer: "What's this?", explanationEn: '"What\'s this?" identifies a nearby singular object.', explanationVi: 'Hỏi một đồ vật ở gần dùng "What\'s this?".' },
      { id: 'cs3-2', question: 'Choose the correct phrase: "It\'s ___ eraser."', options: ['an', 'a', 'two', 'are'], answer: 'an', explanationEn: 'Use "an" before a vowel sound: a, e, i, o, u.', explanationVi: '"eraser" bắt đầu bằng nguyên âm /ɪ/, nên dùng "an".' },
      { id: 'cs3-3', question: 'Choose the correct phrase: "It\'s ___ pen."', options: ['a', 'an', 'is', 'am'], answer: 'a', explanationEn: 'Use "a" before a consonant sound like /p/.', explanationVi: '"pen" bắt đầu bằng phụ âm /p/, nên dùng "a".' },
      { id: 'cs3-4', question: 'Put the words in natural order:', options: ['a blue folder', 'a folder blue', 'blue a folder', 'folder blue a'], answer: 'a blue folder', explanationEn: 'In English, the colour adjective goes BEFORE the noun.', explanationVi: 'Tính từ màu sắc (blue) đứng TRƯỚC danh từ (folder).' },
      { id: 'cs3-5', question: 'Complete: "___ a red apple."', options: ["It's", 'I am', 'You are', 'They'], answer: "It's", explanationEn: 'Singular objects use "It\'s" (= It is).', explanationVi: 'Một đồ vật số ít dùng "It\'s a/an...".' },
      { id: 'cs3-6', question: 'Which sentence is completely correct?', options: ["What's this? It's an eraser.", "What's this? It's a eraser.", "What this? It's an eraser.", "What's this? I'm an eraser."], answer: "What's this? It's an eraser.", explanationEn: '"What\'s this?" + "It\'s an eraser." uses correct contraction and article.', explanationVi: 'Cần dùng đủ "What\'s this?" và mạo từ "an" trước "eraser".' },
      { id: 'cs3-7', question: 'Complete: "She wears a ___ dress."', options: ['pink', 'eight', 'name', 'hello'], answer: 'pink', explanationEn: 'Colour adjective "pink" describes the dress.', explanationVi: '"pink dress" nghĩa là chiếc váy màu hồng.' },
      { id: 'cs3-8', question: 'Which expression shows gratitude?', options: ['Thank you!', 'Goodbye!', 'How old are you?', "What's this?"], answer: 'Thank you!', explanationEn: '"Thank you!" politely expresses gratitude.', explanationVi: '"Thank you!" dùng để nói lời cảm ơn.' },
    ],
  },
  {
    id: 'col-set-4',
    title: 'Set 4 · Mixed Mastery Review',
    questions: [
      { id: 'cs4-1', question: 'Match the reply to "Hello, my name is Tim."', options: ["Hello, Tim! My name's Rosy.", "It's an eraser.", 'I am five pens.', 'On the table.'], answer: "Hello, Tim! My name's Rosy.", explanationEn: 'Reply to a greeting and name by introducing yourself.', explanationVi: 'Đáp lại lời chào giới thiệu tên bằng cách chào và nêu tên mình.' },
      { id: 'cs4-2', question: 'Which phrase means "Màu xanh lá cây"?', options: ['green', 'blue', 'yellow', 'pink'], answer: 'green', explanationEn: '"green" is the colour of fresh leaves and grass.', explanationVi: '"green" nghĩa là màu xanh lá cây.' },
      { id: 'cs4-3', question: 'Complete: "Count from ___ to ten."', options: ['one', 'red', 'name', 'fine'], answer: 'one', explanationEn: 'We start counting from one to ten.', explanationVi: 'Bắt đầu đếm từ số "one" đến "ten".' },
      { id: 'cs4-4', question: 'Choose the right article: "It\'s ___ orange pen."', options: ['an', 'a', 'the two', 'am'], answer: 'an', explanationEn: '"orange" starts with a vowel sound /ɒ/, so we use "an"!', explanationVi: 'Tính từ "orange" bắt đầu bằng nguyên âm o, nên dùng "an orange pen".' },
      { id: 'cs4-5', question: 'Complete: "Goodbye, ___!"', options: ['see you tomorrow', 'my name is', 'how old', 'on the table'], answer: 'see you tomorrow', explanationEn: '"see you tomorrow" naturally follows "Goodbye".', explanationVi: 'Tạm biệt đi kèm câu "see you tomorrow!".' },
      { id: 'cs4-6', question: 'Which phrase correctly describes the sun?', options: ['big and yellow', 'in the table', 'a fine ten', 'thank you red'], answer: 'big and yellow', explanationEn: 'The sun is "big and yellow".', explanationVi: '"big and yellow" nghĩa là to lớn và màu vàng.' },
      { id: 'cs4-7', question: 'Answer "How old are you?" naturally:', options: ["I'm six years old.", "It's six pens.", "My name's six.", 'Yes, I fine.'], answer: "I'm six years old.", explanationEn: 'Use "I\'m [number] years old."', explanationVi: 'Cấu trúc trả lời tuổi chuẩn là "I\'m six years old."' },
      { id: 'cs4-8', question: 'Complete: "There are two apples ___ the table."', options: ['on', 'to', 'of', 'at'], answer: 'on', explanationEn: 'Apples sit ON the surface of a table.', explanationVi: 'Đặt trên bề mặt bàn dùng giới từ "on".' },
    ],
  },
];

/** 4 Grammar Sets × 10 Questions = 40 MCQs covering Starter Unit + Unit 1 (a/an) */
export const GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'gr-set-1',
    title: 'Set 1 · Greetings & Personal Info',
    focus: 'Starter Unit: Hello, Name, Age',
    questions: [
      { id: 'g1-1', question: "What's your name? — ___ Rosy.", options: ["My name's", "I'm fine", "It's a", 'How old'], answer: "My name's", explanationEn: 'Use "My name\'s + [Name]" (= My name is).', explanationVi: 'Hỏi tên "What\'s your name?" trả lời "My name\'s Rosy."' },
      { id: 'g1-2', question: 'How are you? — ___, thank you.', options: ["I'm fine", "I'm seven", "It's red", 'My name Tim'], answer: "I'm fine", explanationEn: 'Answer "How are you?" with "I\'m fine, thank you."', explanationVi: 'Hỏi thăm sức khỏe trả lời "I\'m fine, thank you."' },
      { id: 'g1-3', question: 'How old ___ you?', options: ['are', 'is', 'am', 'be'], answer: 'are', explanationEn: 'The pronoun "you" always pairs with "are".', explanationVi: 'Chủ ngữ "you" luôn đi với động từ to be "are".' },
      { id: 'g1-4', question: "I ___ seven years old.", options: ['am', 'is', 'are', 'an'], answer: 'am', explanationEn: 'The pronoun "I" pairs with "am".', explanationVi: 'Chủ ngữ "I" đi với "am".' },
      { id: 'g1-5', question: 'What ___ your name?', options: ['is', 'am', 'are', 'it'], answer: 'is', explanationEn: '"your name" is singular, so use "is" ("What\'s").', explanationVi: '"your name" là danh từ số ít nên dùng "is".' },
      { id: 'g1-6', question: 'Hello! My name ___ Tim.', options: ['is', 'are', 'am', 'be'], answer: 'is', explanationEn: '"My name" is singular → "is".', explanationVi: 'Chủ ngữ "My name" số ít đi với "is".' },
      { id: 'g1-7', question: '___ old are you? — I’m six.', options: ['How', 'What', 'Who', 'Where'], answer: 'How', explanationEn: 'Age questions always start with "How old".', explanationVi: 'Câu hỏi tuổi bắt đầu bằng "How old".' },
      { id: 'g1-8', question: 'Rosy ___ seven today.', options: ['is', 'am', 'are', 'a'], answer: 'is', explanationEn: '"Rosy" (she) is singular → "is".', explanationVi: 'Tên riêng một người (Rosy) đi với "is".' },
      { id: 'g1-9', question: 'Choose the short form of "I am":', options: ["I'm", "It's", "What's", "Name's"], answer: "I'm", explanationEn: '"I am" contracts to "I\'m".', explanationVi: 'Dạng viết tắt của "I am" là "I\'m".' },
      { id: 'g1-10', question: 'Choose the polite word after "I\'m fine, ___."', options: ['thank you', 'goodbye', 'hello', 'yellow'], answer: 'thank you', explanationEn: 'Always add "thank you" politely.', explanationVi: 'Luôn thêm "thank you" để lịch sự.' },
    ],
  },
  {
    id: 'gr-set-2',
    title: 'Set 2 · Numbers & Colours (It’s...)',
    focus: 'Starter Unit: It’s [number / colour]',
    questions: [
      { id: 'g2-1', question: 'What colour is the sky? — ___ blue.', options: ["It's", "I'm", "You're", "We're"], answer: "It's", explanationEn: 'Use "It\'s + [colour]" for one thing.', explanationVi: 'Nói màu sắc của một vật dùng "It\'s + màu."' },
      { id: 'g2-2', question: 'What number is it? — It’s ___. (8)', options: ['eight', 'seven', 'nine', 'six'], answer: 'eight', explanationEn: '8 is spelled "eight".', explanationVi: 'Số 8 viết là "eight".' },
      { id: 'g2-3', question: 'What number is it? — It’s ___. (7)', options: ['seven', 'six', 'eight', 'five'], answer: 'seven', explanationEn: '7 is spelled "seven".', explanationVi: 'Số 7 viết là "seven".' },
      { id: 'g2-4', question: 'There ___ two apples on the table.', options: ['are', 'is', 'am', 'an'], answer: 'are', explanationEn: 'Plural nouns ("two apples") take "There are".', explanationVi: 'Số nhiều (two apples) dùng "There are".' },
      { id: 'g2-5', question: 'There ___ eight birds in the sky.', options: ['are', 'is', 'am', 'a'], answer: 'are', explanationEn: '"eight birds" is plural → use "are".', explanationVi: 'Tám con chim là số nhiều nên dùng "are".' },
      { id: 'g2-6', question: 'I have got ___ cat. (1)', options: ['one', 'two', 'three', 'four'], answer: 'one', explanationEn: 'Singular "cat" matches number "one".', explanationVi: '"cat" số ít nên đi với số "one".' },
      { id: 'g2-7', question: 'She has three red ___.', options: ['pens', 'pen', 'a pen', 'an pen'], answer: 'pens', explanationEn: 'After number 3, add "-s" for plural nouns.', explanationVi: 'Sau số đếm lớn hơn 1 (three), danh từ thêm "s" (pens).' },
      { id: 'g2-8', question: 'The leaves are ___.', options: ['green', 'a green', 'nine', 'hello'], answer: 'green', explanationEn: 'Colour adjective describes the plural noun "leaves".', explanationVi: 'Lá cây có màu xanh lá (green).' },
      { id: 'g2-9', question: 'The sun is big and ___.', options: ['yellow', 'blue', 'pink', 'ten'], answer: 'yellow', explanationEn: 'The sun is bright yellow.', explanationVi: 'Mặt trời màu vàng (yellow).' },
      { id: 'g2-10', question: 'I can see ___ stars. (9)', options: ['nine', 'five', 'ten', 'four'], answer: 'nine', explanationEn: '9 is spelled "nine".', explanationVi: 'Số 9 viết là "nine".' },
    ],
  },
  {
    id: 'gr-set-3',
    title: 'Set 3 · Unit 1: What’s this? (a / an)',
    focus: 'Unit 1: Singular Classroom Objects',
    questions: [
      { id: 'g3-1', question: "What's this? — It's ___ pen.", options: ['a', 'an', 'are', 'am'], answer: 'a', explanationEn: '"pen" begins with consonant /p/ → use "a".', explanationVi: '"pen" bắt đầu bằng phụ âm p → dùng "a".' },
      { id: 'g3-2', question: "What's this? — It's ___ eraser.", options: ['an', 'a', 'is', 'two'], answer: 'an', explanationEn: '"eraser" begins with vowel /ɪ/ (letter e) → use "an".', explanationVi: '"eraser" bắt đầu bằng nguyên âm e → dùng "an".' },
      { id: 'g3-3', question: "What's this? — It's ___ apple.", options: ['an', 'a', 'are', 'three'], answer: 'an', explanationEn: 'Use "an" before vowels: a, e, i, o, u.', explanationVi: '"apple" bắt đầu bằng nguyên âm a → dùng "an".' },
      { id: 'g3-4', question: "What's this? — It's ___ blue folder.", options: ['a', 'an', 'am', 'are'], answer: 'a', explanationEn: 'Look at the word right after the article: "blue" starts with consonant /b/ → "a".', explanationVi: 'Chữ đứng ngay sau mạo từ là "blue" (phụ âm b) → dùng "a".' },
      { id: 'g3-5', question: "What's this? — It's ___ orange book.", options: ['an', 'a', 'are', 'is'], answer: 'an', explanationEn: '"orange" starts with vowel letter "o" → use "an".', explanationVi: '"orange" bắt đầu bằng nguyên âm o → dùng "an".' },
      { id: 'g3-6', question: "___ this? — It's a ruler.", options: ["What's", "Who's", "I'm", "You're"], answer: "What's", explanationEn: 'Ask about an object with "What\'s this?"', explanationVi: 'Hỏi đồ vật gì dùng "What\'s this?".' },
      { id: 'g3-7', question: "What's this? — ___ a yellow pencil.", options: ["It's", "I'm", "He's", "They're"], answer: "It's", explanationEn: 'Answer "What\'s this?" with "It\'s a/an..."', explanationVi: 'Trả lời cho "What\'s this?" luôn dùng "It\'s..."' },
      { id: 'g3-8', question: 'Which word needs "an" in front of it?', options: ['eraser', 'pen', 'book', 'folder'], answer: 'eraser', explanationEn: 'Only "eraser" starts with a vowel (a, e, i, o, u).', explanationVi: 'Chỉ có "eraser" bắt đầu bằng nguyên âm (e).' },
      { id: 'g3-9', question: 'Which word needs "a" in front of it?', options: ['bag', 'apple', 'orange', 'egg'], answer: 'bag', explanationEn: '"bag" starts with consonant "b".', explanationVi: '"bag" bắt đầu bằng phụ âm b nên dùng "a".' },
      { id: 'g3-10', question: 'Choose the correct order:', options: ["It's a green book.", "It's a book green.", "It's green a book.", "It's an green book."], answer: "It's a green book.", explanationEn: 'Structure: It\'s + a/an + colour + singular noun.', explanationVi: 'Công thức chuẩn: It\'s + a/an + tính từ màu + danh từ.' },
    ],
  },
  {
    id: 'gr-set-4',
    title: 'Set 4 · Grand Grammar Challenge',
    focus: 'Mixed Starter Unit + Unit 1 Review',
    questions: [
      { id: 'g4-1', question: "___ your name? — My name's Billy.", options: ["What's", "How's", "It's", 'Are'], answer: "What's", explanationEn: '"What\'s" = "What is" for asking a name.', explanationVi: 'Hỏi tên dùng "What\'s your name?".' },
      { id: 'g4-2', question: "What's this? — It's ___ umbrella.", options: ['an', 'a', 'is', 'am'], answer: 'an', explanationEn: '"umbrella" starts with vowel "u" → "an".', explanationVi: '"umbrella" bắt đầu bằng nguyên âm u → dùng "an".' },
      { id: 'g4-3', question: 'Count: one, two, ___, four, five.', options: ['three', 'six', 'seven', 'ten'], answer: 'three', explanationEn: 'The missing number between 2 and 4 is "three".', explanationVi: 'Số ở giữa 2 và 4 là "three".' },
      { id: 'g4-4', question: 'She has got ___ books. (6)', options: ['six', 'seven', 'nine', 'ten'], answer: 'six', explanationEn: '6 is spelled "six".', explanationVi: 'Số 6 viết là "six".' },
      { id: 'g4-5', question: 'How are you? — ___', options: ["I'm fine, thank you.", "It's a pen.", "My name's Rosy.", 'I am pink.'], answer: "I'm fine, thank you.", explanationEn: 'Standard polite reply to "How are you?".', explanationVi: 'Đáp án đúng là "I\'m fine, thank you."' },
      { id: 'g4-6', question: "What's this? — It's ___ pink ruler.", options: ['a', 'an', 'are', 'am'], answer: 'a', explanationEn: '"pink" starts with consonant /p/ → "a".', explanationVi: '"pink" bắt đầu bằng phụ âm p → dùng "a".' },
      { id: 'g4-7', question: 'Find the mistake: "It’s a eraser."', options: ['Should be "an eraser"', 'Should be "a erasers"', 'Should be "am eraser"', 'No mistake'], answer: 'Should be "an eraser"', explanationEn: '"eraser" begins with vowel "e", so use "an".', explanationVi: 'Phải sửa "a eraser" thành "an eraser".' },
      { id: 'g4-8', question: 'How old are you? — ___ ten.', options: ["I'm", "It's", 'He', 'Are'], answer: "I'm", explanationEn: 'Always answer age with "I\'m + [number]".', explanationVi: 'Trả lời tuổi dùng "I\'m ten."' },
      { id: 'g4-9', question: 'There are four ___ in the park.', options: ['dogs', 'dog', 'a dog', 'an dog'], answer: 'dogs', explanationEn: 'Plural number "four" takes plural noun "dogs".', explanationVi: 'Có số 4 (số nhiều) nên dùng "dogs".' },
      { id: 'g4-10', question: 'Complete: "Goodbye, ___ you tomorrow!"', options: ['see', 'fine', 'name', 'red'], answer: 'see', explanationEn: 'The parting phrase is "see you tomorrow!".', explanationVi: 'Cụm từ đúng là "see you tomorrow!".' },
    ],
  },
];
