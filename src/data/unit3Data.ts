import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT3_SHEETS = {
  limbs: '/src/assets/images/u3_grid_limbs_1798107943409.jpg',
  faceHand: '/src/assets/images/u3_grid_face_hand_1798107943681.jpg',
  feetMouth: '/src/assets/images/u3_grid_feet_mouth_1798107943863.jpg',
  bodyAct: '/src/assets/images/u3_grid_body_act_1798107943141.jpg',
} as const;

export const UNIT3_GRAMMAR_BANNER = '/src/assets/images/u3_grammar_banner_1798107945027.jpg';

export const UNIT3_SINGLE_PHOTOS: Record<string, string> = {
  arm: '/src/assets/images/u3_arm_clean_1798107976115.jpg',
};

export type Unit3SheetKey = keyof typeof UNIT3_SHEETS;

export const UNIT3_PHOTO_MAP: Record<string, { sheet: Unit3SheetKey; quad: SheetQuadrant }> = {
  leg: { sheet: 'limbs', quad: 'tr' },
  face: { sheet: 'limbs', quad: 'bl' },
  nose: { sheet: 'limbs', quad: 'br' },
  ear: { sheet: 'faceHand', quad: 'tl' },
  eye: { sheet: 'faceHand', quad: 'tr' },
  finger: { sheet: 'faceHand', quad: 'bl' },
  hand: { sheet: 'faceHand', quad: 'br' },
  foot: { sheet: 'feetMouth', quad: 'tl' },
  feet: { sheet: 'feetMouth', quad: 'tr' },
  toe: { sheet: 'feetMouth', quad: 'bl' },
  mouth: { sheet: 'feetMouth', quad: 'br' },
  body: { sheet: 'bodyAct', quad: 'tl' },
  touch: { sheet: 'bodyAct', quad: 'tr' },
  point: { sheet: 'bodyAct', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 3 sheet */
export const UNIT3_VOCAB: VocabEntry[] = [
  { id: 301, word: 'arm', ipa: '/ɑːm/', pos: 'n.', definitionEn: 'Either of the two long parts of the body from shoulder to hand', meaningVi: 'Cánh tay', example: 'Put sun cream on your arm.', exampleVi: 'Thoa kem chống nắng lên cánh tay của bạn.', visualType: 'noun', visualValue: 'arm' },
  { id: 302, word: 'leg', ipa: '/leɡ/', pos: 'n.', definitionEn: 'Either of the limbs on which a person walks', meaningVi: 'Chân, cẳng chân', example: 'These are my two legs.', exampleVi: 'Đây là hai chân của mình.', visualType: 'noun', visualValue: 'leg' },
  { id: 303, word: 'face', ipa: '/feɪs/', pos: 'n.', definitionEn: 'The front part of the head from forehead to chin', meaningVi: 'Khuôn mặt', example: 'Wash your face with water.', exampleVi: 'Rửa mặt của bạn bằng nước sạch.', visualType: 'noun', visualValue: 'face' },
  { id: 304, word: 'nose', ipa: '/nəʊz/', pos: 'n.', definitionEn: 'The organ on the face used for breathing and smelling', meaningVi: 'Mũi', example: 'Point to your nose.', exampleVi: 'Hãy chỉ vào mũi của bạn.', visualType: 'noun', visualValue: 'nose' },
  { id: 305, word: 'ear', ipa: '/ɪər/', pos: 'n.', definitionEn: 'Either of the organs of hearing on the head', meaningVi: 'Tai', example: 'I can hear with my ears.', exampleVi: 'Mình có thể nghe bằng đôi tai của mình.', visualType: 'noun', visualValue: 'ear' },
  { id: 306, word: 'eye', ipa: '/aɪ/', pos: 'n.', definitionEn: 'Either of the organs of sight', meaningVi: 'Mắt', example: 'She has got brown eyes.', exampleVi: 'Cô bé có đôi mắt màu nâu.', visualType: 'noun', visualValue: 'eye' },
  { id: 307, word: 'finger', ipa: '/ˈfɪŋ.ɡər/', pos: 'n.', definitionEn: 'Any of the five digits at the end of the hand', meaningVi: 'Ngón tay', example: 'I have got ten fingers.', exampleVi: 'Mình có mười ngón tay.', visualType: 'noun', visualValue: 'finger' },
  { id: 308, word: 'hand', ipa: '/hænd/', pos: 'n.', definitionEn: 'The end part of the arm beyond the wrist', meaningVi: 'Bàn tay', example: 'Clap your hands together.', exampleVi: 'Hãy vỗ hai bàn tay lại với nhau.', visualType: 'noun', visualValue: 'hand' },
  { id: 309, word: 'foot', ipa: '/fʊt/', pos: 'n.', definitionEn: 'The lower extremity of the leg (singular)', meaningVi: 'Bàn chân (số ít)', example: 'Stand on your left foot.', exampleVi: 'Đứng trên bàn chân trái của bạn.', visualType: 'noun', visualValue: 'foot' },
  { id: 310, word: 'feet', ipa: '/fiːt/', pos: 'n.', definitionEn: 'Plural form of foot', meaningVi: 'Các bàn chân (số nhiều)', example: 'Stomp your feet on the ground.', exampleVi: 'Dậm chân xuống mặt đất nào.', visualType: 'noun', visualValue: 'feet' },
  { id: 311, word: 'toe', ipa: '/təʊ/', pos: 'n.', definitionEn: 'Any of the digits at the end of the foot', meaningVi: 'Ngón chân', example: 'Touch your toes with your fingers.', exampleVi: 'Chạm vào ngón chân bằng ngón tay của bạn.', visualType: 'noun', visualValue: 'toe' },
  { id: 312, word: 'mouth', ipa: '/maʊθ/', pos: 'n.', definitionEn: 'The opening on the face used for eating and talking', meaningVi: 'Miệng', example: 'Open your mouth and say Ah.', exampleVi: 'Há miệng ra và nói A nào.', visualType: 'noun', visualValue: 'mouth' },
  { id: 313, word: 'body', ipa: '/ˈbɒd.i/', pos: 'n.', definitionEn: 'The physical structure of a person or animal', meaningVi: 'Cơ thể', example: 'This is a picture of my body.', exampleVi: 'Đây là bức tranh về cơ thể của mình.', visualType: 'noun', visualValue: 'body' },
  { id: 314, word: 'touch', ipa: '/tʌtʃ/', pos: 'v.', definitionEn: 'To put a finger or hand onto something', meaningVi: 'Chạm vào', example: 'Touch your ears, please.', exampleVi: 'Làm ơn chạm vào tai của bạn nhé.', visualType: 'noun', visualValue: 'touch' },
  { id: 315, word: 'point', ipa: '/pɔːnt/', pos: 'v.', definitionEn: 'To direct a finger towards something', meaningVi: 'Chỉ vào', example: 'Point to your nose and eyes.', exampleVi: 'Chỉ vào mũi và mắt của bạn nào.', visualType: 'noun', visualValue: 'point' },
];

export const UNIT3_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u3c1', phrase: 'This is my nose.', ipa: '/ðɪs ɪz maɪ nəʊz/', category: 'Singular', definitionEn: 'Point to one body part using This is', meaningVi: 'Đây là cái mũi của mình.', example: 'This is my nose and this is my face.', exampleVi: 'Đây là mũi của mình và đây là khuôn mặt mình.' },
  { id: 'u3c2', phrase: 'These are my arms.', ipa: '/ðiːz ɑːr maɪ ɑːmz/', category: 'Plural', definitionEn: 'Point to two or more body parts using These are', meaningVi: 'Đây là những cánh tay của mình.', example: 'These are my arms and these are my legs.', exampleVi: 'Đây là tay của mình và đây là chân của mình.' },
  { id: 'u3c3', phrase: 'ten fingers', ipa: '/ten ˈfɪŋ.ɡərz/', category: 'Number + Noun', definitionEn: 'All the digits on both hands', meaningVi: 'Mười ngón tay', example: 'These are my ten fingers.', exampleVi: 'Đây là mười ngón tay của mình.' },
  { id: 'u3c4', phrase: 'two legs', ipa: '/tuː leɡz/', category: 'Number + Noun', definitionEn: 'The pair of limbs used to walk', meaningVi: 'Hai cái chân', example: 'These are my two legs.', exampleVi: 'Đây là hai cái chân của mình.' },
  { id: 'u3c5', phrase: 'wash your face', ipa: '/wɒʃ jɔːr feɪs/', category: 'Action', definitionEn: 'Clean your face with water', meaningVi: 'Rửa mặt của bạn', example: 'Wash your face with water.', exampleVi: 'Rửa mặt của bạn bằng nước sạch.' },
  { id: 'u3c6', phrase: 'point to your nose', ipa: '/pɔːnt tuː jɔːr nəʊz/', category: 'Command', definitionEn: 'Direct your finger towards your nose', meaningVi: 'Chỉ vào mũi của bạn', example: 'Point to your nose and eyes.', exampleVi: 'Chỉ vào mũi và mắt của bạn.' },
  { id: 'u3c7', phrase: 'touch your ears', ipa: '/tʌtʃ jɔːr ɪərz/', category: 'Command', definitionEn: 'Put your hands lightly on your ears', meaningVi: 'Chạm vào tai của bạn', example: 'Touch your ears, please.', exampleVi: 'Làm ơn chạm vào tai của bạn.' },
  { id: 'u3c8', phrase: 'touch your toes', ipa: '/tʌtʃ jɔːr təʊz/', category: 'Command', definitionEn: 'Reach down to touch the digits on your feet', meaningVi: 'Chạm vào ngón chân', example: 'Touch your toes with your fingers.', exampleVi: 'Chạm vào ngón chân bằng ngón tay của bạn.' },
  { id: 'u3c9', phrase: 'clap your hands', ipa: '/klæp jɔːr hændz/', category: 'Command', definitionEn: 'Strike your palms together cheerfully', meaningVi: 'Vỗ tay nào', example: 'Clap your hands together.', exampleVi: 'Hãy vỗ hai bàn tay lại với nhau.' },
  { id: 'u3c10', phrase: 'stomp your feet', ipa: '/stɒmp jɔːr fiːt/', category: 'Command', definitionEn: 'Step heavily onto the floor with both feet', meaningVi: 'Dậm chân xuống sàn', example: 'Stomp your feet on the ground.', exampleVi: 'Dậm chân xuống mặt đất nào.' },
  { id: 'u3c11', phrase: 'open your mouth', ipa: '/ˈəʊ.pən jɔːr maʊθ/', category: 'Command', definitionEn: 'Part your lips wide', meaningVi: 'Há miệng ra', example: 'Open your mouth and say Ah.', exampleVi: 'Há miệng ra và nói A nào.' },
  { id: 'u3c12', phrase: 'hear with my ears', ipa: '/hɪər wɪð maɪ ɪərz/', category: 'Sense', definitionEn: 'Use your ears to listen to sounds', meaningVi: 'Nghe bằng đôi tai', example: 'I can hear with my ears.', exampleVi: 'Mình có thể nghe bằng đôi tai.' },
  { id: 'u3c13', phrase: 'brown eyes', ipa: '/braʊn aɪz/', category: 'Adj + Noun', definitionEn: 'Eyes that are brown in colour', meaningVi: 'Đôi mắt màu nâu', example: 'She has got brown eyes.', exampleVi: 'Cô bé có đôi mắt màu nâu.' },
  { id: 'u3c14', phrase: 'left foot', ipa: '/left fʊt/', category: 'Singular', definitionEn: 'The foot on the left side', meaningVi: 'Bàn chân trái', example: 'Stand on your left foot.', exampleVi: 'Đứng trên bàn chân trái của bạn.' },
  { id: 'u3c15', phrase: 'put sun cream on', ipa: '/pʊt sʌn kriːm ɒn/', category: 'Health Habit', definitionEn: 'Spread sunscreen to protect skin', meaningVi: 'Thoa kem chống nắng', example: 'Put sun cream on your arm.', exampleVi: 'Thoa kem chống nắng lên cánh tay.' },
  { id: 'u3c16', phrase: 'picture of my body', ipa: '/ˈpɪk.tʃər ɒv maɪ ˈbɒd.i/', category: 'Phrase', definitionEn: 'A drawing showing the whole body', meaningVi: 'Bức tranh về cơ thể mình', example: 'This is a picture of my body.', exampleVi: 'Đây là bức tranh về cơ thể mình.' },
  { id: 'u3c17', phrase: 'stand on one foot', ipa: '/stænd ɒn wʌn fʊt/', category: 'Action', definitionEn: 'Balance using only a single foot', meaningVi: 'Đứng bằng một chân', example: 'Can you stand on one foot?', exampleVi: 'Bạn có thể đứng bằng một chân không?' },
  { id: 'u3c18', phrase: 'with my fingers', ipa: '/wɪð maɪ ˈfɪŋ.ɡərz/', category: 'Preposition', definitionEn: 'Using the digits on your hands', meaningVi: 'Bằng các ngón tay', example: 'Touch your toes with your fingers.', exampleVi: 'Chạm vào ngón chân bằng ngón tay.' },
  { id: 'u3c19', phrase: 'on the ground', ipa: '/ɒn ðə ɡraʊnd/', category: 'Preposition', definitionEn: 'Touching the floor or earth', meaningVi: 'Trên mặt đất', example: 'Stomp your feet on the ground.', exampleVi: 'Dậm chân xuống mặt đất.' },
  { id: 'u3c20', phrase: 'one foot / two feet', ipa: '/wʌn fʊt / tuː fiːt/', category: 'Irregular Plural', definitionEn: 'Foot changes to feet when plural', meaningVi: '1 bàn chân / 2 bàn chân', example: 'One foot is small. Two feet are fast!', exampleVi: '1 bàn chân (foot) — 2 bàn chân (feet).' },
];

export const UNIT3_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u3t1', promptVi: 'Đây là cái mũi của mình.', sentence: 'This is my nose', tokens: ['This', 'is', 'my', 'nose'] },
  { id: 'u3t2', promptVi: 'Đây là khuôn mặt của mình.', sentence: 'This is my face', tokens: ['This', 'is', 'my', 'face'] },
  { id: 'u3t3', promptVi: 'Đây là những cánh tay của mình.', sentence: 'These are my arms', tokens: ['These', 'are', 'my', 'arms'] },
  { id: 'u3t4', promptVi: 'Đây là đôi chân của mình.', sentence: 'These are my legs', tokens: ['These', 'are', 'my', 'legs'] },
  { id: 'u3t5', promptVi: 'Đây là mười ngón tay của mình.', sentence: 'These are my ten fingers', tokens: ['These', 'are', 'my', 'ten', 'fingers'] },
  { id: 'u3t6', promptVi: 'Chỉ vào mũi của bạn.', sentence: 'Point to your nose', tokens: ['Point', 'to', 'your', 'nose'] },
  { id: 'u3t7', promptVi: 'Chạm vào tai của bạn nhé.', sentence: 'Touch your ears please', tokens: ['Touch', 'your', 'ears', 'please'] },
  { id: 'u3t8', promptVi: 'Vỗ hai bàn tay cùng nhau.', sentence: 'Clap your hands together', tokens: ['Clap', 'your', 'hands', 'together'] },
];

export const UNIT3_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u3-col-1',
    title: 'Set 1 · Body Commands',
    questions: [
      { id: 'u3c1-1', question: 'Complete: "___ your hands together!"', options: ['Clap', 'Stomp', 'Open', 'Wash'], answer: 'Clap', explanationEn: 'We clap our hands together.', explanationVi: '"Clap your hands" nghĩa là vỗ tay.' },
      { id: 'u3c1-2', question: 'Complete: "___ your feet on the ground!"', options: ['Stomp', 'Clap', 'Point', 'Hear'], answer: 'Stomp', explanationEn: 'We stomp our feet on the ground.', explanationVi: '"Stomp your feet" nghĩa là dậm chân xuống đất.' },
      { id: 'u3c1-3', question: 'Complete: "___ to your nose."', options: ['Point', 'Touch', 'Wash', 'Clap'], answer: 'Point', explanationEn: 'Always say "point TO + body part".', explanationVi: 'Cụm từ đúng: "Point to your nose" (chỉ vào mũi).' },
      { id: 'u3c1-4', question: 'Complete: "___ your ears, please."', options: ['Touch', 'Point', 'Stomp', 'Clap'], answer: 'Touch', explanationEn: '"touch" does NOT need "to": "Touch your ears."', explanationVi: '"Touch" không đi với "to": "Touch your ears."' },
      { id: 'u3c1-5', question: 'Complete: "___ your mouth and say Ah."', options: ['Open', 'Clap', 'Stomp', 'Point'], answer: 'Open', explanationEn: '"Open your mouth" = há miệng ra.', explanationVi: '"Open your mouth" nghĩa là há miệng ra.' },
    ],
  },
  {
    id: 'u3-col-2',
    title: 'Set 2 · Senses & Habits',
    questions: [
      { id: 'u3c2-1', question: 'Complete: "I can hear with my ___ ."', options: ['ears', 'toes', 'fingers', 'feet'], answer: 'ears', explanationEn: 'We use ears to hear.', explanationVi: 'Ta nghe bằng đôi tai (ears).' },
      { id: 'u3c2-2', question: 'Complete: "___ your face with water."', options: ['Wash', 'Point', 'Stomp', 'Clap'], answer: 'Wash', explanationEn: '"Wash your face" = rửa mặt.', explanationVi: '"Wash your face" nghĩa là rửa mặt.' },
      { id: 'u3c2-3', question: 'Complete: "Put sun cream on your ___ ."', options: ['arm', 'sound', 'hear', 'clap'], answer: 'arm', explanationEn: 'Sun cream protects the skin on your arm.', explanationVi: 'Thoa kem chống nắng lên cánh tay (arm).' },
      { id: 'u3c2-4', question: 'Complete: "She has got brown ___ ."', options: ['eyes', 'toes', 'feet', 'ears'], answer: 'eyes', explanationEn: '"brown eyes" describes eye colour.', explanationVi: '"brown eyes" nghĩa là đôi mắt màu nâu.' },
      { id: 'u3c2-5', question: 'Complete: "Stand on your left ___ ."', options: ['foot', 'feet', 'nose', 'mouth'], answer: 'foot', explanationEn: 'One left foot → singular "foot".', explanationVi: 'Một bàn chân trái dùng số ít "foot".' },
    ],
  },
  {
    id: 'u3-col-3',
    title: 'Set 3 · Singular vs Plural Phrases',
    questions: [
      { id: 'u3c3-1', question: 'What is the plural of "foot"?', options: ['feet', 'foots', 'footes', 'face'], answer: 'feet', explanationEn: '"foot" is irregular: 1 foot → 2 feet!', explanationVi: '"foot" là danh từ bất quy tắc: số nhiều là "feet".' },
      { id: 'u3c3-2', question: 'Complete: "These are my ten ___ ."', options: ['fingers', 'nose', 'face', 'mouth'], answer: 'fingers', explanationEn: 'Ten fingers is plural.', explanationVi: 'Mười ngón tay là số nhiều: "ten fingers".' },
      { id: 'u3c3-3', question: 'Complete: "These are my two ___ ."', options: ['legs', 'nose', 'face', 'body'], answer: 'legs', explanationEn: 'Two legs is plural.', explanationVi: 'Hai cái chân là số nhiều: "two legs".' },
      { id: 'u3c3-4', question: 'Pick the correct phrase:', options: ['This is my nose.', 'These are my nose.', 'This are my nose.', 'These is my nose.'], answer: 'This is my nose.', explanationEn: 'One nose → singular "This is".', explanationVi: 'Một cái mũi dùng "This is my nose."' },
      { id: 'u3c3-5', question: 'Pick the correct phrase:', options: ['These are my arms.', 'This is my arms.', 'These is my arms.', 'This are my arms.'], answer: 'These are my arms.', explanationEn: 'Two arms → plural "These are".', explanationVi: 'Hai cánh tay dùng "These are my arms."' },
    ],
  },
  {
    id: 'u3-col-4',
    title: 'Set 4 · Prepositions & Body',
    questions: [
      { id: 'u3c4-1', question: 'Touch your toes ___ your fingers.', options: ['with', 'to', 'on', 'in'], answer: 'with', explanationEn: '"with my fingers" means using fingers.', explanationVi: '"with" nghĩa là bằng (dùng ngón tay).' },
      { id: 'u3c4-2', question: 'Stomp your feet ___ the ground.', options: ['on', 'to', 'with', 'at'], answer: 'on', explanationEn: '"on the ground" = trên mặt đất.', explanationVi: '"on the ground" nghĩa là trên mặt đất.' },
      { id: 'u3c4-3', question: 'Point ___ your nose and eyes.', options: ['to', 'on', 'with', 'in'], answer: 'to', explanationEn: 'Always "point to".', explanationVi: 'Cụm từ chuẩn: "point to" (chỉ vào).' },
      { id: 'u3c4-4', question: 'This is a picture ___ my body.', options: ['of', 'to', 'on', 'with'], answer: 'of', explanationEn: '"picture of my body" = bức tranh về cơ thể.', explanationVi: '"picture of..." nghĩa là bức tranh về...' },
      { id: 'u3c4-5', question: 'Can you stand ___ one foot?', options: ['on', 'to', 'of', 'in'], answer: 'on', explanationEn: '"stand on one foot" = đứng bằng một chân.', explanationVi: '"stand on one foot" là đứng trên một chân.' },
    ],
  },
];

export const UNIT3_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u3-gr-1',
    title: 'Set 1 · This is my... (10 Qs)',
    focus: 'Singular Body Parts',
    questions: [
      { id: 'u3g1-1', question: '___ is my nose.', options: ['This', 'These', 'Are', 'Two'], answer: 'This', explanationEn: 'Singular body part (nose) → "This is".', explanationVi: 'Bộ phận số ít (nose) dùng "This is".' },
      { id: 'u3g1-2', question: 'This ___ my face.', options: ['is', 'are', 'am', 'be'], answer: 'is', explanationEn: 'Singular formula: This + is + my + [noun].', explanationVi: 'Cấu trúc số ít: This + is + my + danh từ số ít.' },
      { id: 'u3g1-3', question: 'This is ___ mouth.', options: ['my', 'are', 'these', 'feet'], answer: 'my', explanationEn: 'Use possessive adjective "my" before "mouth".', explanationVi: 'Dùng "my" (của mình) trước "mouth".' },
      { id: 'u3g1-4', question: 'This is my ___ . (1 bàn chân)', options: ['foot', 'feet', 'legs', 'arms'], answer: 'foot', explanationEn: '"This is" needs a SINGULAR noun: "foot".', explanationVi: 'Sau "This is" phải là danh từ số ít: "foot".' },
      { id: 'u3g1-5', question: 'This is my ___ . (khuôn mặt)', options: ['face', 'eyes', 'ears', 'toes'], answer: 'face', explanationEn: 'One face is singular.', explanationVi: '"face" là danh từ số ít.' },
      { id: 'u3g1-6', question: 'This is my ___ . (cơ thể)', options: ['body', 'fingers', 'hands', 'feet'], answer: 'body', explanationEn: 'One body is singular.', explanationVi: '"body" là danh từ số ít.' },
      { id: 'u3g1-7', question: 'Pick the correct singular sentence:', options: ['This is my left foot.', 'These are my left foot.', 'This are my left foot.', 'These is my left foot.'], answer: 'This is my left foot.', explanationEn: '1 foot → "This is my left foot."', explanationVi: '1 bàn chân trái dùng "This is my left foot."' },
      { id: 'u3g1-8', question: 'This is my nose and this ___ my face.', options: ['is', 'are', 'am', 'an'], answer: 'is', explanationEn: 'Both "nose" and "face" are singular.', explanationVi: 'Cả "nose" và "face" đều là số ít nên dùng "is".' },
      { id: 'u3g1-9', question: 'Translate: "Đây là cái miệng của mình."', options: ['This is my mouth.', 'These are my mouth.', 'This is my eyes.', 'These are my feet.'], answer: 'This is my mouth.', explanationEn: '1 mouth → "This is my mouth."', explanationVi: 'Đáp án đúng: "This is my mouth."' },
      { id: 'u3g1-10', question: 'Choose the right word: This is my ___ .', options: ['arm', 'arms', 'legs', 'fingers'], answer: 'arm', explanationEn: 'Singular "arm" matches "This is".', explanationVi: '"arm" (số ít) đi với "This is".' },
    ],
  },
  {
    id: 'u3-gr-2',
    title: 'Set 2 · These are my... (10 Qs)',
    focus: 'Plural Body Parts',
    questions: [
      { id: 'u3g2-1', question: '___ are my arms.', options: ['These', 'This', 'Is', 'A'], answer: 'These', explanationEn: 'Plural body parts (arms) → "These are".', explanationVi: 'Bộ phận số nhiều (arms) dùng "These are".' },
      { id: 'u3g2-2', question: 'These ___ my legs.', options: ['are', 'is', 'am', 'a'], answer: 'are', explanationEn: 'Plural formula: These + are + my + [plural noun].', explanationVi: 'Cấu trúc số nhiều: These + are + my + danh từ số nhiều.' },
      { id: 'u3g2-3', question: 'These are my ten ___ .', options: ['fingers', 'finger', 'nose', 'face'], answer: 'fingers', explanationEn: 'Ten → plural noun "fingers".', explanationVi: 'Có số "ten" nên dùng số nhiều "fingers".' },
      { id: 'u3g2-4', question: 'These are my ___ . (2 bàn chân)', options: ['feet', 'foot', 'face', 'mouth'], answer: 'feet', explanationEn: 'Plural of "foot" is "feet".', explanationVi: 'Số nhiều của "foot" là "feet".' },
      { id: 'u3g2-5', question: 'These are my brown ___ .', options: ['eyes', 'eye', 'nose', 'body'], answer: 'eyes', explanationEn: '"These are" takes plural "eyes".', explanationVi: 'Sau "These are" là số nhiều "eyes".' },
      { id: 'u3g2-6', question: 'These are my ___ . (đôi tai)', options: ['ears', 'ear', 'nose', 'face'], answer: 'ears', explanationEn: 'Two ears → plural "ears".', explanationVi: 'Đôi tai là số nhiều: "ears".' },
      { id: 'u3g2-7', question: 'These are my ___ . (đôi bàn tay)', options: ['hands', 'hand', 'mouth', 'body'], answer: 'hands', explanationEn: 'Two hands → plural "hands".', explanationVi: 'Hai bàn tay là số nhiều: "hands".' },
      { id: 'u3g2-8', question: 'These are my ten ___ . (ngón chân)', options: ['toes', 'toe', 'foot', 'face'], answer: 'toes', explanationEn: 'Ten toes → plural "toes".', explanationVi: 'Mười ngón chân là số nhiều: "toes".' },
      { id: 'u3g2-9', question: 'These are my arms and these ___ my legs.', options: ['are', 'is', 'am', 'an'], answer: 'are', explanationEn: 'Both "arms" and "legs" are plural.', explanationVi: 'Cả "arms" và "legs" đều số nhiều nên dùng "are".' },
      { id: 'u3g2-10', question: 'Translate: "Đây là đôi chân của mình."', options: ['These are my legs.', 'This is my legs.', 'This is my nose.', 'These are my face.'], answer: 'These are my legs.', explanationEn: 'Correct: "These are my legs."', explanationVi: 'Đáp án đúng: "These are my legs."' },
    ],
  },
  {
    id: 'u3-gr-3',
    title: 'Set 3 · Choose This is / These are (10 Qs)',
    focus: 'Singular vs Plural Mix',
    questions: [
      { id: 'u3g3-1', question: '___ my nose.', options: ['This is', 'These are', 'This are', 'These is'], answer: 'This is', explanationEn: '1 nose → "This is".', explanationVi: '1 cái mũi → "This is".' },
      { id: 'u3g3-2', question: '___ my eyes.', options: ['These are', 'This is', 'This are', 'These is'], answer: 'These are', explanationEn: '2 eyes → "These are".', explanationVi: '2 con mắt → "These are".' },
      { id: 'u3g3-3', question: '___ my ears.', options: ['These are', 'This is', 'This are', 'These is'], answer: 'These are', explanationEn: '2 ears → "These are".', explanationVi: '2 cái tai → "These are".' },
      { id: 'u3g3-4', question: '___ my face.', options: ['This is', 'These are', 'This are', 'These is'], answer: 'This is', explanationEn: '1 face → "This is".', explanationVi: '1 khuôn mặt → "This is".' },
      { id: 'u3g3-5', question: '___ my feet.', options: ['These are', 'This is', 'This are', 'These is'], answer: 'These are', explanationEn: '"feet" is plural → "These are".', explanationVi: '"feet" là số nhiều (các bàn chân) → "These are".' },
      { id: 'u3g3-6', question: '___ my foot.', options: ['This is', 'These are', 'This are', 'These is'], answer: 'This is', explanationEn: '"foot" is singular → "This is".', explanationVi: '"foot" là số ít (1 bàn chân) → "This is".' },
      { id: 'u3g3-7', question: '___ my hands.', options: ['These are', 'This is', 'This are', 'These is'], answer: 'These are', explanationEn: '"hands" is plural → "These are".', explanationVi: '"hands" là số nhiều → "These are".' },
      { id: 'u3g3-8', question: '___ my mouth.', options: ['This is', 'These are', 'This are', 'These is'], answer: 'This is', explanationEn: '1 mouth → "This is".', explanationVi: '1 cái miệng → "This is".' },
      { id: 'u3g3-9', question: '___ my ten fingers.', options: ['These are', 'This is', 'This are', 'These is'], answer: 'These are', explanationEn: 'Ten fingers → plural "These are".', explanationVi: '10 ngón tay là số nhiều → "These are".' },
      { id: 'u3g3-10', question: '___ my body.', options: ['This is', 'These are', 'This are', 'These is'], answer: 'This is', explanationEn: '1 body → "This is".', explanationVi: '1 cơ thể là số ít → "This is".' },
    ],
  },
  {
    id: 'u3-gr-4',
    title: 'Set 4 · My Body Mastery (10 Qs)',
    focus: 'Mixed Review (Unit 3)',
    questions: [
      { id: 'u3g4-1', question: 'Which body part do you use to smell?', options: ['nose', 'ear', 'foot', 'hand'], answer: 'nose', explanationEn: 'We smell with our nose.', explanationVi: 'Ta dùng mũi (nose) để ngửi.' },
      { id: 'u3g4-2', question: 'Which body part do you use to hear?', options: ['ear', 'nose', 'mouth', 'toe'], answer: 'ear', explanationEn: 'We hear with our ears.', explanationVi: 'Ta dùng tai (ear) để nghe.' },
      { id: 'u3g4-3', question: 'Which body part do you use to see?', options: ['eye', 'arm', 'leg', 'foot'], answer: 'eye', explanationEn: 'We see with our eyes.', explanationVi: 'Ta dùng mắt (eye) để nhìn.' },
      { id: 'u3g4-4', question: 'How many fingers have you got?', options: ['ten fingers', 'one finger', 'two fingers', 'four fingers'], answer: 'ten fingers', explanationEn: 'Humans have ten fingers on two hands.', explanationVi: 'Chúng ta có mười ngón tay (ten fingers).' },
      { id: 'u3g4-5', question: 'What is the irregular plural of "foot"?', options: ['feet', 'foots', 'feets', 'footes'], answer: 'feet', explanationEn: '1 foot → 2 feet (no -s!).', explanationVi: 'Số nhiều bất quy tắc: 1 foot → 2 feet.' },
      { id: 'u3g4-6', question: 'Where are your toes?', options: ['at the end of your foot', 'on your face', 'on your arm', 'on your head'], answer: 'at the end of your foot', explanationEn: 'Toes are the digits at the end of the foot.', explanationVi: 'Ngón chân (toes) ở đầu bàn chân.' },
      { id: 'u3g4-7', question: 'Action verb: "put a finger or hand onto something":', options: ['touch', 'point', 'wash', 'stomp'], answer: 'touch', explanationEn: '"touch" = chạm vào.', explanationVi: 'Chạm vào trong tiếng Anh là "touch".' },
      { id: 'u3g4-8', question: 'Action verb: "direct a finger towards something":', options: ['point', 'touch', 'clap', 'hear'], answer: 'point', explanationEn: '"point" = chỉ vào.', explanationVi: 'Chỉ vào trong tiếng Anh là "point".' },
      { id: 'u3g4-9', question: 'Pick the sentence with NO grammar mistake:', options: ['These are my arms and these are my legs.', 'This is my arms and these are my nose.', 'These are my face.', 'This are my feet.'], answer: 'These are my arms and these are my legs.', explanationEn: 'Plural "arms" and "legs" both match "These are".', explanationVi: 'Câu đúng ngữ pháp: "These are my arms and these are my legs."' },
      { id: 'u3g4-10', question: 'Pick the sentence with NO grammar mistake:', options: ['This is my nose and this is my face.', 'These are my nose and face.', 'This is my ten fingers.', 'These is my legs.'], answer: 'This is my nose and this is my face.', explanationEn: 'Singular "nose" and "face" both match "This is".', explanationVi: 'Câu đúng ngữ pháp: "This is my nose and this is my face."' },
    ],
  },
];
