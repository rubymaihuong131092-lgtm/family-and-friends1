import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT8_SHEETS = {
  homes: '/src/assets/images/u8_grid_homes_1798358094121.jpg',
  rooms: '/src/assets/images/u8_grid_rooms_1798358094539.jpg',
  levels: '/src/assets/images/u8_grid_levels_1798358094926.jpg',
  extra: '/src/assets/images/u8_grid_extra_1798358095053.jpg',
} as const;

export const UNIT8_GRAMMAR_BANNER = '/src/assets/images/unit_family_home_1798022619851.jpg';

export type Unit8SheetKey = keyof typeof UNIT8_SHEETS;

export const UNIT8_PHOTO_MAP: Record<string, { sheet: Unit8SheetKey; quad: SheetQuadrant }> = {
  house: { sheet: 'homes', quad: 'tl' },
  flat: { sheet: 'homes', quad: 'tr' },
  kitchen: { sheet: 'homes', quad: 'bl' },
  'living room': { sheet: 'homes', quad: 'br' },
  'dining room': { sheet: 'rooms', quad: 'tl' },
  bedroom: { sheet: 'rooms', quad: 'tr' },
  bathroom: { sheet: 'rooms', quad: 'bl' },
  garden: { sheet: 'rooms', quad: 'br' },
  balcony: { sheet: 'levels', quad: 'tl' },
  upstairs: { sheet: 'levels', quad: 'tr' },
  downstairs: { sheet: 'levels', quad: 'bl' },
  'front door': { sheet: 'levels', quad: 'br' },
  certificate: { sheet: 'extra', quad: 'tl' },
  'next door': { sheet: 'extra', quad: 'tr' },
  show: { sheet: 'extra', quad: 'bl' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 8 sheet */
export const UNIT8_VOCAB: VocabEntry[] = [
  { id: 801, word: 'house', ipa: '/haʊs/', pos: 'n.', definitionEn: 'A building designed for people to live in', meaningVi: 'Ngôi nhà', example: 'This is my house and garden.', exampleVi: 'Đây là ngôi nhà và khu vườn của mình.', visualType: 'noun', visualValue: 'house' },
  { id: 802, word: 'flat', ipa: '/flæt/', pos: 'n.', definitionEn: 'A set of rooms for living on one floor of a building', meaningVi: 'Căn hộ', example: 'We live in a nice flat.', exampleVi: 'Chúng mình sống trong một căn hộ đẹp.', visualType: 'noun', visualValue: 'flat' },
  { id: 803, word: 'kitchen', ipa: '/ˈkɪtʃ.ən/', pos: 'n.', definitionEn: 'A room where food is cooked and prepared', meaningVi: 'Phòng bếp', example: 'Grandma is in the kitchen.', exampleVi: 'Bà đang ở trong phòng bếp.', visualType: 'noun', visualValue: 'kitchen' },
  { id: 804, word: 'living room', ipa: '/ˈlɪv.ɪŋ ruːm/', pos: 'n.', definitionEn: 'A main room in a house for relaxing', meaningVi: 'Phòng khách', example: 'We are in the living room.', exampleVi: 'Chúng mình đang ở trong phòng khách.', visualType: 'noun', visualValue: 'living room' },
  { id: 805, word: 'dining room', ipa: '/ˈdaɪ.nɪŋ ruːm/', pos: 'n.', definitionEn: 'A room where meals are eaten', meaningVi: 'Phòng ăn', example: "She's in the dining room.", exampleVi: 'Bà ấy đang ở trong phòng ăn.', visualType: 'noun', visualValue: 'dining room' },
  { id: 806, word: 'bedroom', ipa: '/ˈbed.ruːm/', pos: 'n.', definitionEn: 'A room used for sleeping', meaningVi: 'Phòng ngủ', example: 'There are three bedrooms in our flat.', exampleVi: 'Có ba phòng ngủ trong căn hộ của chúng mình.', visualType: 'noun', visualValue: 'bedroom' },
  { id: 807, word: 'bathroom', ipa: '/ˈbɑːθ.ruːm/', pos: 'n.', definitionEn: 'A room with a bath/shower and toilet', meaningVi: 'Phòng tắm', example: 'The bathroom is upstairs.', exampleVi: 'Phòng tắm ở tầng trên.', visualType: 'noun', visualValue: 'bathroom' },
  { id: 808, word: 'garden', ipa: '/ˈɡɑː.dən/', pos: 'n.', definitionEn: 'A piece of land next to a house for plants', meaningVi: 'Khu vườn', example: 'Are they in the garden?', exampleVi: 'Họ có đang ở trong khu vườn không?', visualType: 'noun', visualValue: 'garden' },
  { id: 809, word: 'balcony', ipa: '/ˈbæl.kə.ni/', pos: 'n.', definitionEn: 'An outdoor platform attached to an upper floor', meaningVi: 'Ban công', example: 'Look, this is the balcony.', exampleVi: 'Nhìn kìa, đây là ban công.', visualType: 'noun', visualValue: 'balcony' },
  { id: 810, word: 'upstairs', ipa: '/ˌʌpˈsteəz/', pos: 'adv.', definitionEn: 'To or on a higher floor of a building', meaningVi: 'Tầng trên', example: 'Go upstairs to your bedroom.', exampleVi: 'Hãy đi lên tầng trên vào phòng ngủ nhé.', visualType: 'noun', visualValue: 'upstairs' },
  { id: 811, word: 'downstairs', ipa: '/ˌdaʊnˈsteəz/', pos: 'adv.', definitionEn: 'To or on a lower floor of a building', meaningVi: 'Tầng dưới', example: 'Grandma is downstairs.', exampleVi: 'Bà đang ở tầng dưới.', visualType: 'noun', visualValue: 'downstairs' },
  { id: 812, word: 'front door', ipa: '/frʌnt dɔːr/', pos: 'n.', definitionEn: 'The main entrance door of a house', meaningVi: 'Cửa chính', example: 'This is a front door.', exampleVi: 'Đây là cửa chính.', visualType: 'noun', visualValue: 'front door' },
  { id: 813, word: 'certificate', ipa: '/səˈtɪf.ɪ.kət/', pos: 'n.', definitionEn: 'An official document proving success', meaningVi: 'Giấy khen', example: "I've got a certificate for good work.", exampleVi: 'Mình có một giấy khen vì học tốt.', visualType: 'noun', visualValue: 'certificate' },
  { id: 814, word: 'next door', ipa: '/nekst dɔːr/', pos: 'adv.', definitionEn: 'In or to the next house or room', meaningVi: 'Ngay bên cạnh', example: 'The kitchen is next door.', exampleVi: 'Phòng bếp ở ngay bên cạnh.', visualType: 'noun', visualValue: 'next door' },
  { id: 815, word: 'show', ipa: '/ʃəʊ/', pos: 'v.', definitionEn: 'To let someone see something', meaningVi: 'Cho xem', example: 'Go and show your family.', exampleVi: 'Hãy đi khoe cho gia đình bạn xem nhé.', visualType: 'noun', visualValue: 'show' },
];

export const UNIT8_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u8c1', phrase: 'in the kitchen', ipa: '/ɪn ðə ˈkɪtʃ.ən/', category: 'Room', definitionEn: 'Inside the room for cooking', meaningVi: 'Ở trong phòng bếp', example: 'Is she in the kitchen?', exampleVi: 'Cô ấy có ở trong phòng bếp không?' },
  { id: 'u8c2', phrase: 'in the living room', ipa: '/ɪn ðə ˈlɪv.ɪŋ ruːm/', category: 'Room', definitionEn: 'Inside the main relaxing room', meaningVi: 'Ở trong phòng khách', example: 'We are watching TV in the living room.', exampleVi: 'Chúng mình đang xem TV trong phòng khách.' },
  { id: 'u8c3', phrase: 'in the dining room', ipa: '/ɪn ðə ˈdaɪ.nɪŋ ruːm/', category: 'Room', definitionEn: 'Inside the room where meals are eaten', meaningVi: 'Ở trong phòng ăn', example: "No, she isn't. She's in the dining room.", exampleVi: 'Không phải. Bà đang ở trong phòng ăn.' },
  { id: 'u8c4', phrase: 'in the garden', ipa: '/ɪn ðə ˈɡɑː.dən/', category: 'Place', definitionEn: 'Outside among flowers and trees next to the house', meaningVi: 'Ở trong khu vườn', example: "They're in the garden with Grandpa.", exampleVi: 'Họ đang ở trong vườn cùng ông.' },
  { id: 'u8c5', phrase: 'a nice flat', ipa: '/ə naɪs flæt/', category: 'Home', definitionEn: 'A comfortable and lovely apartment', meaningVi: 'Một căn hộ đẹp', example: 'We live in a nice flat.', exampleVi: 'Chúng mình sống trong một căn hộ đẹp.' },
  { id: 'u8c6', phrase: 'house and garden', ipa: '/haʊs ənd ˈɡɑː.dən/', category: 'Home', definitionEn: 'A home together with its outdoor garden', meaningVi: 'Ngôi nhà và khu vườn', example: 'This is my house and garden.', exampleVi: 'Đây là ngôi nhà và khu vườn của mình.' },
  { id: 'u8c7', phrase: 'three bedrooms', ipa: '/θriː ˈbed.ruːmz/', category: 'Home', definitionEn: 'Three rooms for sleeping', meaningVi: 'Ba phòng ngủ', example: 'There are three bedrooms in our flat.', exampleVi: 'Có ba phòng ngủ trong căn hộ của chúng mình.' },
  { id: 'u8c8', phrase: 'the bathroom is upstairs', ipa: '/ðə ˈbɑːθ.ruːm ɪz ˌʌpˈsteəz/', category: 'Location', definitionEn: 'The bathroom is located on the upper floor', meaningVi: 'Phòng tắm ở tầng trên', example: 'The bathroom is upstairs next to the bedroom.', exampleVi: 'Phòng tắm ở tầng trên cạnh phòng ngủ.' },
  { id: 'u8c9', phrase: 'go upstairs', ipa: '/ɡəʊ ˌʌpˈsteəz/', category: 'Action', definitionEn: 'Walk up the stairs to a higher floor', meaningVi: 'Đi lên tầng trên', example: 'Go upstairs to your bedroom.', exampleVi: 'Hãy đi lên tầng trên vào phòng ngủ nhé.' },
  { id: 'u8c10', phrase: 'is downstairs', ipa: '/ɪz ˌdaʊnˈsteəz/', category: 'Location', definitionEn: 'On the ground or lower floor', meaningVi: 'Ở tầng dưới', example: 'Grandma is downstairs in the kitchen.', exampleVi: 'Bà đang ở tầng dưới trong phòng bếp.' },
  { id: 'u8c11', phrase: 'on the balcony', ipa: '/ɒn ðə ˈbæl.kə.ni/', category: 'Place', definitionEn: 'Standing outside on an upper-floor platform', meaningVi: 'Ở ngoài ban công', example: 'There are flowers on the balcony.', exampleVi: 'Có hoa ở ngoài ban công.' },
  { id: 'u8c12', phrase: 'at the front door', ipa: '/æt ðə frʌnt dɔːr/', category: 'Location', definitionEn: 'Standing by the main entrance of the house', meaningVi: 'Ở cửa chính', example: 'Dad is waiting at the front door.', exampleVi: 'Bố đang đợi ở cửa chính.' },
  { id: 'u8c13', phrase: 'a certificate for good work', ipa: '/ə səˈtɪf.ɪ.kət fɔː ɡʊd wɜːk/', category: 'School', definitionEn: 'An award paper earned by studying well', meaningVi: 'Giấy khen vì học tốt', example: "I've got a certificate for good work.", exampleVi: 'Mình có một giấy khen vì học tốt.' },
  { id: 'u8c14', phrase: 'is next door', ipa: '/ɪz nekst dɔːr/', category: 'Location', definitionEn: 'In the very next room or house', meaningVi: 'Ở ngay bên cạnh', example: 'The kitchen is next door to the dining room.', exampleVi: 'Phòng bếp ở ngay cạnh phòng ăn.' },
  { id: 'u8c15', phrase: 'show your family', ipa: '/ʃəʊ jɔː ˈfæm.ə.li/', category: 'Action', definitionEn: 'Let your family see something special', meaningVi: 'Cho gia đình bạn xem', example: 'Go and show your family your certificate!', exampleVi: 'Hãy đi khoe giấy khen cho gia đình xem nhé!' },
  { id: 'u8c16', phrase: "Where's Grandma?", ipa: '/weəz ˈɡræn.mɑː/', category: 'Grammar', definitionEn: 'Question asking for Grandma’s location', meaningVi: 'Bà đang ở đâu?', example: "Where's Grandma? Is she in the kitchen?", exampleVi: 'Bà ở đâu rồi? Bà có ở trong bếp không?' },
  { id: 'u8c17', phrase: 'Where are Dad and Billy?', ipa: '/weər ɑː dæd ənd ˈbɪl.i/', category: 'Grammar', definitionEn: 'Plural location question for two people', meaningVi: 'Bố và Billy đang ở đâu?', example: "Where are Dad and Billy? They're in the garden.", exampleVi: 'Bố và Billy đang ở đâu? Họ đang ở trong vườn.' },
  { id: 'u8c18', phrase: 'Is she in...?', ipa: '/ɪz ʃiː ɪn/', category: 'Grammar', definitionEn: 'Yes/No question about a female person’s room', meaningVi: 'Cô/bà ấy có ở trong... không?', example: 'Is she in the living room?', exampleVi: 'Bà ấy có ở trong phòng khách không?' },
  { id: 'u8c19', phrase: 'Are they in...?', ipa: '/ɑː ðeɪ ɪn/', category: 'Grammar', definitionEn: 'Yes/No question about plural people’s location', meaningVi: 'Họ có ở trong... không?', example: "Are they in the living room? No, they aren't.", exampleVi: 'Họ có ở trong phòng khách không? Không phải.' },
  { id: 'u8c20', phrase: "They're in the garden.", ipa: '/ðeər ɪn ðə ˈɡɑː.dən/', category: 'Grammar', definitionEn: 'Plural statement telling where two or more people are', meaningVi: 'Họ đang ở trong khu vườn.', example: "Look outside! They're in the garden.", exampleVi: 'Nhìn ra ngoài kìa! Họ đang ở trong vườn.' },
];

export const UNIT8_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u8t1', promptVi: 'Bà có đang ở trong phòng bếp không?', tokens: ['Is', 'she', 'in', 'the kitchen?'], sentence: 'Is she in the kitchen?' },
  { id: 'u8t2', promptVi: 'Bà ấy đang ở trong phòng ăn.', tokens: ["She's", 'in', 'the', 'dining room.'], sentence: "She's in the dining room." },
  { id: 'u8t3', promptVi: 'Bố và Billy đang ở đâu?', tokens: ['Where', 'are', 'Dad', 'and Billy?'], sentence: 'Where are Dad and Billy?' },
  { id: 'u8t4', promptVi: 'Họ đang ở trong khu vườn.', tokens: ["They're", 'in', 'the', 'garden.'], sentence: "They're in the garden." },
  { id: 'u8t5', promptVi: 'Họ có đang ở trong phòng khách không?', tokens: ['Are', 'they', 'in', 'the living room?'], sentence: 'Are they in the living room?' },
  { id: 'u8t6', promptVi: 'Phòng tắm ở tầng trên.', tokens: ['The', 'bathroom', 'is', 'upstairs.'], sentence: 'The bathroom is upstairs.' },
  { id: 'u8t7', promptVi: 'Chúng mình sống trong một căn hộ đẹp.', tokens: ['We', 'live', 'in', 'a nice flat.'], sentence: 'We live in a nice flat.' },
  { id: 'u8t8', promptVi: 'Mình có một giấy khen vì học tốt.', tokens: ["I've got", 'a certificate', 'for', 'good work.'], sentence: "I've got a certificate for good work." },
];

export const UNIT8_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u8-col-1',
    title: 'Set 1: Rooms in the House',
    questions: [
      { id: 'u8cq1', question: 'Nghĩa đúng của "in the kitchen" là gì?', options: ['Ở trong phòng bếp', 'Ở trong phòng ngủ', 'Ở ngoài ban công', 'Ở cửa chính'], answer: 'Ở trong phòng bếp', explanationEn: 'Kitchen is the room where food is cooked.', explanationVi: 'kitchen = phòng bếp.' },
      { id: 'u8cq2', question: 'Chọn cụm từ chỉ "ở trong phòng ăn":', options: ['in the dining room', 'in the living room', 'in the bathroom', 'in the garden'], answer: 'in the dining room', explanationEn: 'Dining room = room for eating meals.', explanationVi: 'dining room = phòng ăn.' },
      { id: 'u8cq3', question: 'Phòng nào dùng để thư giãn, tiếp khách?', options: ['living room', 'bathroom', 'kitchen', 'balcony'], answer: 'living room', explanationEn: 'Living room = main room for relaxing.', explanationVi: 'living room = phòng khách.' },
      { id: 'u8cq4', question: '"There are three bedrooms in our flat." nghĩa là:', options: ['Có ba phòng ngủ trong căn hộ của chúng mình.', 'Có ba phòng tắm ở tầng dưới.', 'Có ba cái ban công đẹp.', 'Ngôi nhà có một khu vườn.'], answer: 'Có ba phòng ngủ trong căn hộ của chúng mình.', explanationEn: 'Bedrooms = sleeping rooms; flat = apartment.', explanationVi: 'three bedrooms = ba phòng ngủ; flat = căn hộ.' },
      { id: 'u8cq5', question: 'Từ nào có nghĩa "khu vườn"?', options: ['garden', 'house', 'front door', 'next door'], answer: 'garden', explanationEn: 'Garden = land next to a house for plants and flowers.', explanationVi: 'garden = khu vườn.' },
    ],
  },
  {
    id: 'u8-col-2',
    title: 'Set 2: Levels & Parts of Home',
    questions: [
      { id: 'u8cq6', question: '"The bathroom is upstairs." nghĩa là:', options: ['Phòng tắm ở tầng trên.', 'Phòng tắm ở tầng dưới.', 'Phòng tắm ở trong vườn.', 'Phòng tắm ở ngay bên cạnh.'], answer: 'Phòng tắm ở tầng trên.', explanationEn: 'Upstairs = on a higher floor.', explanationVi: 'upstairs = ở tầng trên.' },
      { id: 'u8cq7', question: 'Trái nghĩa với "upstairs" là gì?', options: ['downstairs', 'next door', 'balcony', 'front door'], answer: 'downstairs', explanationEn: 'Downstairs means on a lower floor.', explanationVi: 'downstairs (tầng dưới) trái nghĩa với upstairs (tầng trên).' },
      { id: 'u8cq8', question: 'Từ nào chỉ "cửa chính"?', options: ['front door', 'next door', 'balcony', 'flat'], answer: 'front door', explanationEn: 'Front door = main entrance door.', explanationVi: 'front door = cửa chính.' },
      { id: 'u8cq9', question: 'Chọn nghĩa của "on the balcony":', options: ['Ở ngoài ban công', 'Ở trong phòng ngủ', 'Ở dưới tầng một', 'Ở ngay cạnh bếp'], answer: 'Ở ngoài ban công', explanationEn: 'Balcony = outdoor platform attached to an upper floor.', explanationVi: 'balcony = ban công.' },
      { id: 'u8cq10', question: '"The kitchen is next door." có nghĩa là:', options: ['Phòng bếp ở ngay bên cạnh.', 'Phòng bếp ở tầng trên.', 'Phòng bếp có ban công.', 'Phòng bếp rất lớn.'], answer: 'Phòng bếp ở ngay bên cạnh.', explanationEn: 'Next door = in the very next room or house.', explanationVi: 'next door = ngay bên cạnh.' },
    ],
  },
  {
    id: 'u8-col-3',
    title: 'Set 3: Certificate & Family Sharing',
    questions: [
      { id: 'u8cq11', question: '"a certificate for good work" nghĩa là:', options: ['Giấy khen vì học tốt', 'Quyển sách của mẹ', 'Ngôi nhà mới đẹp', 'Cửa chính màu xanh'], answer: 'Giấy khen vì học tốt', explanationEn: 'Certificate = official paper proving good work.', explanationVi: 'certificate = giấy khen.' },
      { id: 'u8cq12', question: 'Hoàn thành: "Go and ___ your family!"', options: ['show', 'flat', 'house', 'upstairs'], answer: 'show', explanationEn: 'Show = let someone see something.', explanationVi: 'show your family = cho gia đình bạn xem/khoe với gia đình.' },
      { id: 'u8cq13', question: 'Hỏi vị trí của hai người (Dad and Billy):', options: ['Where are Dad and Billy?', "Where's Dad and Billy?", 'Is Dad and Billy in?', 'Am Dad and Billy here?'], answer: 'Where are Dad and Billy?', explanationEn: 'Two people take plural "Where are...?".', explanationVi: 'Hai người (số nhiều) phải hỏi bằng "Where are...?"' },
      { id: 'u8cq14', question: 'Câu trả lời đúng cho "Where are Dad and Billy?":', options: ["They're in the garden.", "He's in the garden.", "She's in the garden.", "It's in the garden."], answer: "They're in the garden.", explanationEn: "Plural subject uses They're (= They are).", explanationVi: "Dad và Billy là số nhiều nên trả lời \"They're in the garden.\"" },
      { id: 'u8cq15', question: 'Chọn nghĩa của "a nice flat":', options: ['Một căn hộ đẹp', 'Một ngôi nhà lớn', 'Một khu vườn xanh', 'Một chiếc bàn gỗ'], answer: 'Một căn hộ đẹp', explanationEn: 'Flat = apartment on one floor of a building.', explanationVi: 'flat = căn hộ; nice = đẹp.' },
    ],
  },
  {
    id: 'u8-col-4',
    title: 'Set 4: Mixed Review',
    questions: [
      { id: 'u8cq16', question: 'Câu nào hỏi đúng về vị trí của Grandma?', options: ['Is she in the kitchen?', 'Are she in the kitchen?', 'Is they in the kitchen?', 'Where are Grandma?'], answer: 'Is she in the kitchen?', explanationEn: 'Singular female subject uses "Is she...?".', explanationVi: 'Grandma là số ít (she) nên dùng "Is she...?"' },
      { id: 'u8cq17', question: 'Phòng nào dùng để tắm và đánh răng?', options: ['bathroom', 'dining room', 'garden', 'living room'], answer: 'bathroom', explanationEn: 'Bathroom has a bath/shower and sink.', explanationVi: 'bathroom = phòng tắm.' },
      { id: 'u8cq18', question: 'Cụm từ nào chỉ "đi lên tầng trên"?', options: ['go upstairs', 'is downstairs', 'next door', 'front door'], answer: 'go upstairs', explanationEn: 'Go upstairs = walk up to a higher floor.', explanationVi: 'go upstairs = đi lên tầng trên.' },
      { id: 'u8cq19', question: 'Trả lời phủ định cho "Are they in the living room?":', options: ["No, they aren't.", "No, she isn't.", "No, he isn't.", "No, it isn't."], answer: "No, they aren't.", explanationEn: "Negative short answer for they: No, they aren't.", explanationVi: "Chủ ngữ \"they\" => No, they aren't." },
      { id: 'u8cq20', question: 'Chọn cặp từ chỉ nhà ở đúng:', options: ['house – flat', 'show – certificate', 'upstairs – bedroom', 'kitchen – garden'], answer: 'house – flat', explanationEn: 'House and flat are both types of homes.', explanationVi: 'house (ngôi nhà) và flat (căn hộ) đều là loại hình nhà ở.' },
    ],
  },
];

export const UNIT8_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u8-gr-1',
    title: 'Set 1: Is he / she in...?',
    focus: 'Singular Location Questions',
    questions: [
      { id: 'u8gq1', question: '___ she in the kitchen?', options: ['Is', 'Are', 'Am', 'Do'], answer: 'Is', explanationEn: 'Use "Is" with singular subjects (he/she).', explanationVi: 'Chủ ngữ "she" là số ít nên dùng "Is".' },
      { id: 'u8gq2', question: "Is Grandma in the kitchen? — No, ___.", options: ["she isn't", "he isn't", "they aren't", "it isn't"], answer: "she isn't", explanationEn: "Grandma is female -> No, she isn't.", explanationVi: "Grandma là bà (nữ) => No, she isn't." },
      { id: 'u8gq3', question: 'Is Dad in the living room? — Yes, ___.', options: ['he is', 'she is', 'they are', 'he are'], answer: 'he is', explanationEn: 'Dad is male -> Yes, he is.', explanationVi: 'Dad là bố (nam) => Yes, he is.' },
      { id: 'u8gq4', question: "Is Mum in the dining room? — No, she isn't. ___ in the garden.", options: ["She's", "He's", "They're", "We're"], answer: "She's", explanationEn: "Keep using She's (= She is) for Mum.", explanationVi: "Mum => She's in the garden." },
      { id: 'u8gq5', question: '___ he upstairs in the bedroom?', options: ['Is', 'Are', 'Am', 'Where'], answer: 'Is', explanationEn: 'Yes/No question with "he" starts with "Is".', explanationVi: 'Câu hỏi Yes/No với "he" bắt đầu bằng "Is".' },
      { id: 'u8gq6', question: "Is Billy in the bathroom? — No, ___.", options: ["he isn't", "she isn't", "they aren't", "we aren't"], answer: "he isn't", explanationEn: "Billy is a boy -> No, he isn't.", explanationVi: "Billy là con trai => No, he isn't." },
      { id: 'u8gq7', question: "___ Grandma? — She's in the dining room.", options: ["Where's", 'Where are', 'Is', 'Are'], answer: "Where's", explanationEn: "Where's (= Where is) is used for one person.", explanationVi: "Grandma là 1 người => hỏi \"Where's Grandma?\"" },
      { id: 'u8gq8', question: 'She is ___ the kitchen.', options: ['in', 'on', 'under', 'at'], answer: 'in', explanationEn: 'Use "in the [room]" for rooms inside a house.', explanationVi: 'Dùng giới từ "in" trước các phòng trong nhà: in the kitchen.' },
      { id: 'u8gq9', question: 'Is Grandpa in the garden? — Yes, he ___.', options: ['is', 'are', "isn't", 'am'], answer: 'is', explanationEn: 'Positive short answer: Yes, he is.', explanationVi: 'Sau "Yes, he" dùng "is".' },
      { id: 'u8gq10', question: 'Chọn câu hỏi đúng:', options: ['Is she in the dining room?', 'Are she in the dining room?', 'Is she on the dining room?', 'She is in dining room?'], answer: 'Is she in the dining room?', explanationEn: 'Pattern: Is + he/she + in + the + [room]?', explanationVi: 'Cấu trúc chuẩn: Is + he/she + in + the + [room]?' },
    ],
  },
  {
    id: 'u8-gr-2',
    title: 'Set 2: Where are...? / They\'re...',
    focus: 'Plural Location Questions',
    questions: [
      { id: 'u8gq11', question: 'Where ___ Dad and Billy?', options: ['are', 'is', 'am', 'be'], answer: 'are', explanationEn: 'Dad and Billy are two people -> use "are".', explanationVi: 'Dad và Billy là 2 người (số nhiều) nên dùng "are".' },
      { id: 'u8gq12', question: "Where are Mum and Rosy? — ___ in the kitchen.", options: ["They're", "She's", "He's", "It's"], answer: "They're", explanationEn: "Two people take They're (= They are).", explanationVi: "Hai người => They're in the kitchen." },
      { id: 'u8gq13', question: "Where are Grandpa and Grandma? — ___ in the living room.", options: ["They're", "He's", "She's", "We're"], answer: "They're", explanationEn: "Plural subject uses They're.", explanationVi: "Grandpa và Grandma => They're." },
      { id: 'u8gq14', question: 'Where ___ your aunt and uncle?', options: ['are', 'is', 'am', 'do'], answer: 'are', explanationEn: 'Two relatives -> Where are...?', explanationVi: 'Hai người thân => dùng "are".' },
      { id: 'u8gq15', question: '___ are Tim and Anna? They are upstairs.', options: ['Where', 'What', 'Who', 'Is'], answer: 'Where', explanationEn: 'Use "Where" to ask about location.', explanationVi: 'Hỏi vị trí ở đâu dùng "Where".' },
      { id: 'u8gq16', question: "They're ___ the garden.", options: ['in', 'under', 'upstairs', 'next'], answer: 'in', explanationEn: 'Fixed phrase: in the garden.', explanationVi: 'Cụm chuẩn: in the garden (ở trong vườn).' },
      { id: 'u8gq17', question: "Where ___ my mum and dad? — They're downstairs.", options: ['are', 'is', 'am', 'it'], answer: 'are', explanationEn: 'Mum and dad = plural -> are.', explanationVi: 'mum and dad là số nhiều nên dùng "are".' },
      { id: 'u8gq18', question: 'Chọn câu trả lời đúng cho "Where are the children?":', options: ["They're in the garden.", "He's in the garden.", "She's in the garden.", "It's in the garden."], answer: "They're in the garden.", explanationEn: "The children is plural -> They're.", explanationVi: "the children (những đứa trẻ) là số nhiều => They're." },
      { id: 'u8gq19', question: 'Sắp xếp câu: "and / are / Dad / Where / Billy / ?"', options: ['Where are Dad and Billy?', 'Are where Dad and Billy?', 'Dad and Billy where are?', 'Where Dad and Billy are?'], answer: 'Where are Dad and Billy?', explanationEn: 'Pattern: Where + are + [plural names]?', explanationVi: 'Cấu trúc chuẩn: Where + are + [tên 2 người]?' },
      { id: 'u8gq20', question: 'Dạng viết đầy đủ của "They\'re" là:', options: ['They are', 'They is', 'There are', 'They were'], answer: 'They are', explanationEn: "They're = They are.", explanationVi: "They're là viết tắt của They are." },
    ],
  },
  {
    id: 'u8-gr-3',
    title: 'Set 3: Are they in...?',
    focus: 'Yes, they are. / No, they aren’t.',
    questions: [
      { id: 'u8gq21', question: '___ they in the living room?', options: ['Are', 'Is', 'Am', 'Do'], answer: 'Are', explanationEn: 'Plural question starts with Are they...?', explanationVi: 'Câu hỏi với "they" phải bắt đầu bằng "Are".' },
      { id: 'u8gq22', question: "Are they in the living room? — No, ___.", options: ["they aren't", "they isn't", "he isn't", "she isn't"], answer: "they aren't", explanationEn: "Negative short answer for they: No, they aren't.", explanationVi: "Trả lời phủ định cho \"they\": No, they aren't." },
      { id: 'u8gq23', question: 'Are they in the garden? — Yes, ___.', options: ['they are', 'he is', 'she is', 'they is'], answer: 'they are', explanationEn: 'Positive short answer for they: Yes, they are.', explanationVi: 'Trả lời khẳng định cho "they": Yes, they are.' },
      { id: 'u8gq24', question: "Are Dad and Billy in the bedroom? — No, they ___. They're in the garden.", options: ["aren't", 'are', "isn't", 'is'], answer: "aren't", explanationEn: "No, they aren't.", explanationVi: "Sau \"No, they\" dùng \"aren't\"." },
      { id: 'u8gq25', question: 'Are Mum and Grandma in the kitchen? — Yes, they ___.', options: ['are', 'is', "aren't", 'am'], answer: 'are', explanationEn: 'Yes, they are.', explanationVi: 'Sau "Yes, they" dùng "are".' },
      { id: 'u8gq26', question: '___ in the flat? — Yes, they are.', options: ['Are they', 'Is she', 'Is he', 'Where are'], answer: 'Are they', explanationEn: 'Short answer "Yes, they are" matches "Are they...?".', explanationVi: 'Trả lời là "Yes, they are" nên câu hỏi phải là "Are they...?"' },
      { id: 'u8gq27', question: "___ in the bathroom? — No, she isn't.", options: ['Is she', 'Are they', 'Is he', 'Where is'], answer: 'Is she', explanationEn: "Answer \"No, she isn't\" matches \"Is she...?\".", explanationVi: "Trả lời là \"No, she isn't\" nên câu hỏi phải là \"Is she...?\"" },
      { id: 'u8gq28', question: "___ in the dining room? — No, he isn't.", options: ['Is he', 'Is she', 'Are they', 'Are you'], answer: 'Is he', explanationEn: "Answer \"No, he isn't\" matches \"Is he...?\".", explanationVi: "Trả lời là \"No, he isn't\" nên câu hỏi phải là \"Is he...?\"" },
      { id: 'u8gq29', question: 'Chọn câu sai cần sửa:', options: ["Are they in the garden? No, they isn't.", "Are they in the garden? No, they aren't.", 'Is she in the kitchen? Yes, she is.', "Where are Dad and Billy? They're in the garden."], answer: "Are they in the garden? No, they isn't.", explanationEn: "Plural pronoun \"they\" requires \"aren't\", not \"isn't\".", explanationVi: "Chủ ngữ \"they\" không đi với \"isn't\" — phải sửa thành \"No, they aren't.\"" },
      { id: 'u8gq30', question: 'Dịch: "Họ có đang ở trong phòng ngủ không?"', options: ['Are they in the bedroom?', 'Is she in the bedroom?', 'Where are the bedrooms?', 'They are upstairs.'], answer: 'Are they in the bedroom?', explanationEn: 'Plural location Yes/No question.', explanationVi: 'Are they in the bedroom? = Họ có đang ở trong phòng ngủ không?' },
    ],
  },
  {
    id: 'u8-gr-4',
    title: 'Set 4: Unit 8 Mastery Challenge',
    focus: 'Complete Home & Location Review',
    questions: [
      { id: 'u8gq31', question: 'Chọn hội thoại ĐÚNG hoàn toàn:', options: ["Is she in the kitchen? No, she isn't. She's in the dining room.", "Are she in the kitchen? No, she aren't.", "Is they in the garden? Yes, they is.", "Where's Dad and Billy? He's in the garden."], answer: "Is she in the kitchen? No, she isn't. She's in the dining room.", explanationEn: 'Correct singular question, negative short answer, and follow-up statement.', explanationVi: "Đúng toàn bộ ngữ pháp số ít với \"she\"." },
      { id: 'u8gq32', question: "Where are Dad and Billy? — ___ in the garden.", options: ["They're", "He's", "She's", "It's"], answer: "They're", explanationEn: "Plural names -> They're.", explanationVi: "Dad và Billy là 2 người => They're in the garden." },
      { id: 'u8gq33', question: 'Phòng tắm ở tầng trên, nói tiếng Anh là:', options: ['The bathroom is upstairs.', 'The bathroom is downstairs.', 'The kitchen is next door.', 'This is a front door.'], answer: 'The bathroom is upstairs.', explanationEn: 'Upstairs = higher floor.', explanationVi: 'upstairs = tầng trên.' },
      { id: 'u8gq34', question: 'Go ___ to your bedroom!', options: ['upstairs', 'garden', 'certificate', 'flat'], answer: 'upstairs', explanationEn: 'Use adverb "upstairs" after "go".', explanationVi: 'go upstairs = đi lên tầng trên.' },
      { id: 'u8gq35', question: 'Grandma is ___. She is in the kitchen on the ground floor.', options: ['downstairs', 'upstairs', 'balcony', 'show'], answer: 'downstairs', explanationEn: 'Ground floor = downstairs.', explanationVi: 'Tầng dưới/tầng trệt là downstairs.' },
      { id: 'u8gq36', question: "I've got a ___ for good work!", options: ['certificate', 'kitchen', 'bathroom', 'front door'], answer: 'certificate', explanationEn: 'Certificate = award for good work.', explanationVi: 'certificate = giấy khen.' },
      { id: 'u8gq37', question: 'Go and ___ your family!', options: ['show', 'next door', 'balcony', 'house'], answer: 'show', explanationEn: 'Go and + base verb (show).', explanationVi: 'Cần động từ nguyên thể "show" (cho xem/khoe).' },
      { id: 'u8gq38', question: 'The kitchen is ___ to the dining room.', options: ['next door', 'show', 'certificate', 'front'], answer: 'next door', explanationEn: 'Next door = right beside.', explanationVi: 'next door = ngay bên cạnh.' },
      { id: 'u8gq39', question: 'Chọn từ dùng cho căn hộ trong tòa nhà:', options: ['flat', 'garden', 'upstairs', 'show'], answer: 'flat', explanationEn: 'Flat = apartment on one floor of a building.', explanationVi: 'flat = căn hộ.' },
      { id: 'u8gq40', question: 'Câu nào KHÔNG hỏi về vị trí?', options: ['What colour is her dress?', "Where's Grandma?", 'Is she in the kitchen?', 'Are they in the living room?'], answer: 'What colour is her dress?', explanationEn: 'That asks about colour (Unit 7), not room location (Unit 8).', explanationVi: 'Câu này hỏi về màu sắc (Unit 7), không phải vị trí phòng (Unit 8).' },
    ],
  },
];
