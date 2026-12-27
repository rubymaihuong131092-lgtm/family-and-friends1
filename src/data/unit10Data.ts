import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT10_SHEETS = {
  hairA: '/src/assets/images/u10_grid_hair_a_1798359977293.jpg',
  hairB: '/src/assets/images/u10_grid_hair_b_1798359977209.jpg',
  shapes: '/src/assets/images/u10_grid_shapes_1798359978469.jpg',
  extra: '/src/assets/images/u10_grid_extra_1798359977931.jpg',
} as const;

export const UNIT10_GRAMMAR_BANNER = '/src/assets/images/u10_grammar_banner_1798359980911.jpg';

export type Unit10SheetKey = keyof typeof UNIT10_SHEETS;

export const UNIT10_PHOTO_MAP: Record<string, { sheet: Unit10SheetKey; quad: SheetQuadrant }> = {
  curly: { sheet: 'hairA', quad: 'tl' },
  straight: { sheet: 'hairA', quad: 'tr' },
  blond: { sheet: 'hairA', quad: 'bl' },
  brown: { sheet: 'hairA', quad: 'br' },
  black: { sheet: 'hairB', quad: 'tl' },
  hair: { sheet: 'hairB', quad: 'tr' },
  eyes: { sheet: 'hairB', quad: 'bl' },
  friend: { sheet: 'hairB', quad: 'br' },
  square: { sheet: 'shapes', quad: 'tl' },
  circle: { sheet: 'shapes', quad: 'tr' },
  triangle: { sheet: 'shapes', quad: 'bl' },
  rectangle: { sheet: 'shapes', quad: 'br' },
  diamond: { sheet: 'extra', quad: 'tl' },
  side: { sheet: 'extra', quad: 'tr' },
  smooth: { sheet: 'extra', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 10 sheet */
export const UNIT10_VOCAB: VocabEntry[] = [
  { id: 1001, word: 'curly', ipa: '/ˈkɜː.li/', pos: 'adj.', definitionEn: 'Formed into curls or spirals (hair)', meaningVi: 'Xoăn (tóc)', example: "She's got curly hair.", exampleVi: 'Cô ấy có mái tóc xoăn.', visualType: 'noun', visualValue: 'curly' },
  { id: 1002, word: 'straight', ipa: '/streɪt/', pos: 'adj.', definitionEn: 'Without curls or bends (hair)', meaningVi: 'Thẳng (tóc)', example: "He hasn't got straight hair.", exampleVi: 'Anh ấy không có mái tóc thẳng.', visualType: 'noun', visualValue: 'straight' },
  { id: 1003, word: 'blond', ipa: '/blɒnd/', pos: 'adj.', definitionEn: 'Fair or yellow-coloured hair', meaningVi: 'Vàng hoe (tóc)', example: "He's got blond hair.", exampleVi: 'Anh ấy có mái tóc vàng hoe.', visualType: 'noun', visualValue: 'blond' },
  { id: 1004, word: 'brown', ipa: '/braʊn/', pos: 'adj.', definitionEn: 'Having the colour of dark wood or earth', meaningVi: 'Nâu', example: 'She has got brown eyes.', exampleVi: 'Cô ấy có đôi mắt màu nâu.', visualType: 'noun', visualValue: 'brown' },
  { id: 1005, word: 'black', ipa: '/blæk/', pos: 'adj.', definitionEn: 'Having the darkest colour', meaningVi: 'Đen', example: "He's got short black hair.", exampleVi: 'Anh ấy có mái tóc ngắn màu đen.', visualType: 'noun', visualValue: 'black' },
  { id: 1006, word: 'square', ipa: '/skweər/', pos: 'n.', definitionEn: 'A shape with four equal sides and right angles', meaningVi: 'Hình vuông', example: "It's got four sides. It's a square!", exampleVi: 'Nó có bốn cạnh. Nó là một hình vuông!', visualType: 'noun', visualValue: 'square' },
  { id: 1007, word: 'circle', ipa: '/ˈsɜː.kəl/', pos: 'n.', definitionEn: 'A round shape formed by a curved line', meaningVi: 'Hình tròn', example: "It hasn't got sides. It's a circle!", exampleVi: 'Nó không có cạnh nào. Nó là một hình tròn!', visualType: 'noun', visualValue: 'circle' },
  { id: 1008, word: 'triangle', ipa: '/ˈtraɪ.æŋ.ɡəl/', pos: 'n.', definitionEn: 'A geometric shape with three sides', meaningVi: 'Hình tam giác', example: "It's got three sides. It's a triangle!", exampleVi: 'Nó có ba cạnh. Nó là một hình tam giác!', visualType: 'noun', visualValue: 'triangle' },
  { id: 1009, word: 'rectangle', ipa: '/ˈrek.tæŋ.ɡəl/', pos: 'n.', definitionEn: 'A shape with four sides, two long and two short', meaningVi: 'Hình chữ nhật', example: "It's a rectangle with four sides.", exampleVi: 'Nó là một hình chữ nhật có bốn cạnh.', visualType: 'noun', visualValue: 'rectangle' },
  { id: 1010, word: 'diamond', ipa: '/ˈdaɪə.mənd/', pos: 'n.', definitionEn: 'A shape with four straight equal sides forming a rhombus', meaningVi: 'Hình thoi', example: 'Look at the diamond shape.', exampleVi: 'Hãy nhìn hình thoi kìa.', visualType: 'noun', visualValue: 'diamond' },
  { id: 1011, word: 'friend', ipa: '/frend/', pos: 'n.', definitionEn: 'A person whom one knows and likes', meaningVi: 'Bạn bè', example: "I've got a new friend.", exampleVi: 'Mình có một người bạn mới.', visualType: 'noun', visualValue: 'friend' },
  { id: 1012, word: 'hair', ipa: '/heər/', pos: 'n.', definitionEn: 'Fine strands growing on the head', meaningVi: 'Tóc', example: "She's got long blond hair.", exampleVi: 'Cô ấy có mái tóc dài màu vàng hoe.', visualType: 'noun', visualValue: 'hair' },
  { id: 1013, word: 'eyes', ipa: '/aɪz/', pos: 'n.', definitionEn: 'The organs of sight', meaningVi: 'Mắt (số nhiều)', example: 'She has got blue eyes.', exampleVi: 'Cô ấy có đôi mắt màu xanh dương.', visualType: 'noun', visualValue: 'eyes' },
  { id: 1014, word: 'side', ipa: '/saɪd/', pos: 'n.', definitionEn: 'A straight line forming part of a polygon shape', meaningVi: 'Cạnh (hình học)', example: 'A square has got four sides.', exampleVi: 'Một hình vuông có bốn cạnh.', visualType: 'noun', visualValue: 'side' },
  { id: 1015, word: 'smooth', ipa: '/smuːð/', pos: 'adj.', definitionEn: 'Having an even surface without roughness', meaningVi: 'Mịn, mượt', example: 'A circle is smooth and round.', exampleVi: 'Một hình tròn thì mịn mượt và tròn.', visualType: 'noun', visualValue: 'smooth' },
];

export const UNIT10_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u10c1', phrase: 'long curly hair', ipa: '/lɒŋ ˈkɜː.li heər/', category: 'Appearance', definitionEn: 'Long hair full of curls', meaningVi: 'Mái tóc xoăn dài', example: "She's got long curly hair and blue eyes.", exampleVi: 'Cô ấy có mái tóc xoăn dài và đôi mắt xanh dương.' },
  { id: 'u10c2', phrase: 'short black hair', ipa: '/ʃɔːt blæk heər/', category: 'Appearance', definitionEn: 'Short hair that is black in colour', meaningVi: 'Mái tóc ngắn màu đen', example: "He's got short black hair.", exampleVi: 'Anh ấy có mái tóc ngắn màu đen.' },
  { id: 'u10c3', phrase: 'straight hair', ipa: '/streɪt heər/', category: 'Appearance', definitionEn: 'Hair that is flat without curls', meaningVi: 'Mái tóc thẳng', example: "He hasn't got straight hair.", exampleVi: 'Anh ấy không có mái tóc thẳng.' },
  { id: 'u10c4', phrase: 'long blond hair', ipa: '/lɒŋ blɒnd heər/', category: 'Appearance', definitionEn: 'Long fair golden hair', meaningVi: 'Mái tóc dài màu vàng hoe', example: "She's got long blond hair.", exampleVi: 'Cô ấy có mái tóc dài màu vàng hoe.' },
  { id: 'u10c5', phrase: 'blue eyes', ipa: '/bluː aɪz/', category: 'Appearance', definitionEn: 'A pair of eyes that are blue', meaningVi: 'Đôi mắt màu xanh dương', example: 'She has got blue eyes.', exampleVi: 'Cô ấy có đôi mắt màu xanh dương.' },
  { id: 'u10c6', phrase: 'brown eyes', ipa: '/braʊn aɪz/', category: 'Appearance', definitionEn: 'A pair of warm brown eyes', meaningVi: 'Đôi mắt màu nâu', example: 'She has got brown eyes.', exampleVi: 'Cô ấy có đôi mắt màu nâu.' },
  { id: 'u10c7', phrase: 'a new friend', ipa: '/ə njuː frend/', category: 'People', definitionEn: 'A friend you have just met', meaningVi: 'Một người bạn mới', example: "I've got a new friend at school.", exampleVi: 'Mình có một người bạn mới ở trường.' },
  { id: 'u10c8', phrase: 'four sides', ipa: '/fɔː saɪdz/', category: 'Shape', definitionEn: 'Having four straight edges', meaningVi: 'Bốn cạnh', example: "It's got four sides. It's a square!", exampleVi: 'Nó có bốn cạnh. Nó là một hình vuông!' },
  { id: 'u10c9', phrase: 'three sides', ipa: '/θriː saɪdz/', category: 'Shape', definitionEn: 'Having three straight edges', meaningVi: 'Ba cạnh', example: "It's got three sides. It's a triangle!", exampleVi: 'Nó có ba cạnh. Nó là một hình tam giác!' },
  { id: 'u10c10', phrase: 'smooth and round', ipa: '/smuːð ənd raʊnd/', category: 'Shape', definitionEn: 'Even surface with a circular curve', meaningVi: 'Mịn mượt và tròn', example: 'A circle is smooth and round.', exampleVi: 'Một hình tròn thì mịn mượt và tròn.' },
  { id: 'u10c11', phrase: 'diamond shape', ipa: '/ˈdaɪə.mənd ʃeɪp/', category: 'Shape', definitionEn: 'A rhombus shape standing on a point', meaningVi: 'Hình thoi', example: 'Look at the diamond shape.', exampleVi: 'Hãy nhìn hình thoi kìa.' },
  { id: 'u10c12', phrase: "it's a square", ipa: '/ɪts ə skweər/', category: 'Shape', definitionEn: 'Identifying a four-equal-sided shape', meaningVi: 'Đó là một hình vuông', example: "It's got four sides; it's a square.", exampleVi: 'Nó có bốn cạnh; đó là hình vuông.' },
  { id: 'u10c13', phrase: "it's a circle", ipa: '/ɪts ə ˈsɜː.kəl/', category: 'Shape', definitionEn: 'Identifying a round shape with no sides', meaningVi: 'Đó là một hình tròn', example: "It hasn't got sides. It's a circle!", exampleVi: 'Nó không có cạnh nào. Đó là hình tròn!' },
  { id: 'u10c14', phrase: "it's a triangle", ipa: '/ɪts ə ˈtraɪ.æŋ.ɡəl/', category: 'Shape', definitionEn: 'Identifying a three-sided shape', meaningVi: 'Đó là một hình tam giác', example: "Count the edges: it's a triangle.", exampleVi: 'Đếm các cạnh đi: đó là hình tam giác.' },
  { id: 'u10c15', phrase: 'a rectangle with four sides', ipa: '/ə ˈrek.tæŋ.ɡəl wɪð fɔː saɪdz/', category: 'Shape', definitionEn: 'A rectangle made of 2 long and 2 short sides', meaningVi: 'Một hình chữ nhật có bốn cạnh', example: "It's a rectangle with four sides.", exampleVi: 'Đó là một hình chữ nhật có bốn cạnh.' },
  { id: 'u10c16', phrase: "she's got", ipa: '/ʃiːz ɡɒt/', category: 'Grammar', definitionEn: 'Short form of She has got (positive)', meaningVi: 'Cô ấy có', example: "She's got curly hair.", exampleVi: 'Cô ấy có mái tóc xoăn.' },
  { id: 'u10c17', phrase: "he's got", ipa: '/hiːz ɡɒt/', category: 'Grammar', definitionEn: 'Short form of He has got (positive)', meaningVi: 'Anh ấy có', example: "He's got blond hair.", exampleVi: 'Anh ấy có mái tóc vàng hoe.' },
  { id: 'u10c18', phrase: "it's got", ipa: '/ɪts ɡɒt/', category: 'Grammar', definitionEn: 'Short form of It has got (for shapes/things)', meaningVi: 'Nó có', example: "It's got three sides.", exampleVi: 'Nó có ba cạnh.' },
  { id: 'u10c19', phrase: "he hasn't got", ipa: '/hiː ˈhæz.ənt ɡɒt/', category: 'Grammar', definitionEn: 'Negative: He has not got', meaningVi: 'Anh ấy không có', example: "He hasn't got straight hair.", exampleVi: 'Anh ấy không có mái tóc thẳng.' },
  { id: 'u10c20', phrase: "it hasn't got sides", ipa: '/ɪt ˈhæz.ənt ɡɒt saɪdz/', category: 'Grammar', definitionEn: 'Describing a circle with zero straight sides', meaningVi: 'Nó không có cạnh nào', example: "It hasn't got sides. It's a circle!", exampleVi: 'Nó không có cạnh nào. Nó là hình tròn!' },
];

export const UNIT10_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u10t1', promptVi: 'Cô ấy có mái tóc xoăn dài.', tokens: ["She's", 'got', 'long curly', 'hair.'], sentence: "She's got long curly hair." },
  { id: 'u10t2', promptVi: 'Anh ấy không có mái tóc thẳng.', tokens: ['He', "hasn't got", 'straight', 'hair.'], sentence: "He hasn't got straight hair." },
  { id: 'u10t3', promptVi: 'Nó có bốn cạnh. Nó là hình vuông.', tokens: ["It's got", 'four sides.', "It's", 'a square.'], sentence: "It's got four sides. It's a square." },
  { id: 'u10t4', promptVi: 'Nó có ba cạnh. Nó là hình tam giác!', tokens: ["It's got", 'three sides.', "It's", 'a triangle!'], sentence: "It's got three sides. It's a triangle!" },
  { id: 'u10t5', promptVi: 'Cô ấy có đôi mắt màu nâu.', tokens: ['She', 'has got', 'brown', 'eyes.'], sentence: 'She has got brown eyes.' },
  { id: 'u10t6', promptVi: 'Anh ấy có mái tóc ngắn màu đen.', tokens: ["He's", 'got', 'short black', 'hair.'], sentence: "He's got short black hair." },
  { id: 'u10t7', promptVi: 'Mình có một người bạn mới.', tokens: ["I've", 'got', 'a new', 'friend.'], sentence: "I've got a new friend." },
  { id: 'u10t8', promptVi: 'Hình tròn thì mịn mượt và tròn.', tokens: ['A circle', 'is', 'smooth', 'and round.'], sentence: 'A circle is smooth and round.' },
];

export const UNIT10_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u10-col-1',
    title: 'Set 1: Describing Hair & Eyes',
    questions: [
      { id: 'u10cq1', question: 'Nghĩa đúng của "long curly hair" là gì?', options: ['Mái tóc xoăn dài', 'Mái tóc ngắn màu đen', 'Mái tóc thẳng dài', 'Đôi mắt màu nâu'], answer: 'Mái tóc xoăn dài', explanationEn: 'long = dài; curly = xoăn; hair = tóc.', explanationVi: 'long curly hair = mái tóc xoăn dài.' },
      { id: 'u10cq2', question: 'Chọn cụm từ chỉ "mái tóc ngắn màu đen":', options: ['short black hair', 'long blond hair', 'blue eyes', 'straight hair'], answer: 'short black hair', explanationEn: 'short = ngắn; black = đen; hair = tóc.', explanationVi: 'short black hair = mái tóc ngắn màu đen.' },
      { id: 'u10cq3', question: '"She has got blue eyes." nghĩa là:', options: ['Cô ấy có đôi mắt màu xanh dương.', 'Cô ấy có mái tóc vàng hoe.', 'Anh ấy có mái tóc thẳng.', 'Mình có một người bạn mới.'], answer: 'Cô ấy có đôi mắt màu xanh dương.', explanationEn: 'Blue eyes = eyes that are blue in colour.', explanationVi: 'blue eyes = đôi mắt màu xanh dương.' },
      { id: 'u10cq4', question: 'Trái nghĩa với "curly hair" là:', options: ['straight hair', 'brown eyes', 'new friend', 'four sides'], answer: 'straight hair', explanationEn: 'Curly (xoăn) is opposite to straight (thẳng).', explanationVi: 'curly (tóc xoăn) trái nghĩa với straight (tóc thẳng).' },
      { id: 'u10cq5', question: 'Cụm từ "a new friend" có nghĩa là:', options: ['Một người bạn mới', 'Một hình vuông nhỏ', 'Đôi mắt nâu', 'Mái tóc dài'], answer: 'Một người bạn mới', explanationEn: 'New = mới; friend = người bạn.', explanationVi: 'a new friend = một người bạn mới.' },
    ],
  },
  {
    id: 'u10-col-2',
    title: 'Set 2: Shapes & Sides',
    questions: [
      { id: 'u10cq6', question: '"It\'s got four sides. It\'s a square!" mô tả hình nào?', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình thoi'], answer: 'Hình vuông', explanationEn: 'A square has four equal straight sides.', explanationVi: 'square = hình vuông (có bốn cạnh bằng nhau).' },
      { id: 'u10cq7', question: 'Hình nào "hasn\'t got sides" (không có cạnh nào)?', options: ['circle', 'square', 'triangle', 'rectangle'], answer: 'circle', explanationEn: 'A circle is smooth and round with zero straight sides.', explanationVi: 'circle (hình tròn) không có cạnh thẳng nào.' },
      { id: 'u10cq8', question: '"It\'s got three sides." là hình nào?', options: ['triangle', 'rectangle', 'diamond', 'square'], answer: 'triangle', explanationEn: 'A triangle always has three sides.', explanationVi: 'triangle (hình tam giác) có 3 cạnh.' },
      { id: 'u10cq9', question: 'Nghĩa đúng của "diamond shape" là:', options: ['Hình thoi', 'Hình chữ nhật', 'Hình tròn', 'Hình vuông'], answer: 'Hình thoi', explanationEn: 'Diamond shape = rhombus shape.', explanationVi: 'diamond = hình thoi.' },
      { id: 'u10cq10', question: '"A circle is smooth and round." nghĩa là:', options: ['Hình tròn thì mịn mượt và tròn.', 'Hình vuông có bốn cạnh.', 'Hình chữ nhật có hai cạnh dài.', 'Anh ấy có tóc vàng hoe.'], answer: 'Hình tròn thì mịn mượt và tròn.', explanationEn: 'Smooth = mịn mượt; round = tròn.', explanationVi: 'smooth and round = mịn mượt và tròn.' },
    ],
  },
  {
    id: 'u10-col-3',
    title: 'Set 3: Grammar Phrases',
    questions: [
      { id: 'u10cq11', question: 'Chọn dạng đúng cho "Cô ấy có":', options: ["she's got", "he's got", "it's got", "she's aren't"], answer: "she's got", explanationEn: "She's got = She has got.", explanationVi: "she's got = cô ấy có." },
      { id: 'u10cq12', question: 'Dùng cụm nào khi nói về hình khối?', options: ["it's got", "she's got", "he's got", 'brown eyes'], answer: "it's got", explanationEn: "Use \"it's got\" for objects and shapes.", explanationVi: "it's got dùng cho đồ vật và hình khối (nó có...)." },
      { id: 'u10cq13', question: 'Nghĩa của "he hasn\'t got" là:', options: ['Anh ấy không có', 'Anh ấy có', 'Cô ấy không có', 'Nó có ba cạnh'], answer: 'Anh ấy không có', explanationEn: "hasn't got = has not got (negative).", explanationVi: "he hasn't got = anh ấy không có." },
      { id: 'u10cq14', question: 'Hoàn thành: "It\'s a ___ with four sides (two long, two short)."', options: ['rectangle', 'circle', 'triangle', 'friend'], answer: 'rectangle', explanationEn: 'A rectangle has two long sides and two short sides.', explanationVi: 'rectangle = hình chữ nhật (2 cạnh dài, 2 cạnh ngắn).' },
      { id: 'u10cq15', question: 'Cụm từ nào chỉ "mái tóc dài màu vàng hoe"?', options: ['long blond hair', 'short black hair', 'brown eyes', 'smooth and round'], answer: 'long blond hair', explanationEn: 'blond = yellow/fair hair colour.', explanationVi: 'blond = màu vàng hoe (tóc).' },
    ],
  },
  {
    id: 'u10-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u10cq16', question: 'Chọn cặp từ miêu tả tóc đúng:', options: ['curly – straight', 'square – circle', 'brown – side', 'friend – smooth'], answer: 'curly – straight', explanationEn: 'Curly and straight describe hair textures.', explanationVi: 'curly (xoăn) và straight (thẳng) đều miêu tả mái tóc.' },
      { id: 'u10cq17', question: 'Chọn nghĩa đúng của "side":', options: ['Cạnh (hình học)', 'Hình thoi', 'Mịn mượt', 'Đôi mắt'], answer: 'Cạnh (hình học)', explanationEn: 'A side is a straight edge of a shape.', explanationVi: 'side = cạnh (của một hình).' },
      { id: 'u10cq18', question: 'Nghĩa đúng của "brown eyes" là:', options: ['Đôi mắt màu nâu', 'Đôi mắt màu xanh', 'Mái tóc màu nâu', 'Bạn mới'], answer: 'Đôi mắt màu nâu', explanationEn: 'Brown = màu nâu; eyes = mắt.', explanationVi: 'brown eyes = đôi mắt màu nâu.' },
      { id: 'u10cq19', question: 'Cụm từ "it hasn\'t got sides" nói về hình nào?', options: ['circle', 'square', 'triangle', 'diamond'], answer: 'circle', explanationEn: 'Only a circle has no straight sides.', explanationVi: 'Chỉ có hình tròn (circle) là không có cạnh thẳng.' },
      { id: 'u10cq20', question: 'Chọn nghĩa đúng của "smooth":', options: ['Mịn, mượt', 'Thẳng', 'Xoăn', 'Vàng hoe'], answer: 'Mịn, mượt', explanationEn: 'Smooth means having an even, soft surface.', explanationVi: 'smooth = mịn, mượt.' },
    ],
  },
];

export const UNIT10_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u10-gr-1',
    title: "Set 1: He's / She's / It's got",
    focus: 'Positive Descriptions',
    questions: [
      { id: 'u10gq1', question: "She ___ got long curly hair.", options: ["'s", "'ve", 'is', 'are'], answer: "'s", explanationEn: "With He/She/It, use 's got (= has got).", explanationVi: "Với He/She/It dùng 's got (= has got)." },
      { id: 'u10gq2', question: "He's ___ short black hair.", options: ['got', 'get', 'has', 'is'], answer: 'got', explanationEn: "Fixed structure: He's + got + [adj + noun].", explanationVi: "Cấu trúc: He's + got + [tính từ + danh từ]." },
      { id: 'u10gq3', question: "___ got four sides. It's a square!", options: ["It's", "He's", "She's", "I've"], answer: "It's", explanationEn: "Use \"It's got\" for shapes and objects.", explanationVi: "Nói về hình vuông (đồ vật/hình khối) dùng \"It's got\"." },
      { id: 'u10gq4', question: 'She has got blue ___.', options: ['eyes', 'square', 'circle', 'side'], answer: 'eyes', explanationEn: 'Blue describes the colour of eyes.', explanationVi: 'blue eyes = đôi mắt màu xanh dương.' },
      { id: 'u10gq5', question: "___ got blond hair. He is my new friend.", options: ["He's", "She's", "It's", "We're"], answer: "He's", explanationEn: "Sentence 2 says \"He is\", so use \"He's got\".", explanationVi: "Câu sau có \"He\" nên chọn \"He's got\"." },
      { id: 'u10gq6', question: "___ got brown eyes. She is very kind.", options: ["She's", "He's", "It's", "They're"], answer: "She's", explanationEn: "Sentence 2 says \"She is\", so use \"She's got\".", explanationVi: "Câu sau có \"She\" nên chọn \"She's got\"." },
      { id: 'u10gq7', question: "It's got three ___. It's a triangle.", options: ['sides', 'eyes', 'hair', 'friends'], answer: 'sides', explanationEn: 'A triangle has three straight sides.', explanationVi: 'three sides = ba cạnh.' },
      { id: 'u10gq8', question: 'Dạng viết đầy đủ của "She\'s got" trong bài này là:', options: ['She has got', 'She is got', 'She have got', 'She was got'], answer: 'She has got', explanationEn: "In \"'s got\", 's stands for \"has\".", explanationVi: "Trong cấu trúc sở hữu \"'s got\", 's viết tắt của \"has\"." },
      { id: 'u10gq9', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["She's got curly hair.", "She've got curly hair.", 'She got curly hair is.', "She's hair got curly."], answer: "She's got curly hair.", explanationEn: "She takes 's got (= has got).", explanationVi: "She + 's got + curly hair." },
      { id: 'u10gq10', question: 'Hoàn thành: "It\'s got four sides. It\'s a ___."', options: ['square', 'circle', 'hair', 'smooth'], answer: 'square', explanationEn: 'A square has four sides.', explanationVi: 'square (hình vuông) có bốn cạnh.' },
    ],
  },
  {
    id: 'u10-gr-2',
    title: "Set 2: He / She / It hasn't got",
    focus: 'Negative Descriptions',
    questions: [
      { id: 'u10gq11', question: "He ___ got straight hair. (không có)", options: ["hasn't", "haven't", "isn't", "aren't"], answer: "hasn't", explanationEn: "Negative for He/She/It is \"hasn't got\".", explanationVi: "Với He/She/It phủ định dùng \"hasn't got\"." },
      { id: 'u10gq12', question: "It ___ got sides. It's a circle!", options: ["hasn't", "haven't", "'s", 'is'], answer: "hasn't", explanationEn: "A circle has zero straight sides -> It hasn't got sides.", explanationVi: "Hình tròn không có cạnh => It hasn't got sides." },
      { id: 'u10gq13', question: "She ___ got black hair. She's got blond hair.", options: ["hasn't", "haven't", "isn't", "'s"], answer: "hasn't", explanationEn: "She has blond hair, so she hasn't got black hair.", explanationVi: "Cô ấy tóc vàng hoe nên không có tóc đen: hasn't got." },
      { id: 'u10gq14', question: "Dạng viết đầy đủ của \"hasn't got\" là:", options: ['has not got', 'have not got', 'is not got', 'are not got'], answer: 'has not got', explanationEn: "hasn't = has not.", explanationVi: "hasn't là viết tắt của has not." },
      { id: 'u10gq15', question: "He ___ got blue eyes. He's got brown eyes.", options: ["hasn't", "haven't", "isn't", 'has'], answer: "hasn't", explanationEn: "Contrast requires negative \"hasn't got\".", explanationVi: "Câu sau nói mắt nâu nên câu trước phủ định: hasn't got." },
      { id: 'u10gq16', question: "It ___ got three sides. It's a rectangle.", options: ["hasn't", "haven't", "'s", 'are'], answer: "hasn't", explanationEn: "A rectangle has 4 sides, not 3.", explanationVi: "Hình chữ nhật có 4 cạnh nên không phải 3 cạnh: hasn't got." },
      { id: 'u10gq17', question: "She's got curly hair. She ___ got straight hair.", options: ["hasn't", "haven't", 'is', 'has'], answer: "hasn't", explanationEn: "Curly is opposite to straight.", explanationVi: "Đã có tóc xoăn thì không có tóc thẳng: hasn't got." },
      { id: 'u10gq18', question: "A diamond ___ got three sides. It's got four sides.", options: ["hasn't", "haven't", 'is', 'are'], answer: "hasn't", explanationEn: "A diamond has 4 sides, so it hasn't got 3.", explanationVi: "Hình thoi có 4 cạnh => hasn't got three sides." },
      { id: 'u10gq19', question: 'Chọn câu sai cần sửa:', options: ["He haven't got straight hair.", "He hasn't got straight hair.", "She hasn't got blond hair.", "It hasn't got sides."], answer: "He haven't got straight hair.", explanationEn: "Singular \"He\" takes \"hasn't\", not \"haven't\".", explanationVi: "Chủ ngữ \"He\" phải dùng \"hasn't\", không dùng \"haven't\"." },
      { id: 'u10gq20', question: 'Sắp xếp câu: "got / sides / hasn\'t / It / ."', options: ["It hasn't got sides.", "Hasn't It got sides.", "It got hasn't sides.", "Sides It hasn't got."], answer: "It hasn't got sides.", explanationEn: "Order: It + hasn't + got + sides.", explanationVi: "Thứ tự chuẩn: It hasn't got sides." },
    ],
  },
  {
    id: 'u10-gr-3',
    title: 'Set 3: Adjective Order & Shapes',
    focus: 'Length / Style / Colour + Noun',
    questions: [
      { id: 'u10gq21', question: 'Chọn trật tự đúng: "mái tóc xoăn dài"', options: ['long curly hair', 'hair curly long', 'curly hair long', 'long hair curly'], answer: 'long curly hair', explanationEn: 'Order: [length] + [style] + [noun] = long curly hair.', explanationVi: 'Thứ tự tính từ: [độ dài] + [kiểu] + [danh từ] => long curly hair.' },
      { id: 'u10gq22', question: 'Chọn trật tự đúng: "mái tóc ngắn màu đen"', options: ['short black hair', 'black hair short', 'hair black short', 'short hair black'], answer: 'short black hair', explanationEn: 'Order: [length] + [colour] + [noun].', explanationVi: 'Thứ tự: [ngắn/dài] + [màu sắc] + [danh từ] => short black hair.' },
      { id: 'u10gq23', question: 'Which shape has got THREE sides?', options: ['triangle', 'square', 'rectangle', 'circle'], answer: 'triangle', explanationEn: 'Triangle = 3 sides.', explanationVi: 'triangle (hình tam giác) có 3 cạnh.' },
      { id: 'u10gq24', question: 'Which shape has got NO sides?', options: ['circle', 'square', 'diamond', 'triangle'], answer: 'circle', explanationEn: 'Circle is round and smooth with no straight sides.', explanationVi: 'circle (hình tròn) không có cạnh nào.' },
      { id: 'u10gq25', question: 'Which shape has four EQUAL sides and right angles?', options: ['square', 'triangle', 'circle', 'rectangle'], answer: 'square', explanationEn: 'A square has four equal sides.', explanationVi: 'square (hình vuông) có 4 cạnh bằng nhau và 4 góc vuông.' },
      { id: 'u10gq26', question: 'Which shape has two long sides and two short sides?', options: ['rectangle', 'triangle', 'circle', 'diamond'], answer: 'rectangle', explanationEn: 'Rectangle = 2 long sides + 2 short sides.', explanationVi: 'rectangle (hình chữ nhật) có 2 cạnh dài, 2 cạnh ngắn.' },
      { id: 'u10gq27', question: 'A ___ is smooth and round.', options: ['circle', 'square', 'triangle', 'rectangle'], answer: 'circle', explanationEn: 'Circle is smooth and round.', explanationVi: 'A circle is smooth and round.' },
      { id: 'u10gq28', question: 'Look at the ___ shape. It looks like a kite!', options: ['diamond', 'circle', 'hair', 'friend'], answer: 'diamond', explanationEn: 'A kite looks like a diamond (rhombus).', explanationVi: 'diamond = hình thoi (giống con diều).' },
      { id: 'u10gq29', question: 'Chọn từ dùng cho "tóc vàng hoe":', options: ['blond', 'black', 'brown', 'smooth'], answer: 'blond', explanationEn: 'Blond = golden/fair yellow hair.', explanationVi: 'blond = vàng hoe.' },
      { id: 'u10gq30', question: "I've got a new ___. She has got brown eyes.", options: ['friend', 'side', 'square', 'circle'], answer: 'friend', explanationEn: 'A friend is a person whom you know and like.', explanationVi: 'friend = người bạn.' },
    ],
  },
  {
    id: 'u10-gr-4',
    title: 'Set 4: Unit 10 Mastery Challenge',
    focus: 'Full Appearance & Shapes Review',
    questions: [
      { id: 'u10gq31', question: 'Chọn câu ĐÚNG hoàn toàn:', options: ["She's got long curly hair and blue eyes.", "She've got hair long curly and eyes blue.", "She got curly long hair and blue eyes.", "She isn't got straight hair."], answer: "She's got long curly hair and blue eyes.", explanationEn: "Matches Unit 10's key grammar example.", explanationVi: "Câu chuẩn Unit 10: She's got long curly hair and blue eyes." },
      { id: 'u10gq32', question: "It's got four sides; it's a ___.", options: ['square', 'circle', 'triangle', 'smooth'], answer: 'square', explanationEn: 'Square has four sides.', explanationVi: 'square = hình vuông.' },
      { id: 'u10gq33', question: "I ___ got a new friend, and he ___ got blond hair.", options: ["'ve / 's", "'s / 've", 'is / are', 'am / has'], answer: "'ve / 's", explanationEn: "I takes 've got; he takes 's got.", explanationVi: "I đi với 've got; he đi với 's got." },
      { id: 'u10gq34', question: 'Dịch: "Anh ấy không có mái tóc thẳng."', options: ["He hasn't got straight hair.", "He's got straight hair.", "She hasn't got curly hair.", "It hasn't got sides."], answer: "He hasn't got straight hair.", explanationEn: "Matches Unit 10 negative example.", explanationVi: "He hasn't got straight hair. = Anh ấy không có mái tóc thẳng." },
      { id: 'u10gq35', question: 'Sắp xếp: "got / sides / It\'s / three / ."', options: ["It's got three sides.", "Three sides It's got.", "It's three got sides.", "Got it's three sides."], answer: "It's got three sides.", explanationEn: "Pattern: It's + got + three + sides.", explanationVi: "Thứ tự chuẩn: It's got three sides." },
      { id: 'u10gq36', question: 'Chọn nhóm chỉ có HÌNH KHỐI (shapes):', options: ['square, circle, triangle, diamond', 'curly, straight, blond, brown', 'hair, eyes, friend, smooth', 'apple, banana, pear, orange'], answer: 'square, circle, triangle, diamond', explanationEn: 'All four words are geometric shapes.', explanationVi: 'Cả 4 từ đều là tên hình khối.' },
      { id: 'u10gq37', question: 'Chọn nhóm chỉ có TÍNH TỪ MIÊU TẢ TÓC/MẮT:', options: ['curly, straight, blond, brown', 'square, circle, side, triangle', 'rectangle, diamond, smooth, side', 'kitchen, bedroom, garden, flat'], answer: 'curly, straight, blond, brown', explanationEn: 'All four are adjectives describing appearance.', explanationVi: 'Cả 4 từ đều là tính từ miêu tả ngoại hình.' },
      { id: 'u10gq38', question: "A rectangle ___ got four sides.", options: ['has', 'have', 'is', 'are'], answer: 'has', explanationEn: 'Singular subject "A rectangle" takes "has got".', explanationVi: 'A rectangle (số ít) đi với "has got".' },
      { id: 'u10gq39', question: 'She ___ got short hair. She has got long hair.', options: ["hasn't", "haven't", "isn't", 'has'], answer: "hasn't", explanationEn: 'Opposite of long hair -> hasn’t got short hair.', explanationVi: 'Câu sau nói tóc dài nên câu trước phủ định: hasn’t got.' },
      { id: 'u10gq40', question: 'Which sentence is about a CIRCLE?', options: ["It's smooth and round. It hasn't got sides.", "It's got three sides.", "It's got four equal sides.", "She's got curly hair."], answer: "It's smooth and round. It hasn't got sides.", explanationEn: 'A circle is smooth, round, and has no sides.', explanationVi: 'Hình tròn thì mịn mượt, tròn và không có cạnh nào.' },
    ],
  },
];
