import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT15_SHEETS = {
  beach1: '/src/assets/images/u15_grid_beach1_1798370487604.jpg',
  beach2: '/src/assets/images/u15_grid_beach2_1798370487906.jpg',
  beach3: '/src/assets/images/u15_grid_beach3_1798370489796.jpg',
  beach4: '/src/assets/images/u15_grid_beach4_1798370490103.jpg',
} as const;

export const UNIT15_GRAMMAR_BANNER = '/src/assets/images/u15_grammar_banner_1798370491299.jpg';

export type Unit15SheetKey = keyof typeof UNIT15_SHEETS;

export const UNIT15_PHOTO_MAP: Record<string, { sheet: Unit15SheetKey; quad: SheetQuadrant }> = {
  sandcastle: { sheet: 'beach1', quad: 'tl' },
  beach: { sheet: 'beach1', quad: 'tr' },
  crab: { sheet: 'beach1', quad: 'bl' },
  boat: { sheet: 'beach1', quad: 'br' },
  shell: { sheet: 'beach2', quad: 'tl' },
  'sun cream': { sheet: 'beach2', quad: 'tr' },
  sunglasses: { sheet: 'beach2', quad: 'bl' },
  sea: { sheet: 'beach2', quad: 'br' },
  'ice lolly': { sheet: 'beach3', quad: 'tl' },
  towel: { sheet: 'beach3', quad: 'tr' },
  make: { sheet: 'beach3', quad: 'bl' },
  find: { sheet: 'beach3', quad: 'br' },
  listen: { sheet: 'beach4', quad: 'tl' },
  wave: { sheet: 'beach4', quad: 'tr' },
  holiday: { sheet: 'beach4', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 15 sheet */
export const UNIT15_VOCAB: VocabEntry[] = [
  { id: 1501, word: 'sandcastle', ipa: '/ˈsændˌkɑː.səl/', pos: 'n.', definitionEn: 'A model castle made out of wet sand', meaningVi: 'Lâu đài cát', example: "Let's make a sandcastle!", exampleVi: 'Chúng mình cùng xây lâu đài cát nhé!', visualType: 'noun', visualValue: 'sandcastle' },
  { id: 1502, word: 'beach', ipa: '/biːtʃ/', pos: 'n.', definitionEn: 'A sandy shore beside the sea', meaningVi: 'Bãi biển', example: 'We are at the beach today.', exampleVi: 'Hôm nay chúng mình ở bãi biển.', visualType: 'noun', visualValue: 'beach' },
  { id: 1503, word: 'crab', ipa: '/kræb/', pos: 'n.', definitionEn: 'A sea creature with a hard shell and claws', meaningVi: 'Con cua', example: 'Let me find crabs on the sand.', exampleVi: 'Để mình tìm những chú cua trên cát nhé.', visualType: 'noun', visualValue: 'crab' },
  { id: 1504, word: 'boat', ipa: '/bəʊt/', pos: 'n.', definitionEn: 'A small vessel for water travel', meaningVi: 'Con thuyền', example: "Let's go in a boat.", exampleVi: 'Chúng mình cùng đi thuyền nhé.', visualType: 'noun', visualValue: 'boat' },
  { id: 1505, word: 'shell', ipa: '/ʃel/', pos: 'n.', definitionEn: 'Hard outer covering of sea animals', meaningVi: 'Vỏ ốc, vỏ sò', example: "I've got a pink shell.", exampleVi: 'Mình có một chiếc vỏ sò màu hồng.', visualType: 'noun', visualValue: 'shell' },
  { id: 1506, word: 'sun cream', ipa: '/ˈsʌn kriːm/', pos: 'n.', definitionEn: 'Lotion protecting skin from sunlight', meaningVi: 'Kem chống nắng', example: "Let's put on sun cream.", exampleVi: 'Chúng mình cùng thoa kem chống nắng nhé.', visualType: 'noun', visualValue: 'sun cream' },
  { id: 1507, word: 'sunglasses', ipa: '/ˈsʌnˌɡlɑː.sɪz/', pos: 'n.', definitionEn: 'Dark glasses protecting eyes from sun', meaningVi: 'Kính râm', example: 'Wear your sunglasses at the beach.', exampleVi: 'Hãy đeo kính râm khi ở bãi biển nhé.', visualType: 'noun', visualValue: 'sunglasses' },
  { id: 1508, word: 'sea', ipa: '/siː/', pos: 'n.', definitionEn: 'The ocean or body of salt water', meaningVi: 'Biển', example: "Let's swim in the sea.", exampleVi: 'Chúng mình cùng bơi ở biển nhé.', visualType: 'noun', visualValue: 'sea' },
  { id: 1509, word: 'ice lolly', ipa: '/ˌaɪs ˈlɒl.i/', pos: 'n.', definitionEn: 'Flavoured ice on a stick', meaningVi: 'Kem que', example: 'Eat an ice lolly on hot days.', exampleVi: 'Hãy ăn một cây kem que vào những ngày nóng.', visualType: 'noun', visualValue: 'ice lolly' },
  { id: 1510, word: 'towel', ipa: '/ˈtaʊ.əl/', pos: 'n.', definitionEn: 'Absorbent cloth for drying the body', meaningVi: 'Khăn tắm', example: 'Bring a big beach towel.', exampleVi: 'Hãy mang theo một chiếc khăn tắm biển lớn.', visualType: 'noun', visualValue: 'towel' },
  { id: 1511, word: 'make', ipa: '/meɪk/', pos: 'v.', definitionEn: 'To construct or create something', meaningVi: 'Làm, tạo ra', example: "Let's make a sandcastle.", exampleVi: 'Chúng mình cùng làm một lâu đài cát nhé.', visualType: 'noun', visualValue: 'make' },
  { id: 1512, word: 'find', ipa: '/faɪnd/', pos: 'v.', definitionEn: 'To locate something by searching', meaningVi: 'Tìm thấy', example: "Let's find beautiful shells.", exampleVi: 'Chúng mình cùng tìm những vỏ sò xinh đẹp nhé.', visualType: 'noun', visualValue: 'find' },
  { id: 1513, word: 'listen', ipa: '/ˈlɪs.ən/', pos: 'v.', definitionEn: 'To pay attention to sound', meaningVi: 'Lắng nghe', example: 'Listen to the sea sound.', exampleVi: 'Hãy lắng nghe tiếng sóng biển.', visualType: 'noun', visualValue: 'listen' },
  { id: 1514, word: 'wave', ipa: '/weɪv/', pos: 'n.', definitionEn: 'A ridge of water moving on the sea surface', meaningVi: 'Sóng biển', example: 'Look at the ocean waves.', exampleVi: 'Hãy nhìn những con sóng biển kìa.', visualType: 'noun', visualValue: 'wave' },
  { id: 1515, word: 'holiday', ipa: '/ˈhɒl.ə.deɪ/', pos: 'n.', definitionEn: 'Time off work or school for recreation', meaningVi: 'Kỳ nghỉ', example: 'We are on holiday!', exampleVi: 'Chúng mình đang đi nghỉ mát!', visualType: 'noun', visualValue: 'holiday' },
];

export const UNIT15_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u15c1', phrase: 'make a sandcastle', ipa: '/meɪk ə ˈsændˌkɑː.səl/', category: 'Beach Activity', definitionEn: 'Build a castle shape from wet beach sand', meaningVi: 'Xây lâu đài cát', example: "Let's make a sandcastle on the beach!", exampleVi: 'Chúng mình cùng xây lâu đài cát trên bãi biển nhé!' },
  { id: 'u15c2', phrase: 'go in a boat', ipa: '/ɡəʊ ɪn ə bəʊt/', category: 'Beach Activity', definitionEn: 'Ride on the water inside a small boat', meaningVi: 'Đi thuyền', example: "Let's go in a boat and find crabs.", exampleVi: 'Chúng mình cùng đi thuyền và tìm cua nhé.' },
  { id: 'u15c3', phrase: 'find crabs', ipa: '/faɪnd kræbz/', category: 'Beach Activity', definitionEn: 'Search for little crabs on the sand or rocks', meaningVi: 'Tìm những con cua', example: 'Let me find crabs on the sand.', exampleVi: 'Để mình tìm cua trên cát nhé.' },
  { id: 'u15c4', phrase: 'find beautiful shells', ipa: '/faɪnd ˈbjuː.tɪ.fəl ʃelz/', category: 'Beach Activity', definitionEn: 'Look for pretty seashells along the shore', meaningVi: 'Tìm những vỏ sò xinh đẹp', example: "Let's find beautiful shells.", exampleVi: 'Chúng mình cùng tìm những vỏ sò đẹp nhé.' },
  { id: 'u15c5', phrase: 'put on sun cream', ipa: '/pʊt ɒn ˈsʌn kriːm/', category: 'Sun Care', definitionEn: 'Apply lotion on your skin to block the sun', meaningVi: 'Thoa kem chống nắng', example: "Let's put on sun cream and wear sunglasses.", exampleVi: 'Cùng thoa kem chống nắng và đeo kính râm nhé.' },
  { id: 'u15c6', phrase: 'wear sunglasses', ipa: '/weə ˈsʌnˌɡlɑː.sɪz/', category: 'Sun Care', definitionEn: 'Put dark glasses on your eyes on sunny days', meaningVi: 'Đeo kính râm', example: 'Wear your sunglasses at the beach.', exampleVi: 'Hãy đeo kính râm khi ra bãi biển.' },
  { id: 'u15c7', phrase: 'swim in the sea', ipa: '/swɪm ɪn ðə siː/', category: 'Beach Activity', definitionEn: 'Move and splash in the ocean water', meaningVi: 'Bơi ở biển', example: "Let's swim in the sea.", exampleVi: 'Chúng mình cùng bơi ở biển nhé.' },
  { id: 'u15c8', phrase: 'at the beach', ipa: '/æt ðə biːtʃ/', category: 'Place', definitionEn: 'Present on the sandy shore by the sea', meaningVi: 'Ở bãi biển', example: 'We are at the beach today.', exampleVi: 'Hôm nay chúng mình ở bãi biển.' },
  { id: 'u15c9', phrase: 'eat an ice lolly', ipa: '/iːt ən ˌaɪs ˈlɒl.i/', category: 'Food & Treat', definitionEn: 'Enjoy a cold sweet ice pop on a stick', meaningVi: 'Ăn một cây kem que', example: 'Eat an ice lolly on hot days.', exampleVi: 'Ăn kem que vào ngày nắng nóng.' },
  { id: 'u15c10', phrase: 'on hot days', ipa: '/ɒn hɒt deɪz/', category: 'Time', definitionEn: 'During sunny days with high temperature', meaningVi: 'Vào những ngày nắng nóng', example: 'We eat ice lollies on hot days.', exampleVi: 'Chúng mình ăn kem que vào ngày nóng.' },
  { id: 'u15c11', phrase: 'a big beach towel', ipa: '/ə bɪɡ biːtʃ ˈtaʊ.əl/', category: 'Beach Item', definitionEn: 'A large cloth used to dry off or sit on sand', meaningVi: 'Một chiếc khăn tắm biển lớn', example: 'Bring a big beach towel.', exampleVi: 'Hãy mang theo một chiếc khăn tắm biển lớn.' },
  { id: 'u15c12', phrase: 'a pink shell', ipa: '/ə pɪŋk ʃel/', category: 'Beach Item', definitionEn: 'A rose-coloured seashell from the shore', meaningVi: 'Một chiếc vỏ sò màu hồng', example: "I've got a pink shell.", exampleVi: 'Mình có một chiếc vỏ sò màu hồng.' },
  { id: 'u15c13', phrase: 'on the sand', ipa: '/ɒn ðə sænd/', category: 'Place', definitionEn: 'Resting on top of the sandy beach ground', meaningVi: 'Trên cát', example: 'There is a red crab on the sand.', exampleVi: 'Có một con cua đỏ trên cát.' },
  { id: 'u15c14', phrase: 'listen to the sea', ipa: '/ˈlɪs.ən tuː ðə siː/', category: 'Beach Activity', definitionEn: 'Pay attention to the gentle ocean sound', meaningVi: 'Lắng nghe tiếng biển', example: 'Listen to the sea sound.', exampleVi: 'Hãy lắng nghe tiếng sóng biển.' },
  { id: 'u15c15', phrase: 'look at the waves', ipa: '/lʊk æt ðə weɪvz/', category: 'Beach Activity', definitionEn: 'Watch the rolling ocean water closely', meaningVi: 'Nhìn những con sóng biển', example: 'Look at the ocean waves.', exampleVi: 'Nhìn những con sóng biển kìa.' },
  { id: 'u15c16', phrase: 'on holiday', ipa: '/ɒn ˈhɒl.ə.deɪ/', category: 'Time', definitionEn: 'Taking a fun break away from school or work', meaningVi: 'Đang đi nghỉ mát', example: 'We are on holiday!', exampleVi: 'Chúng mình đang đi nghỉ mát!' },
  { id: 'u15c17', phrase: "Let's make...", ipa: '/lets meɪk/', category: 'Suggestion', definitionEn: 'Friendly way to invite others to build/create', meaningVi: 'Chúng mình cùng làm... nhé', example: "Let's make a big sandcastle!", exampleVi: 'Chúng mình cùng làm một lâu đài cát lớn nhé!' },
  { id: 'u15c18', phrase: "Let's go!", ipa: '/lets ɡəʊ/', category: 'Suggestion', definitionEn: 'Let us leave or start an activity together', meaningVi: 'Đi thôi nào!', example: "The sun is shining. Let's go!", exampleVi: 'Trời nắng đẹp quá. Đi thôi nào!' },
  { id: 'u15c19', phrase: 'Well done!', ipa: '/wel dʌn/', category: 'Praise', definitionEn: 'Warm praise for finishing something great', meaningVi: 'Làm tốt lắm!', example: 'Well done! You finished Unit 15!', exampleVi: 'Làm tốt lắm! Em đã hoàn thành Unit 15!' },
  { id: 'u15c20', phrase: 'at the seaside', ipa: '/æt ðə ˈsiː.saɪd/', category: 'Place', definitionEn: 'Right next to the ocean beach area', meaningVi: 'Ở bờ biển', example: 'We love playing at the seaside.', exampleVi: 'Chúng mình thích chơi ở bờ biển.' },
];

export const UNIT15_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u15t1', promptVi: 'Chúng mình cùng xây lâu đài cát trên bãi biển nhé!', tokens: ["Let's", 'make a sandcastle', 'on', 'the beach!'], sentence: "Let's make a sandcastle on the beach!" },
  { id: 'u15t2', promptVi: 'Chúng mình cùng đi thuyền và tìm cua nhé.', tokens: ["Let's", 'go in a boat', 'and find', 'crabs.'], sentence: "Let's go in a boat and find crabs." },
  { id: 'u15t3', promptVi: 'Chúng mình cùng thoa kem chống nắng và đeo kính râm.', tokens: ["Let's", 'put on sun cream', 'and wear', 'sunglasses.'], sentence: "Let's put on sun cream and wear sunglasses." },
  { id: 'u15t4', promptVi: 'Chúng mình cùng bơi ở biển nhé.', tokens: ["Let's", 'swim', 'in', 'the sea.'], sentence: "Let's swim in the sea." },
  { id: 'u15t5', promptVi: 'Hôm nay chúng mình ở bãi biển.', tokens: ['We', 'are at', 'the beach', 'today.'], sentence: 'We are at the beach today.' },
  { id: 'u15t6', promptVi: 'Chúng mình cùng tìm những vỏ sò xinh đẹp nhé.', tokens: ["Let's", 'find', 'beautiful', 'shells.'], sentence: "Let's find beautiful shells." },
  { id: 'u15t7', promptVi: 'Hãy lắng nghe tiếng sóng biển.', tokens: ['Listen', 'to', 'the sea', 'sound.'], sentence: 'Listen to the sea sound.' },
  { id: 'u15t8', promptVi: 'Chúng mình đang đi nghỉ mát!', tokens: ['We', 'are', 'on', 'holiday!'], sentence: 'We are on holiday!' },
];

export const UNIT15_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u15-col-1',
    title: 'Set 1: Beach Activities',
    questions: [
      { id: 'u15cq1', question: 'Nghĩa đúng của "make a sandcastle" là:', options: ['Xây lâu đài cát', 'Bơi ở biển', 'Đi thuyền', 'Tìm vỏ sò'], answer: 'Xây lâu đài cát', explanationEn: 'make a sandcastle = build a castle out of wet sand.', explanationVi: 'make a sandcastle = xây lâu đài cát.' },
      { id: 'u15cq2', question: 'Cụm từ nào nghĩa là "đi thuyền"?', options: ['go in a boat', 'swim in the sea', 'find crabs', 'wear sunglasses'], answer: 'go in a boat', explanationEn: 'boat = small vessel for travelling on water.', explanationVi: 'go in a boat = đi thuyền.' },
      { id: 'u15cq3', question: 'Nghĩa của "find crabs" là:', options: ['Tìm những con cua', 'Ăn kem que', 'Nghe tiếng biển', 'Nhìn sóng biển'], answer: 'Tìm những con cua', explanationEn: 'crab = sea creature with claws.', explanationVi: 'find crabs = tìm những con cua.' },
      { id: 'u15cq4', question: 'Cụm từ nào nghĩa là "bơi ở biển"?', options: ['swim in the sea', 'at the beach', 'on the sand', 'on holiday'], answer: 'swim in the sea', explanationEn: 'sea = ocean water.', explanationVi: 'swim in the sea = bơi ở biển.' },
      { id: 'u15cq5', question: '"Let\'s find beautiful shells." nghĩa là:', options: ['Chúng mình cùng tìm vỏ sò đẹp nhé.', 'Chúng mình cùng ăn kem que nhé.', 'Hãy mang khăn tắm lớn nhé.', 'Hãy nhìn sóng biển kìa.'], answer: 'Chúng mình cùng tìm vỏ sò đẹp nhé.', explanationEn: 'shell = hard outer covering of sea animals.', explanationVi: 'find beautiful shells = tìm những vỏ sò xinh đẹp.' },
    ],
  },
  {
    id: 'u15-col-2',
    title: 'Set 2: Sun Care & Items',
    questions: [
      { id: 'u15cq6', question: 'Nghĩa của "put on sun cream" là:', options: ['Thoa kem chống nắng', 'Đeo kính râm', 'Mang khăn tắm', 'Xây lâu đài cát'], answer: 'Thoa kem chống nắng', explanationEn: 'sun cream = lotion protecting skin from sunlight.', explanationVi: 'put on sun cream = thoa kem chống nắng.' },
      { id: 'u15cq7', question: 'Cụm từ nào nghĩa là "đeo kính râm"?', options: ['wear sunglasses', 'put on sun cream', 'eat an ice lolly', 'go in a boat'], answer: 'wear sunglasses', explanationEn: 'sunglasses protect your eyes from sunlight.', explanationVi: 'wear sunglasses = đeo kính râm.' },
      { id: 'u15cq8', question: 'Nghĩa của "a big beach towel" là:', options: ['Một chiếc khăn tắm biển lớn', 'Một con thuyền lớn', 'Một lâu đài cát lớn', 'Một vỏ sò màu hồng'], answer: 'Một chiếc khăn tắm biển lớn', explanationEn: 'towel = absorbent cloth for drying off.', explanationVi: 'a big beach towel = một chiếc khăn tắm biển lớn.' },
      { id: 'u15cq9', question: 'Chọn cụm từ chỉ "ăn một cây kem que":', options: ['eat an ice lolly', 'find a crab', 'make a sandcastle', 'listen to the sea'], answer: 'eat an ice lolly', explanationEn: 'ice lolly = flavoured ice on a stick.', explanationVi: 'eat an ice lolly = ăn một cây kem que.' },
      { id: 'u15cq10', question: '"a pink shell" nghĩa là gì?', options: ['Một chiếc vỏ sò màu hồng', 'Một con cua màu đỏ', 'Một đôi kính râm', 'Một chai kem chống nắng'], answer: 'Một chiếc vỏ sò màu hồng', explanationEn: 'pink = màu hồng, shell = vỏ sò/vỏ ốc.', explanationVi: 'a pink shell = một chiếc vỏ sò màu hồng.' },
    ],
  },
  {
    id: 'u15-col-3',
    title: 'Set 3: Places & Sounds',
    questions: [
      { id: 'u15cq11', question: 'Nghĩa của "at the beach" là:', options: ['Ở bãi biển', 'Ở trường học', 'Trong phòng ngủ', 'Trong sở thú'], answer: 'Ở bãi biển', explanationEn: 'beach = sandy shore beside the sea.', explanationVi: 'at the beach = ở bãi biển.' },
      { id: 'u15cq12', question: 'Cụm từ nào nghĩa là "lắng nghe tiếng biển"?', options: ['listen to the sea', 'look at the waves', 'on the sand', 'on hot days'], answer: 'listen to the sea', explanationEn: 'listen = pay attention to sound.', explanationVi: 'listen to the sea = lắng nghe tiếng biển.' },
      { id: 'u15cq13', question: 'Nghĩa của "look at the waves" là:', options: ['Nhìn những con sóng biển', 'Tìm những con cua', 'Thoa kem chống nắng', 'Xây lâu đài cát'], answer: 'Nhìn những con sóng biển', explanationEn: 'wave = ridge of water moving on the sea.', explanationVi: 'look at the waves = nhìn những con sóng biển.' },
      { id: 'u15cq14', question: '"We are on holiday!" nghĩa là:', options: ['Chúng mình đang đi nghỉ mát!', 'Chúng mình đang ở nhà.', 'Chúng mình đang ngủ.', 'Chúng mình đang đi học.'], answer: 'Chúng mình đang đi nghỉ mát!', explanationEn: 'holiday = time off for fun and travel.', explanationVi: 'on holiday = đang đi nghỉ mát / kỳ nghỉ.' },
      { id: 'u15cq15', question: 'Cụm từ "on the sand" nghĩa là:', options: ['Trên cát', 'Trong nước biển', 'Trên con thuyền', 'Trong túi xách'], answer: 'Trên cát', explanationEn: 'sand = golden grains on a beach.', explanationVi: 'on the sand = trên cát.' },
    ],
  },
  {
    id: 'u15-col-4',
    title: 'Set 4: Suggestions & Praise',
    questions: [
      { id: 'u15cq16', question: 'Câu gợi ý "Đi thôi nào!" là:', options: ["Let's go!", 'Well done!', 'On hot days!', 'At the seaside!'], answer: "Let's go!", explanationEn: "Use \"Let's go!\" to invite everyone to start or leave.", explanationVi: "Let's go! = Đi thôi nào!" },
      { id: 'u15cq17', question: 'Câu khen "Làm tốt lắm!" là:', options: ['Well done!', "Let's swim!", 'Wear sunglasses!', 'Bring a towel!'], answer: 'Well done!', explanationEn: 'Well done! praises a great job.', explanationVi: 'Well done! = Làm tốt lắm!' },
      { id: 'u15cq18', question: 'Nghĩa của "on hot days" là:', options: ['Vào những ngày nắng nóng', 'Vào ban đêm', 'Vào mùa đông', 'Mỗi buổi sáng'], answer: 'Vào những ngày nắng nóng', explanationEn: 'hot days = sunny warm days.', explanationVi: 'on hot days = vào những ngày nắng nóng.' },
      { id: 'u15cq19', question: 'Dùng từ nào trước "a sandcastle"?', options: ["Let's make", 'Listen to', 'Look at', 'Put on'], answer: "Let's make", explanationEn: 'You MAKE a sandcastle.', explanationVi: "Let's make a sandcastle! = Cùng xây lâu đài cát nhé!" },
      { id: 'u15cq20', question: '"at the seaside" nghĩa gần nhất với:', options: ['Ở bờ biển', 'Trên núi cao', 'Trong công viên', 'Trong phòng học'], answer: 'Ở bờ biển', explanationEn: 'seaside = beach area beside the sea.', explanationVi: 'at the seaside = ở bờ biển.' },
    ],
  },
];

export const UNIT15_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u15-gr-1',
    title: "Set 1: Let's + Base Verb",
    focus: 'Making Suggestions',
    questions: [
      { id: 'u15gq1', question: "___ make a sandcastle on the beach!", options: ["Let's", 'Let', 'Is', 'Are'], answer: "Let's", explanationEn: "Use \"Let's\" (Let us) + base verb to make a suggestion.", explanationVi: "Dùng \"Let's\" + động từ nguyên mẫu để rủ cùng làm gì." },
      { id: 'u15gq2', question: "Let's ___ a sandcastle!", options: ['make', 'makes', 'making', 'to make'], answer: 'make', explanationEn: "Always use the base verb after \"Let's\": make.", explanationVi: "Sau \"Let's\" luôn là động từ nguyên thể không chia: make." },
      { id: 'u15gq3', question: "Let's ___ in a boat and find crabs.", options: ['go', 'goes', 'going', 'to go'], answer: 'go', explanationEn: "Let's + base verb (go).", explanationVi: "Cấu trúc: Let's + go in a boat." },
      { id: 'u15gq4', question: "Let's ___ beautiful shells.", options: ['find', 'finds', 'finding', 'to find'], answer: 'find', explanationEn: "Let's + base verb (find).", explanationVi: "Sau \"Let's\" là động từ nguyên thể: find." },
      { id: 'u15gq5', question: "Let's ___ in the sea.", options: ['swim', 'swims', 'swimming', 'swam'], answer: 'swim', explanationEn: "Let's + swim.", explanationVi: "Sau \"Let's\" dùng động từ nguyên thể: swim." },
      { id: 'u15gq6', question: "Dạng đầy đủ của \"Let's\" là:", options: ['Let us', 'Let is', 'Let has', 'Let was'], answer: 'Let us', explanationEn: "Let's = Let us.", explanationVi: "Let's là dạng viết tắt của \"Let us\"." },
      { id: 'u15gq7', question: "Let's ___ on sun cream.", options: ['put', 'puts', 'putting', 'to put'], answer: 'put', explanationEn: "phrasal verb \"put on\" stays base form after Let's.", explanationVi: "put on sun cream = thoa kem chống nắng." },
      { id: 'u15gq8', question: 'Chọn câu ĐÚNG ngữ pháp:', options: ["Let's make a sandcastle.", "Let's makes a sandcastle.", "Let's making a sandcastle.", "Let's to make a sandcastle."], answer: "Let's make a sandcastle.", explanationEn: "Suggestion formula: Let + 's + base verb + object.", explanationVi: "Công thức chuẩn: Let's + động từ nguyên thể + tân ngữ." },
      { id: 'u15gq9', question: "Let's ___ sunglasses at the beach.", options: ['wear', 'wears', 'wearing', 'to wear'], answer: 'wear', explanationEn: "Let's + base verb (wear).", explanationVi: "Sau \"Let's\" dùng nguyên thể: wear." },
      { id: 'u15gq10', question: "Let's ___ an ice lolly on hot days!", options: ['eat', 'eats', 'eating', 'to eat'], answer: 'eat', explanationEn: "Let's + eat + an ice lolly.", explanationVi: "Let's eat an ice lolly = Cùng ăn kem que nhé!" },
    ],
  },
  {
    id: 'u15-gr-2',
    title: 'Set 2: Imperatives (Commands)',
    focus: 'Beach Instructions',
    questions: [
      { id: 'u15gq11', question: '___ your sunglasses at the beach.', options: ['Wear', 'Wears', 'Wearing', 'To wear'], answer: 'Wear', explanationEn: 'Imperative sentences start with the base verb.', explanationVi: 'Câu mệnh lệnh bắt đầu bằng động từ nguyên thể: Wear.' },
      { id: 'u15gq12', question: '___ a big beach towel.', options: ['Bring', 'Brings', 'Bringing', 'To bring'], answer: 'Bring', explanationEn: 'Use base verb "Bring" for an instruction.', explanationVi: 'Bring = hãy mang theo.' },
      { id: 'u15gq13', question: '___ to the sea sound.', options: ['Listen', 'Listens', 'Listening', 'To listen'], answer: 'Listen', explanationEn: 'Listen + to + sound.', explanationVi: 'Listen to the sea sound = Hãy lắng nghe tiếng biển.' },
      { id: 'u15gq14', question: '___ at the ocean waves.', options: ['Look', 'Looks', 'Looking', 'To look'], answer: 'Look', explanationEn: 'Look + at + noun.', explanationVi: 'Look at = Hãy nhìn vào.' },
      { id: 'u15gq15', question: '___ an ice lolly on hot days.', options: ['Eat', 'Eats', 'Eating', 'To eat'], answer: 'Eat', explanationEn: 'Imperative uses base verb "Eat".', explanationVi: 'Câu mệnh lệnh dùng động từ nguyên thể: Eat.' },
      { id: 'u15gq16', question: '___ me find crabs on the sand.', options: ['Let', 'Lets', "Let's", 'Is'], answer: 'Let', explanationEn: 'Use "Let me + base verb" (no apostrophe s).', explanationVi: '"Let me + V" = Để mình làm gì (không có dấu ’s).' },
      { id: 'u15gq17', question: 'Chọn giới từ đúng: Listen ___ the waves.', options: ['to', 'at', 'in', 'on'], answer: 'to', explanationEn: 'Always say "listen to".', explanationVi: 'Cụm từ chuẩn: listen to (lắng nghe).' },
      { id: 'u15gq18', question: 'Chọn giới từ đúng: Look ___ the boat.', options: ['at', 'to', 'on', 'under'], answer: 'at', explanationEn: 'Always say "look at".', explanationVi: 'Cụm từ chuẩn: look at (nhìn vào).' },
      { id: 'u15gq19', question: 'Chọn giới từ đúng: Put ___ sun cream.', options: ['on', 'in', 'to', 'at'], answer: 'on', explanationEn: 'put on = apply to skin or wear.', explanationVi: 'put on sun cream = thoa kem chống nắng.' },
      { id: 'u15gq20', question: 'Chọn câu mệnh lệnh ĐÚNG:', options: ['Bring a big towel!', 'Brings a big towel!', 'Bringing a big towel!', 'To bring a big towel!'], answer: 'Bring a big towel!', explanationEn: 'Start imperatives with the bare base verb.', explanationVi: 'Câu mệnh lệnh bắt đầu trực tiếp bằng động từ nguyên thể.' },
    ],
  },
  {
    id: 'u15-gr-3',
    title: 'Set 3: Prepositions & Articles',
    focus: 'at / in / on & a / an',
    questions: [
      { id: 'u15gq21', question: 'We are ___ the beach today.', options: ['at', 'in', 'to', 'under'], answer: 'at', explanationEn: 'Use "at the beach".', explanationVi: 'Dùng "at the beach" (ở bãi biển).' },
      { id: 'u15gq22', question: 'We are ___ holiday!', options: ['on', 'in', 'at', 'under'], answer: 'on', explanationEn: 'Always use "on holiday".', explanationVi: 'Cụm cố định: on holiday (đang đi nghỉ mát).' },
      { id: 'u15gq23', question: "Let's go ___ a boat.", options: ['in', 'at', 'under', 'to'], answer: 'in', explanationEn: 'Sit inside a small boat -> "in a boat".', explanationVi: 'Cụm chuẩn: go in a boat (đi thuyền).' },
      { id: 'u15gq24', question: "Let's swim ___ the sea.", options: ['in', 'on', 'at', 'under'], answer: 'in', explanationEn: 'Swim inside the water -> "in the sea".', explanationVi: 'swim in the sea = bơi ở biển.' },
      { id: 'u15gq25', question: 'There is a crab ___ the sand.', options: ['on', 'to', 'at', 'for'], answer: 'on', explanationEn: 'On top of the beach sand -> "on the sand".', explanationVi: 'on the sand = ở trên cát.' },
      { id: 'u15gq26', question: 'Eat ___ ice lolly on hot days.', options: ['an', 'a', 'are', 'in'], answer: 'an', explanationEn: '"ice" starts with a vowel sound -> "an ice lolly".', explanationVi: '"ice" bắt đầu bằng nguyên âm nên dùng "an".' },
      { id: 'u15gq27', question: "Let's make ___ sandcastle.", options: ['a', 'an', 'are', 'at'], answer: 'a', explanationEn: '"sandcastle" starts with a consonant sound -> "a sandcastle".', explanationVi: '"sandcastle" bắt đầu bằng phụ âm nên dùng "a".' },
      { id: 'u15gq28', question: "I've got ___ pink shell.", options: ['a', 'an', 'are', 'on'], answer: 'a', explanationEn: 'pink starts with consonant /p/ -> "a pink shell".', explanationVi: '"pink" bắt đầu bằng phụ âm nên dùng "a".' },
      { id: 'u15gq29', question: 'Eat ice lollies ___ hot days.', options: ['on', 'in', 'at', 'under'], answer: 'on', explanationEn: 'Use "on" with days: on hot days.', explanationVi: 'Đi với từ chỉ ngày (days) dùng giới từ "on".' },
      { id: 'u15gq30', question: 'Make a sandcastle ___ the beach.', options: ['on', 'under', 'to', 'for'], answer: 'on', explanationEn: 'Build on the sandy surface -> "on the beach".', explanationVi: 'on the beach = trên bãi biển.' },
    ],
  },
  {
    id: 'u15-gr-4',
    title: 'Set 4: Unit 15 Mastery Mix',
    focus: 'Full Grammar Review',
    questions: [
      { id: 'u15gq31', question: "Let's go in a boat ___ find crabs.", options: ['and', 'but', 'on', 'at'], answer: 'and', explanationEn: 'Use "and" to join two fun beach suggestions.', explanationVi: 'Dùng "and" để nối hai hoạt động gợi ý cùng nhau.' },
      { id: 'u15gq32', question: 'Chọn ĐỘNG TỪ (verb) trong Unit 15:', options: ['find', 'shell', 'crab', 'towel'], answer: 'find', explanationEn: 'find = to locate something by searching.', explanationVi: 'find (tìm thấy) là động từ.' },
      { id: 'u15gq33', question: 'Chọn DANH TỪ (noun) trong Unit 15:', options: ['sandcastle', 'make', 'find', 'listen'], answer: 'sandcastle', explanationEn: 'sandcastle is a thing/noun.', explanationVi: 'sandcastle (lâu đài cát) là danh từ.' },
      { id: 'u15gq34', question: "___ put on sun cream and wear sunglasses.", options: ["Let's", 'We', 'Is', 'Do'], answer: "Let's", explanationEn: "Invite someone with \"Let's\" + base verbs.", explanationVi: "Dùng \"Let's\" để rủ cùng thoa kem chống nắng và đeo kính râm." },
      { id: 'u15gq35', question: 'Wear your ___ to protect your eyes.', options: ['sunglasses', 'towel', 'crab', 'boat'], answer: 'sunglasses', explanationEn: 'sunglasses protect your eyes from the bright sun.', explanationVi: 'sunglasses = kính râm.' },
      { id: 'u15gq36', question: 'Use ___ to dry your body after swimming.', options: ['a towel', 'a shell', 'a crab', 'a wave'], answer: 'a towel', explanationEn: 'A towel dries water off your body.', explanationVi: 'towel = khăn tắm.' },
      { id: 'u15gq37', question: '___ protects your skin from sunlight.', options: ['Sun cream', 'Ice lolly', 'Shell', 'Sandcastle'], answer: 'Sun cream', explanationEn: 'Sun cream protects skin from the sun.', explanationVi: 'sun cream = kem chống nắng.' },
      { id: 'u15gq38', question: 'I like listening to the ocean ___.', options: ['waves', 'sunglasses', 'towels', 'boats'], answer: 'waves', explanationEn: 'Ocean waves make relaxing sea sounds.', explanationVi: 'waves = những con sóng biển.' },
      { id: 'u15gq39', question: 'Chọn câu SAI ngữ pháp:', options: ["Let's makes a sandcastle!", "Let's swim in the sea.", 'We are on holiday!', 'Bring a big beach towel.'], answer: "Let's makes a sandcastle!", explanationEn: "Never add -s after \"Let's\": say \"Let's make\".", explanationVi: "Sau \"Let's\" không thêm -s (phải viết \"Let's make\")." },
      { id: 'u15gq40', question: 'Chọn câu hoàn chỉnh đúng nhất:', options: ["Let's make a sandcastle on the beach!", "Let's making a sandcastle in beach!", 'Let we make a sandcastle!', 'We are in holiday today!'], answer: "Let's make a sandcastle on the beach!", explanationEn: "Correct pattern: Let's + base verb + object + place.", explanationVi: "Let's make a sandcastle on the beach! là câu chuẩn nhất." },
    ],
  },
];
