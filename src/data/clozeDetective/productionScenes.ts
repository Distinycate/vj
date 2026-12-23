/**
 * 5 Illustrated Classroom Production Scenes + 7 Reference 4-Color Sentences each.
 * Structure: The + [Green: Adj.] + [Blue: N.] + [Red: V.-s] + [Orange: Adv.]
 */

export type ProductionSceneId = 'canteen' | 'library' | 'sports' | 'park' | 'market';

export interface SceneSentenceKey {
  eventTh: string;
  adj: string;
  noun: string;
  verb: string;
  adv: string;
  translationTh: string;
}

export interface ProductionScene {
  id: ProductionSceneId;
  number: number;
  titleTh: string;
  titleEn: string;
  imageSrc: string;
  sentences: SceneSentenceKey[];
}

export const PRODUCTION_SCENES: readonly ProductionScene[] = [
  {
    id: 'canteen',
    number: 1,
    titleTh: 'โรงอาหารโรงเรียน',
    titleEn: 'School Canteen',
    imageSrc: '/images/cloze-detective/scene-canteen.jpg',
    sentences: [
      { eventTh: 'เด็กหญิงเช็ดโต๊ะอาหาร', adj: 'helpful', noun: 'student', verb: 'cleans', adv: 'neatly', translationTh: 'นักเรียนที่ชอบช่วยเหลือทำความสะอาดอย่างเรียบร้อย' },
      { eventTh: 'เด็กชายกินก๋วยเตี๋ยว', adj: 'hungry', noun: 'boy', verb: 'eats', adv: 'happily', translationTh: 'เด็กชายที่หิวกินอาหารอย่างมีความสุข' },
      { eventTh: 'เด็กชายวิ่งถือขวดน้ำ', adj: 'playful', noun: 'boy', verb: 'runs', adv: 'quickly', translationTh: 'เด็กชายขี้เล่นวิ่งอย่างรวดเร็ว' },
      { eventTh: 'เด็กชายทิ้งขวดลงถังรีไซเคิล', adj: 'kind', noun: 'volunteer', verb: 'recycles', adv: 'carefully', translationTh: 'อาสาสมัครใจดีแยกขยะอย่างระมัดระวัง' },
      { eventTh: 'เด็กหญิงนั่งอ่านหนังสือ', adj: 'focused', noun: 'girl', verb: 'reads', adv: 'quietly', translationTh: 'เด็กหญิงที่มีสมาธิอ่านหนังสืออย่างเงียบ ๆ' },
      { eventTh: 'คุณครูถือถาดอาหาร', adj: 'careful', noun: 'teacher', verb: 'walks', adv: 'slowly', translationTh: 'คุณครูที่ระมัดระวังเดินอย่างช้า ๆ' },
      { eventTh: 'แม่ค้าตักอาหาร/รินน้ำ', adj: 'friendly', noun: 'vendor', verb: 'serves', adv: 'politely', translationTh: 'แม่ค้าที่เป็นมิตรบริการอย่างสุภาพ' },
    ],
  },
  {
    id: 'library',
    number: 2,
    titleTh: 'ห้องสมุดโรงเรียน',
    titleEn: 'School Library',
    imageSrc: '/images/cloze-detective/scene-library.jpg',
    sentences: [
      { eventTh: 'เด็กหญิงอ่านหนังสือบนเบาะ', adj: 'quiet', noun: 'girl', verb: 'reads', adv: 'peacefully', translationTh: 'เด็กหญิงที่เงียบสงบอ่านหนังสืออย่างสงบ' },
      { eventTh: 'คุณครูช่วยสอนนักเรียน', adj: 'kind', noun: 'teacher', verb: 'guides', adv: 'patiently', translationTh: 'คุณครูใจดีแนะนำอย่างอดทน' },
      { eventTh: 'เด็กชายเรียนผ่านโน้ตบุ๊ก', adj: 'focused', noun: 'student', verb: 'studies', adv: 'quietly', translationTh: 'นักเรียนที่มีสมาธิเรียนอย่างเงียบ ๆ' },
      { eventTh: 'เด็กชายเอื้อมหยิบหนังสือชั้นบน', adj: 'tall', noun: 'boy', verb: 'reaches', adv: 'carefully', translationTh: 'เด็กชายตัวสูงเอื้อมหยิบอย่างระมัดระวัง' },
      { eventTh: 'เด็กหญิงจัดหนังสือเข้าชั้น', adj: 'helpful', noun: 'volunteer', verb: 'organizes', adv: 'neatly', translationTh: 'อาสาสมัครที่ชอบช่วยเหลือจัดหนังสืออย่างเรียบร้อย' },
      { eventTh: 'บรรณารักษ์รับคืนหนังสือ', adj: 'polite', noun: 'librarian', verb: 'helps', adv: 'happily', translationTh: 'บรรณารักษ์ที่สุภาพช่วยเหลืออย่างมีความสุข' },
      { eventTh: 'เด็กหญิงนั่งอ่านริมหน้าต่าง', adj: 'happy', noun: 'classmate', verb: 'reads', adv: 'well', translationTh: 'เพื่อนร่วมชั้นที่มีความสุขอ่านหนังสืออย่างดี' },
    ],
  },
  {
    id: 'sports',
    number: 3,
    titleTh: 'สนามกีฬาโรงเรียน',
    titleEn: 'School Sports Field',
    imageSrc: '/images/cloze-detective/scene-sports.jpg',
    sentences: [
      { eventTh: 'เด็กชายเสื้อแดงวิ่งบนลู่วิ่ง', adj: 'energetic', noun: 'boy', verb: 'runs', adv: 'quickly', translationTh: 'เด็กชายที่กระฉับกระเฉงวิ่งอย่างรวดเร็ว' },
      { eventTh: 'เด็กชายเสื้อเหลืองเตะบอล', adj: 'playful', noun: 'student', verb: 'kicks', adv: 'strongly', translationTh: 'นักเรียนขี้เล่นเตะลูกบอลอย่างแรง' },
      { eventTh: 'ผู้รักษาประตูรับลูกบอล', adj: 'brave', noun: 'goalkeeper', verb: 'catches', adv: 'well', translationTh: 'ผู้รักษาประตูที่กล้าหาญรับลูกบอลอย่างดี' },
      { eventTh: 'ครูพละเป่านกหวีด', adj: 'strict', noun: 'coach', verb: 'blows', adv: 'loudly', translationTh: 'โค้ชที่เข้มงวดเป่านกหวีดอย่างเสียงดัง' },
      { eventTh: 'เด็กหญิงขว้างจานร่อน', adj: 'cheerful', noun: 'girl', verb: 'throws', adv: 'accurately', translationTh: 'เด็กหญิงร่าเริงขว้างจานร่อนอย่างแม่นยำ' },
      { eventTh: 'เด็กชายนั่งดื่มน้ำบนม้านั่ง', adj: 'tired', noun: 'player', verb: 'drinks', adv: 'quickly', translationTh: 'ผู้เล่นที่เหนื่อยดื่มน้ำอย่างรวดเร็ว' },
      { eventTh: 'กองเชียร์บนอัฒจันทร์', adj: 'happy', noun: 'classmate', verb: 'cheers', adv: 'loudly', translationTh: 'เพื่อนร่วมชั้นที่มีความสุขเชียร์อย่างเสียงดัง' },
    ],
  },
  {
    id: 'park',
    number: 4,
    titleTh: 'สวนสาธารณะ',
    titleEn: 'Public Park',
    imageSrc: '/images/cloze-detective/scene-park.jpg',
    sentences: [
      { eventTh: 'ลูกสุนัขวิ่งไล่ลูกบอล', adj: 'playful', noun: 'puppy', verb: 'runs', adv: 'quickly', translationTh: 'ลูกสุนัขขี้เล่นวิ่งอย่างรวดเร็ว' },
      { eventTh: 'อาสาสมัครเก็บขยะ', adj: 'helpful', noun: 'volunteer', verb: 'cleans', adv: 'neatly', translationTh: 'อาสาสมัครที่ชอบช่วยเหลือทำความสะอาดอย่างเรียบร้อย' },
      { eventTh: 'ผู้หญิงวิ่งออกกำลังกาย', adj: 'healthy', noun: 'woman', verb: 'jogs', adv: 'energetically', translationTh: 'ผู้หญิงสุขภาพดีวิ่งจ็อกกิ้งอย่างกระฉับกระเฉง' },
      { eventTh: 'คุณตาให้อาหารนกพิราบ', adj: 'kind', noun: 'grandfather', verb: 'feeds', adv: 'gently', translationTh: 'คุณตาใจดีให้อาหารนกอย่างอ่อนโยน' },
      { eventTh: 'จิตรกรวาดภาพทิวทัศน์', adj: 'focused', noun: 'artist', verb: 'paints', adv: 'carefully', translationTh: 'ศิลปินที่มีสมาธิวาดภาพอย่างระมัดระวัง' },
      { eventTh: 'เด็กชายปั่นจักรยานสวมหมวก', adj: 'careful', noun: 'boy', verb: 'rides', adv: 'safely', translationTh: 'เด็กชายที่ระมัดระวังปั่นจักรยานอย่างปลอดภัย' },
      { eventTh: 'เด็กชายวิ่งเล่นว่าว', adj: 'happy', noun: 'boy', verb: 'plays', adv: 'happily', translationTh: 'เด็กชายที่มีความสุขเล่นอย่างมีความสุข' },
    ],
  },
  {
    id: 'market',
    number: 5,
    titleTh: 'ตลาดสด / ตลาดนัด',
    titleEn: 'Local Market',
    imageSrc: '/images/cloze-detective/scene-market.jpg',
    sentences: [
      { eventTh: 'เด็กชายกินลูกชิ้นปิ้ง', adj: 'hungry', noun: 'student', verb: 'eats', adv: 'happily', translationTh: 'นักเรียนที่หิวกินอย่างมีความสุข' },
      { eventTh: 'แม่ค้าชั่งมะม่วง', adj: 'friendly', noun: 'vendor', verb: 'weighs', adv: 'carefully', translationTh: 'แม่ค้าที่เป็นมิตรชั่งน้ำหนักอย่างระมัดระวัง' },
      { eventTh: 'เด็กหญิงเดินจูงคุณยาย', adj: 'helpful', noun: 'girl', verb: 'walks', adv: 'gently', translationTh: 'เด็กหญิงที่ชอบช่วยเหลือเดินอย่างนุ่มนวล' },
      { eventTh: 'พ่อค้าปิ้งหมู/ลูกชิ้น', adj: 'busy', noun: 'chef', verb: 'cooks', adv: 'skillfully', translationTh: 'พ่อครัวที่ยุ่งทำอาหารอย่างชำนาญ' },
      { eventTh: 'คนขี่มอเตอร์ไซค์ในตลาด', adj: 'careful', noun: 'rider', verb: 'drives', adv: 'slowly', translationTh: 'ผู้ขับขี่ที่ระมัดระวังขับอย่างช้า ๆ' },
      { eventTh: 'แมวสีส้มนั่งบนเก้าอี้', adj: 'cute', noun: 'cat', verb: 'sits', adv: 'quietly', translationTh: 'แมวน่ารักนั่งอย่างเงียบ ๆ' },
      { eventTh: 'ผู้หญิงเลือกซื้อผักสด', adj: 'careful', noun: 'shopper', verb: 'chooses', adv: 'wisely', translationTh: 'ผู้ซื้อที่ระมัดระวังเลือกซื้ออย่างชาญฉลาด' },
    ],
  },
];

export function getProductionScene(id: ProductionSceneId): ProductionScene {
  return PRODUCTION_SCENES.find((s) => s.id === id) ?? PRODUCTION_SCENES[0];
}
