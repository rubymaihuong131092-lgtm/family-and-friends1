import type { CollocationEntry, QuizQuestion, TrainSentence, VocabEntry } from '../types/skg';
import type { SheetQuadrant } from './skgData';

export const UNIT4_SHEETS = {
  schoolHome: '/src/assets/images/u4_grid_school_home_1798108875134.jpg',
  profs1: '/src/assets/images/u4_grid_profs1_1798108876305.jpg',
  profs2: '/src/assets/images/u4_grid_profs2_1798108876124.jpg',
  familyAdj: '/src/assets/images/u4_grid_family_adj_1798108876711.jpg',
} as const;

export const UNIT4_GRAMMAR_BANNER = '/src/assets/images/u4_grammar_banner_1798108876570.jpg';

export const UNIT4_SINGLE_PHOTOS: Record<string, string> = {
  brave: '/src/assets/images/u4_brave_rescue_1798109406852.jpg',
};

export type Unit4SheetKey = keyof typeof UNIT4_SHEETS;

export const UNIT4_PHOTO_MAP: Record<string, { sheet: Unit4SheetKey; quad: SheetQuadrant }> = {
  teacher: { sheet: 'schoolHome', quad: 'tl' },
  pupil: { sheet: 'schoolHome', quad: 'tr' },
  housewife: { sheet: 'schoolHome', quad: 'bl' },
  fireman: { sheet: 'schoolHome', quad: 'br' },
  pilot: { sheet: 'profs1', quad: 'tl' },
  doctor: { sheet: 'profs1', quad: 'tr' },
  nurse: { sheet: 'profs1', quad: 'bl' },
  policeman: { sheet: 'profs1', quad: 'br' },
  farmer: { sheet: 'profs2', quad: 'tl' },
  postman: { sheet: 'profs2', quad: 'tr' },
  job: { sheet: 'profs2', quad: 'bl' },
  family: { sheet: 'profs2', quad: 'br' },
  brother: { sheet: 'familyAdj', quad: 'tl' },
  sister: { sheet: 'familyAdj', quad: 'tr' },
};

/** Exact 15 vocabulary words transcribed from S.K.G Unit 4 sheet */
export const UNIT4_VOCAB: VocabEntry[] = [
  { id: 401, word: 'teacher', ipa: '/ˈtiː.tʃər/', pos: 'n.', definitionEn: 'A person who teaches pupils at school', meaningVi: 'Giáo viên', example: 'Mrs Smith is my English teacher.', exampleVi: 'Cô Smith là giáo viên tiếng Anh của mình.', visualType: 'noun', visualValue: 'teacher' },
  { id: 402, word: 'pupil', ipa: '/ˈpjuː.pəl/', pos: 'n.', definitionEn: 'A child attending school', meaningVi: 'Học sinh', example: 'Tim and Rosy are good pupils.', exampleVi: 'Tim và Rosy là những học sinh ngoan.', visualType: 'noun', visualValue: 'pupil' },
  { id: 403, word: 'housewife', ipa: '/ˈhaʊs.waɪf/', pos: 'n.', definitionEn: 'A woman who manages her household and family', meaningVi: 'Nội trợ', example: 'My mum is a housewife.', exampleVi: 'Mẹ của mình làm nội trợ.', visualType: 'noun', visualValue: 'housewife' },
  { id: 404, word: 'fireman', ipa: '/ˈfaɪə.mæn/', pos: 'n.', definitionEn: 'A person trained to extinguish fires', meaningVi: 'Lính hỏa hoạn', example: 'The fireman drives a big red van.', exampleVi: 'Chú lính cứu hỏa lái chiếc xe màu đỏ lớn.', visualType: 'noun', visualValue: 'fireman' },
  { id: 405, word: 'pilot', ipa: '/ˈpaɪ.lət/', pos: 'n.', definitionEn: 'A person who operates an aircraft', meaningVi: 'Phi công', example: 'My uncle is an airline pilot.', exampleVi: 'Chú của mình là phi công hàng không.', visualType: 'noun', visualValue: 'pilot' },
  { id: 406, word: 'doctor', ipa: '/ˈdɒk.tər/', pos: 'n.', definitionEn: 'A medical professional who treats sick people', meaningVi: 'Bác sĩ', example: 'He is a doctor at the hospital.', exampleVi: 'Chú ấy là bác sĩ ở bệnh viện.', visualType: 'noun', visualValue: 'doctor' },
  { id: 407, word: 'nurse', ipa: '/nɜːs/', pos: 'n.', definitionEn: 'A person trained to care for sick people', meaningVi: 'Y tá', example: 'She is a kind nurse.', exampleVi: 'Cô ấy là một y tá tốt bụng.', visualType: 'noun', visualValue: 'nurse' },
  { id: 408, word: 'policeman', ipa: '/pəˈliːs.mæn/', pos: 'n.', definitionEn: 'A male member of a police force', meaningVi: 'Cảnh sát', example: 'Is he a policeman? Yes, he is.', exampleVi: 'Chú ấy có phải cảnh sát không? Đúng rồi.', visualType: 'noun', visualValue: 'policeman' },
  { id: 409, word: 'farmer', ipa: '/ˈfɑː.mər/', pos: 'n.', definitionEn: 'A person who operates or works on a farm', meaningVi: 'Nông dân', example: 'The farmer looks after cows.', exampleVi: 'Bác nông dân chăm sóc đàn bò.', visualType: 'noun', visualValue: 'farmer' },
  { id: 410, word: 'postman', ipa: '/ˈpəʊst.mæn/', pos: 'n.', definitionEn: 'A person who delivers mail and letters', meaningVi: 'Nhân viên bưu điện', example: 'The postman brings our letters.', exampleVi: 'Bác đưa thư mang thư đến cho chúng mình.', visualType: 'noun', visualValue: 'postman' },
  { id: 411, word: 'job', ipa: '/dʒɒb/', pos: 'n.', definitionEn: 'Paid regular work or career', meaningVi: 'Nghề nghiệp', example: "What is your dad's job?", exampleVi: 'Nghề nghiệp của bố bạn là gì?', visualType: 'noun', visualValue: 'job' },
  { id: 412, word: 'family', ipa: '/ˈfæm.əl.i/', pos: 'n.', definitionEn: 'A group of related people living together', meaningVi: 'Gia đình', example: 'We are a happy family.', exampleVi: 'Chúng mình là một gia đình hạnh phúc.', visualType: 'noun', visualValue: 'family' },
  { id: 413, word: 'brother', ipa: '/ˈbrʌð.ər/', pos: 'n.', definitionEn: 'A male sibling', meaningVi: 'Anh/em trai', example: 'Joe is my older brother.', exampleVi: 'Joe là anh trai của mình.', visualType: 'noun', visualValue: 'brother' },
  { id: 414, word: 'sister', ipa: '/ˈsɪs.tər/', pos: 'n.', definitionEn: 'A female sibling', meaningVi: 'Chị/em gái', example: 'Milly is my little sister.', exampleVi: 'Milly là em gái nhỏ của mình.', visualType: 'noun', visualValue: 'sister' },
  { id: 415, word: 'brave', ipa: '/breɪv/', pos: 'adj.', definitionEn: 'Showing courage when faced with danger', meaningVi: 'Dũng cảm', example: 'Firemen are very brave.', exampleVi: 'Các chú lính cứu hỏa rất dũng cảm.', visualType: 'noun', visualValue: 'brave' },
];

export const UNIT4_COLLOCATIONS: CollocationEntry[] = [
  { id: 'u4c1', phrase: "He's a doctor.", ipa: '/hiːz ə ˈdɒk.tər/', category: 'Statement', definitionEn: 'Introduce a male job', meaningVi: 'Chú ấy là bác sĩ.', example: "He's a doctor and she's a nurse.", exampleVi: 'Chú ấy là bác sĩ và cô ấy là y tá.' },
  { id: 'u4c2', phrase: "She's a nurse.", ipa: '/ʃiːz ə nɜːs/', category: 'Statement', definitionEn: 'Introduce a female job', meaningVi: 'Cô ấy là y tá.', example: "She's a nurse at the hospital.", exampleVi: 'Cô ấy là y tá ở bệnh viện.' },
  { id: 'u4c3', phrase: 'Is she a teacher?', ipa: '/ɪz ʃiː ə ˈtiː.tʃər/', category: 'Question', definitionEn: 'Ask to confirm a woman’s job', meaningVi: 'Cô ấy có phải giáo viên không?', example: 'Is she a teacher? Yes, she is.', exampleVi: 'Cô ấy có phải giáo viên không? Đúng rồi.' },
  { id: 'u4c4', phrase: 'Yes, she is.', ipa: '/jes ʃiː ɪz/', category: 'Short Answer', definitionEn: 'Affirmative answer for she', meaningVi: 'Đúng rồi, cô ấy đúng là vậy.', example: 'Is your mum a nurse? Yes, she is.', exampleVi: 'Mẹ bạn có phải y tá không? Đúng rồi.' },
  { id: 'u4c5', phrase: 'Is he a pilot?', ipa: '/ɪz hiː ə ˈpaɪ.lət/', category: 'Question', definitionEn: 'Ask to confirm a man’s job', meaningVi: 'Chú ấy có phải phi công không?', example: "Is he a pilot? No, he isn't.", exampleVi: 'Chú ấy có phải phi công không? Không phải.' },
  { id: 'u4c6', phrase: "No, he isn't.", ipa: '/nəʊ hiː ˈɪz.ənt/', category: 'Short Answer', definitionEn: 'Negative answer for he', meaningVi: 'Không, chú ấy không phải.', example: "No, he isn't. He's a fireman.", exampleVi: 'Không phải. Chú ấy là lính cứu hỏa.' },
  { id: 'u4c7', phrase: 'English teacher', ipa: '/ˈɪŋ.ɡlɪʃ ˈtiː.tʃər/', category: 'Job Phrase', definitionEn: 'A teacher who teaches English', meaningVi: 'Giáo viên tiếng Anh', example: 'Mrs Smith is my English teacher.', exampleVi: 'Cô Smith là giáo viên tiếng Anh của mình.' },
  { id: 'u4c8', phrase: 'good pupils', ipa: '/ɡʊd ˈpjuː.pəlz/', category: 'School', definitionEn: 'Well-behaved students at school', meaningVi: 'Những học sinh ngoan', example: 'Tim and Rosy are good pupils.', exampleVi: 'Tim và Rosy là những học sinh ngoan.' },
  { id: 'u4c9', phrase: 'a kind nurse', ipa: '/ə kaɪnd nɜːs/', category: 'Description', definitionEn: 'A gentle, caring nurse', meaningVi: 'Một y tá tốt bụng', example: 'She is a kind nurse.', exampleVi: 'Cô ấy là một y tá tốt bụng.' },
  { id: 'u4c10', phrase: 'very brave', ipa: '/ˈver.i breɪv/', category: 'Description', definitionEn: 'Showing great courage', meaningVi: 'Rất dũng cảm', example: 'Firemen are very brave.', exampleVi: 'Các chú lính cứu hỏa rất dũng cảm.' },
  { id: 'u4c11', phrase: 'at the hospital', ipa: '/æt ðə ˈhɒs.pɪ.təl/', category: 'Place', definitionEn: 'Where doctors and nurses work', meaningVi: 'Ở bệnh viện', example: 'He is a doctor at the hospital.', exampleVi: 'Chú ấy là bác sĩ ở bệnh viện.' },
  { id: 'u4c12', phrase: 'airline pilot', ipa: '/ˈeə.laɪn ˈpaɪ.lət/', category: 'Job Phrase', definitionEn: 'A pilot flying passenger planes', meaningVi: 'Phi công hàng không', example: 'My uncle is an airline pilot.', exampleVi: 'Chú của mình là phi công hàng không.' },
  { id: 'u4c13', phrase: 'big red van', ipa: '/bɪɡ red væn/', category: 'Description', definitionEn: 'Large red fire truck / van', meaningVi: 'Chiếc xe tải màu đỏ lớn', example: 'The fireman drives a big red van.', exampleVi: 'Chú lính cứu hỏa lái chiếc xe đỏ lớn.' },
  { id: 'u4c14', phrase: 'look after cows', ipa: '/lʊk ˈɑːf.tər kaʊz/', category: 'Action', definitionEn: 'Care for animals on a farm', meaningVi: 'Chăm sóc đàn bò', example: 'The farmer looks after cows.', exampleVi: 'Bác nông dân chăm sóc đàn bò.' },
  { id: 'u4c15', phrase: 'bring our letters', ipa: '/brɪŋ aʊər ˈlet.əz/', category: 'Action', definitionEn: 'Deliver mail to homes', meaningVi: 'Mang thư đến cho chúng mình', example: 'The postman brings our letters.', exampleVi: 'Bác đưa thư mang thư đến nhà.' },
  { id: 'u4c16', phrase: "your dad's job", ipa: '/jɔːr dædz dʒɒb/', category: 'Family', definitionEn: 'What work your father does', meaningVi: 'Nghề nghiệp của bố bạn', example: "What is your dad's job?", exampleVi: 'Nghề nghiệp của bố bạn là gì?' },
  { id: 'u4c17', phrase: 'happy family', ipa: '/ˈhæp.i ˈfæm.əl.i/', category: 'Family', definitionEn: 'A joyful, loving family', meaningVi: 'Gia đình hạnh phúc', example: 'We are a happy family.', exampleVi: 'Chúng mình là một gia đình hạnh phúc.' },
  { id: 'u4c18', phrase: 'older brother', ipa: '/ˈəʊl.dər ˈbrʌð.ər/', category: 'Family', definitionEn: 'A brother who is older than you', meaningVi: 'Anh trai', example: 'Joe is my older brother.', exampleVi: 'Joe là anh trai của mình.' },
  { id: 'u4c19', phrase: 'little sister', ipa: '/ˈlɪt.əl ˈsɪs.tər/', category: 'Family', definitionEn: 'A younger female sibling', meaningVi: 'Em gái nhỏ', example: 'Milly is my little sister.', exampleVi: 'Milly là em gái nhỏ của mình.' },
  { id: 'u4c20', phrase: 'My mum is a housewife.', ipa: '/maɪ mʌm ɪz ə ˈhaʊs.waɪf/', category: 'Statement', definitionEn: 'Say your mother works at home', meaningVi: 'Mẹ mình làm nội trợ.', example: 'My mum is a housewife.', exampleVi: 'Mẹ mình chăm lo gia đình ở nhà.' },
];

export const UNIT4_TRAIN_SENTENCES: TrainSentence[] = [
  { id: 'u4t1', promptVi: 'Chú ấy là một giáo viên!', sentence: "He's a teacher.", tokens: ["He's", 'a', 'teacher.'] },
  { id: 'u4t2', promptVi: 'Cô ấy là một y tá tốt bụng.', sentence: 'She is a kind nurse.', tokens: ['She', 'is', 'a', 'kind', 'nurse.'] },
  { id: 'u4t3', promptVi: 'Mẹ của mình làm nội trợ.', sentence: 'My mum is a housewife.', tokens: ['My', 'mum', 'is', 'a', 'housewife.'] },
  { id: 'u4t4', promptVi: 'Cô ấy có phải giáo viên không?', sentence: 'Is she a teacher?', tokens: ['Is', 'she', 'a', 'teacher?'] },
  { id: 'u4t5', promptVi: 'Chú ấy có phải cảnh sát không?', sentence: 'Is he a policeman?', tokens: ['Is', 'he', 'a', 'policeman?'] },
  { id: 'u4t6', promptVi: 'Chúng mình là một gia đình hạnh phúc.', sentence: 'We are a happy family.', tokens: ['We', 'are', 'a', 'happy', 'family.'] },
  { id: 'u4t7', promptVi: 'Các chú lính cứu hỏa rất dũng cảm.', sentence: 'Firemen are very brave.', tokens: ['Firemen', 'are', 'very', 'brave.'] },
  { id: 'u4t8', promptVi: 'Bác nông dân chăm sóc đàn bò.', sentence: 'The farmer looks after cows.', tokens: ['The', 'farmer', 'looks', 'after', 'cows.'] },
];

export const UNIT4_COLLOCATION_QUIZ_SETS: Array<{ id: string; title: string; questions: QuizQuestion[] }> = [
  {
    id: 'u4-col-1',
    title: 'Set 1: Jobs & Places',
    questions: [
      { id: 'u4cq1', question: 'He works at the hospital and helps sick people. He is a ___.', options: ['doctor', 'farmer', 'postman', 'pilot'], answer: 'doctor', explanationEn: 'Doctors work at the hospital.', explanationVi: 'Bác sĩ (doctor) làm việc ở bệnh viện.' },
      { id: 'u4cq2', question: 'The ___ brings our letters every morning.', options: ['postman', 'fireman', 'teacher', 'pupil'], answer: 'postman', explanationEn: 'A postman delivers letters.', explanationVi: 'Nhân viên bưu điện (postman) mang thư đến.' },
      { id: 'u4cq3', question: 'The ___ looks after cows on the farm.', options: ['farmer', 'nurse', 'pilot', 'policeman'], answer: 'farmer', explanationEn: 'Farmers work with farm animals like cows.', explanationVi: 'Nông dân (farmer) chăm sóc đàn bò trên nông trại.' },
      { id: 'u4cq4', question: 'The ___ drives a big red van to stop fires.', options: ['fireman', 'doctor', 'sister', 'brother'], answer: 'fireman', explanationEn: 'Firemen drive fire engines and fight fires.', explanationVi: 'Lính hỏa hoạn (fireman) lái xe cứu hỏa màu đỏ lớn.' },
      { id: 'u4cq5', question: 'My uncle flies airplanes. He is an airline ___.', options: ['pilot', 'housewife', 'teacher', 'farmer'], answer: 'pilot', explanationEn: 'An airline pilot flies aircraft.', explanationVi: 'Phi công hàng không (airline pilot) lái máy bay.' },
    ],
  },
  {
    id: 'u4-col-2',
    title: 'Set 2: Family & Descriptions',
    questions: [
      { id: 'u4cq6', question: 'Joe is my older ___. He is a boy.', options: ['brother', 'sister', 'mum', 'nurse'], answer: 'brother', explanationEn: 'Brother is a male sibling.', explanationVi: 'Older brother = anh trai.' },
      { id: 'u4cq7', question: 'Milly is my little ___. She is a cute girl.', options: ['sister', 'brother', 'postman', 'fireman'], answer: 'sister', explanationEn: 'Sister is a female sibling.', explanationVi: 'Little sister = em gái nhỏ.' },
      { id: 'u4cq8', question: 'Firemen are very ___ when they help people.', options: ['brave', 'small', 'red', 'ten'], answer: 'brave', explanationEn: 'Brave means showing courage in danger.', explanationVi: 'Very brave = rất dũng cảm.' },
      { id: 'u4cq9', question: 'We love each other. We are a ___ family.', options: ['happy', 'brave', 'postman', 'pupil'], answer: 'happy', explanationEn: 'Happy family = gia đình hạnh phúc.', explanationVi: 'Happy family = gia đình hạnh phúc.' },
      { id: 'u4cq10', question: 'She is a ___ nurse. She helps everyone with a smile.', options: ['kind', 'pilot', 'cow', 'letter'], answer: 'kind', explanationEn: 'Kind describes a caring person.', explanationVi: 'Kind nurse = y tá tốt bụng.' },
    ],
  },
  {
    id: 'u4-col-3',
    title: 'Set 3: School & Home Phrases',
    questions: [
      { id: 'u4cq11', question: 'Mrs Smith is my English ___.', options: ['teacher', 'farmer', 'postman', 'pilot'], answer: 'teacher', explanationEn: 'Teachers teach English at school.', explanationVi: 'English teacher = giáo viên tiếng Anh.' },
      { id: 'u4cq12', question: 'Tim and Rosy study well. They are good ___.', options: ['pupils', 'doctors', 'firemen', 'letters'], answer: 'pupils', explanationEn: 'Pupils are children who go to school.', explanationVi: 'Good pupils = những học sinh ngoan.' },
      { id: 'u4cq13', question: 'My mum takes care of our home. She is a ___.', options: ['housewife', 'policeman', 'pilot', 'brother'], answer: 'housewife', explanationEn: 'A housewife manages her home and family.', explanationVi: 'Housewife = nội trợ.' },
      { id: 'u4cq14', question: "What is your dad's ___?", options: ['job', 'brave', 'sister', 'family'], answer: 'job', explanationEn: 'Ask about someone’s career using job.', explanationVi: "What is your dad's job? = Nghề nghiệp của bố bạn là gì?" },
      { id: 'u4cq15', question: 'Is he a ___? Yes, he keeps the street safe.', options: ['policeman', 'farmer', 'postman', 'pupil'], answer: 'policeman', explanationEn: 'A policeman protects the community.', explanationVi: 'Cảnh sát (policeman) giữ an toàn cho cộng đồng.' },
    ],
  },
  {
    id: 'u4-col-4',
    title: 'Set 4: Complete the Mini Dialogue',
    questions: [
      { id: 'u4cq16', question: "He's a doctor and she's a ___.", options: ['nurse', 'brother', 'cow', 'job'], answer: 'nurse', explanationEn: 'Doctors and nurses work together.', explanationVi: 'Chú ấy là bác sĩ và cô ấy là y tá.' },
      { id: 'u4cq17', question: 'Is she a teacher? Yes, ___ is.', options: ['she', 'he', 'it', 'we'], answer: 'she', explanationEn: 'Match the pronoun she in the short answer.', explanationVi: 'Câu hỏi dùng "she" nên câu trả lời là "Yes, she is."' },
      { id: 'u4cq18', question: "Is he a pilot? No, he ___. He's a fireman.", options: ["isn't", 'is', 'am', 'are'], answer: "isn't", explanationEn: 'Use isn’t after No, he...', explanationVi: 'Trả lời phủ định: "No, he isn\'t."' },
      { id: 'u4cq19', question: "My uncle is ___ airline pilot.", options: ['an', 'a', 'is', 'are'], answer: 'an', explanationEn: 'Use an before the vowel sound in airline.', explanationVi: 'Dùng "an" trước "airline" (bắt đầu bằng nguyên âm a).' },
      { id: 'u4cq20', question: 'Who is Milly? She is my little ___.', options: ['sister', 'brother', 'fireman', 'policeman'], answer: 'sister', explanationEn: 'Milly is a girl, so she is a sister.', explanationVi: 'Milly là con gái nên là em gái (little sister).' },
    ],
  },
];

export const UNIT4_GRAMMAR_QUIZ_SETS: Array<{ id: string; title: string; focus: string; questions: QuizQuestion[] }> = [
  {
    id: 'u4-gr-1',
    title: "Set 1: He's / She's a...",
    focus: "He's vs She's",
    questions: [
      { id: 'u4g1', question: '___ a doctor. (my dad)', options: ["He's", "She's", "It's", 'We'], answer: "He's", explanationEn: 'Use He’s for a man or boy.', explanationVi: 'Dùng "He\'s" cho nam (bố).' },
      { id: 'u4g2', question: '___ a nurse. (my aunt)', options: ["She's", "He's", "It's", 'This'], answer: "She's", explanationEn: 'Use She’s for a woman or girl.', explanationVi: 'Dùng "She\'s" cho nữ (dì/cô).' },
      { id: 'u4g3', question: '___ a housewife. (my mum)', options: ["She's", "He's", 'They', 'Are'], answer: "She's", explanationEn: 'Mum is female, so use She’s.', explanationVi: 'Mẹ là nữ nên dùng "She\'s".' },
      { id: 'u4g4', question: '___ a fireman. (my uncle)', options: ["He's", "She's", "It's", 'I'], answer: "He's", explanationEn: 'Uncle is male, so use He’s.', explanationVi: 'Chú là nam nên dùng "He\'s".' },
      { id: 'u4g5', question: 'Joe is my older brother. ___ a pupil.', options: ["He's", "She's", 'Is', 'My'], answer: "He's", explanationEn: 'Brother is male -> He’s.', explanationVi: 'Anh trai là nam → dùng "He\'s".' },
      { id: 'u4g6', question: 'Milly is my little sister. ___ happy.', options: ["She's", "He's", 'Are', 'Am'], answer: "She's", explanationEn: 'Sister is female -> She’s.', explanationVi: 'Em gái là nữ → dùng "She\'s".' },
      { id: 'u4g7', question: "He's ___ postman.", options: ['a', 'an', 'is', 'are'], answer: 'a', explanationEn: 'Use "a" before consonant sound /p/.', explanationVi: 'Dùng "a" trước phụ âm p (a postman).' },
      { id: 'u4g8', question: "She's ___ English teacher.", options: ['an', 'a', 'is', 'my'], answer: 'an', explanationEn: 'Use "an" before vowel E in English.', explanationVi: 'Dùng "an" trước nguyên âm E (an English teacher).' },
      { id: 'u4g9', question: "My uncle is ___ airline pilot.", options: ['an', 'a', 'are', 'isn’t'], answer: 'an', explanationEn: 'Use "an" before vowel A in airline.', explanationVi: 'Dùng "an" trước nguyên âm A (an airline pilot).' },
      { id: 'u4g10', question: "He's a farmer and ___ a teacher.", options: ["she's", 'is', 'a', 'he'], answer: "she's", explanationEn: 'Say two people’s jobs: He’s ... and she’s ...', explanationVi: 'Giới thiệu 2 người: "He\'s a farmer and she\'s a teacher."' },
    ],
  },
  {
    id: 'u4-gr-2',
    title: 'Set 2: Is he / Is she a...?',
    focus: 'Yes/No Questions',
    questions: [
      { id: 'u4g11', question: '___ she a teacher? Yes, she is.', options: ['Is', 'Are', 'Am', 'What'], answer: 'Is', explanationEn: 'Start Yes/No questions for he/she with Is.', explanationVi: 'Câu hỏi Yes/No với he/she bắt đầu bằng "Is".' },
      { id: 'u4g12', question: '___ he a policeman? Yes, he is.', options: ['Is', 'Are', 'Am', 'Who'], answer: 'Is', explanationEn: 'Is + he + a + job?', explanationVi: 'Cấu trúc: "Is + he + a + [job]?"' },
      { id: 'u4g13', question: 'Is ___ a nurse? Yes, she is.', options: ['she', 'he', 'it', 'you'], answer: 'she', explanationEn: 'The answer uses she, so ask with she.', explanationVi: 'Câu trả lời có "she" nên hỏi bằng "Is she...?"' },
      { id: 'u4g14', question: "Is ___ a pilot? No, he isn't.", options: ['he', 'she', 'it', 'we'], answer: 'he', explanationEn: 'The answer uses he, so ask with he.', explanationVi: 'Câu trả lời có "he" nên hỏi bằng "Is he...?"' },
      { id: 'u4g15', question: 'Is she ___ housewife?', options: ['a', 'an', 'is', 'are'], answer: 'a', explanationEn: 'Housewife starts with consonant sound /h/.', explanationVi: 'Dùng "a" trước phụ âm h (a housewife).' },
      { id: 'u4g16', question: 'Is he ___ fireman?', options: ['a', 'an', 'she', 'it'], answer: 'a', explanationEn: 'Fireman starts with consonant f -> a.', explanationVi: 'Dùng "a" trước phụ âm f (a fireman).' },
      { id: 'u4g17', question: '___ she a good pupil?', options: ['Is', 'Are', 'Do', 'Am'], answer: 'Is', explanationEn: 'Singular she takes Is.', explanationVi: 'Chủ ngữ số ít "she" đi với "Is".' },
      { id: 'u4g18', question: '___ your dad a farmer?', options: ['Is', 'Are', 'Am', 'He'], answer: 'Is', explanationEn: 'Your dad = he -> Is your dad...?', explanationVi: 'Your dad tương ứng "he" nên dùng "Is".' },
      { id: 'u4g19', question: '___ your mum a doctor?', options: ['Is', 'Are', 'Am', 'She'], answer: 'Is', explanationEn: 'Your mum = she -> Is your mum...?', explanationVi: 'Your mum tương ứng "she" nên dùng "Is".' },
      { id: 'u4g20', question: "Is he ___ doctor? No, he isn't. He's a postman.", options: ['a', 'an', 'the', 'is'], answer: 'a', explanationEn: 'Doctor starts with consonant d -> a doctor.', explanationVi: 'Dùng "a" trước "doctor" (a doctor).' },
    ],
  },
  {
    id: 'u4-gr-3',
    title: 'Set 3: Short Answers',
    focus: "Yes, he/she is / No, isn't",
    questions: [
      { id: 'u4g21', question: 'Is she a teacher? Yes, ___.', options: ['she is', 'he is', 'she isn’t', "she's"], answer: 'she is', explanationEn: 'Never contract "Yes, she’s." Always say "Yes, she is."', explanationVi: 'Không viết tắt khẳng định — luôn trả lời "Yes, she is."' },
      { id: 'u4g22', question: 'Is he a policeman? Yes, ___.', options: ['he is', 'she is', "he isn't", "he's"], answer: 'he is', explanationEn: 'Always use the full form "Yes, he is."', explanationVi: 'Luôn dùng dạng đầy đủ "Yes, he is."' },
      { id: 'u4g23', question: "Is he a pilot? No, ___. He's a fireman.", options: ["he isn't", 'he is', "she isn't", 'it is'], answer: "he isn't", explanationEn: 'Negative short answer for he: No, he isn’t.', explanationVi: 'Trả lời phủ định với "he": "No, he isn\'t."' },
      { id: 'u4g24', question: "Is she a nurse? No, ___. She's a housewife.", options: ["she isn't", 'she is', "he isn't", 'no is'], answer: "she isn't", explanationEn: 'Negative short answer for she: No, she isn’t.', explanationVi: 'Trả lời phủ định với "she": "No, she isn\'t."' },
      { id: 'u4g25', question: 'What does "isn’t" mean?', options: ['is not', 'am not', 'are not', 'is she'], answer: 'is not', explanationEn: 'isn’t is the short form of "is not".', explanationVi: 'isn\'t là viết tắt của "is not" (không phải).' },
      { id: 'u4g26', question: 'What does "He’s" mean?', options: ['He is', 'He are', 'He has', 'His'], answer: 'He is', explanationEn: 'In Unit 4, He’s = He is.', explanationVi: 'Trong bài này, He\'s = He is (Chú ấy là).' },
      { id: 'u4g27', question: 'What does "She’s" mean?', options: ['She is', 'She are', 'Her', 'Is she'], answer: 'She is', explanationEn: 'In Unit 4, She’s = She is.', explanationVi: 'Trong bài này, She\'s = She is (Cô ấy là).' },
      { id: 'u4g28', question: "Is your brother a pupil? Yes, ___.", options: ['he is', 'she is', "he isn't", 'it is'], answer: 'he is', explanationEn: 'Your brother = he -> Yes, he is.', explanationVi: 'Brother là nam → trả lời "Yes, he is."' },
      { id: 'u4g29', question: "Is your sister a teacher? No, ___.", options: ["she isn't", "he isn't", 'she is', 'it isn’t'], answer: "she isn't", explanationEn: 'Your sister = she -> No, she isn’t.', explanationVi: 'Sister là nữ → trả lời "No, she isn\'t."' },
      { id: 'u4g30', question: "Is he a farmer? No, he isn't. ___ a postman.", options: ["He's", "She's", 'Is', 'We'], answer: "He's", explanationEn: 'Give the correct job with He’s a ...', explanationVi: 'Đính chính nghề nghiệp đúng: "He\'s a postman."' },
    ],
  },
  {
    id: 'u4-gr-4',
    title: 'Set 4: Unit 4 Mixed Challenge',
    focus: 'He/She + a/an + Jobs',
    questions: [
      { id: 'u4g31', question: "Choose the correct sentence:", options: ["He's a doctor and she's a nurse.", "He's doctor and she's nurse.", "He a doctor and she a nurse.", "He's an doctor and she's an nurse."], answer: "He's a doctor and she's a nurse.", explanationEn: 'Always include a/an before singular job nouns.', explanationVi: 'Luôn có "a/an" trước danh từ nghề nghiệp số ít.' },
      { id: 'u4g32', question: "Choose the correct question:", options: ['Is she a teacher?', 'She is a teacher?', 'Is a she teacher?', 'Are she a teacher?'], answer: 'Is she a teacher?', explanationEn: 'Word order: Is + subject + a + job?', explanationVi: 'Trật tự câu hỏi: Is + she + a + teacher?' },
      { id: 'u4g33', question: "Choose the correct reply to 'Is he a pilot?'", options: ["No, he isn't. He's a fireman.", "No, she isn't. She's a fireman.", "No, he is. He's a fireman.", "No, it isn't. It's a fireman."], answer: "No, he isn't. He's a fireman.", explanationEn: 'Keep the pronoun he consistent.', explanationVi: 'Giữ nguyên đại từ "he" trong câu trả lời và câu sửa lại.' },
      { id: 'u4g34', question: "What is your dad's ___? He's a farmer.", options: ['job', 'family', 'brave', 'sister'], answer: 'job', explanationEn: 'Ask about work with "What is your dad’s job?".', explanationVi: 'Hỏi nghề nghiệp bằng từ "job".' },
      { id: 'u4g35', question: 'Firemen are very ___. (dũng cảm)', options: ['brave', 'happy', 'big', 'small'], answer: 'brave', explanationEn: 'Brave = dũng cảm.', explanationVi: 'Brave nghĩa là dũng cảm.' },
      { id: 'u4g36', question: 'Tim and Rosy are good ___. (plural)', options: ['pupils', 'pupil', 'a pupil', 'an pupil'], answer: 'pupils', explanationEn: 'Two children -> plural pupils (no a/an).', explanationVi: 'Hai bạn nhỏ (số nhiều) → dùng "pupils" (không dùng a/an).' },
      { id: 'u4g37', question: "He's a fireman. He drives a big red ___.", options: ['van', 'cow', 'letter', 'family'], answer: 'van', explanationEn: 'Sentence from Unit 4 vocab list: drives a big red van.', explanationVi: 'Theo ví dụ bài học: "The fireman drives a big red van."' },
      { id: 'u4g38', question: 'The postman brings our ___.', options: ['letters', 'cows', 'planes', 'schools'], answer: 'letters', explanationEn: 'Postmen deliver letters.', explanationVi: 'Bác đưa thư mang thư (letters) đến.' },
      { id: 'u4g39', question: 'We ___ a happy family.', options: ['are', 'is', 'am', 'isn’t'], answer: 'are', explanationEn: 'Plural pronoun We always takes are.', explanationVi: 'Chủ ngữ "We" luôn đi với "are".' },
      { id: 'u4g40', question: 'Is she a housewife? Yes, ___!', options: ['she is', "she's", 'he is', "isn't"], answer: 'she is', explanationEn: 'Short affirmative answer: Yes, she is.', explanationVi: 'Câu trả lời đồng ý chuẩn: "Yes, she is."' },
    ],
  },
];
