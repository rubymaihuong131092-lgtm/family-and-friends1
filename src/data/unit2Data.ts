import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT2_SHEETS = {
  toys1: '/src/assets/images/u2_grid_toys1_1798106999076.jpg',
  vehicles: '/src/assets/images/u2_grid_vehicles_1798106997373.jpg',
  play: '/src/assets/images/u2_grid_play_1798107001294.jpg',
  desc: '/src/assets/images/u2_grid_desc_1798107000764.jpg',
} as const;

export const UNIT2_GRAMMAR_BANNER = '/src/assets/images/u2_grammar_banner_1798107002612.jpg';

export const UNIT2_SINGLE_PHOTOS: Record<string, string> = {
  small: '/src/assets/images/u2_small_compare_1798107434280.jpg',
};

export type Unit2SheetKey = keyof typeof UNIT2_SHEETS;

export const UNIT2_PHOTO_MAP: Record<string, { sheet: Unit2SheetKey; quad: SheetQuadrant }> = {
  doll: { sheet: 'toys1', quad: 'tl' },
  ball: { sheet: 'toys1', quad: 'tr' },
  teddy: { sheet: 'toys1', quad: 'bl' },
  puzzle: { sheet: 'toys1', quad: 'br' },
  car: { sheet: 'vehicles', quad: 'tl' },
  kite: { sheet: 'vehicles', quad: 'tr' },
  bike: { sheet: 'vehicles', quad: 'bl' },
  train: { sheet: 'vehicles', quad: 'br' },
  game: { sheet: 'play', quad: 'tl' },
  scooter: { sheet: 'play', quad: 'tr' },
  toy: { sheet: 'play', quad: 'bl' },
  favourite: { sheet: 'play', quad: 'br' },
  big: { sheet: 'desc', quad: 'tl' },
  box: { sheet: 'desc', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 2 sheet */
export const UNIT2_VOCAB: VocabEntry[] = [
  { id: 201, word: 'doll', ipa: '/dɒl/', pos: 'n.', definitionEn: 'A toy that looks like a small person', meaningVi: 'Búp bê', example: 'Rosy has got a pretty doll.', exampleVi: 'Rosy có một con búp bê xinh xắn.', visualType: 'noun', visualValue: 'doll' },
  { id: 202, word: 'ball', ipa: '/bɔːl/', pos: 'n.', definitionEn: 'A round object used in games and sports', meaningVi: 'Quả bóng', example: 'Kick the ball into the net.', exampleVi: 'Đá quả bóng vào lưới nào.', visualType: 'noun', visualValue: 'ball' },
  { id: 203, word: 'teddy', ipa: '/ˈted.i/', pos: 'n.', definitionEn: 'A soft toy bear for children', meaningVi: 'Gấu bông', example: 'Tiny Ted is my favourite teddy.', exampleVi: 'Tiny Ted là chú gấu bông yêu thích của mình.', visualType: 'noun', visualValue: 'teddy' },
  { id: 204, word: 'puzzle', ipa: '/ˈpʌz.əl/', pos: 'n.', definitionEn: 'A game with pieces designed to test skill', meaningVi: 'Trò chơi xếp hình', example: "Let's solve this fun puzzle.", exampleVi: 'Cùng giải trò xếp hình vui nhộn này nhé.', visualType: 'noun', visualValue: 'puzzle' },
  { id: 205, word: 'car', ipa: '/kɑːr/', pos: 'n.', definitionEn: 'A toy vehicle with four wheels', meaningVi: 'Ô tô đồ chơi', example: 'Tim is playing with his red toy car.', exampleVi: 'Tim đang chơi với chiếc ô tô đồ chơi màu đỏ.', visualType: 'noun', visualValue: 'car' },
  { id: 206, word: 'kite', ipa: '/kaɪt/', pos: 'n.', definitionEn: 'A light frame covered in paper/cloth flown in wind', meaningVi: 'Con diều', example: 'The kite flies high in the sky.', exampleVi: 'Con diều bay cao trên bầu trời.', visualType: 'noun', visualValue: 'kite' },
  { id: 207, word: 'bike', ipa: '/baɪk/', pos: 'n.', definitionEn: 'A bicycle', meaningVi: 'Xe đạp', example: 'Ride your bike in the park.', exampleVi: 'Đạp xe đạp của bạn trong công viên.', visualType: 'noun', visualValue: 'bike' },
  { id: 208, word: 'train', ipa: '/treɪn/', pos: 'n.', definitionEn: 'A toy consisting of connected railway cars', meaningVi: 'Tàu hỏa đồ chơi', example: 'The toy train goes fast.', exampleVi: 'Đoàn tàu đồ chơi chạy thật nhanh.', visualType: 'noun', visualValue: 'train' },
  { id: 209, word: 'game', ipa: '/ɡeɪm/', pos: 'n.', definitionEn: 'An activity played for amusement or fun', meaningVi: 'Trò chơi', example: 'Is this your new board game?', exampleVi: 'Đây có phải trò chơi cờ bàn mới của bạn không?', visualType: 'noun', visualValue: 'game' },
  { id: 210, word: 'scooter', ipa: '/ˈskuː.tər/', pos: 'n.', definitionEn: 'A vehicle with two small wheels and a handlebar', meaningVi: 'Xe trượt scooter', example: 'She rides her green scooter.', exampleVi: 'Cô bé trượt chiếc xe scooter màu xanh lá.', visualType: 'noun', visualValue: 'scooter' },
  { id: 211, word: 'toy', ipa: '/tɔɪ/', pos: 'n.', definitionEn: 'An object for a child to play with', meaningVi: 'Đồ chơi', example: 'Put your toys in the toy box.', exampleVi: 'Cất đồ chơi của bạn vào hộp đồ chơi nhé.', visualType: 'noun', visualValue: 'toy' },
  { id: 212, word: 'favourite', ipa: '/ˈfeɪ.vər.ɪt/', pos: 'adj.', definitionEn: 'Best-liked or preferred above all others', meaningVi: 'Được yêu thích nhất', example: 'My favourite toy is a teddy bear.', exampleVi: 'Đồ chơi yêu thích nhất của mình là gấu bông.', visualType: 'noun', visualValue: 'favourite' },
  { id: 213, word: 'big', ipa: '/bɪɡ/', pos: 'adj.', definitionEn: 'Large in size or degree', meaningVi: 'To, lớn', example: 'The elephant is very big.', exampleVi: 'Con voi thì rất to lớn.', visualType: 'noun', visualValue: 'big' },
  { id: 214, word: 'small', ipa: '/smɔːl/', pos: 'adj.', definitionEn: 'Little in size', meaningVi: 'Nhỏ, bé', example: 'The little cat is small.', exampleVi: 'Chú mèo con thì nhỏ bé.', visualType: 'noun', visualValue: 'small' },
  { id: 215, word: 'box', ipa: '/bɒks/', pos: 'n.', definitionEn: 'A container with flat sides and a lid', meaningVi: 'Cái hộp', example: 'The puzzle is inside the box.', exampleVi: 'Bộ xếp hình ở bên trong cái hộp.', visualType: 'noun', visualValue: 'box' },
];

export const UNIT2_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u2c1', phrase: 'Is this your teddy?', ipa: '/ɪz ðɪs jɔːr ˈted.i/', category: 'Question', definitionEn: 'Ask if a nearby toy belongs to your friend', meaningVi: 'Đây có phải gấu bông của bạn không?', example: 'Is this your teddy? Yes, it is.', exampleVi: 'Đây có phải gấu bông của bạn không? Đúng rồi.' },
  { id: 'u2c2', phrase: 'Yes, it is.', ipa: '/jes ɪt ɪz/', category: 'Short Answer', definitionEn: 'Confirm that an object belongs to you', meaningVi: 'Đúng rồi, phải.', example: 'Is this your teddy? Yes, it is.', exampleVi: 'Đây có phải gấu bông của bạn không? Đúng rồi.' },
  { id: 'u2c3', phrase: "No, it isn't.", ipa: '/nəʊ ɪt ˈɪz.ənt/', category: 'Short Answer', definitionEn: 'Say politely that an object is not yours', meaningVi: 'Không, không phải.', example: "Is this your kite? No, it isn't.", exampleVi: 'Đây có phải con diều của bạn không? Không phải.' },
  { id: 'u2c4', phrase: 'This is my ball.', ipa: '/ðɪs ɪz maɪ bɔːl/', category: 'Possessive (my)', definitionEn: 'Show something belongs to me', meaningVi: 'Đây là quả bóng của mình.', example: 'This is your doll and this is my ball.', exampleVi: 'Đây là búp bê của bạn và đây là bóng của mình.' },
  { id: 'u2c5', phrase: 'This is your doll.', ipa: '/ðɪs ɪz jɔːr dɒl/', category: 'Possessive (your)', definitionEn: 'Show something belongs to the listener', meaningVi: 'Đây là con búp bê của bạn.', example: 'This is your doll and this is my ball.', exampleVi: 'Đây là búp bê của bạn và đây là bóng của mình.' },
  { id: 'u2c6', phrase: 'my favourite toy', ipa: '/maɪ ˈfeɪ.vər.ɪt tɔɪ/', category: 'Phrase', definitionEn: 'The toy you like best of all', meaningVi: 'Đồ chơi yêu thích nhất của mình', example: 'My favourite toy is a teddy bear.', exampleVi: 'Đồ chơi yêu thích nhất của mình là gấu bông.' },
  { id: 'u2c7', phrase: 'toy box', ipa: '/tɔɪ bɒks/', category: 'Compound Noun', definitionEn: 'A box used to store children’s toys', meaningVi: 'Hộp đựng đồ chơi', example: 'Put your toys in the toy box.', exampleVi: 'Cất đồ chơi vào hộp đồ chơi nhé.' },
  { id: 'u2c8', phrase: 'board game', ipa: '/bɔːd ɡeɪm/', category: 'Compound Noun', definitionEn: 'A game played with pieces on a flat board', meaningVi: 'Trò chơi cờ bàn', example: 'Is this your new board game?', exampleVi: 'Đây có phải trò chơi cờ bàn mới của bạn không?' },
  { id: 'u2c9', phrase: 'red toy car', ipa: '/red tɔɪ kɑːr/', category: 'Adj + Noun', definitionEn: 'A toy car that is red in colour', meaningVi: 'Ô tô đồ chơi màu đỏ', example: 'Tim is playing with his red toy car.', exampleVi: 'Tim đang chơi với chiếc ô tô đồ chơi màu đỏ.' },
  { id: 'u2c10', phrase: 'kick the ball', ipa: '/kɪk ðə bɔːl/', category: 'Action', definitionEn: 'Hit a ball with your foot', meaningVi: 'Đá quả bóng', example: 'Kick the ball into the net.', exampleVi: 'Đá quả bóng vào lưới.' },
  { id: 'u2c11', phrase: 'ride your bike', ipa: '/raɪd jɔːr baɪk/', category: 'Action', definitionEn: 'Travel on a bicycle using pedals', meaningVi: 'Đạp xe đạp của bạn', example: 'Ride your bike in the park.', exampleVi: 'Đạp xe đạp của bạn trong công viên.' },
  { id: 'u2c12', phrase: 'fly a kite', ipa: '/flaɪ ə kaɪt/', category: 'Action', definitionEn: 'Make a kite rise high in the wind', meaningVi: 'Thả diều', example: 'The kite flies high in the sky.', exampleVi: 'Con diều bay cao trên bầu trời.' },
  { id: 'u2c13', phrase: 'solve a puzzle', ipa: '/sɒlv ə ˈpʌz.əl/', category: 'Action', definitionEn: 'Fit all pieces together to finish a puzzle', meaningVi: 'Giải trò chơi xếp hình', example: "Let's solve this fun puzzle.", exampleVi: 'Cùng giải trò xếp hình vui nhộn này nhé.' },
  { id: 'u2c14', phrase: 'play with toys', ipa: '/pleɪ wɪð tɔɪz/', category: 'Action', definitionEn: 'Have fun using your toys', meaningVi: 'Chơi với đồ chơi', example: 'I play with my toys after school.', exampleVi: 'Mình chơi đồ chơi sau giờ học.' },
  { id: 'u2c15', phrase: 'green scooter', ipa: '/ɡriːn ˈskuː.tər/', category: 'Adj + Noun', definitionEn: 'A scooter painted green', meaningVi: 'Xe trượt màu xanh lá', example: 'She rides her green scooter.', exampleVi: 'Cô bé trượt xe scooter màu xanh lá.' },
  { id: 'u2c16', phrase: 'pretty doll', ipa: '/ˈprɪt.i dɒl/', category: 'Adj + Noun', definitionEn: 'A lovely, nice-looking doll', meaningVi: 'Con búp bê xinh xắn', example: 'Rosy has got a pretty doll.', exampleVi: 'Rosy có một con búp bê xinh xắn.' },
  { id: 'u2c17', phrase: 'go fast', ipa: '/ɡəʊ fɑːst/', category: 'Motion', definitionEn: 'Move at high speed', meaningVi: 'Chạy nhanh', example: 'The toy train goes fast.', exampleVi: 'Đoàn tàu đồ chơi chạy thật nhanh.' },
  { id: 'u2c18', phrase: 'inside the box', ipa: '/ɪnˈsaɪd ðə bɒks/', category: 'Preposition', definitionEn: 'Located within the container', meaningVi: 'Ở bên trong cái hộp', example: 'The puzzle is inside the box.', exampleVi: 'Bộ xếp hình ở bên trong cái hộp.' },
  { id: 'u2c19', phrase: 'big and small', ipa: '/bɪɡ ænd smɔːl/', category: 'Opposites', definitionEn: 'Pair of opposite size adjectives', meaningVi: 'To và nhỏ', example: 'The elephant is big and the cat is small.', exampleVi: 'Con voi thì to và con mèo thì nhỏ.' },
  { id: 'u2c20', phrase: 'in the park', ipa: '/ɪn ðə pɑːk/', category: 'Preposition', definitionEn: 'Outdoors in a public grassy garden', meaningVi: 'Ở trong công viên', example: 'Ride your bike in the park.', exampleVi: 'Đạp xe đạp của bạn trong công viên.' },
];

export const UNIT2_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u2t1', promptVi: 'Đây có phải gấu bông của bạn không?', sentence: 'Is this your teddy', tokens: ['Is', 'this', 'your', 'teddy'] },
  { id: 'u2t2', promptVi: 'Đây là quả bóng của mình.', sentence: 'This is my ball', tokens: ['This', 'is', 'my', 'ball'] },
  { id: 'u2t3', promptVi: 'Đây là con búp bê của bạn.', sentence: 'This is your doll', tokens: ['This', 'is', 'your', 'doll'] },
  { id: 'u2t4', promptVi: 'Đúng rồi, phải.', sentence: 'Yes it is', tokens: ['Yes', 'it', 'is'] },
  { id: 'u2t5', promptVi: 'Không, không phải.', sentence: "No it isn't", tokens: ['No', 'it', "isn't"] },
  { id: 'u2t6', promptVi: 'Đoàn tàu đồ chơi chạy nhanh.', sentence: 'The toy train goes fast', tokens: ['The', 'toy', 'train', 'goes', 'fast'] },
  { id: 'u2t7', promptVi: 'Đạp xe đạp trong công viên.', sentence: 'Ride your bike', tokens: ['Ride', 'your', 'bike'] },
  { id: 'u2t8', promptVi: 'Con voi thì rất to.', sentence: 'The elephant is very big', tokens: ['The', 'elephant', 'is', 'very', 'big'] },
];

export const UNIT2_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u2-col-1',
    title: 'Set 1 · My / Your & Ownership',
    questions: [
      { id: 'u2c1-1', question: 'Ask your friend about their teddy bear:', options: ['Is this your teddy?', 'Is this my box?', 'Kick the ball!', 'Go fast!'], answer: 'Is this your teddy?', explanationEn: 'Use "Is this your [toy]?" to ask about ownership.', explanationVi: 'Dùng "Is this your teddy?" để hỏi đây có phải gấu bông của bạn không.' },
      { id: 'u2c1-2', question: 'How do you reply YES to "Is this your teddy?"', options: ['Yes, it is.', "No, it isn't.", 'This is my car.', "I'm fine."], answer: 'Yes, it is.', explanationEn: 'Positive short answer: "Yes, it is."', explanationVi: 'Trả lời đồng ý ngắn gọn: "Yes, it is."' },
      { id: 'u2c1-3', question: 'How do you reply NO to "Is this your kite?"', options: ["No, it isn't.", 'Yes, it is.', 'Thank you.', 'Goodbye!'], answer: "No, it isn't.", explanationEn: 'Negative short answer: "No, it isn\'t."', explanationVi: 'Trả lời phủ định ngắn gọn: "No, it isn\'t."' },
      { id: 'u2c1-4', question: 'Complete: "This is your doll and this is ___ ball."', options: ['my', 'no', 'big', 'yes'], answer: 'my', explanationEn: 'Compare "your doll" with "my ball".', explanationVi: 'Dùng "my" (của mình) đối chiếu với "your" (của bạn).' },
      { id: 'u2c1-5', question: 'Complete: "My ___ toy is a teddy bear."', options: ['favourite', 'kick', 'inside', 'park'], answer: 'favourite', explanationEn: '"My favourite toy" means the toy you love most.', explanationVi: '"My favourite toy" là đồ chơi yêu thích nhất của mình.' },
    ],
  },
  {
    id: 'u2-col-2',
    title: 'Set 2 · Playing with Toys',
    questions: [
      { id: 'u2c2-1', question: 'Complete: "___ the ball into the net."', options: ['Kick', 'Ride', 'Solve', 'Fly'], answer: 'Kick', explanationEn: 'You kick a ball with your foot.', explanationVi: '"Kick the ball" nghĩa là đá quả bóng.' },
      { id: 'u2c2-2', question: 'Complete: "___ your bike in the park."', options: ['Ride', 'Kick', 'Solve', 'Put'], answer: 'Ride', explanationEn: 'Use "ride" with bike and scooter.', explanationVi: 'Dùng động từ "ride" với bike (xe đạp) và scooter.' },
      { id: 'u2c2-3', question: 'Complete: "Let’s ___ this fun puzzle."', options: ['solve', 'kick', 'ride', 'go'], answer: 'solve', explanationEn: 'We "solve a puzzle" by putting pieces together.', explanationVi: '"Solve a puzzle" nghĩa là giải trò xếp hình.' },
      { id: 'u2c2-4', question: 'Complete: "The kite ___ high in the sky."', options: ['flies', 'kicks', 'rides', 'sits'], answer: 'flies', explanationEn: 'A kite flies in the sky.', explanationVi: 'Con diều bay (flies) trên bầu trời.' },
      { id: 'u2c2-5', question: 'Complete: "Put your toys in the ___ box."', options: ['toy', 'big', 'park', 'fast'], answer: 'toy', explanationEn: 'A "toy box" stores toys neatly.', explanationVi: '"Toy box" là hộp đựng đồ chơi.' },
    ],
  },
  {
    id: 'u2-col-3',
    title: 'Set 3 · Describing Toys',
    questions: [
      { id: 'u2c3-1', question: 'Which adjective is the opposite of "big"?', options: ['small', 'pretty', 'favourite', 'fast'], answer: 'small', explanationEn: '"big" and "small" are opposites.', explanationVi: 'Trái nghĩa với "big" (to) là "small" (nhỏ).' },
      { id: 'u2c3-2', question: 'Complete: "The toy train goes ___ ."', options: ['fast', 'box', 'doll', 'puzzle'], answer: 'fast', explanationEn: '"go fast" means move quickly.', explanationVi: '"go fast" nghĩa là chạy nhanh.' },
      { id: 'u2c3-3', question: 'Complete: "The puzzle is ___ the box."', options: ['inside', 'ride', 'kick', 'favourite'], answer: 'inside', explanationEn: '"inside the box" means in the box.', explanationVi: '"inside the box" nghĩa là ở bên trong cái hộp.' },
      { id: 'u2c3-4', question: 'Pick the natural phrase:', options: ['red toy car', 'car toy red', 'toy red car', 'red car a'], answer: 'red toy car', explanationEn: 'Order: colour + toy + noun ("red toy car").', explanationVi: 'Trật tự tự nhiên: "red toy car" (ô tô đồ chơi màu đỏ).' },
      { id: 'u2c3-5', question: 'Rosy has got a ___ doll.', options: ['pretty', 'ride', 'kick', 'inside'], answer: 'pretty', explanationEn: '"pretty doll" means a lovely doll.', explanationVi: '"pretty doll" là con búp bê xinh xắn.' },
    ],
  },
  {
    id: 'u2-col-4',
    title: 'Set 4 · Compound Phrases',
    questions: [
      { id: 'u2c4-1', question: 'A game played on a flat board with dice is a:', options: ['board game', 'toy train', 'kite', 'scooter'], answer: 'board game', explanationEn: '"board game" = trò chơi cờ bàn.', explanationVi: '"board game" là trò chơi cờ bàn.' },
      { id: 'u2c4-2', question: 'She rides her ___ scooter.', options: ['green', 'solve', 'kick', 'yes'], answer: 'green', explanationEn: 'Colour goes before "scooter": "green scooter".', explanationVi: 'Màu sắc đứng trước danh từ: "green scooter".' },
      { id: 'u2c4-3', question: 'Where do children often ride their bikes?', options: ['in the park', 'inside the box', 'on the doll', 'with the puzzle'], answer: 'in the park', explanationEn: 'Children ride bikes safely in the park.', explanationVi: 'Trẻ thường đạp xe trong công viên (in the park).' },
      { id: 'u2c4-4', question: 'What does "big and small" mean?', options: ['To và nhỏ', 'Đẹp và nhanh', 'Đỏ và xanh', 'Mình và bạn'], answer: 'To và nhỏ', explanationEn: '"big" = large, "small" = little.', explanationVi: '"big and small" nghĩa là to và nhỏ.' },
      { id: 'u2c4-5', question: 'Tiny Ted is my favourite ___ .', options: ['teddy', 'box', 'park', 'kick'], answer: 'teddy', explanationEn: '"Tiny Ted" is a teddy bear.', explanationVi: 'Tiny Ted là chú gấu bông (teddy) yêu thích.' },
    ],
  },
];

export const UNIT2_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u2-gr-1',
    title: 'Set 1 · My vs Your (10 Qs)',
    focus: 'This is my / your + [noun]',
    questions: [
      { id: 'u2g1-1', question: 'This is your doll and this is ___ ball.', options: ['my', 'you', 'is', 'an'], answer: 'my', explanationEn: 'Use "my" for something belonging to me.', explanationVi: 'Dùng "my" (của mình) khi chỉ vật của bản thân.' },
      { id: 'u2g1-2', question: 'Is this ___ teddy? (của bạn)', options: ['your', 'my', 'it', 'a'], answer: 'your', explanationEn: '"your" means belonging to you.', explanationVi: '"your" nghĩa là của bạn.' },
      { id: 'u2g1-3', question: 'This ___ my favourite car.', options: ['is', 'are', 'am', 'be'], answer: 'is', explanationEn: 'Use "is" with singular "This".', explanationVi: 'Với chủ ngữ số ít "This", luôn dùng "is".' },
      { id: 'u2g1-4', question: '___ is my red bike.', options: ['This', 'Are', 'Am', 'Your'], answer: 'This', explanationEn: 'Statement formula: This + is + my/your + noun.', explanationVi: 'Cấu trúc chuẩn: This + is + my/your + danh từ.' },
      { id: 'u2g1-5', question: 'This is my ___ . (gấu bông)', options: ['teddy', 'doll', 'kite', 'box'], answer: 'teddy', explanationEn: '"teddy" means soft toy bear.', explanationVi: 'Gấu bông trong tiếng Anh là "teddy".' },
      { id: 'u2g1-6', question: 'This is your ___ . (con diều)', options: ['kite', 'train', 'car', 'ball'], answer: 'kite', explanationEn: '"kite" means con diều.', explanationVi: 'Con diều trong tiếng Anh là "kite".' },
      { id: 'u2g1-7', question: 'Pick the correct sentence:', options: ['This is my scooter.', 'This are my scooter.', 'My is this scooter.', 'This my is scooter.'], answer: 'This is my scooter.', explanationEn: 'Correct order: This + is + my + noun.', explanationVi: 'Trật tự đúng: This + is + my + scooter.' },
      { id: 'u2g1-8', question: 'Translate: "Đây là ô tô đồ chơi của mình."', options: ['This is my toy car.', 'This is your toy car.', 'Is this my toy car?', 'It is a doll.'], answer: 'This is my toy car.', explanationEn: '"của mình" = "my".', explanationVi: '"của mình" là "my": This is my toy car.' },
      { id: 'u2g1-9', question: 'Translate: "Đây là búp bê của bạn."', options: ['This is your doll.', 'This is my doll.', 'Is this your doll?', 'No, it isn’t.'], answer: 'This is your doll.', explanationEn: '"của bạn" = "your".', explanationVi: '"của bạn" là "your": This is your doll.' },
      { id: 'u2g1-10', question: 'This is my ___ box.', options: ['toy', 'kick', 'ride', 'yes'], answer: 'toy', explanationEn: '"toy box" = hộp đựng đồ chơi.', explanationVi: 'Cụm từ đúng: "toy box" (hộp đồ chơi).' },
    ],
  },
  {
    id: 'u2-gr-2',
    title: 'Set 2 · Is this your...? (10 Qs)',
    focus: 'Yes / No Question Order',
    questions: [
      { id: 'u2g2-1', question: '___ this your teddy?', options: ['Is', 'Are', 'Am', 'What'], answer: 'Is', explanationEn: 'Question formula: Is + this + your + [noun]?', explanationVi: 'Cấu trúc câu hỏi Yes/No: Is + this + your + danh từ?' },
      { id: 'u2g2-2', question: 'Is ___ your puzzle?', options: ['this', 'are', 'is', 'my'], answer: 'this', explanationEn: 'Put "this" right after "Is".', explanationVi: 'Đứng ngay sau "Is" là "this".' },
      { id: 'u2g2-3', question: 'Is this ___ train?', options: ['your', 'is', 'no', 'yes'], answer: 'your', explanationEn: 'Ask with "Is this your + noun?".', explanationVi: 'Hỏi chủ sở hữu của người đối diện: dùng "your".' },
      { id: 'u2g2-4', question: 'Pick the correct question:', options: ['Is this your bike?', 'This is your bike?', 'Are this your bike?', 'Is your bike this?'], answer: 'Is this your bike?', explanationEn: 'Swap "Is" before "this" to ask a question.', explanationVi: 'Đảo "Is" lên trước "this" để tạo câu hỏi.' },
      { id: 'u2g2-5', question: 'Is this your new board ___ ?', options: ['game', 'elephant', 'park', 'fast'], answer: 'game', explanationEn: '"board game" = trò chơi cờ bàn.', explanationVi: 'Cụm từ đúng là "board game".' },
      { id: 'u2g2-6', question: 'Complete: "___ this your small car?"', options: ['Is', 'It', 'My', 'Yes'], answer: 'Is', explanationEn: 'Start Yes/No questions with "Is".', explanationVi: 'Bắt đầu câu hỏi Yes/No với "Is".' },
      { id: 'u2g2-7', question: 'Translate: "Đây có phải hộp đồ chơi của bạn không?"', options: ['Is this your toy box?', 'This is your toy box.', 'What is this?', 'Is this my doll?'], answer: 'Is this your toy box?', explanationEn: 'Correct: "Is this your toy box?"', explanationVi: 'Đáp án chuẩn: "Is this your toy box?"' },
      { id: 'u2g2-8', question: 'Is this your ___ doll?', options: ['pretty', 'kick', 'no', 'box'], answer: 'pretty', explanationEn: 'Adjective "pretty" describes the doll.', explanationVi: 'Tính từ "pretty" đứng trước danh từ "doll".' },
      { id: 'u2g2-9', question: 'Complete the punctuation: "Is this your scooter___"', options: ['?', '.', ',', '!'], answer: '?', explanationEn: 'A question always ends with a question mark (?).', explanationVi: 'Câu hỏi luôn kết thúc bằng dấu chấm hỏi (?).' },
      { id: 'u2g2-10', question: 'Which word is a singular toy noun for "Is this your ___?"', options: ['ball', 'balls', 'big', 'fast'], answer: 'ball', explanationEn: 'Use a SINGULAR noun with "Is this".', explanationVi: 'Sau "Is this your" luôn là danh từ SỐ ÍT.' },
    ],
  },
  {
    id: 'u2-gr-3',
    title: 'Set 3 · Yes, it is / No, it isn’t (10 Qs)',
    focus: 'Short Answers',
    questions: [
      { id: 'u2g3-1', question: 'Is this your teddy? — Yes, ___ is.', options: ['it', 'this', 'my', 'not'], answer: 'it', explanationEn: 'Short answer always uses "it".', explanationVi: 'Trong câu trả lời ngắn, ta dùng đại từ "it".' },
      { id: 'u2g3-2', question: 'Is this your kite? — No, it ___ .', options: ["isn't", 'is', 'am', 'are'], answer: "isn't", explanationEn: 'Negative short answer: "No, it isn\'t."', explanationVi: 'Với "No", ta dùng phủ định "isn\'t" (= is not).' },
      { id: 'u2g3-3', question: 'Is this your doll? — ___ , it is.', options: ['Yes', 'No', 'Not', 'Is'], answer: 'Yes', explanationEn: 'Positive form goes with "Yes".', explanationVi: '"it is" (khẳng định) đi với "Yes".' },
      { id: 'u2g3-4', question: 'Is this your ball? — ___ , it isn’t.', options: ['No', 'Yes', 'This', 'My'], answer: 'No', explanationEn: 'Negative "isn\'t" goes with "No".', explanationVi: '"it isn\'t" (phủ định) đi với "No".' },
      { id: 'u2g3-5', question: 'What is the full form of "isn’t"?', options: ['is not', 'it is', 'am not', 'are not'], answer: 'is not', explanationEn: "isn't = is + not.", explanationVi: '"isn\'t" là viết tắt của "is not".' },
      { id: 'u2g3-6', question: 'Pick the correct short YES answer:', options: ['Yes, it is.', 'Yes, it isn’t.', 'Yes, this my.', 'Yes, I am.'], answer: 'Yes, it is.', explanationEn: 'Reply to "Is this...?" with "Yes, it is."', explanationVi: 'Trả lời đúng cho "Is this...?" là "Yes, it is."' },
      { id: 'u2g3-7', question: 'Pick the correct short NO answer:', options: ["No, it isn't.", 'No, it is.', 'No, I am.', 'No, thank.'], answer: "No, it isn't.", explanationEn: 'Reply NO with "No, it isn\'t."', explanationVi: 'Trả lời phủ định đúng là "No, it isn\'t."' },
      { id: 'u2g3-8', question: 'Is this your scooter? (✓ Đúng)', options: ['Yes, it is.', "No, it isn't.", 'This is my box.', 'It is big.'], answer: 'Yes, it is.', explanationEn: 'Checkmark means affirmative: "Yes, it is."', explanationVi: 'Dấu ✓ chọn "Yes, it is."' },
      { id: 'u2g3-9', question: 'Is this your train? (✗ Không)', options: ["No, it isn't.", 'Yes, it is.', 'Is this your car?', 'Ride your bike.'], answer: "No, it isn't.", explanationEn: 'Cross mark means negative: "No, it isn\'t."', explanationVi: 'Dấu ✗ chọn "No, it isn\'t."' },
      { id: 'u2g3-10', question: 'Can we say "Yes, it\'s." as a short answer?', options: ['No, say "Yes, it is."', 'Yes, always!', 'Say "Yes, isn’t."', 'Say "Yes, my."'], answer: 'No, say "Yes, it is."', explanationEn: 'Never contract "it is" at the end of "Yes, it is."!', explanationVi: 'Không viết tắt ở cuối câu trả lời ngắn: phải nói đầy đủ "Yes, it is."' },
    ],
  },
  {
    id: 'u2-gr-4',
    title: 'Set 4 · Toys Mastery Review (10 Qs)',
    focus: 'Mixed Review (Unit 2)',
    questions: [
      { id: 'u2g4-1', question: 'What is "a soft toy bear for children"?', options: ['teddy', 'doll', 'puzzle', 'kite'], answer: 'teddy', explanationEn: 'A teddy is a soft toy bear.', explanationVi: 'Gấu bông mềm cho trẻ em là "teddy".' },
      { id: 'u2g4-2', question: 'What has two small wheels and a handlebar?', options: ['scooter', 'box', 'ball', 'puzzle'], answer: 'scooter', explanationEn: 'A scooter has two small wheels and a handlebar.', explanationVi: 'Xe trượt scooter có hai bánh nhỏ và tay cầm.' },
      { id: 'u2g4-3', question: 'What is "a toy consisting of connected railway cars"?', options: ['train', 'kite', 'doll', 'bike'], answer: 'train', explanationEn: 'A toy train has connected railway cars.', explanationVi: 'Tàu hỏa đồ chơi là "train".' },
      { id: 'u2g4-4', question: 'The elephant is very ___ .', options: ['big', 'small', 'favourite', 'box'], answer: 'big', explanationEn: 'Elephants are huge → "big".', explanationVi: 'Con voi thì rất to (big).' },
      { id: 'u2g4-5', question: 'The little cat is ___ .', options: ['small', 'big', 'fast', 'train'], answer: 'small', explanationEn: 'A little kitten is "small".', explanationVi: 'Chú mèo con thì nhỏ bé (small).' },
      { id: 'u2g4-6', question: 'Complete: "This is your doll and this is ___ ball."', options: ['my', 'me', 'am', 'is'], answer: 'my', explanationEn: 'Use possessive adjective "my" before "ball".', explanationVi: 'Dùng tính từ sở hữu "my" trước danh từ "ball".' },
      { id: 'u2g4-7', question: 'Complete: "___ this your red car? — No, it isn’t."', options: ['Is', 'Are', 'Am', 'What'], answer: 'Is', explanationEn: 'Yes/No question starts with "Is".', explanationVi: 'Câu hỏi Yes/No bắt đầu bằng "Is".' },
      { id: 'u2g4-8', question: 'What is inside the box?', options: ['The puzzle is inside the box.', 'The elephant is my doll.', 'Yes, it is.', 'Ride your bike.'], answer: 'The puzzle is inside the box.', explanationEn: 'Matches Unit 2 example for "box".', explanationVi: 'Câu chuẩn: "The puzzle is inside the box."' },
      { id: 'u2g4-9', question: 'Which word means "được yêu thích nhất"?', options: ['favourite', 'small', 'toy', 'game'], answer: 'favourite', explanationEn: '"favourite" = best-liked above all others.', explanationVi: '"favourite" nghĩa là được yêu thích nhất.' },
      { id: 'u2g4-10', question: 'Complete: "Is this your favourite teddy? — ___"', options: ['Yes, it is!', 'My name is Tim.', "It's a blue pen.", 'Close the door.'], answer: 'Yes, it is!', explanationEn: 'Natural short answer to "Is this your...?"', explanationVi: 'Câu trả lời phù hợp: "Yes, it is!"' },
    ],
  },
];
