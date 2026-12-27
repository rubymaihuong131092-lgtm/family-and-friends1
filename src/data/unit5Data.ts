import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT5_SHEETS = {
  playground: '/src/assets/images/u5_grid_playground_1798109759332.jpg',
  summer: '/src/assets/images/u5_grid_summer_1798109761976.jpg',
  parkPlay: '/src/assets/images/u5_grid_park_play_1798109762512.jpg',
  preps: '/src/assets/images/u5_grid_preps_1798109763246.jpg',
} as const;

export const UNIT5_GRAMMAR_BANNER = '/src/assets/images/u5_grammar_banner_1798109765657.jpg';

export type Unit5SheetKey = keyof typeof UNIT5_SHEETS;

export const UNIT5_PHOTO_MAP: Record<string, { sheet: Unit5SheetKey; quad: SheetQuadrant }> = {
  'see-saw': { sheet: 'playground', quad: 'tl' },
  slide: { sheet: 'playground', quad: 'tr' },
  net: { sheet: 'playground', quad: 'bl' },
  swing: { sheet: 'playground', quad: 'br' },
  tree: { sheet: 'summer', quad: 'tl' },
  pool: { sheet: 'summer', quad: 'tr' },
  armbands: { sheet: 'summer', quad: 'bl' },
  'ice cream': { sheet: 'summer', quad: 'br' },
  frisbee: { sheet: 'parkPlay', quad: 'tl' },
  'climbing frame': { sheet: 'parkPlay', quad: 'tr' },
  park: { sheet: 'parkPlay', quad: 'bl' },
  goal: { sheet: 'parkPlay', quad: 'br' },
  under: { sheet: 'preps', quad: 'tl' },
  in: { sheet: 'preps', quad: 'tr' },
  on: { sheet: 'preps', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 5 sheet */
export const UNIT5_VOCAB: VocabEntry[] = [
  { id: 501, word: 'see-saw', ipa: '/ˈsiː.sɔː/', pos: 'n.', definitionEn: 'A long plank balanced in the middle for playground fun', meaningVi: 'Bập bênh', example: 'The children are on the see-saw.', exampleVi: 'Các bạn nhỏ đang chơi trên bập bênh.', visualType: 'noun', visualValue: 'see-saw' },
  { id: 502, word: 'slide', ipa: '/slaɪd/', pos: 'n.', definitionEn: 'A smooth inclined surface for sliding down', meaningVi: 'Cầu trượt', example: 'Her toy is on the slide.', exampleVi: 'Đồ chơi của bạn ấy ở trên cầu trượt.', visualType: 'noun', visualValue: 'slide' },
  { id: 503, word: 'net', ipa: '/net/', pos: 'n.', definitionEn: 'A mesh barrier in sports like football', meaningVi: 'Lưới (khung thành)', example: 'The ball is in the net.', exampleVi: 'Quả bóng ở trong lưới.', visualType: 'noun', visualValue: 'net' },
  { id: 504, word: 'swing', ipa: '/swɪŋ/', pos: 'n.', definitionEn: 'A seat suspended by ropes for swinging back and forth', meaningVi: 'Xích đu', example: 'Sit on the swing and push.', exampleVi: 'Ngồi lên xích đu và đẩy đi nào.', visualType: 'noun', visualValue: 'swing' },
  { id: 505, word: 'tree', ipa: '/triː/', pos: 'n.', definitionEn: 'A tall perennial plant with trunk and branches', meaningVi: 'Cây', example: "Grandpa's hat is in the tree.", exampleVi: 'Chiếc mũ của ông ở trên cây.', visualType: 'noun', visualValue: 'tree' },
  { id: 506, word: 'pool', ipa: '/puːl/', pos: 'n.', definitionEn: 'A body of water for swimming', meaningVi: 'Bể bơi', example: "Let's swim in the pool.", exampleVi: 'Chúng mình cùng bơi ở bể bơi nhé.', visualType: 'noun', visualValue: 'pool' },
  { id: 507, word: 'armbands', ipa: '/ˈɑːm.bændz/', pos: 'n.', definitionEn: 'Inflatable bands worn on arms to help swim', meaningVi: 'Phao đeo tay', example: 'Put on your armbands in the pool.', exampleVi: 'Hãy đeo phao tay khi xuống bể bơi nhé.', visualType: 'noun', visualValue: 'armbands' },
  { id: 508, word: 'ice cream', ipa: '/ˌaɪs ˈkriːm/', pos: 'n.', definitionEn: 'A frozen sweet food made of milk or cream', meaningVi: 'Kem', example: "I'd like a strawberry ice cream.", exampleVi: 'Mình muốn một cây kem dâu tây.', visualType: 'noun', visualValue: 'ice cream' },
  { id: 509, word: 'frisbee', ipa: '/ˈfrɪz.bi/', pos: 'n.', definitionEn: 'A plastic disc thrown for sport or fun', meaningVi: 'Đĩa bay đồ chơi', example: 'Throw the frisbee to Tim.', exampleVi: 'Ném chiếc đĩa bay cho Tim nào.', visualType: 'noun', visualValue: 'frisbee' },
  { id: 510, word: 'climbing frame', ipa: '/ˈklaɪ.mɪŋ freɪm/', pos: 'n.', definitionEn: 'A playground structure made of bars for climbing', meaningVi: 'Khung leo núi đồ chơi', example: 'He is on the climbing frame.', exampleVi: 'Bạn ấy đang ở trên khung leo núi đồ chơi.', visualType: 'noun', visualValue: 'climbing frame' },
  { id: 511, word: 'park', ipa: '/pɑːk/', pos: 'n.', definitionEn: 'A public garden or green area for recreation', meaningVi: 'Công viên', example: 'We play games at the park.', exampleVi: 'Chúng mình chơi trò chơi ở công viên.', visualType: 'noun', visualValue: 'park' },
  { id: 512, word: 'under', ipa: '/ˈʌn.dər/', pos: 'prep.', definitionEn: 'In or to a lower position than something', meaningVi: 'Ở dưới', example: 'The ball is under the chair.', exampleVi: 'Quả bóng ở dưới cái ghế.', visualType: 'noun', visualValue: 'under' },
  { id: 513, word: 'in', ipa: '/ɪn/', pos: 'prep.', definitionEn: 'Enclosed or surrounded by something', meaningVi: 'Ở trong', example: 'The pencil is in the bag.', exampleVi: 'Cây bút chì ở trong cặp sách.', visualType: 'noun', visualValue: 'in' },
  { id: 514, word: 'on', ipa: '/ɒn/', pos: 'prep.', definitionEn: 'Physically supported by a surface', meaningVi: 'Ở trên', example: 'The book is on the table.', exampleVi: 'Quyển sách ở trên mặt bàn.', visualType: 'noun', visualValue: 'on' },
  { id: 515, word: 'goal', ipa: '/ɡəʊl/', pos: 'n.', definitionEn: 'The net or posts into which a ball is kicked', meaningVi: 'Khung thành', example: 'Kick the ball into the goal!', exampleVi: 'Sút quả bóng vào khung thành nào!', visualType: 'noun', visualValue: 'goal' },
];

export const UNIT5_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u5c1', phrase: "Where's the ball?", ipa: '/weəz ðə bɔːl/', category: 'Question', definitionEn: 'Ask the location of the ball', meaningVi: 'Quả bóng ở đâu?', example: "Where's the ball? It's under the tree.", exampleVi: 'Quả bóng ở đâu? Nó ở dưới gốc cây.' },
  { id: 'u5c2', phrase: 'under the tree', ipa: '/ˈʌn.dər ðə triː/', category: 'Preposition', definitionEn: 'Directly beneath a tree', meaningVi: 'Ở dưới gốc cây', example: "It's under the tree.", exampleVi: 'Nó ở dưới gốc cây.' },
  { id: 'u5c3', phrase: 'in the net', ipa: '/ɪn ðə net/', category: 'Preposition', definitionEn: 'Inside the goal net', meaningVi: 'Ở trong lưới', example: "Where's the frisbee? It's in the net.", exampleVi: 'Đĩa bay ở đâu? Nó ở trong lưới.' },
  { id: 'u5c4', phrase: 'on the slide', ipa: '/ɒn ðə slaɪd/', category: 'Preposition', definitionEn: 'Resting on top of the slide', meaningVi: 'Ở trên cầu trượt', example: "Where's the doll? It's on the slide.", exampleVi: 'Búp bê ở đâu? Nó ở trên cầu trượt.' },
  { id: 'u5c5', phrase: 'on the see-saw', ipa: '/ɒn ðə ˈsiː.sɔː/', category: 'Preposition', definitionEn: 'Sitting on a see-saw', meaningVi: 'Ở trên bập bênh', example: 'The children are on the see-saw.', exampleVi: 'Các bạn nhỏ đang chơi trên bập bênh.' },
  { id: 'u5c6', phrase: 'on the swing', ipa: '/ɒn ðə swɪŋ/', category: 'Preposition', definitionEn: 'Seated on a swing', meaningVi: 'Ở trên xích đu', example: 'Sit on the swing and push.', exampleVi: 'Ngồi lên xích đu và đẩy đi nào.' },
  { id: 'u5c7', phrase: 'in the tree', ipa: '/ɪn ðə triː/', category: 'Preposition', definitionEn: 'Caught among the tree branches', meaningVi: 'Ở trên cành cây', example: "Grandpa's hat is in the tree.", exampleVi: 'Chiếc mũ của ông ở trên cây.' },
  { id: 'u5c8', phrase: 'in the pool', ipa: '/ɪn ðə puːl/', category: 'Preposition', definitionEn: 'Inside the swimming pool water', meaningVi: 'Ở trong bể bơi', example: "Let's swim in the pool.", exampleVi: 'Chúng mình cùng bơi ở bể bơi nhé.' },
  { id: 'u5c9', phrase: 'on the climbing frame', ipa: '/ɒn ðə ˈklaɪ.mɪŋ freɪm/', category: 'Preposition', definitionEn: 'Climbing on the playground bars', meaningVi: 'Trên khung leo núi đồ chơi', example: 'He is on the climbing frame.', exampleVi: 'Bạn ấy đang ở trên khung leo núi đồ chơi.' },
  { id: 'u5c10', phrase: 'at the park', ipa: '/æt ðə pɑːk/', category: 'Place', definitionEn: 'Spending time in the park', meaningVi: 'Ở công viên', example: 'We play games at the park.', exampleVi: 'Chúng mình chơi trò chơi ở công viên.' },
  { id: 'u5c11', phrase: 'under the chair', ipa: '/ˈʌn.dər ðə tʃeər/', category: 'Preposition', definitionEn: 'Beneath a chair', meaningVi: 'Ở dưới cái ghế', example: 'The ball is under the chair.', exampleVi: 'Quả bóng ở dưới cái ghế.' },
  { id: 'u5c12', phrase: 'in the bag', ipa: '/ɪn ðə bæɡ/', category: 'Preposition', definitionEn: 'Inside a bag', meaningVi: 'Ở trong cặp sách', example: 'The pencil is in the bag.', exampleVi: 'Cây bút chì ở trong cặp sách.' },
  { id: 'u5c13', phrase: 'on the table', ipa: '/ɒn ðə ˈteɪ.bəl/', category: 'Preposition', definitionEn: 'Resting on top of a table', meaningVi: 'Ở trên mặt bàn', example: 'The book is on the table.', exampleVi: 'Quyển sách ở trên mặt bàn.' },
  { id: 'u5c14', phrase: 'put on your armbands', ipa: '/pʊt ɒn jɔːr ˈɑːm.bændz/', category: 'Action', definitionEn: 'Wear inflatable armbands before swimming', meaningVi: 'Đeo phao tay vào', example: 'Put on your armbands in the pool.', exampleVi: 'Hãy đeo phao tay khi xuống bể bơi.' },
  { id: 'u5c15', phrase: 'strawberry ice cream', ipa: '/ˈstrɔː.bər.i ˌaɪs ˈkriːm/', category: 'Food', definitionEn: 'Sweet pink strawberry frozen treat', meaningVi: 'Kem dâu tây', example: "I'd like a strawberry ice cream.", exampleVi: 'Mình muốn một cây kem dâu tây.' },
  { id: 'u5c16', phrase: 'throw the frisbee', ipa: '/θrəʊ ðə ˈfrɪz.bi/', category: 'Action', definitionEn: 'Toss a plastic disc to a friend', meaningVi: 'Ném đĩa bay', example: 'Throw the frisbee to Tim.', exampleVi: 'Ném đĩa bay cho Tim nào.' },
  { id: 'u5c17', phrase: 'kick the ball into the goal', ipa: '/kɪk ðə bɔːl ˈɪn.tuː ðə ɡəʊl/', category: 'Action', definitionEn: 'Score a football goal', meaningVi: 'Sút bóng vào khung thành', example: 'Kick the ball into the goal!', exampleVi: 'Sút quả bóng vào khung thành nào!' },
  { id: 'u5c18', phrase: 'play games', ipa: '/pleɪ ɡeɪmz/', category: 'Action', definitionEn: 'Have fun playing games together', meaningVi: 'Chơi trò chơi', example: 'We play games at the park.', exampleVi: 'Chúng mình chơi trò chơi ở công viên.' },
  { id: 'u5c19', phrase: "Grandpa's hat", ipa: '/ˈɡræn.pɑːz hæt/', category: 'Possessive', definitionEn: 'The hat belonging to Grandpa', meaningVi: 'Chiếc mũ của ông', example: "Grandpa's hat is in the tree.", exampleVi: 'Chiếc mũ của ông ở trên cây.' },
  { id: 'u5c20', phrase: "It's in the net.", ipa: '/ɪts ɪn ðə net/', category: 'Answer', definitionEn: 'Tell where the object is', meaningVi: 'Nó ở trong lưới.', example: "Where's the ball? It's in the net.", exampleVi: 'Quả bóng ở đâu? Nó ở trong lưới.' },
];

export const UNIT5_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u5t1', promptVi: 'Quả bóng ở đâu?', sentence: "Where's the ball?", tokens: ["Where's", 'the', 'ball?'] },
  { id: 'u5t2', promptVi: 'Nó ở dưới gốc cây.', sentence: "It's under the tree.", tokens: ["It's", 'under', 'the', 'tree.'] },
  { id: 'u5t3', promptVi: 'Đồ chơi ở trên cầu trượt.', sentence: 'Her toy is on the slide.', tokens: ['Her', 'toy', 'is', 'on', 'the', 'slide.'] },
  { id: 'u5t4', promptVi: 'Quả bóng ở trong lưới.', sentence: 'The ball is in the net.', tokens: ['The', 'ball', 'is', 'in', 'the', 'net.'] },
  { id: 'u5t5', promptVi: 'Quả bóng ở dưới cái ghế.', sentence: 'The ball is under the chair.', tokens: ['The', 'ball', 'is', 'under', 'the', 'chair.'] },
  { id: 'u5t6', promptVi: 'Cây bút chì ở trong cặp.', sentence: 'The pencil is in the bag.', tokens: ['The', 'pencil', 'is', 'in', 'the', 'bag.'] },
  { id: 'u5t7', promptVi: 'Quyển sách ở trên bàn.', sentence: 'The book is on the table.', tokens: ['The', 'book', 'is', 'on', 'the', 'table.'] },
  { id: 'u5t8', promptVi: 'Chúng mình chơi ở công viên.', sentence: 'We play games at the park.', tokens: ['We', 'play', 'games', 'at', 'the', 'park.'] },
];

export const UNIT5_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u5-col-1',
    title: 'Set 1: At the Playground',
    questions: [
      { id: 'u5cq1', question: 'The children go up and down on the ___.', options: ['see-saw', 'pool', 'net', 'ice cream'], answer: 'see-saw', explanationEn: 'A see-saw goes up and down.', explanationVi: 'Bập bênh (see-saw) nâng lên hạ xuống.' },
      { id: 'u5cq2', question: 'Sit on the ___ and push forward!', options: ['swing', 'tree', 'armbands', 'goal'], answer: 'swing', explanationEn: 'Sit on the swing and push.', explanationVi: 'Ngồi trên xích đu (swing) và đẩy.' },
      { id: 'u5cq3', question: 'Her doll is on the ___. Slide down!', options: ['slide', 'bag', 'table', 'pool'], answer: 'slide', explanationEn: 'Children slide down a slide.', explanationVi: 'Cầu trượt (slide).' },
      { id: 'u5cq4', question: 'He is climbing on the ___.', options: ['climbing frame', 'frisbee', 'ice cream', 'chair'], answer: 'climbing frame', explanationEn: 'You climb on a climbing frame.', explanationVi: 'Khung leo núi đồ chơi (climbing frame).' },
      { id: 'u5cq5', question: 'We play games at the sunny ___.', options: ['park', 'pool', 'net', 'armbands'], answer: 'park', explanationEn: 'People play outdoor games at the park.', explanationVi: 'At the park = ở công viên.' },
    ],
  },
  {
    id: 'u5-col-2',
    title: 'Set 2: Pool & Sports Actions',
    questions: [
      { id: 'u5cq6', question: "Let's swim in the ___!", options: ['pool', 'tree', 'swing', 'slide'], answer: 'pool', explanationEn: 'You swim in a swimming pool.', explanationVi: 'In the pool = trong bể bơi.' },
      { id: 'u5cq7', question: 'Put on your ___ before you go in the pool.', options: ['armbands', 'frisbee', 'goal', 'tree'], answer: 'armbands', explanationEn: 'Armbands help kids float safely in water.', explanationVi: 'Phao đeo tay (armbands) giúp bơi an toàn.' },
      { id: 'u5cq8', question: 'Kick the ball into the ___!', options: ['goal', 'slide', 'ice cream', 'park'], answer: 'goal', explanationEn: 'Kick the ball into the goal to score!', explanationVi: 'Sút bóng vào khung thành (goal)!' },
      { id: 'u5cq9', question: 'Throw the ___ to Tim!', options: ['frisbee', 'tree', 'pool', 'chair'], answer: 'frisbee', explanationEn: 'You throw a frisbee disc to friends.', explanationVi: 'Throw the frisbee = ném đĩa bay.' },
      { id: 'u5cq10', question: "I'd like a strawberry ___ please.", options: ['ice cream', 'net', 'see-saw', 'swing'], answer: 'ice cream', explanationEn: 'Strawberry ice cream is a sweet cold treat.', explanationVi: 'Strawberry ice cream = kem dâu tây.' },
    ],
  },
  {
    id: 'u5-col-3',
    title: 'Set 3: Prepositions in Context',
    questions: [
      { id: 'u5cq11', question: 'The ball is ___ the chair. (bên dưới)', options: ['under', 'in', 'on', 'at'], answer: 'under', explanationEn: 'Under = below / beneath something.', explanationVi: 'Under = ở dưới.' },
      { id: 'u5cq12', question: 'The pencil is ___ the bag. (bên trong)', options: ['in', 'on', 'under', 'to'], answer: 'in', explanationEn: 'In = inside something enclosed.', explanationVi: 'In = ở trong.' },
      { id: 'u5cq13', question: 'The book is ___ the table. (trên bề mặt)', options: ['on', 'in', 'under', 'at'], answer: 'on', explanationEn: 'On = resting on a surface.', explanationVi: 'On = ở trên.' },
      { id: 'u5cq14', question: "Grandpa's hat is ___ the tree branches.", options: ['in', 'under', 'off', 'at'], answer: 'in', explanationEn: 'In the tree = caught among branches.', explanationVi: 'In the tree = kẹt ở trong/trên tán cây.' },
      { id: 'u5cq15', question: "Where's the frisbee? It's ___ the net.", options: ['in', 'under', 'on', 'from'], answer: 'in', explanationEn: 'Caught inside the mesh net -> in the net.', explanationVi: 'Nằm trong lưới -> in the net.' },
    ],
  },
  {
    id: 'u5-col-4',
    title: "Set 4: Where's...? Mini Dialogues",
    questions: [
      { id: 'u5cq16', question: "___ the ball? It's under the tree.", options: ["Where's", "What's", "Who's", "Is"], answer: "Where's", explanationEn: 'Ask about location with Where’s.', explanationVi: "Hỏi vị trí bằng \"Where's ...?\"" },
      { id: 'u5cq17', question: "Where's the doll? ___ on the slide.", options: ["It's", "He's", "She", 'Are'], answer: "It's", explanationEn: 'For a toy (singular), answer with It’s.', explanationVi: 'Đồ vật số ít trả lời bằng "It\'s ...".' },
      { id: 'u5cq18', question: "Where's the ball? It's ___ the tree. (dưới gốc cây)", options: ['under', 'in', 'on', 'to'], answer: 'under', explanationEn: 'Under the tree = dưới gốc cây.', explanationVi: 'Under the tree = ở dưới gốc cây.' },
      { id: 'u5cq19', question: "Where's the ball? It's in the ___.", options: ['net', 'table', 'slide', 'chair'], answer: 'net', explanationEn: 'A ball goes inside the net.', explanationVi: 'Quả bóng ở trong lưới (in the net).' },
      { id: 'u5cq20', question: 'The ball is ___ the slide. (bên trên)', options: ['on', 'in', 'under', 'at'], answer: 'on', explanationEn: 'Resting on top of the slide -> on.', explanationVi: 'Ở trên cầu trượt -> on the slide.' },
    ],
  },
];

export const UNIT5_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u5-gr-1',
    title: 'Set 1: In / On / Under',
    focus: 'Prepositions of Place',
    questions: [
      { id: 'u5g1', question: 'The pencil is ___ the bag. (ở trong)', options: ['in', 'on', 'under', 'is'], answer: 'in', explanationEn: 'Enclosed inside a bag -> in.', explanationVi: 'Ở bên trong cặp -> dùng "in".' },
      { id: 'u5g2', question: 'The book is ___ the table. (ở trên)', options: ['on', 'in', 'under', 'are'], answer: 'on', explanationEn: 'On top of a surface -> on.', explanationVi: 'Ở trên mặt bàn -> dùng "on".' },
      { id: 'u5g3', question: 'The ball is ___ the chair. (ở dưới)', options: ['under', 'in', 'on', 'is'], answer: 'under', explanationEn: 'Below a chair -> under.', explanationVi: 'Ở bên dưới ghế -> dùng "under".' },
      { id: 'u5g4', question: 'The ball is ___ the net. (trong lưới)', options: ['in', 'on', 'under', 'at'], answer: 'in', explanationEn: 'Inside the mesh net -> in the net.', explanationVi: 'Nằm trong lưới khung thành -> "in the net".' },
      { id: 'u5g5', question: 'Her toy is ___ the slide. (trên cầu trượt)', options: ['on', 'in', 'under', 'it'], answer: 'on', explanationEn: 'Sitting on top of the slide -> on the slide.', explanationVi: 'Đặt trên bề mặt cầu trượt -> "on the slide".' },
      { id: 'u5g6', question: "Let's swim ___ the pool.", options: ['in', 'on', 'under', 'from'], answer: 'in', explanationEn: 'Inside water in a pool -> in the pool.', explanationVi: 'Bơi trong nước bể bơi -> "in the pool".' },
      { id: 'u5g7', question: "It's ___ the tree. (dưới gốc cây)", options: ['under', 'in', 'on', 'to'], answer: 'under', explanationEn: 'Beneath the shade of the tree -> under the tree.', explanationVi: 'Ở dưới gốc cây -> "under the tree".' },
      { id: 'u5g8', question: 'He is ___ the climbing frame.', options: ['on', 'in', 'under', 'at'], answer: 'on', explanationEn: 'On top of / on the bars -> on the climbing frame.', explanationVi: 'Leo trên khung leo núi -> "on the climbing frame".' },
      { id: 'u5g9', question: 'Sit ___ the swing and push.', options: ['on', 'in', 'under', 'to'], answer: 'on', explanationEn: 'Sit on the swing seat.', explanationVi: 'Ngồi trên xích đu -> "on the swing".' },
      { id: 'u5g10', question: 'The children are ___ the see-saw.', options: ['on', 'in', 'under', 'of'], answer: 'on', explanationEn: 'Sitting on a see-saw -> on the see-saw.', explanationVi: 'Ngồi trên bập bênh -> "on the see-saw".' },
    ],
  },
  {
    id: 'u5-gr-2',
    title: "Set 2: Where's the...?",
    focus: "Question Word Where's",
    questions: [
      { id: 'u5g11', question: "___ the ball? It's under the tree.", options: ["Where's", "What's", "Is", "Are"], answer: "Where's", explanationEn: 'Ask about place/location with Where’s.', explanationVi: 'Hỏi vị trí dùng "Where\'s...?".' },
      { id: 'u5g12', question: "___ the frisbee? It's in the net.", options: ["Where's", "Who's", "What's", "This"], answer: "Where's", explanationEn: "Where's = Where is.", explanationVi: "Where's = Where is (Ở đâu?)." },
      { id: 'u5g13', question: "Where's ___ doll? It's on the slide.", options: ['the', 'a', 'an', 'is'], answer: 'the', explanationEn: "Formula: Where's + the + [singular noun]?", explanationVi: "Cấu trúc chuẩn: Where's + the + [danh từ số ít]?" },
      { id: 'u5g14', question: "What does \"Where's\" mean?", options: ['Where is', 'Who is', 'What is', 'Where are'], answer: 'Where is', explanationEn: "Where's is short for Where is.", explanationVi: "Where's là viết tắt của Where is." },
      { id: 'u5g15', question: "Where's the hat? ___ in the tree.", options: ["It's", "He's", "They're", 'Is'], answer: "It's", explanationEn: "Answer about one object with It's.", explanationVi: 'Trả lời cho 1 đồ vật bằng "It\'s".' },
      { id: 'u5g16', question: "Where's the book? ___ on the table.", options: ["It's", "She's", "Are", 'We'], answer: "It's", explanationEn: 'One book -> It is (It’s).', explanationVi: 'Một quyển sách → "It\'s on the table."' },
      { id: 'u5g17', question: "Where ___ the teddy? It's under the chair.", options: ['is', 'are', 'am', 'on'], answer: 'is', explanationEn: 'Singular noun teddy takes is.', explanationVi: 'Danh từ số ít "the teddy" đi với "is".' },
      { id: 'u5g18', question: "___ is the pencil? It's in the bag.", options: ['Where', 'What', 'Who', 'How'], answer: 'Where', explanationEn: 'Use Where to ask for location.', explanationVi: 'Dùng "Where" để hỏi địa điểm/vị trí.' },
      { id: 'u5g19', question: "Where's the ___? It's in the goal.", options: ['ball', 'park', 'pool', 'tree'], answer: 'ball', explanationEn: 'A ball can be inside the goal.', explanationVi: 'Quả bóng (ball) nằm trong khung thành.' },
      { id: 'u5g20', question: "Choose the correct question:", options: ["Where's the ball?", "Where the ball?", "What's the ball under?", "Is where the ball?"], answer: "Where's the ball?", explanationEn: "Correct order: Where's + the + noun?", explanationVi: "Trật tự đúng: Where's + the + ball?" },
    ],
  },
  {
    id: 'u5-gr-3',
    title: "Set 3: Answering Where's...?",
    focus: "It's in/on/under the...",
    questions: [
      { id: 'u5g21', question: "Where's the ball? ___ under the tree.", options: ["It's", "It", "Is", "Its"], answer: "It's", explanationEn: "It's = It is (do not forget the apostrophe!).", explanationVi: 'Nhớ viết "It\'s" (= It is) có dấu nháy.' },
      { id: 'u5g22', question: "Choose the correct answer to 'Where's the frisbee?'", options: ["It's in the net.", "Yes, it is.", "No, it isn't.", "It's a frisbee."], answer: "It's in the net.", explanationEn: "Where's questions need a place (in/on/under), not Yes/No.", explanationVi: "Câu hỏi Where's cần vị trí (in/on/under), không trả lời Yes/No." },
      { id: 'u5g23', question: "It's ___ the slide. (bề mặt trên)", options: ['on', 'in', 'under', 'am'], answer: 'on', explanationEn: 'Surface contact -> on.', explanationVi: 'Nằm trên bề mặt cầu trượt -> "on".' },
      { id: 'u5g24', question: "It's ___ the bag. (bên trong cặp)", options: ['in', 'on', 'under', 'to'], answer: 'in', explanationEn: 'Enclosed inside -> in.', explanationVi: 'Nằm trong cặp -> "in".' },
      { id: 'u5g25', question: "It's ___ the chair. (dưới gầm ghế)", options: ['under', 'in', 'on', 'at'], answer: 'under', explanationEn: 'Below the chair -> under.', explanationVi: 'Dưới gầm ghế -> "under".' },
      { id: 'u5g26', question: "What does \"It's\" mean?", options: ['It is', 'It are', 'Is it', 'Its hat'], answer: 'It is', explanationEn: "It's = It is.", explanationVi: "It's = It is (Nó ở...)." },
      { id: 'u5g27', question: "Put the words in order: tree / the / under / It's / .", options: ["It's under the tree.", "Under It's the tree.", "The tree under It's.", "It's the tree under."], answer: "It's under the tree.", explanationEn: "It's + preposition + the + noun.", explanationVi: "Thứ tự chuẩn: It's + under + the + tree." },
      { id: 'u5g28', question: "Put the words in order: net / the / in / It's / .", options: ["It's in the net.", "It's the in net.", "In the net It's.", "The net It's in."], answer: "It's in the net.", explanationEn: "It's + in + the + net.", explanationVi: "Thứ tự chuẩn: It's + in + the + net." },
      { id: 'u5g29', question: "Where's Grandpa's hat? It's ___ the tree.", options: ['in', 'at', 'am', 'are'], answer: 'in', explanationEn: 'Caught among tree branches -> in the tree.', explanationVi: 'Mũ mắc trên cành cây -> "in the tree".' },
      { id: 'u5g30', question: "Where's the ice cream? It's ___ the table.", options: ['on', 'in', 'are', 'to'], answer: 'on', explanationEn: 'Placed on top of a table -> on the table.', explanationVi: 'Để trên mặt bàn -> "on the table".' },
    ],
  },
  {
    id: 'u5-gr-4',
    title: 'Set 4: Unit 5 Mixed Challenge',
    focus: 'Park Vocab + In/On/Under',
    questions: [
      { id: 'u5g31', question: 'Choose the correct sentence:', options: ["Where's the doll? It's on the slide.", "Where the doll? On the slide.", "Where's doll? It on slide.", "What's the doll? It's on the slide."], answer: "Where's the doll? It's on the slide.", explanationEn: "Full grammar: Where's the [noun]? It's in/on/under the [noun].", explanationVi: "Câu chuẩn: Where's the doll? It's on the slide." },
      { id: 'u5g32', question: 'The ball goes into the ___ when you score.', options: ['goal', 'slide', 'see-saw', 'ice cream'], answer: 'goal', explanationEn: 'Kick the ball into the goal!', explanationVi: 'Khung thành (goal).' },
      { id: 'u5g33', question: 'Wear ___ in the pool to swim safely.', options: ['armbands', 'frisbee', 'park', 'tree'], answer: 'armbands', explanationEn: 'Armbands are inflatable bands on arms.', explanationVi: 'Phao đeo tay (armbands).' },
      { id: 'u5g34', question: 'Two kids balance on a ___.', options: ['see-saw', 'pool', 'net', 'goal'], answer: 'see-saw', explanationEn: 'A see-saw is balanced in the middle.', explanationVi: 'Bập bênh (see-saw).' },
      { id: 'u5g35', question: 'It is a frozen sweet food made of milk:', options: ['ice cream', 'frisbee', 'park', 'swing'], answer: 'ice cream', explanationEn: 'Ice cream = kem.', explanationVi: 'Kem (ice cream).' },
      { id: 'u5g36', question: 'It is a tall green plant with branches:', options: ['tree', 'net', 'slide', 'pool'], answer: 'tree', explanationEn: 'Tree = cây.', explanationVi: 'Cây (tree).' },
      { id: 'u5g37', question: "Where's the frisbee? It's ___ the net.", options: ['in', 'to', 'am', 'is'], answer: 'in', explanationEn: 'Inside the net -> in.', explanationVi: 'Ở trong lưới -> "in the net".' },
      { id: 'u5g38', question: "The children ___ on the see-saw. (plural)", options: ['are', 'is', 'am', 'it'], answer: 'are', explanationEn: 'Children is plural -> use are.', explanationVi: '"The children" là số nhiều nên dùng "are".' },
      { id: 'u5g39', question: 'We play games ___ the park.', options: ['at', 'am', 'is', 'are'], answer: 'at', explanationEn: 'Common phrase: play games at the park.', explanationVi: 'Cụm chuẩn từ bài học: "at the park".' },
      { id: 'u5g40', question: 'The ball is ___ the chair. (lower position)', options: ['under', 'on', 'in', 'with'], answer: 'under', explanationEn: 'Lower position -> under.', explanationVi: 'Vị trí thấp hơn/ở dưới -> "under".' },
    ],
  },
];
