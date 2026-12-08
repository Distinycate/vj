// DICTIONARY LOOKUP SERVICE FOR VOCAB JOURNEY TEACHING DECK
// ผสานคลังคำศัพท์ O-NET ม.3 ย้อนหลัง 10 ปี, คลังคำศัพท์ ม.1-ม.3 และระบบแปลภาษาออนไลน์สำรอง

export interface WordDefinition {
  word: string;
  meaning: string;
  pos?: string;
  note?: string;
  source?: 'local' | 'online';
}

export const LOCAL_DICTIONARY: Record<string, WordDefinition> = {
  "better late than never": {
    "word": "better late than never",
    "meaning": "มาสายยังดีกว่าไม่มาเลย / ทำช้ายังดีกว่าไม่ทำ",
    "pos": "Proverb (สุภาษิต)",
    "note": "💡 พบบ่อยมากในบทสนทนา Conversation เรื่องการนัดหมาย"
  },
  "make ends meet": {
    "word": "make ends meet",
    "meaning": "หาเงินให้พอใช้ประทังชีวิต / ชักหน้าให้ถึงหลัง / รายได้พอกับรายจ่าย",
    "pos": "Idiom (สุภาษิต/สำนวน)",
    "note": "💡 พบบ่อยในบทอ่าน Reading เชิงเศรษฐกิจและสังคม"
  },
  "leave a scar": {
    "word": "leave a scar",
    "meaning": "ทิ้งรอยแผลใจ / สร้างความเจ็บปวดที่ฝังลึกไม่ลืม",
    "pos": "Idiom",
    "note": "💡 ข้อสอบ O-NET 2568 (เรื่องพ่อกับรั้วตะปู): mean words leave a scar"
  },
  "lose one's temper": {
    "word": "Lose one's temper",
    "meaning": "โกรธ / ฟิวส์ขาด / ควบคุมอารมณ์ไม่อยู่",
    "pos": "",
    "note": "มักออกคู่กับคำว่า get mad, irritated"
  },
  "keep one's fingers crossed": {
    "word": "Keep one's fingers crossed",
    "meaning": "อวยพรให้โชคดี / ขอให้ผ่านไปด้วยดี",
    "pos": "",
    "note": "สำนวนให้กำลังใจเพื่อนในบทสนทนา"
  },
  "out of the blue": {
    "word": "Out of the blue",
    "meaning": "จู่ๆ ก็เกิดขึ้น / ไม่มีปี่ไม่มีขลุ่ย",
    "pos": "",
    "note": "มักออกในบทอ่านเล่าเรื่อง (Narrative)"
  },
  "piece of cake": {
    "word": "Piece of cake",
    "meaning": "ง่ายเหมือนปอกกล้วย / หมูมาก",
    "pos": "",
    "note": "ใช้ตอบเมื่อมีคนถามว่ายากไหม"
  },
  "under the weather": {
    "word": "Under the weather",
    "meaning": "รู้สึกไม่ค่อยสบาย / ป่วยเล็กน้อย",
    "pos": "",
    "note": "ใช้เป็นข้ออ้างในการขอตัวหรือไม่ไปเรียน"
  },
  "give up": {
    "word": "give up",
    "meaning": "ยอมแพ้ / ละทิ้งความพยายาม / เลิกทำ",
    "pos": "Phrasal Verb",
    "note": "💡 Never give up on your dreams."
  },
  "keep in touch": {
    "word": "Keep in touch",
    "meaning": "ติดต่อกันไว้ / อย่าขาดการติดต่อ",
    "pos": "",
    "note": "ใช้พูดตอนกล่าวลาก่อนเพื่อนย้าย/เดินทาง"
  },
  "it happens / that happens": {
    "word": "It happens / That happens",
    "meaning": "เรื่องแบบนี้เกิดขึ้นได้ / อย่าคิดมาก",
    "pos": "",
    "note": "ใช้ตอบรับคำขอโทษอย่างสุภาพ"
  },
  "go right ahead": {
    "word": "Go right ahead",
    "meaning": "เชิญเลย / ทำตามสบายได้เลย",
    "pos": "",
    "note": "ใช้ตอบรับเมื่อมีคนขออนุญาต"
  },
  "figure out": {
    "word": "figure out",
    "meaning": "คิดออก / หาคำตอบได้ / ทำความเข้าใจได้",
    "pos": "Phrasal Verb",
    "note": "💡 We need to figure out why the experiment failed."
  },
  "run out of": {
    "word": "run out of",
    "meaning": "หมดเกลี้ยง / ขาดแคลน / ใช้หมดแล้ว (ห้ามแปลว่า วิ่งออกนอก!)",
    "pos": "Phrasal Verb",
    "note": "💡 ข้อสอบบทอ่าน: ran out of nails (ตะปูหมด)"
  },
  "look forward to": {
    "word": "look forward to",
    "meaning": "ตั้งตารอคอยอย่างใจจดใจจ่อ (ต้องแปลทั้ง 3 คำด้วยกัน ห้ามแยกแปล!)",
    "pos": "Phrasal Verb",
    "note": "💡 O-NET TRAP: to ตัวนี้เป็น Preposition กริยาที่ตามหลังต้องเติม -ing (Gerund) หรือเป็นคำนามเสมอ! (O-NET 2566 ข้อ 26)"
  },
  "take place": {
    "word": "take place",
    "meaning": "เกิดขึ้น / จัดขึ้น (มีความหมายเท่ากับ happen / occur)",
    "pos": "Idiom / Phrase",
    "note": "💡 The concert will take place next month."
  },
  "hand in / turn in": {
    "word": "Hand in / Turn in",
    "meaning": "ส่งงาน / ส่งการบ้าน / ยื่นเอกสาร",
    "pos": "v.",
    "note": "He handed in an empty page of the unit summary."
  },
  "look after / care for": {
    "word": "Look after / Care for",
    "meaning": "ดูแล / เลี้ยงดู / เอาใจใส่",
    "pos": "v.",
    "note": "The sanctuary looks after injured sea mammals."
  },
  "get along with": {
    "word": "Get along with",
    "meaning": "เข้ากันได้ดีกับ / เข้ากับผู้อื่นได้",
    "pos": "v.",
    "note": "She gets along very well with all her classmates."
  },
  "carry out": {
    "word": "Carry out",
    "meaning": "ดำเนินการ / ปฏิบัติการ / ทดลอง",
    "pos": "v.",
    "note": "Scientists carried out research on toxic algal blooms."
  },
  "put off": {
    "word": "Put off",
    "meaning": "เลื่อนออกไป (synonym: postpone, delay)",
    "pos": "v.",
    "note": "Never put off until tomorrow what you can do today."
  },
  "turn down": {
    "word": "turn down",
    "meaning": "ปฏิเสธ (ข้อเสนอ/คำเชิญ) หรือ หรี่เสียง (โทรทัศน์/วิทยุ)",
    "pos": "Phrasal Verb",
    "note": "💡 He turned down the job offer."
  },
  "break down": {
    "word": "Break down",
    "meaning": "พัง / เสีย / สติแตก",
    "pos": "v.",
    "note": "The dishwasher broke down after three years of use."
  },
  "find out": {
    "word": "Find out",
    "meaning": "ค้นพบ / ตรวจพบข้อมูล",
    "pos": "v.",
    "note": "Doctors tried to find out the cause of the disease."
  },
  "depend on / rely on": {
    "word": "Depend on / Rely on",
    "meaning": "ขึ้นอยู่กับ / พึ่งพา",
    "pos": "v.",
    "note": "Success depends on hard work and discipline."
  },
  "result in / lead to": {
    "word": "Result in / Lead to",
    "meaning": "ส่งผลให้เกิด / นำไปสู่",
    "pos": "v.",
    "note": "Excessive fertilizer results in harmful algal blooms."
  },
  "result from": {
    "word": "Result from",
    "meaning": "เกิดมาจาก / มีสาเหตุมาจาก",
    "pos": "v.",
    "note": "The accident resulted from careless driving."
  },
  "however / nevertheless": {
    "word": "However / Nevertheless",
    "meaning": "อย่างไรก็ตาม",
    "pos": "",
    "note": "He studied hard; however, the test was tricky."
  },
  "although / even though": {
    "word": "Although / Even though",
    "meaning": "แม้ว่า / ทั้งๆ ที่",
    "pos": "",
    "note": "Although he is 61, he does his own movie stunts."
  },
  "despite / in spite of": {
    "word": "Despite / In spite of",
    "meaning": "ทั้งๆ ที่ / แม้ว่า",
    "pos": "",
    "note": "Despite heavy rain, the football match continued."
  },
  "therefore / consequently": {
    "word": "Therefore / Consequently",
    "meaning": "ดังนั้น / เป็นผลให้",
    "pos": "",
    "note": "Sea water warmed up; therefore, algae grew rapidly."
  },
  "furthermore / moreover": {
    "word": "Furthermore / Moreover",
    "meaning": "ยิ่งไปกว่านั้น / นอกจากนี้",
    "pos": "",
    "note": "Smartphones are fast; furthermore, they save time."
  },
  "in addition to": {
    "word": "In addition to",
    "meaning": "นอกเหนือจาก...",
    "pos": "",
    "note": "In addition to reading, she loves painting."
  },
  "on the other hand": {
    "word": "on the other hand",
    "meaning": "ในทางกลับกัน / ในอีกแง่มุมหนึ่ง (บอกความขัดแย้งเชิงตรรกะ)",
    "pos": "Transition Phrase",
    "note": "💡 มักขึ้นต้นประโยคแล้วตามด้วย comma (,)"
  },
  "because / since / as": {
    "word": "Because / Since / As",
    "meaning": "เพราะว่า / เนื่องจาก",
    "pos": "",
    "note": "Since the fence had holes, it was never the same."
  },
  "because of / due to / owing to": {
    "word": "Because of / Due to / Owing to",
    "meaning": "เนื่องจาก / เพราะมี...",
    "pos": "",
    "note": "The flight was delayed due to thick winter fog."
  },
  "in order to / so as to": {
    "word": "In order to / So as to",
    "meaning": "เพื่อที่จะ...",
    "pos": "",
    "note": "He removed a nail each day in order to control temper."
  },
  "unless": {
    "word": "Unless",
    "meaning": "เว้นแต่ว่า / ถ้าไม่...",
    "pos": "",
    "note": "You will not pass unless you practice regularly."
  },
  "as well as": {
    "word": "as well as",
    "meaning": "เช่นเดียวกับ... / รวมทั้ง... (เชื่อมข้อมูลในทิศทางเดียวกัน)",
    "pos": "Conjunction Phrase",
    "note": "💡 กริยาจะผันตามประธานตัวหน้า as well as"
  },
  "environment": {
    "word": "Environment",
    "meaning": "สิ่งแวดล้อม / ธรรมชาติรอบตัว",
    "pos": "n.",
    "note": "Harmful algae damage the marine environment."
  },
  "pollution": {
    "word": "Pollution",
    "meaning": "มลพิษ / ภาวะมลพิษ",
    "pos": "n.",
    "note": "Air pollution in big cities causes lung diseases."
  },
  "disaster": {
    "word": "Disaster",
    "meaning": "ภัยพิบัติ / หายนะ",
    "pos": "n.",
    "note": "Earthquake is one of the most destructive natural disasters."
  },
  "harmful / toxic": {
    "word": "Harmful / Toxic",
    "meaning": "เป็นอันตราย / มีพิษ",
    "pos": "adj.",
    "note": "A harmful algal bloom produces toxic domoic acid."
  },
  "deplete / depletion": {
    "word": "Deplete / Depletion",
    "meaning": "ทำให้หมดสิ้น / ลดลงอย่างรุนแรง",
    "pos": "v./n.",
    "note": "HABs deplete oxygen levels in coastal seawater."
  },
  "organism": {
    "word": "Organism",
    "meaning": "สิ่งมีชีวิต / จุลินทรีย์",
    "pos": "n.",
    "note": "Algae are microscopic organisms living in aquatic habitats."
  },
  "aquatic": {
    "word": "Aquatic",
    "meaning": "เกี่ยวกับน้ำ / ที่อาศัยในน้ำ",
    "pos": "adj.",
    "note": "Aquatic animals suffer from contaminated sea waters."
  },
  "severe": {
    "word": "Severe",
    "meaning": "รุนแรง / สาหัส / ร้ายแรง",
    "pos": "adj.",
    "note": "Last year's outbreak was particularly severe for sea lions."
  },
  "destroy / destruction": {
    "word": "Destroy / Destruction",
    "meaning": "ทำลาย / การทำลายล้าง",
    "pos": "v./n.",
    "note": "The storm destroyed many ancient stone buildings."
  },
  "eruption": {
    "word": "Eruption",
    "meaning": "การปะทุ (ภูเขาไฟ)",
    "pos": "n.",
    "note": "Volcanic eruption covered the surrounding towns in ash."
  },
  "symptom": {
    "word": "Symptom",
    "meaning": "อาการของโรค",
    "pos": "n.",
    "note": "Symptoms of poisoning include confusion and seizures."
  },
  "devastating": {
    "word": "Devastating",
    "meaning": "ที่ทำลายล้าง / ก่อความเสียหายหนัก",
    "pos": "adj.",
    "note": "His uncontrolled anger led to devastating results."
  },
  "temper": {
    "word": "Temper",
    "meaning": "อารมณ์ / ความใจร้อน",
    "pos": "n.",
    "note": "The boy had difficulty keeping his temper under control."
  },
  "irritated / annoyed": {
    "word": "Irritated / Annoyed",
    "meaning": "ที่หงุดหงิด / รำคาญใจ",
    "pos": "adj.",
    "note": "I thought the teacher was joking, but he was irritated."
  },
  "sarcastic": {
    "word": "Sarcastic",
    "meaning": "ประชดประชัน / เสียดสี",
    "pos": "adj.",
    "note": "He was being sarcastic when praising the boy's laziness."
  },
  "apologize / apology": {
    "word": "Apologize / Apology",
    "meaning": "ขอโทษ / คำขอโทษ",
    "pos": "v./n.",
    "note": "He sincerely apologized for forgetting her notebook."
  },
  "forgive": {
    "word": "Forgive",
    "meaning": "ให้อภัย / ยกโทษให้",
    "pos": "v.",
    "note": "Please forgive me for arriving twenty minutes late."
  },
  "punctual / punctuality": {
    "word": "punctual / punctuality",
    "meaning": "ตรงต่อเวลา / ความตรงต่อเวลา",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": "Punctuality is considered an essential social value."
  },
  "complicated": {
    "word": "Complicated",
    "meaning": "ซับซ้อน / ยุ่งยาก",
    "pos": "adj.",
    "note": "The recipe seemed complicated at first reading."
  },
  "distinctive": {
    "word": "Distinctive",
    "meaning": "โดดเด่น / มีเอกลักษณ์เฉพาะตัว",
    "pos": "adj.",
    "note": "The tower features a distinctive curved metal base."
  },
  "percentage / proportion": {
    "word": "Percentage / Proportion",
    "meaning": "ร้อยละ / เปอร์เซ็นต์ / สัดส่วน",
    "pos": "n.",
    "note": "The chart illustrates the percentage of smartphone owners."
  },
  "increase / rise": {
    "word": "Increase / Rise",
    "meaning": "เพิ่มขึ้น / การเพิ่มขึ้น",
    "pos": "v./n.",
    "note": "A significant increase was observed in the 55-64 age group."
  },
  "decrease / decline / drop": {
    "word": "Decrease / Decline / Drop",
    "meaning": "ลดลง / การลดลง",
    "pos": "v./n.",
    "note": "Book readership dropped considerably over the decade."
  },
  "illustrate / depict": {
    "word": "Illustrate / Depict",
    "meaning": "แสดงให้เห็น / อธิบายด้วยภาพ",
    "pos": "v.",
    "note": "The bar chart illustrates trends in mobile data usage."
  },
  "significant": {
    "word": "significant",
    "meaning": "สำคัญ / มีนัยสำคัญ / อย่างเห็นได้ชัด",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "majority": {
    "word": "Majority",
    "meaning": "ส่วนใหญ่ / เสียงส่วนมาก",
    "pos": "n.",
    "note": "The majority of respondents preferred messaging to calling."
  },
  "minority": {
    "word": "Minority",
    "meaning": "ส่วนน้อย",
    "pos": "n.",
    "note": "Only a minority of teenagers preferred desktop computers."
  },
  "survey / respondent": {
    "word": "Survey / Respondent",
    "meaning": "การสำรวจ / ผู้ตอบแบบสอบถาม",
    "pos": "n.",
    "note": "The survey shows user feedback on mobile banking apps."
  },
  "category": {
    "word": "category",
    "meaning": "หมวดหมู่ / กลุ่มประเภท",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "average": {
    "word": "average",
    "meaning": "ค่าเฉลี่ย / โดยเฉลี่ย / ปานกลาง",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "The national average score remained steady."
  },
  "hide": {
    "word": "hide",
    "meaning": "ซ่อน / ปกปิดไม่ให้เห็น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "burn": {
    "word": "burn",
    "meaning": "เผาไหม้ด้วยไฟ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "collect": {
    "word": "collect",
    "meaning": "รวบรวม / สะสม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "hold": {
    "word": "hold",
    "meaning": "ถือ / จับไว้",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "repair": {
    "word": "repair",
    "meaning": "ซ่อมแซม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "copy": {
    "word": "copy",
    "meaning": "คัดลอก / ทำซ้ำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "download": {
    "word": "download",
    "meaning": "ดาวน์โหลดข้อมูล",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "heat": {
    "word": "heat",
    "meaning": "ทำให้อุ่นหรือร้อนขึ้น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "light": {
    "word": "light",
    "meaning": "จุดไฟ / แสงสว่าง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "apply": {
    "word": "apply",
    "meaning": "สมัครงาน / ยื่นคำร้อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "knock": {
    "word": "knock",
    "meaning": "เคาะประตู",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "push": {
    "word": "push",
    "meaning": "ผลัก / ดันไปข้างหน้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "rise": {
    "word": "rise",
    "meaning": "ลอยขึ้น / สูงขึ้น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "react": {
    "word": "react",
    "meaning": "มีปฏิกิริยาตอบสนอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "book": {
    "word": "book",
    "meaning": "หนังสือ / จองตั๋ว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "smell": {
    "word": "smell",
    "meaning": "ดมกลิ่น / มีกลิ่น / กลิ่น",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "มักใช้เป็น Linking Verb ตามด้วย Adj. เช่น It smells good."
  },
  "fish": {
    "word": "fish",
    "meaning": "ปลา / ตกปลา",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "fish เป็นคำนามรูปเดิมทั้งเอกพจน์และพหูพจน์ (1 fish / 2 fish)"
  },
  "shake": {
    "word": "shake",
    "meaning": "เขย่า / สั่นสะเทือน / จับมือ (shake hands)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: shook, ช่อง 3: shaken"
  },
  "ring": {
    "word": "ring",
    "meaning": "โทรหา / ส่งเสียงกริ่ง / แหวน",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ring up = โทรศัพท์หา"
  },
  "hurt": {
    "word": "hurt",
    "meaning": "ทำให้เจ็บ / บาดเจ็บ / เจ็บปวด",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 1-2-3 รูปเดิม: hurt - hurt - hurt"
  },
  "boil": {
    "word": "boil",
    "meaning": "ต้ม / เดือด",
    "pos": "คำกริยา (v.)",
    "note": "Water boils at 100°C."
  },
  "wait": {
    "word": "wait",
    "meaning": "รอคอย",
    "pos": "คำกริยา (v.)",
    "note": "มักใช้คู่กับ for เช่น wait for the bus"
  },
  "dreamed": {
    "word": "dreamed",
    "meaning": "ฝัน (รูปอดีตของ dream)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "สามารถสะกดได้ทั้ง dreamed และ dreamt"
  },
  "shut": {
    "word": "shut",
    "meaning": "ปิด (ประตู/หน้าต่าง)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 1-2-3 รูปเดิม: shut - shut - shut"
  },
  "fail": {
    "word": "fail",
    "meaning": "สอบตก / ล้มเหลว / พลาด",
    "pos": "คำกริยา (v.)",
    "note": "ตรงข้ามกับ pass (สอบผ่าน) / succeed (สำเร็จ)"
  },
  "attack": {
    "word": "attack",
    "meaning": "กองทัพวางแผนที่จะบุกโจมตีตอนรุ่งสาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "shout": {
    "word": "shout",
    "meaning": "ตะโกน / ร้องเสียงดัง",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "shout at = ตะโกนใส่ (โกรธ), shout to = ตะโกนเรียก"
  },
  "dead": {
    "word": "dead",
    "meaning": "ตาย / ไม่มีชีวิต",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "alive": {
    "word": "alive",
    "meaning": "มีชีวิตอยู่",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "inside": {
    "word": "inside",
    "meaning": "ข้างใน / ภายในอาคาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "outside": {
    "word": "outside",
    "meaning": "ข้างนอก / กลางแจ้ง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "heavy": {
    "word": "heavy",
    "meaning": "มีน้ำหนักมาก / หนัก",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "formal": {
    "word": "formal",
    "meaning": "เป็นทางการ / สุภาพเรียบร้อย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "informal": {
    "word": "informal",
    "meaning": "ไม่เป็นทางการ / ลำลอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "stupid": {
    "word": "stupid",
    "meaning": "โง่เขลา / ไม่ฉลาด",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "intelligent": {
    "word": "intelligent",
    "meaning": "ฉลาด / มีไหวพริบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "crowded": {
    "word": "crowded",
    "meaning": "แออัด / ผู้คนหนาแน่น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "blank": {
    "word": "blank",
    "meaning": "ว่างเปล่า (ไม่มีข้อความ)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "empty": {
    "word": "empty",
    "meaning": "ว่างเปล่า (ไม่มีน้ำเหลืออยู่)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "round": {
    "word": "round",
    "meaning": "ทรงกลม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "wooden": {
    "word": "wooden",
    "meaning": "ทำด้วยไม้",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "narrow": {
    "word": "narrow",
    "meaning": "แคบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "flat": {
    "word": "flat",
    "meaning": "แบนราบ / เรียบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "huge": {
    "word": "huge",
    "meaning": "ใหญ่โตมโหฬาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "unusual": {
    "word": "unusual",
    "meaning": "ผิดปกติ / ไม่ค่อยเกิดขึ้น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "usual": {
    "word": "usual",
    "meaning": "ตามปกติ / ประจำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "normal": {
    "word": "normal",
    "meaning": "ปกติ / ตามมาตรฐาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "clever": {
    "word": "clever",
    "meaning": "ฉลาดหลักแหลม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "rude": {
    "word": "rude",
    "meaning": "เสียมารยาท / หยาบคาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "polite": {
    "word": "polite",
    "meaning": "สุภาพอ่อนน้อม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "active": {
    "word": "active",
    "meaning": "กระฉับกระเฉง / คล่องแคล่ว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "thin": {
    "word": "thin",
    "meaning": "ผอมบาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "adult": {
    "word": "adult",
    "meaning": "ผู้ใหญ่",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "loudly": {
    "word": "loudly",
    "meaning": "อย่างเสียงดัง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ขยายคำกริยา เช่น speak loudly"
  },
  "badly": {
    "word": "badly",
    "meaning": "เขาเล่นฟุตบอลได้แย่เพราะเขาเหนื่อย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "happily": {
    "word": "happily",
    "meaning": "อย่างมีความสุข",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ขยายคำกริยา เช่น live happily ever after"
  },
  "suddenly": {
    "word": "Suddenly",
    "meaning": "ทันใดนั้น แมวก็กระโดดออกมาจากกล่อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "carefully": {
    "word": "carefully",
    "meaning": "กรุณาเดินอย่างระมัดระวังบนพื้นเปียก",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "correctly": {
    "word": "correctly",
    "meaning": "อย่างถูกต้อง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ขยายคำกริยา เช่น answer correctly"
  },
  "quietly": {
    "word": "quietly",
    "meaning": "อย่างเงียบๆ",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ขยายคำกริยา เช่น read quietly"
  },
  "normally": {
    "word": "normally",
    "meaning": "โดยปกติ / ตามปกติ",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "มักใช้วางต้นประโยคหรือหน้ากริยาแท้"
  },
  "actually": {
    "word": "actually",
    "meaning": "อันที่จริงแล้ว / ความจริงคือ",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ระวัง! ไม่ได้แปลว่า ปัจจุบัน (currently)"
  },
  "easily": {
    "word": "easily",
    "meaning": "อย่างง่ายดาย",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "มาจากคำคุณศัพท์ easy (เปลี่ยน y เป็น i + ly)"
  },
  "exactly": {
    "word": "exactly",
    "meaning": "อย่างแน่นอน / เป๊ะ / ถูกต้องตรงเผง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ใช้ตอบตกลงได้แปลว่า ถูกต้องเลย!"
  },
  "clearly": {
    "word": "clearly",
    "meaning": "อย่างชัดเจน",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "เช่น explain clearly = อธิบายอย่างชัดเจน"
  },
  "nearly": {
    "word": "nearly",
    "meaning": "เกือบจะ / แทบจะ (synonym: almost)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ระวัง! ไม่ได้แปลว่า ใกล้ๆ (near)"
  },
  "finally": {
    "word": "finally",
    "meaning": "ในที่สุด / สุดท้ายนี้",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "คำเชื่อมบอกลำดับเหตุการณ์สุดท้าย (O-NET ออกบ่อย)"
  },
  "especially": {
    "word": "especially",
    "meaning": "โดยเฉพาะอย่างยิ่ง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ใช้เน้นย้ำสิ่งที่สำคัญเป็นพิเศษ"
  },
  "mostly": {
    "word": "mostly",
    "meaning": "ส่วนใหญ่ / โดยมาก",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "synonym: mainly, generally"
  },
  "already": {
    "word": "already",
    "meaning": "เรียบร้อยแล้ว / แล้ว",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "มักพบใน Present Perfect (has/have + already + V.3)"
  },
  "fortunately": {
    "word": "fortunately",
    "meaning": "โชคดีที่...",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ตรงข้ามกับ unfortunately (โชคร้ายที่)"
  },
  "unfortunately": {
    "word": "unfortunately",
    "meaning": "น่าเสียดายที่ / โชคร้ายที่...",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ใช้วางต้นประโยคบอกข่าวร้ายหรือผลลบ"
  },
  "certainly": {
    "word": "certainly",
    "meaning": "อย่างแน่นอน / ได้เลย (ตอบรับสุภาพ)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ใช้ตอบรับคำขอในบทสนทนา (Conversation) แปลว่า ได้เลยครับ/ค่ะ"
  },
  "architect": {
    "word": "architect",
    "meaning": "สถาปนิก (ผู้ออกแบบอาคาร)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "architecture": {
    "word": "architecture",
    "meaning": "สถาปัตยกรรม (ศาสตร์การออกแบบอาคาร)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "assistant": {
    "word": "assistant",
    "meaning": "ผู้ช่วย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "author": {
    "word": "author",
    "meaning": "นักเขียน / ผู้ประพันธ์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "chef": {
    "word": "chef",
    "meaning": "เชฟ / หัวหน้าพ่อครัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "director": {
    "word": "director",
    "meaning": "ผู้กำกับภาพยนตร์ / ผู้อำนวยการ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "dentist": {
    "word": "dentist",
    "meaning": "ทันตแพทย์ (หมอฟัน)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "designer": {
    "word": "designer",
    "meaning": "นักออกแบบ (ดีไซเนอร์)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "camping": {
    "word": "camping",
    "meaning": "การไปตั้งแคมป์กางเต็นท์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "baseball": {
    "word": "baseball",
    "meaning": "กีฬาเบสบอล",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "basketball": {
    "word": "basketball",
    "meaning": "กีฬาบาสเกตบอล",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "athlete": {
    "word": "athlete",
    "meaning": "นักกีฬา / นักกรีฑา",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "runner": {
    "word": "runner",
    "meaning": "นักวิ่ง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "running": {
    "word": "running",
    "meaning": "กีฬาวิ่ง / การวิ่งออกกำลังกาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "camp": {
    "word": "camp",
    "meaning": "ค่ายพักแรม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "coach": {
    "word": "coach",
    "meaning": "โค้ช / ผู้ฝึกสอนกีฬา",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "goal": {
    "word": "goal",
    "meaning": "ประตูฟุตบอล / เป้าหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "golf": {
    "word": "golf",
    "meaning": "กีฬากอล์ฟ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "final": {
    "word": "final",
    "meaning": "รอบชิงชนะเลิศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "ski": {
    "word": "ski",
    "meaning": "สกีหิมะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "winner": {
    "word": "winner",
    "meaning": "ผู้ชนะเลิศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "race": {
    "word": "race",
    "meaning": "การแข่งขันความเร็ว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "tip": {
    "word": "tip",
    "meaning": "เคล็ดลับ / คำแนะนำดีๆ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "device": {
    "word": "device",
    "meaning": "อุปกรณ์ / เครื่องมืออิเล็กทรอนิกส์",
    "pos": "คำนาม (n.)",
    "note": "เช่น electronic device, mobile device"
  },
  "data": {
    "word": "data",
    "meaning": "ข้อมูล / ข้อเท็จจริง",
    "pos": "คำนาม (n.)",
    "note": "ใช้เป็นคำนามนับไม่ได้ในภาษาอังกฤษสมัยใหม่"
  },
  "system": {
    "word": "system",
    "meaning": "ระบบ",
    "pos": "คำนาม (n.)",
    "note": "เช่น operating system, solar system"
  },
  "laptop": {
    "word": "laptop",
    "meaning": "คอมพิวเตอร์โน้ตบุ๊ก / คอมพิวเตอร์พกพา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "network": {
    "word": "network",
    "meaning": "เครือข่าย",
    "pos": "คำนาม (n.)",
    "note": "เช่น social network, Wi-Fi network"
  },
  "digital": {
    "word": "digital",
    "meaning": "ดิจิทัล / เกี่ยวกับเทคโนโลยีตัวเลข",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "เช่น digital literacy, digital media"
  },
  "platform": {
    "word": "platform",
    "meaning": "แพลตฟอร์ม / ชานชาลา",
    "pos": "คำนาม (n.)",
    "note": "ในออนไลน์หมายถึงเว็บไซต์หรือแอป, ที่สถานีหมายถึงชานชาลา"
  },
  "mobile": {
    "word": "mobile",
    "meaning": "โทรศัพท์มือถือ / ที่เคลื่อนที่ได้",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "mobile phone = โทรศัพท์มือถือ"
  },
  "program": {
    "word": "program",
    "meaning": "โปรแกรม / รายการ (ทีวี/วิทยุ) / โครงการ",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "smartphone": {
    "word": "smartphone",
    "meaning": "สมาร์ตโฟน / โทรศัพท์มือถืออัจฉริยะ",
    "pos": "คำนาม (n.)",
    "note": "พบใน O-NET 2568 ข้อ 24-27 (Smartphone ownership)"
  },
  "screen": {
    "word": "screen",
    "meaning": "หน้าจอ / คัดกรอง",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "on the screen = บนหน้าจอ"
  },
  "search": {
    "word": "search",
    "meaning": "ค้นหา / การค้นหา",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "search for = ค้นหา"
  },
  "background": {
    "word": "background",
    "meaning": "พื้นหลัง / ภูมิหลัง / ประวัติความเป็นมา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "user": {
    "word": "user",
    "meaning": "ผู้ใช้งาน / ผู้ใช้",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "control": {
    "word": "control",
    "meaning": "ควบคุม / การควบคุม",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "out of control = เกินควบคุม, in control = ควบคุมได้"
  },
  "physics": {
    "word": "physics",
    "meaning": "วิชาฟิสิกส์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "chemistry": {
    "word": "chemistry",
    "meaning": "วิชาเคมี",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "biology": {
    "word": "biology",
    "meaning": "วิชาชีววิทยา",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "math": {
    "word": "math",
    "meaning": "วิชาคณิตศาสตร์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "uniform": {
    "word": "uniform",
    "meaning": "เครื่องแบบ / ชุดนักเรียน / เป็นรูปแบบเดียวกัน",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "school uniform = ชุดนักเรียน"
  },
  "poster": {
    "word": "poster",
    "meaning": "แผ่นโปสเตอร์ความรู้",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "notice": {
    "word": "notice",
    "meaning": "ป้ายประกาศแจ้งเตือน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "solution": {
    "word": "solution",
    "meaning": "ทางออก / คำตอบของปัญหา",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "explanation": {
    "word": "explanation",
    "meaning": "คำอธิบาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "knowledge": {
    "word": "knowledge",
    "meaning": "ความรู้",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "circle": {
    "word": "circle",
    "meaning": "รูปวงกลม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "square": {
    "word": "square",
    "meaning": "รูปสี่เหลี่ยมจัตุรัส",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "employee": {
    "word": "employee",
    "meaning": "ลูกจ้าง / พนักงาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "employer": {
    "word": "employer",
    "meaning": "นายจ้าง / บริษัทผู้ว่าจ้าง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "boss": {
    "word": "boss",
    "meaning": "เจ้านาย / หัวหน้างาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "colleague": {
    "word": "colleague",
    "meaning": "เพื่อนร่วมงาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "salary": {
    "word": "salary",
    "meaning": "เงินเดือน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "benefit": {
    "word": "benefit",
    "meaning": "สวัสดิการ / ผลประโยชน์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "factory": {
    "word": "factory",
    "meaning": "โรงงานอุตสาหกรรม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "advertisement": {
    "word": "advertisement",
    "meaning": "โฆษณาประชาสัมพันธ์",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "competition": {
    "word": "competition",
    "meaning": "การแข่งขันทางธุรกิจ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "service": {
    "word": "service",
    "meaning": "การบริการลูกค้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "opportunity": {
    "word": "opportunity",
    "meaning": "โอกาสที่ดี",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "manage": {
    "word": "manage",
    "meaning": "บริหาร / จัดการดูแล",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "themselves": {
    "word": "themselves",
    "meaning": "ด้วยตัวของพวกเขาเอง / ตัวพวกเขาเอง",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ใช้เมื่อประธานคือ They หรือคำนามพหูพจน์"
  },
  "hers": {
    "word": "hers",
    "meaning": "ของเธอ (ใช้แทนคำนามโดยไม่ต้องมีคำนามตามหลัง)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "เช่น This bag is hers. (ไม่ต้องใส่ her bag ซ้ำ)"
  },
  "herself": {
    "word": "herself",
    "meaning": "ตัวเธอเอง / ด้วยตัวของเธอเอง",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ใช้เมื่อประธานคือ She"
  },
  "ourselves": {
    "word": "ourselves",
    "meaning": "ตัวพวกเราเอง / ด้วยตัวพวกเราเอง",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ใช้เมื่อประธานคือ We"
  },
  "itself": {
    "word": "itself",
    "meaning": "ตัวมันเอง / ด้วยตัวมันเอง",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ใช้เมื่อประธานคือ It"
  },
  "himself": {
    "word": "himself",
    "meaning": "เขาต่อรถจำลองด้วยตัวเขาเอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "his": {
    "word": "His",
    "meaning": "สีโปรดของเขาคือสีฟ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "myself": {
    "word": "myself",
    "meaning": "ตัวฉันเอง / ด้วยตัวฉันเอง",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ใช้เมื่อประธานคือ I"
  },
  "mine": {
    "word": "mine",
    "meaning": "ของฉัน (ใช้แทนคำนามโดยไม่ต้องมีคำนามตามหลัง)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "เช่น That book is mine."
  },
  "zero": {
    "word": "zero",
    "meaning": "เลขศูนย์ (0)",
    "pos": "คำนาม / จำนวน (n. / num.)",
    "note": ""
  },
  "billions": {
    "word": "billions",
    "meaning": "โลกของเรามีผู้คนหลายพันล้านคนอาศัยอยู่",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "first": {
    "word": "first",
    "meaning": "ลำดับที่หนึ่ง / ครั้งแรก / ก่อนอื่น",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "at first = ในตอนแรก, first of all = ประการแรก"
  },
  "second": {
    "word": "second",
    "meaning": "ลำดับที่สอง / วินาที",
    "pos": "คำคุณศัพท์ / คำนาม",
    "note": "depends on context: second (ที่ 2) หรือ seconds (วินาที)"
  },
  "thirds": {
    "word": "thirds",
    "meaning": "เขาแบ่งเงินออกเป็น 3 ส่วนเท่าๆ กัน",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "firstly": {
    "word": "firstly",
    "meaning": "ประการแรก / ลำดับแรก",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "ใช้เรียงลำดับเหตุผลหรือขั้นตอน (First, Secondly, Finally)"
  },
  "secondly": {
    "word": "secondly",
    "meaning": "ประการที่สอง / ลำดับที่สอง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "bean": {
    "word": "bean",
    "meaning": "เมล็ดถั่ว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "beef": {
    "word": "beef",
    "meaning": "เนื้อวัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "biscuit": {
    "word": "biscuit",
    "meaning": "ขนมปังกรอบ / บิสกิต",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "chip": {
    "word": "chip",
    "meaning": "มันฝรั่งทอดแผ่นบาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "lemon": {
    "word": "lemon",
    "meaning": "ผลเลมอน (มะนาวสีเหลือง)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "fresh": {
    "word": "fresh",
    "meaning": "สดใหม่",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "jam": {
    "word": "jam",
    "meaning": "แยมผลไม้ทาขนมปัง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "sauce": {
    "word": "sauce",
    "meaning": "ซอสปรุงรส",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "manner": {
    "word": "manner",
    "meaning": "มารยาท / ท่าทาง / วิธีการ",
    "pos": "คำนาม (n.)",
    "note": "good manners = มารยาทดี, in a polite manner = อย่างสุภาพ"
  },
  "female": {
    "word": "female",
    "meaning": "นกตัวเมียสร้างรังอยู่บนต้นไม้",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "habit": {
    "word": "habit",
    "meaning": "นิสัย / กิจวัตรที่ทำเป็นประจำ",
    "pos": "คำนาม (n.)",
    "note": "healthy habits = นิสัยรักสุขภาพ"
  },
  "diary": {
    "word": "diary",
    "meaning": "สมุดบันทึกประจำวัน (ไดอารี่)",
    "pos": "คำนาม (n.)",
    "note": "ระวังสับสนกับ dairy (ผลิตภัณฑ์นม)"
  },
  "birth": {
    "word": "birth",
    "meaning": "การเกิด / กำเนิด",
    "pos": "คำนาม (n.)",
    "note": "give birth = ให้กำเนิด, date of birth = วันเกิด"
  },
  "behavior": {
    "word": "behavior",
    "meaning": "พฤติกรรม / ความประพฤติ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "feature": {
    "word": "feature",
    "meaning": "มีจุดเด่นคือ / นำแสดงโดย / ลักษณะเด่น",
    "pos": "v./n.",
    "note": "O-NET 2568"
  },
  "charity": {
    "word": "charity",
    "meaning": "การกุศล / องค์กรการกุศล",
    "pos": "คำนาม (n.)",
    "note": "raise money for charity = ระดมทุนเพื่อการกุศล"
  },
  "ability": {
    "word": "ability",
    "meaning": "ความสามารถ",
    "pos": "คำนาม (n.)",
    "note": "มาจากคำว่า able; have the ability to + V.1"
  },
  "weight": {
    "word": "weight",
    "meaning": "น้ำหนัก",
    "pos": "คำนาม (n.)",
    "note": "lose weight = ลดน้ำหนัก, gain weight = น้ำหนักเพิ่ม"
  },
  "wedding": {
    "word": "wedding",
    "meaning": "งานแต่งงาน / พิธีสมรส",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "male": {
    "word": "male",
    "meaning": "เพศชาย / ตัวผู้",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "ตรงข้ามกับ female (เพศหญิง/ตัวเมีย)"
  },
  "human": {
    "word": "human",
    "meaning": "มนุษย์ / เกี่ยวกับมนุษย์",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "human beings = มวลมนุษย์"
  },
  "guy": {
    "word": "guy",
    "meaning": "ผู้ชาย / เพื่อน / พวกเรา (guys)",
    "pos": "คำนาม (n.)",
    "note": "ภาษาพูด: Hey guys = นี่ทุกคน"
  },
  "experience": {
    "word": "experience",
    "meaning": "ประสบการณ์ / ได้รับประสบการณ์",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "เช่น an unforgettable experience = ประสบการณ์ที่ลืมไม่ลง"
  },
  "skin": {
    "word": "skin",
    "meaning": "ผิวหนัง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "voice": {
    "word": "voice",
    "meaning": "เสียงพูด / เสียงร้องเพลง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "finger": {
    "word": "finger",
    "meaning": "นิ้วมือ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "blood": {
    "word": "blood",
    "meaning": "เลือด / โลหิต",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "ankle": {
    "word": "ankle",
    "meaning": "ข้อเท้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "appearance": {
    "word": "appearance",
    "meaning": "รูปลักษณ์ภายนอก",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "neck": {
    "word": "neck",
    "meaning": "ลำคอ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "bone": {
    "word": "bone",
    "meaning": "กระดูก",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "physical": {
    "word": "physical",
    "meaning": "ทางกายภาพ / เกี่ยวกับร่างกาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "brain": {
    "word": "brain",
    "meaning": "สมอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "fridge": {
    "word": "fridge",
    "meaning": "ตู้เย็น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "cupboard": {
    "word": "cupboard",
    "meaning": "ตู้เก็บของ / ตู้กับข้าว",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "bowl": {
    "word": "bowl",
    "meaning": "ถ้วย / ชาม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "brush": {
    "word": "brush",
    "meaning": "แปรง (แปรงผม/แปรงขัด)",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "can": {
    "word": "can",
    "meaning": "สามารถ...ได้ / ขออนุญาต...",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "cooker": {
    "word": "cooker",
    "meaning": "เตาทำอาหาร / หม้อหุงต้ม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "fan": {
    "word": "fan",
    "meaning": "พัดลม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "knife": {
    "word": "knife",
    "meaning": "มีด",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "fork": {
    "word": "fork",
    "meaning": "ส้อม",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "pet": {
    "word": "pet",
    "meaning": "สัตว์เลี้ยง",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "bin": {
    "word": "bin",
    "meaning": "ถังขยะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "carpet": {
    "word": "carpet",
    "meaning": "พรมปูพื้น",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "mirror": {
    "word": "mirror",
    "meaning": "กระจกเงา",
    "pos": "",
    "note": "คำศัพท์ระดับ M1"
  },
  "starred": {
    "word": "starred",
    "meaning": "แสดงนำ / รับบทนำ (รูปอดีตของ star)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "starred in a movie = แสดงนำในภาพยนตร์"
  },
  "comedy": {
    "word": "comedy",
    "meaning": "ละครตลก / ภาพยนตร์ตลก / ความขบขัน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "lifestyle": {
    "word": "lifestyle",
    "meaning": "วิถีชีวิต / รูปแบบการใช้ชีวิต",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "rock": {
    "word": "rock",
    "meaning": "หิน / ดนตรีร็อก / เขย่า",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "celebrity": {
    "word": "celebrity",
    "meaning": "คนดัง / ดารา / ผู้มีชื่อเสียง",
    "pos": "คำนาม (n.)",
    "note": "เรียกสั้นๆ ว่า celeb"
  },
  "fiction": {
    "word": "fiction",
    "meaning": "เรื่องแต่ง / นวนิยาย / เรื่องสมมติ",
    "pos": "คำนาม (n.)",
    "note": "science fiction (sci-fi) = นิยายวิทยาศาสตร์; non-fiction = สารคดี/เรื่องจริง"
  },
  "column": {
    "word": "column",
    "meaning": "คอลัมน์ (บทความประจำในหนังสือพิมพ์) / เสา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "joke": {
    "word": "joke",
    "meaning": "เรื่องตลก / มุกตลก / พูดเล่น",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "tell a joke = เล่าเรื่องตลก, Just joking! = ล้อเล่นน่า"
  },
  "drama": {
    "word": "drama",
    "meaning": "ละครเวที / ละครดราม่า / เรื่องสะเทือนอารมณ์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "novel": {
    "word": "novel",
    "meaning": "นวนิยาย / แปลกใหม่",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "รูปพหูพจน์ novels = นวนิยายหลายเรื่อง (O-NET 2568 ข้อ 29)"
  },
  "cartoon": {
    "word": "cartoon",
    "meaning": "การ์ตูน / ภาพล้อเลียน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "jazz": {
    "word": "jazz",
    "meaning": "ดนตรีแจ๊ส",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "consider": {
    "word": "consider",
    "meaning": "พิจารณา / ไตร่ตรอง / ถือว่า",
    "pos": "คำกริยา (v.)",
    "note": "be considered + ... = ถูกมองว่า/ถือว่าเป็น (มักตามด้วย V-ing)"
  },
  "affect": {
    "word": "affect",
    "meaning": "ส่งผลกระทบต่อ",
    "pos": "คำกริยา (v.)",
    "note": "affect (คำกริยา) ≠ effect (คำนาม = ผลกระทบ)"
  },
  "jump": {
    "word": "jump",
    "meaning": "เขาชอบกระโดดข้ามรั้วทุกเช้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "disagree": {
    "word": "disagree",
    "meaning": "ไม่เห็นด้วย / ขัดแย้ง",
    "pos": "คำกริยา (v.)",
    "note": "disagree with someone = ไม่เห็นด้วยกับใครบางคน"
  },
  "enter": {
    "word": "enter",
    "meaning": "กรุณาเคาะประตูก่อนเข้ามาข้างใน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "train": {
    "word": "train",
    "meaning": "ฝึกฝน / รถไฟ",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "develop": {
    "word": "develop",
    "meaning": "เด็กบางคนมีพัฒนาการช้ากว่าคนอื่น",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "greet": {
    "word": "greet",
    "meaning": "ทักทาย / ต้อนรับ",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "contain": {
    "word": "contain",
    "meaning": "เครื่องดื่มนี้ไม่มีส่วนผสมของแอลกอฮอล์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "review": {
    "word": "review",
    "meaning": "บทวิจารณ์ / รีวิว / ทบทวน",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "เช่น movie review = บทวิจารณ์ภาพยนตร์"
  },
  "worry": {
    "word": "worry",
    "meaning": "ไม่ต้องกังวล เรายังมีเวลาอีกเยอะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "employ": {
    "word": "employ",
    "meaning": "จ้างงาน / ใช้ประโยชน์",
    "pos": "คำกริยา (v.)",
    "note": "employer = นายจ้าง, employee = ลูกจ้าง, employment = การจ้างงาน"
  },
  "expect": {
    "word": "expect",
    "meaning": "คาดหวัง / คาดการณ์",
    "pos": "คำกริยา (v.)",
    "note": "expect to + V.1 = คาดว่าจะ..."
  },
  "disappear": {
    "word": "disappear",
    "meaning": "นักมายากลเสกให้กระต่ายหายตัวไปจากหมวก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "smoke": {
    "word": "smoke",
    "meaning": "สูบบุหรี่ / ควันไฟ",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "accept": {
    "word": "accept",
    "meaning": "ยอมรับ / ตอบรับ",
    "pos": "คำกริยา (v.)",
    "note": "accept an invitation = ตอบรับคำเชิญ"
  },
  "earn": {
    "word": "earn",
    "meaning": "หาเงินได้ / ได้รับ (รายได้/คะแนน/ความไว้วางใจ)",
    "pos": "คำกริยา (v.)",
    "note": "earn money = หาเงิน"
  },
  "attend": {
    "word": "attend",
    "meaning": "เข้าร่วม / เข้าเรียน / เข้าประชุม",
    "pos": "คำกริยา (v.)",
    "note": "attend school / attend a meeting"
  },
  "invite": {
    "word": "invite",
    "meaning": "เชิญ / ชักชวน",
    "pos": "คำกริยา (v.)",
    "note": "invite someone to...; คำนามคือ invitation"
  },
  "suggest": {
    "word": "suggest",
    "meaning": "แนะนำ / เสนอแนะ",
    "pos": "คำกริยา (v.)",
    "note": "ต้องตามด้วย V-ing หรือ that + S + V.1 (ห้ามใช้ suggest to do)"
  },
  "have": {
    "word": "have",
    "meaning": "มี / รับประทาน / จัด (งาน) / กริยาช่วย (have + V.3)",
    "pos": "คำกริยา (v.)",
    "note": "ถ้าเป็น have to + V.1 แปลว่า จำเป็นต้อง"
  },
  "increase": {
    "word": "increase",
    "meaning": "เพิ่มขึ้น / การเพิ่มขึ้น",
    "pos": "v./n.",
    "note": "O-NET 2568"
  },
  "support": {
    "word": "support",
    "meaning": "สนับสนุน / ช่วยเหลือ / การสนับสนุน",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "lead": {
    "word": "lead",
    "meaning": "นำทาง / นำไปสู่ (lead to) / ผู้นำ",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ช่อง 2-3 คือ led; lead to + ผลลัพธ์ = นำไปสู่"
  },
  "arrange": {
    "word": "arrange",
    "meaning": "จัดเตรียม / นัดหมาย / จัดเรียง",
    "pos": "คำกริยา (v.)",
    "note": "make arrangements = เตรียมการนัดหมาย"
  },
  "destroy": {
    "word": "destroy",
    "meaning": "ทำลาย",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ destruction"
  },
  "stress": {
    "word": "stress",
    "meaning": "เน้นย้ำ / ความเครียด",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "pronounce": {
    "word": "pronounce",
    "meaning": "ออกเสียง",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ pronunciation (การออกเสียง)"
  },
  "lift": {
    "word": "lift",
    "meaning": "ยกขึ้น / ลิฟต์ / ขอติดรถไปด้วย",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "give someone a lift = ขับรถไปส่ง"
  },
  "worst": {
    "word": "worst",
    "meaning": "แย่ที่สุด (ขั้นสูงสุดของ bad / badly)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "bad -> worse -> worst"
  },
  "closed": {
    "word": "closed",
    "meaning": "ปิดแล้ว / ที่ปิดทำการ",
    "pos": "คำคุณศัพท์ / กริยาช่อง 2 (adj. / v.2)",
    "note": ""
  },
  "missing": {
    "word": "missing",
    "meaning": "ที่หายไป / สูญหาย / ขาดหายไป",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "เช่น missing person = คนหาย"
  },
  "regular": {
    "word": "regular",
    "meaning": "สม่ำเสมอ / ปกติ / ประจำ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "regular verbs = กริยาปกติที่เติม -ed"
  },
  "careful": {
    "word": "careful",
    "meaning": "จงระมัดระวังเวลาถือแจกันที่แตกหักง่าย",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "broken": {
    "word": "broken",
    "meaning": "ขาเก้าอี้ที่หักต้องได้รับการซ่อมแซม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "clear": {
    "word": "clear",
    "meaning": "ชัดเจน / ปลอดโปร่ง / เคลียร์",
    "pos": "คำคุณศัพท์ / คำกริยา (adj. / v.)",
    "note": ""
  },
  "creative": {
    "word": "creative",
    "meaning": "มีความคิดสร้างสรรค์",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "create (v.) -> creation (n.) -> creative (adj.)"
  },
  "impossible": {
    "word": "impossible",
    "meaning": "เป็นไปไม่ได้",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "เช่น Mission: Impossible หรือ It seems impossible."
  },
  "low": {
    "word": "low",
    "meaning": "เขามีรายได้ต่ำ/น้อย",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "original": {
    "word": "original",
    "meaning": "ดั้งเดิม / ต้นฉบับ / แปลกใหม่ไม่ซ้ำใคร",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": ""
  },
  "soft": {
    "word": "soft",
    "meaning": "หมอนใบนี้มีความนุ่มและหนุนสบายมาก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "noisy": {
    "word": "noisy",
    "meaning": "เสียงดัง / อึกทึก",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "คำนามคือ noise (เสียงรบกวน)"
  },
  "weak": {
    "word": "weak",
    "meaning": "อ่อนแอ / อ่อนเพลีย / ไม่แข็งแรง",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "ตรงข้ามกับ strong; คำนามคือ weakness"
  },
  "fair": {
    "word": "fair",
    "meaning": "ยุติธรรม / พอใช้ได้ / งานเทศกาล",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": "That's fair = ยุติธรรมดี, book fair = งานสัปดาห์หนังสือ"
  },
  "curly": {
    "word": "curly",
    "meaning": "ผมหยิก / ผมหยักศก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "divorced": {
    "word": "divorced",
    "meaning": "หย่าร้าง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "wild": {
    "word": "wild",
    "meaning": "สัตว์ป่า / ตามธรรมชาติ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "attractive": {
    "word": "attractive",
    "meaning": "มีเสน่ห์ / ดึงดูดใจ / หน้าตาดี",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "brilliant": {
    "word": "brilliant",
    "meaning": "ฉลาดหลักแหลมมาก / ยอดเยี่ยม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "following": {
    "word": "following",
    "meaning": "ถัดไป / ดังต่อไปนี้",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "alone": {
    "word": "alone",
    "meaning": "ตามลำพังคนเดียว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "double": {
    "word": "double",
    "meaning": "เป็นสองเท่า / คู่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "likely": {
    "word": "likely",
    "meaning": "มีแนวโน้มที่จะ / เป็นไปได้",
    "pos": "adj./adv.",
    "note": "O-NET 2568"
  },
  "further": {
    "word": "further",
    "meaning": "ไกลออกไป / เพิ่มเติมมากกว่าเดิม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "detective": {
    "word": "detective",
    "meaning": "นักสืบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "cook": {
    "word": "cook",
    "meaning": "คนทำอาหาร / พ่อครัวแม่ครัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "engineer": {
    "word": "engineer",
    "meaning": "วิศวกร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "journalist": {
    "word": "journalist",
    "meaning": "นักข่าว / สื่อมวลชน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "fishing": {
    "word": "fishing",
    "meaning": "การประมง / การจับปลา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "manager": {
    "word": "manager",
    "meaning": "ผู้จัดการ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "officer": {
    "word": "officer",
    "meaning": "เจ้าหน้าที่ / นายทหาร / นายตำรวจ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "soldier": {
    "word": "soldier",
    "meaning": "ทหาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "farmer": {
    "word": "farmer",
    "meaning": "ชาวนา / เกษตรกร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "plumber": {
    "word": "plumber",
    "meaning": "ช่างประปา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "nurse": {
    "word": "nurse",
    "meaning": "พยาบาล / ดูแลผู้ป่วย",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "teacher": {
    "word": "teacher",
    "meaning": "คุณครู / อาจารย์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "pilot": {
    "word": "pilot",
    "meaning": "นักบิน / นำร่อง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "firefighter": {
    "word": "firefighter",
    "meaning": "นักดับเพลิง / เจ้าหน้าที่ดับเพลิง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "air hostess": {
    "word": "air hostess",
    "meaning": "แอร์โฮสเตส / พนักงานต้อนรับบนเครื่องบิน (หญิง)",
    "pos": "คำนาม (n.)",
    "note": "คำสมัยใหม่นิยมใช้ flight attendant"
  },
  "baker": {
    "word": "baker",
    "meaning": "คนทำขนมปัง / ช่างทำเบเกอรี่",
    "pos": "คำนาม (n.)",
    "note": "มาจาก bake (อบ)"
  },
  "taxi driver": {
    "word": "taxi driver",
    "meaning": "คนขับแท็กซี่",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "police officer": {
    "word": "police officer",
    "meaning": "เจ้าหน้าที่ตำรวจ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "astronaut": {
    "word": "astronaut",
    "meaning": "นักบินอวกาศ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "doctor": {
    "word": "doctor",
    "meaning": "แพทย์ / คุณหมอ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "waiter": {
    "word": "waiter",
    "meaning": "พนักงานเสิร์ฟ (ชาย)",
    "pos": "คำนาม (n.)",
    "note": "waitress = พนักงานเสิร์ฟ (หญิง)"
  },
  "judge": {
    "word": "judge",
    "meaning": "ผู้พิพากษา / ตัดสิน / ประเมิน",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "Don't judge a book by its cover."
  },
  "hockey": {
    "word": "hockey",
    "meaning": "กีฬาฮอกกี้",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "skiing": {
    "word": "skiing",
    "meaning": "กีฬาเล่นสกีบนหิมะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "soccer": {
    "word": "soccer",
    "meaning": "กีฬาฟุตบอล",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "trainer": {
    "word": "trainer",
    "meaning": "รองเท้าผ้าใบกีฬา / เทรนเนอร์ผู้ฝึกสอน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "throw": {
    "word": "throw",
    "meaning": "ขว้าง / ปา / โยนลูกบอล",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "touch": {
    "word": "touch",
    "meaning": "แตะ / สัมผัส",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "sailing": {
    "word": "sailing",
    "meaning": "กีฬาแล่นเรือใบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "start": {
    "word": "start",
    "meaning": "จุดเริ่มต้น / การออกสตาร์ต",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "successful": {
    "word": "successful",
    "meaning": "ประสบความสำเร็จ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "score": {
    "word": "score",
    "meaning": "คะแนน / แต้มการแข่งขัน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "surprise": {
    "word": "surprise",
    "meaning": "ความประหลาดใจ / เรื่องเซอร์ไพรส์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "middle": {
    "word": "middle",
    "meaning": "ตรงกลาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "button": {
    "word": "button",
    "meaning": "ปุ่มกด / กระดุม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "use": {
    "word": "use",
    "meaning": "การใช้งาน / ประโยชน์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "chat": {
    "word": "chat",
    "meaning": "การคุยแชต / การสนทนาอย่างเป็นกันเอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "technology": {
    "word": "technology",
    "meaning": "เทคโนโลยี",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "media": {
    "word": "media",
    "meaning": "สื่อมวลชน / ช่องทางสื่อสาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "engine": {
    "word": "engine",
    "meaning": "เครื่องยนต์ / เครื่องจักร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "memory": {
    "word": "memory",
    "meaning": "หน่วยความจำ / ความทรงจำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "tool": {
    "word": "tool",
    "meaning": "เครื่องมือ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "electricity": {
    "word": "electricity",
    "meaning": "พลังงานไฟฟ้า / กระแสไฟฟ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "process": {
    "word": "process",
    "meaning": "กระบวนการ / ขั้นตอนการทำงาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "electric": {
    "word": "electric",
    "meaning": "ที่ใช้ไฟฟ้าทำงานโดยตรง (เช่น รถยนต์ไฟฟ้า)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "electrical": {
    "word": "electrical",
    "meaning": "ที่เกี่ยวข้องกับระบบไฟฟ้า (เช่น วิศวกรรมไฟฟ้า/อุปกรณ์ไฟฟ้า)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "electronic": {
    "word": "electronic",
    "meaning": "เกี่ยวกับระบบอิเล็กทรอนิกส์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "discovery": {
    "word": "discovery",
    "meaning": "การค้นพบสิ่งใหม่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "source": {
    "word": "source",
    "meaning": "แหล่งที่มาของข้อมูล",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "expert": {
    "word": "expert",
    "meaning": "ผู้เชี่ยวชาญ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "lecture": {
    "word": "lecture",
    "meaning": "การบรรยายให้ความรู้ในชั้นเรียน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "tradition": {
    "word": "tradition",
    "meaning": "ประเพณี / ธรรมเนียมปฏิบัติ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "stamp": {
    "word": "stamp",
    "meaning": "ดวงตราไปรษณียากร (แสตมป์)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "schedule": {
    "word": "schedule",
    "meaning": "ตารางเรียน / ตารางเวลา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "degree": {
    "word": "degree",
    "meaning": "องศา (อุณหภูมิ/มุม) หรือปริญญาบัตร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "instructor": {
    "word": "instructor",
    "meaning": "ครูฝึกสอน / ผู้สอน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "dress": {
    "word": "dress",
    "meaning": "ชุดเดรส / ชุดกระโปรงติดกัน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "clothing": {
    "word": "clothing",
    "meaning": "เสื้อผ้าเครื่องนุ่งห่ม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "tie": {
    "word": "tie",
    "meaning": "เนกไท",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "size": {
    "word": "size",
    "meaning": "ขนาดไซซ์เสื้อผ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "pants": {
    "word": "pants",
    "meaning": "กางเกงขายาว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "socks": {
    "word": "socks",
    "meaning": "ถุงเท้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "jewelry": {
    "word": "jewelry",
    "meaning": "เครื่องประดับอัญมณี",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "belt": {
    "word": "belt",
    "meaning": "เข็มขัด",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "suit": {
    "word": "suit",
    "meaning": "ชุดสูทสากล",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "shoes": {
    "word": "shoes",
    "meaning": "รองเท้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "towel": {
    "word": "towel",
    "meaning": "ผ้าเช็ดตัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "continent": {
    "word": "continent",
    "meaning": "ทวีป",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "grass": {
    "word": "grass",
    "meaning": "ต้นหญ้า / สนามหญ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "desert": {
    "word": "desert",
    "meaning": "ทะเลทราย",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "lake": {
    "word": "lake",
    "meaning": "ทะเลสาบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "ocean": {
    "word": "ocean",
    "meaning": "มหาสมุทร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "rubbish": {
    "word": "rubbish",
    "meaning": "ขยะมูลฝอย",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "forest": {
    "word": "forest",
    "meaning": "ผืนป่า / ป่าไม้",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "earth": {
    "word": "earth",
    "meaning": "โลก / พื้นดิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "stone": {
    "word": "stone",
    "meaning": "ก้อนหิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "insect": {
    "word": "insect",
    "meaning": "แมลง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "hill": {
    "word": "hill",
    "meaning": "เนินเขา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "storm": {
    "word": "storm",
    "meaning": "พายุฝนฟ้าคะนอง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "wind": {
    "word": "wind",
    "meaning": "กระแสลม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "moon": {
    "word": "moon",
    "meaning": "ดวงจันทร์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "climate": {
    "word": "climate",
    "meaning": "ภูมิอากาศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "temperature": {
    "word": "temperature",
    "meaning": "อุณหภูมิ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "sky": {
    "word": "sky",
    "meaning": "ท้องฟ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "cloud": {
    "word": "cloud",
    "meaning": "ก้อนเมฆ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "planet": {
    "word": "planet",
    "meaning": "ดาวเคราะห์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "airline": {
    "word": "airline",
    "meaning": "สายการบิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "land": {
    "word": "land",
    "meaning": "ลงจอด (เครื่องบิน)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "transport": {
    "word": "transport",
    "meaning": "การขนส่ง / ระบบคมนาคม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "ship": {
    "word": "ship",
    "meaning": "เรือเดินสมุทรขนาดใหญ่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "vehicle": {
    "word": "vehicle",
    "meaning": "ยานพาหนะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "van": {
    "word": "van",
    "meaning": "รถตู้",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "sail": {
    "word": "sail",
    "meaning": "แล่นเรือใบ / เดินเรือ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "motorcycle": {
    "word": "motorcycle",
    "meaning": "รถจักรยานยนต์ (มอเตอร์ไซค์)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "speed": {
    "word": "speed",
    "meaning": "ความเร็ว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "flying": {
    "word": "flying",
    "meaning": "การเดินทางด้วยเครื่องบิน (การบิน)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "palace": {
    "word": "palace",
    "meaning": "พระราชวัง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "tower": {
    "word": "tower",
    "meaning": "หอคอยสูง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "parking": {
    "word": "parking",
    "meaning": "ลานจอดรถ / ที่จอดรถ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "railway": {
    "word": "railway",
    "meaning": "ทางรถไฟ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "gate": {
    "word": "gate",
    "meaning": "ประตูรั้ว / ทางเข้าออกขนาดใหญ่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "hall": {
    "word": "hall",
    "meaning": "หอประชุม / โถงขนาดใหญ่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "corner": {
    "word": "corner",
    "meaning": "หัวมุมถนน / มุมห้อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "gallery": {
    "word": "gallery",
    "meaning": "หอศิลป์ / แกลเลอรีแสดงภาพ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "underground": {
    "word": "underground",
    "meaning": "รถไฟใต้ดิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "castle": {
    "word": "castle",
    "meaning": "ปราสาทหินโบราณ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "church": {
    "word": "church",
    "meaning": "โบสถ์คริสต์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bar": {
    "word": "bar",
    "meaning": "บาร์เครื่องดื่ม / เคาน์เตอร์เครื่องดื่ม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "sofa": {
    "word": "sofa",
    "meaning": "โซฟายาวในห้องนั่งเล่น",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "sink": {
    "word": "sink",
    "meaning": "อ่างล้างจานในห้องครัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bed": {
    "word": "bed",
    "meaning": "เตียงนอน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "oven": {
    "word": "oven",
    "meaning": "เตาอบขนม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "desk": {
    "word": "desk",
    "meaning": "โต๊ะทำงาน / โต๊ะเขียนหนังสือ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "table": {
    "word": "table",
    "meaning": "โต๊ะรับประทานอาหาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "chair": {
    "word": "chair",
    "meaning": "เก้าอี้",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "cabinet": {
    "word": "cabinet",
    "meaning": "ตู้เก็บของติดผนัง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "armchair": {
    "word": "armchair",
    "meaning": "เก้าอี้โซฟาเดี่ยวมีที่วางแขน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "television": {
    "word": "television",
    "meaning": "เครื่องรับโทรทัศน์ (ทีวี)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "wardrobe": {
    "word": "wardrobe",
    "meaning": "ตู้เสื้อผ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bathtub": {
    "word": "bathtub",
    "meaning": "อ่างอาบน้ำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bookcase": {
    "word": "bookcase",
    "meaning": "ชั้นวางหนังสือ / ตู้หนังสือ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "furniture": {
    "word": "furniture",
    "meaning": "เฟอร์นิเจอร์ / เครื่องเรือน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "soap": {
    "word": "soap",
    "meaning": "สบู่",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "wash": {
    "word": "wash",
    "meaning": "ซักล้าง / ทำความสะอาดด้วยน้ำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "spoon": {
    "word": "spoon",
    "meaning": "ช้อน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "tidy": {
    "word": "tidy",
    "meaning": "จัดเก็บให้เป็นระเบียบเรียบร้อย",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "lock": {
    "word": "lock",
    "meaning": "ล็อกกุญแจ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "pocket": {
    "word": "pocket",
    "meaning": "กระเป๋าเสื้อ / กระเป๋ากางเกง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "plate": {
    "word": "plate",
    "meaning": "จานใส่อาหาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "mail": {
    "word": "mail",
    "meaning": "ส่งจดหมาย/ไปรษณีย์",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "material": {
    "word": "material",
    "meaning": "วัสดุ / วัตถุดิบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "oil": {
    "word": "oil",
    "meaning": "น้ำมัน (น้ำมันดิบ / น้ำมันพืช)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "silver": {
    "word": "silver",
    "meaning": "แร่เงิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "gold": {
    "word": "gold",
    "meaning": "ทองคำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "petrol": {
    "word": "petrol",
    "meaning": "น้ำมันเบนซิน (เติมรถยนต์)",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "metal": {
    "word": "metal",
    "meaning": "โลหะ / เหล็ก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "plastic": {
    "word": "plastic",
    "meaning": "พลาสติก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "kitchen": {
    "word": "kitchen",
    "meaning": "ห้องครัว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "garage": {
    "word": "garage",
    "meaning": "โรงจอดรถ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "living room": {
    "word": "living room",
    "meaning": "ห้องนั่งเล่น / ห้องรับแขก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "laundry area": {
    "word": "laundry area",
    "meaning": "พื้นที่ซักรีดเสื้อผ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "dining room": {
    "word": "dining room",
    "meaning": "ห้องรับประทานอาหาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bedroom": {
    "word": "bedroom",
    "meaning": "ห้องนอน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "attic": {
    "word": "attic",
    "meaning": "ห้องใต้หลังคา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "garden": {
    "word": "garden",
    "meaning": "สวนรอบบ้าน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bathroom": {
    "word": "bathroom",
    "meaning": "ห้องน้ำ / ห้องอาบน้ำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "stairs": {
    "word": "stairs",
    "meaning": "บันไดขึ้นชั้นบน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "cliff": {
    "word": "cliff",
    "meaning": "หน้าผาสูงชัน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "dam": {
    "word": "dam",
    "meaning": "เขื่อนกั้นน้ำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "field": {
    "word": "field",
    "meaning": "ทุ่งหญ้า / ท้องนา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "beach": {
    "word": "beach",
    "meaning": "ชายหาด",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "monkey": {
    "word": "monkey",
    "meaning": "ลิง",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bear": {
    "word": "bear",
    "meaning": "หมี",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "spider": {
    "word": "spider",
    "meaning": "แมงมุม",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "jungle": {
    "word": "jungle",
    "meaning": "ป่าทึบเขตร้อน / ป่าดงดิบ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "valley": {
    "word": "valley",
    "meaning": "หุบเขา",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "coast": {
    "word": "coast",
    "meaning": "ชายฝั่งทะเล",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bay": {
    "word": "bay",
    "meaning": "อ่าว",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "lighthouse": {
    "word": "lighthouse",
    "meaning": "ประภาคาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "island": {
    "word": "island",
    "meaning": "เกาะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "soil": {
    "word": "soil",
    "meaning": "ดินเพาะปลูก",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "bridge": {
    "word": "bridge",
    "meaning": "สะพาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M2"
  },
  "act": {
    "word": "act",
    "meaning": "นักแสดงจะแสดงฉากหนึ่งจากในเนื้อเรื่อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "blow": {
    "word": "blow",
    "meaning": "พัด / เป่า",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: blew, ช่อง 3: blown"
  },
  "catch": {
    "word": "catch",
    "meaning": "จับ / รับ (ลูกบอล) / ขึ้นรถทัน",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3: caught; catch the bus = ขึ้นรถเมล์ทัน"
  },
  "appear": {
    "word": "appear",
    "meaning": "ปรากฏ / ดูเหมือนว่า",
    "pos": "คำกริยา (v.)",
    "note": "ตรงข้ามกับ disappear (หายไป)"
  },
  "communicate": {
    "word": "communicate",
    "meaning": "ติดต่อสื่อสาร",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ communication"
  },
  "focus": {
    "word": "focus",
    "meaning": "เพ่งความสนใจ / จดจ่อ / จุดโฟกัส",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "focus on + คำนาม = จดจ่ออยู่กับ"
  },
  "continue": {
    "word": "continue",
    "meaning": "ทำต่อไป / ดำเนินต่อไป",
    "pos": "คำกริยา (v.)",
    "note": "continue + V-ing / to V.1"
  },
  "connect": {
    "word": "connect",
    "meaning": "เชื่อมต่อ / เกี่ยวข้อง",
    "pos": "คำกริยา (v.)",
    "note": "connector = คำเชื่อม; connection = ความสัมพันธ์"
  },
  "cover": {
    "word": "cover",
    "meaning": "ใช้ผ้าห่มคลุมตัวของคุณเวลานอนหลับ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "involve": {
    "word": "involve",
    "meaning": "เกี่ยวข้อง / มีส่วนร่วม",
    "pos": "คำกริยา (v.)",
    "note": "be involved in = มีส่วนร่วมใน"
  },
  "mention": {
    "word": "mention",
    "meaning": "กล่าวถึง / เอ่ยถึง",
    "pos": "คำกริยา (v.)",
    "note": "Don't mention it = ไม่เป็นไรเลย (ตอบรับคำขอบคุณ)"
  },
  "remove": {
    "word": "remove",
    "meaning": "ถอดออก / ลบออก / ขจัด",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "predict": {
    "word": "predict",
    "meaning": "ทำนาย / คาดการณ์ล่วงหน้า",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ prediction"
  },
  "matters": {
    "word": "matters",
    "meaning": "พยานหลักฐานมีความสำคัญอย่างมากในคดีนี้",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "major": {
    "word": "major",
    "meaning": "สำคัญ / หลัก / ใหญ่ / วิชาเอก",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": "ตรงข้ามกับ minor (รอง/เล็กน้อย)"
  },
  "incredible": {
    "word": "incredible",
    "meaning": "เหลือเชื่อ / ยอดเยี่ยมมาก",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "classical": {
    "word": "classical",
    "meaning": "คลาสสิก / ดั้งเดิมทรงคุณค่า",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "classical music = ดนตรีคลาสสิก"
  },
  "certain": {
    "word": "certain",
    "meaning": "มั่นใจ / แน่ใจ / บางอย่าง (a certain...)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "make certain = ตรวจสอบให้แน่ใจ"
  },
  "extreme": {
    "word": "extreme",
    "meaning": "สุดขีด / รุนแรงมาก / ขั้นสุดยอด",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "extreme sports = กีฬาผาดโผน"
  },
  "secret": {
    "word": "secret",
    "meaning": "ความลับ / ที่เป็นความลับ",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "keep a secret = เก็บความลับ"
  },
  "connected": {
    "word": "connected",
    "meaning": "ที่เชื่อมต่อกัน / ที่เกี่ยวข้องกัน",
    "pos": "คำคุณศัพท์ / กริยาช่อง 2 (adj. / v.2)",
    "note": ""
  },
  "comfortable": {
    "word": "comfortable",
    "meaning": "สะดวกสบาย / สบายใจ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "ตรงข้ามกับ uncomfortable"
  },
  "excellent": {
    "word": "excellent",
    "meaning": "ดีเยี่ยม / ยอดเยี่ยมมาก",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "traditional": {
    "word": "traditional",
    "meaning": "ตามประเพณี / แบบดั้งเดิม",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "คำนามคือ tradition (ประเพณี)"
  },
  "recent": {
    "word": "recent",
    "meaning": "เมื่อเร็วๆ นี้ / ล่าสุด",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "recently = เมื่อไม่นานมานี้ (มักใช้กับ Present Perfect)"
  },
  "individual": {
    "word": "individual",
    "meaning": "รายบุคคล / เดี่ยว / เฉพาะคน",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": ""
  },
  "foreign": {
    "word": "foreign",
    "meaning": "คุณยายนำขนมแสนอร่อยมาจากต่างประเทศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "whole": {
    "word": "whole",
    "meaning": "ทั้งหมด / ทั้งชิ้น / ทั้งหมดทั้งมวล",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "the whole day = ตลอดทั้งวัน"
  },
  "simple": {
    "word": "simple",
    "meaning": "เรียบง่าย / ธรรมดา / ง่ายดาย",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "เช่น simple sentence = ประโยคความเดียว"
  },
  "necessary": {
    "word": "necessary",
    "meaning": "จำเป็น",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "It is necessary to + V.1"
  },
  "particular": {
    "word": "particular",
    "meaning": "เฉพาะเจาะจง / เป็นพิเศษ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "in particular = โดยเฉพาะอย่างยิ่ง"
  },
  "later": {
    "word": "later",
    "meaning": "ภายหลัง / ทีหลัง / ต่อมา",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "See you later = แล้วเจอกันใหม่"
  },
  "argument": {
    "word": "argument",
    "meaning": "การโต้เถียง / ข้อถกเถียง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "war": {
    "word": "war",
    "meaning": "สงคราม",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "government": {
    "word": "government",
    "meaning": "รัฐบาล",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "king": {
    "word": "king",
    "meaning": "พระมหากษัตริย์ (พระราชา)",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "queen": {
    "word": "queen",
    "meaning": "พระราชินี",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "president": {
    "word": "president",
    "meaning": "ประธานาธิบดี / ประธาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "leader": {
    "word": "leader",
    "meaning": "ผู้นำ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "peace": {
    "word": "peace",
    "meaning": "สันติภาพ / ความสงบสุข",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "public": {
    "word": "public",
    "meaning": "สาธารณะ / ประชาชนทั่วไป",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "state": {
    "word": "state",
    "meaning": "รัฐ / ประเทศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "speech": {
    "word": "speech",
    "meaning": "สุนทรพจน์ / การกล่าวปราศรัย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "power": {
    "word": "power",
    "meaning": "อำนาจ / พลัง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "abroad": {
    "word": "abroad",
    "meaning": "ต่างประเทศ / ในต่างประเทศ",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "go abroad = ไปต่างประเทศ (ห้ามใส่ to หน้า abroad)"
  },
  "along": {
    "word": "along",
    "meaning": "ไปตาม (ถนน/แม่น้ำ) / ไปด้วยกัน",
    "pos": "คำบุพบท / คำกริยาวิเศษณ์ (prep. / adv.)",
    "note": "get along well = เข้ากันได้ดี"
  },
  "little": {
    "word": "little",
    "meaning": "เล็กน้อย / น้อย (ใช้นำหน้าคำนามนับไม่ได้)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "little = แทบไม่มี (ความหมายลบ) / a little = พอมีบ้าง"
  },
  "nowhere": {
    "word": "nowhere",
    "meaning": "ไม่มีที่ไหนเลย",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "past": {
    "word": "past",
    "meaning": "อดีต / ผ่านไป / เลยเวลา",
    "pos": "คำนาม / คำคุณศัพท์ / คำบุพบท",
    "note": "in the past = ในอดีต; walk past = เดินผ่าน"
  },
  "straight": {
    "word": "straight",
    "meaning": "ตรงไป / ตรง",
    "pos": "คำกริยาวิเศษณ์ / คำคุณศัพท์ (adv. / adj.)",
    "note": "go straight = เดินตรงไป"
  },
  "yet": {
    "word": "yet",
    "meaning": "ยัง (ในประโยคปฏิเสธ/คำถาม) / แต่ทว่า (คำเชื่อม)",
    "pos": "คำกริยาวิเศษณ์ / คำเชื่อม",
    "note": "ในข้อสอบ O-NET ถ้าเชื่อมประโยคขัดแย้งจะแปลว่า 'แต่กระนั้น/ทว่า'"
  },
  "almost": {
    "word": "almost",
    "meaning": "เกือบจะ (synonym: nearly)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "as": {
    "word": "as",
    "meaning": "เพราะว่า / ในฐานะ / ขณะที่ / เท่ากับ (ในโครงสร้าง as ... as)",
    "pos": "คำเชื่อม / คำบุพบท (conj. / prep.)",
    "note": "ขึ้นอยู่กับบริบท: บอกเหตุผล (= เพราะ), บอกบทบาท (= ในฐานะ), หรือเปรียบเทียบเท่ากัน"
  },
  "best": {
    "word": "best",
    "meaning": "ดีที่สุด (ขั้นสูงสุดของ good / well)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "เป็นรูป Superlative ของ good และ well เช่น The best movie ever."
  },
  "better": {
    "word": "better",
    "meaning": "เสียงเดินทางในน้ำได้ดีกว่าในอากาศ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "in between": {
    "word": "in between",
    "meaning": "อยู่ตรงกลางระหว่าง...",
    "pos": "กลุ่มคำบุพบท (prep. phrase)",
    "note": ""
  },
  "anybody": {
    "word": "anybody",
    "meaning": "ใครก็ตาม / ใครสักคน (ในประโยคคำถาม/ปฏิเสธ)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ความหมายเหมือน anyone"
  },
  "anywhere": {
    "word": "anywhere",
    "meaning": "ที่ไหนก็ได้ / ทุกหนทุกแห่ง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "everything": {
    "word": "everything",
    "meaning": "ทุกสิ่งทุกอย่าง (ใช้กับกริยาเอกพจน์เสมอ)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "Everything is ready."
  },
  "something": {
    "word": "something",
    "meaning": "บางสิ่งบางอย่าง (ในประโยคบอกเล่า)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ตามด้วย Adjective ข้างหลัง เช่น something special"
  },
  "somebody": {
    "word": "somebody",
    "meaning": "ใครบางคน (ใช้กับกริยาเอกพจน์เสมอ)",
    "pos": "คำสรรพนาม (pron.)",
    "note": "ความหมายเหมือน someone"
  },
  "knee": {
    "word": "knee",
    "meaning": "หัวเข่า",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "stomach": {
    "word": "stomach",
    "meaning": "กระเพาะอาหาร / ท้อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "shoulder": {
    "word": "shoulder",
    "meaning": "หัวไหล่",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "disease": {
    "word": "disease",
    "meaning": "โรคภัยไข้เจ็บ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "patient": {
    "word": "patient",
    "meaning": "คนไข้ / ผู้ป่วย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "medicine": {
    "word": "medicine",
    "meaning": "ยารักษาโรค",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "pain": {
    "word": "pain",
    "meaning": "ความเจ็บปวด",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "heart": {
    "word": "heart",
    "meaning": "หัวใจ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "headache": {
    "word": "headache",
    "meaning": "อาการปวดศีรษะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "flu": {
    "word": "flu",
    "meaning": "ไข้หวัดใหญ่",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "injury": {
    "word": "injury",
    "meaning": "อาการบาดเจ็บ / บาดแผล",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "virus": {
    "word": "virus",
    "meaning": "เชื้อไวรัส",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "tablet": {
    "word": "tablet",
    "meaning": "ยาเม็ด",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "ill": {
    "word": "ill",
    "meaning": "ป่วย / ไม่สบาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "site": {
    "word": "site",
    "meaning": "สถานที่ตั้ง / พื้นที่ปฏิบัติงาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "offer": {
    "word": "offer",
    "meaning": "ข้อเสนอ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "sign": {
    "word": "sign",
    "meaning": "ลงนาม / เซ็นชื่อ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "choice": {
    "word": "choice",
    "meaning": "ทางเลือก / ตัวเลือก",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "condition": {
    "word": "condition",
    "meaning": "สภาพ / เงื่อนไขข้อตกลง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "strategy": {
    "word": "strategy",
    "meaning": "กลยุทธ์ / แผนการ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "target": {
    "word": "target",
    "meaning": "เป้าหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "crime": {
    "word": "crime",
    "meaning": "อาชญากรรม / ความผิดทางกฎหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "request": {
    "word": "request",
    "meaning": "คำร้องขอ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "evidence": {
    "word": "evidence",
    "meaning": "พยานหลักฐาน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "gun": {
    "word": "gun",
    "meaning": "อาวุธปืน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "hit": {
    "word": "hit",
    "meaning": "การตี / การชน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "law": {
    "word": "law",
    "meaning": "กฎหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "kill": {
    "word": "kill",
    "meaning": "ทำให้เสียชีวิต / ฆ่า",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "criminal": {
    "word": "criminal",
    "meaning": "อาชญากร / ผู้กระทำผิดกฎหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "thief": {
    "word": "thief",
    "meaning": "ขโมย / โจรลักทรัพย์",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "prison": {
    "word": "prison",
    "meaning": "เรือนจำ / คุก",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "trouble": {
    "word": "trouble",
    "meaning": "ความเดือดร้อน / ปัญหา",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "steal": {
    "word": "steal",
    "meaning": "ลักขโมย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "discussion": {
    "word": "discussion",
    "meaning": "การพูดคุยอภิปรายแลกเปลี่ยนความคิดเห็น",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "method": {
    "word": "method",
    "meaning": "วิธีการ / ขั้นตอนวิธี",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "professor": {
    "word": "professor",
    "meaning": "ศาสตราจารย์ในมหาวิทยาลัย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "researcher": {
    "word": "researcher",
    "meaning": "นักวิจัย / ผู้ค้นคว้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "survey": {
    "word": "survey",
    "meaning": "การสำรวจความคิดเห็น / แบบสำรวจ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "symbol": {
    "word": "symbol",
    "meaning": "สัญลักษณ์ / เครื่องหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "solve": {
    "word": "solve",
    "meaning": "แก้ปัญหา / หาคำตอบของโจทย์",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "context": {
    "word": "context",
    "meaning": "บริบทแวดล้อมของคำหรือสถานการณ์",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "step": {
    "word": "step",
    "meaning": "ขั้นตอน / ก้าวเดิน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "cross": {
    "word": "cross",
    "meaning": "เครื่องหมายกากบาท",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "couple": {
    "word": "couple",
    "meaning": "คู่รัก / สองสาม (a couple of)",
    "pos": "คำนาม (n.)",
    "note": "a couple of days = สองสามวัน"
  },
  "marry": {
    "word": "marry",
    "meaning": "แต่งงานกับ",
    "pos": "คำกริยา (v.)",
    "note": "ไม่ต้องใส่ with หลัง marry เช่น marry him"
  },
  "lady": {
    "word": "lady",
    "meaning": "สุภาพสตรี / คุณผู้หญิง",
    "pos": "คำนาม (n.)",
    "note": "รูปพหูพจน์: ladies"
  },
  "smile": {
    "word": "smile",
    "meaning": "ยิ้ม / รอยยิ้ม",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "smile at someone = ยิ้มให้ใครบางคน"
  },
  "toy": {
    "word": "toy",
    "meaning": "ของเล่น",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "kid": {
    "word": "kid",
    "meaning": "เด็ก / ลูก / ล้อเล่น (Are you kidding?)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "passed": {
    "word": "passed",
    "meaning": "สอบผ่าน / ผ่านไปแล้ว / ส่งต่อ (ช่อง 2-3 ของ pass)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "promise": {
    "word": "promise",
    "meaning": "สัญญา / คำสัญญา",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "keep a promise = รักษาสัญญา, break a promise = ผิดสัญญา"
  },
  "sir": {
    "word": "sir",
    "meaning": "ครับ / ท่าน / คุณผู้ชาย (คำเรียกอย่างสุภาพ)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "single": {
    "word": "single",
    "meaning": "เดี่ยว / เพียงคนเดียว / โสด / ตั๋วเที่ยวเดียว",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "lawyer": {
    "word": "lawyer",
    "meaning": "ทนายความ / นักกฎหมาย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "photographer": {
    "word": "photographer",
    "meaning": "ช่างภาพ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "musician": {
    "word": "musician",
    "meaning": "นักดนตรี",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "maid": {
    "word": "maid",
    "meaning": "แม่บ้านทำความสะอาด",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "reporter": {
    "word": "reporter",
    "meaning": "ผู้สื่อข่าวภาคสนาม / นักข่าว",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "mechanic": {
    "word": "mechanic",
    "meaning": "ช่างซ่อมเครื่องยนต์ / ช่างซ่อมรถ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "secretary": {
    "word": "secretary",
    "meaning": "เลขานุการ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "scientist": {
    "word": "scientist",
    "meaning": "นักวิทยาศาสตร์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "singer": {
    "word": "singer",
    "meaning": "นักร้อง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "tailor": {
    "word": "tailor",
    "meaning": "ช่างตัดเสื้อ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "surgeon": {
    "word": "surgeon",
    "meaning": "ศัลยแพทย์ (หมอผ่าตัด)",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "drive": {
    "word": "drive",
    "meaning": "การขับรถเดินทาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "driving": {
    "word": "driving",
    "meaning": "ทักษะ/ลักษณะการขับขี่รถยนต์",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "dream": {
    "word": "dream",
    "meaning": "ความฝัน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "guest": {
    "word": "guest",
    "meaning": "แขกผู้มาเยือน / แขกที่เข้าพัก",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "guide": {
    "word": "guide",
    "meaning": "มัคคุเทศก์ (ไกด์นำเที่ยว)",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "reception": {
    "word": "reception",
    "meaning": "แผนกต้อนรับ / การต้อนรับ / งานเลี้ยงรับรอง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "adventure": {
    "word": "adventure",
    "meaning": "การผจญภัยอันน่าตื่นเต้น",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "passenger": {
    "word": "passenger",
    "meaning": "ผู้โดยสาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "tour": {
    "word": "tour",
    "meaning": "ทัวร์ท่องเที่ยวหลายสถานที่",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "tourism": {
    "word": "tourism",
    "meaning": "อุตสาหกรรมการท่องเที่ยว",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "traveler": {
    "word": "traveler",
    "meaning": "นักเดินทาง",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "rest": {
    "word": "rest",
    "meaning": "การพักผ่อน",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "cigarette": {
    "word": "cigarette",
    "meaning": "บุหรี่",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "image": {
    "word": "image",
    "meaning": "รูปภาพ / ภาพลักษณ์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "roof": {
    "word": "roof",
    "meaning": "หลังคา",
    "pos": "คำนาม (n.)",
    "note": "รูปพหูพจน์คือ roofs (เติม s ได้เลย)"
  },
  "home": {
    "word": "home",
    "meaning": "บ้าน / กลับบ้าน",
    "pos": "คำนาม / คำกริยาวิเศษณ์ (n. / adv.)",
    "note": "go home = กลับบ้าน (ห้ามใส่ to)"
  },
  "downstairs": {
    "word": "downstairs",
    "meaning": "ชั้นล่าง",
    "pos": "คำกริยาวิเศษณ์ / คำคุณศัพท์ (adv. / adj.)",
    "note": "ตรงข้ามกับ upstairs (ชั้นบน)"
  },
  "washing": {
    "word": "washing",
    "meaning": "การซักผ้า / การล้าง",
    "pos": "คำนาม (n.)",
    "note": "washing machine = เครื่องซักผ้า, do the washing = ซักผ้า"
  },
  "lamp": {
    "word": "lamp",
    "meaning": "โคมไฟ / ตะเกียง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "equipment": {
    "word": "equipment",
    "meaning": "อุปกรณ์ / เครื่องมือ (คำนามนับไม่ได้ ห้ามเติม s!)",
    "pos": "คำนาม (n.)",
    "note": "ข้อสอบ O-NET ชอบหลอกเป็น equipments (ผิด! ต้องไม่มี s)"
  },
  "army": {
    "word": "army",
    "meaning": "กองทัพบก / กองกำลังทหาร",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "crowd": {
    "word": "crowd",
    "meaning": "ฝูงชน / กลุ่มคนจำนวนมาก",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "god": {
    "word": "god",
    "meaning": "พระเจ้า / เทพเจ้า",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "society": {
    "word": "society",
    "meaning": "สังคม",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "international": {
    "word": "international",
    "meaning": "ระหว่างประเทศ / นานาชาติ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "national": {
    "word": "national",
    "meaning": "ระดับชาติ / ประจำชาติ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "social": {
    "word": "social",
    "meaning": "เกี่ยวกับการเข้าสังคม",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "matter": {
    "word": "matter",
    "meaning": "เรื่องราว / ประเด็นสำคัญ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "position": {
    "word": "position",
    "meaning": "ตำแหน่งหน้าที่ / สถานะ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "possibility": {
    "word": "possibility",
    "meaning": "ความเป็นไปได้",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "relationship": {
    "word": "relationship",
    "meaning": "ความสัมพันธ์",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "personality": {
    "word": "personality",
    "meaning": "บุคลิกภาพ / ลักษณะนิสัย",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "need": {
    "word": "need",
    "meaning": "ความจำเป็น / สิ่งที่ต้องการ",
    "pos": "",
    "note": "คำศัพท์ระดับ M3"
  },
  "inventions": {
    "word": "inventions",
    "meaning": "สิ่งประดิษฐ์ทั้งหลาย (พหูพจน์ของ invention)",
    "pos": "คำนาม (n.)",
    "note": "invent (v.) -> invention (n.) -> inventor (ผู้ประดิษฐ์)"
  },
  "link": {
    "word": "link",
    "meaning": "เชื่อมโยง / ลิงก์เว็บ",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "lab": {
    "word": "lab",
    "meaning": "ห้องทดลอง / ห้องปฏิบัติการ (ย่อจาก laboratory)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "response": {
    "word": "response",
    "meaning": "การตอบกลับ / คำตอบสนอง",
    "pos": "คำนาม (n.)",
    "note": "respond (v.) -> response (n.)"
  },
  "recycle": {
    "word": "recycle",
    "meaning": "นำกลับมาใช้ใหม่ (รีไซเคิล)",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "print": {
    "word": "print",
    "meaning": "พิมพ์ (เอกสาร/ภาพ)",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "publish": {
    "word": "publish",
    "meaning": "ตีพิมพ์ / เผยแพร่ (หนังสือ/ข่าวสาร)",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "progress": {
    "word": "progress",
    "meaning": "ความก้าวหน้า / พัฒนาการ (คำนามนับไม่ได้)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "make progress = มีความก้าวหน้า"
  },
  "invented": {
    "word": "invented",
    "meaning": "ประดิษฐ์คิดค้น (ช่อง 2-3 ของ invent)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "printer": {
    "word": "printer",
    "meaning": "เครื่องพิมพ์ (พรินเตอร์)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "decide to + v.1": {
    "word": "decide to + V.1",
    "meaning": "ตัดสินใจที่จะ...",
    "pos": "v. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "catch a fever": {
    "word": "catch a fever",
    "meaning": "เป็นไข้ / ป่วยเป็นไข้",
    "pos": "idiom",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "because": {
    "word": "because",
    "meaning": "เพราะว่า (บอกสาเหตุ)",
    "pos": "conj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "weather forecast": {
    "word": "weather forecast",
    "meaning": "การพยากรณ์อากาศ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "warn of": {
    "word": "warn of",
    "meaning": "เตือนภัยเกี่ยวกับ...",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "as planned": {
    "word": "as planned",
    "meaning": "ตามที่วางแผนไว้",
    "pos": "phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "however,": {
    "word": "However,",
    "meaning": "อย่างไรก็ตาม",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "cancel": {
    "word": "cancel",
    "meaning": "ยกเลิก",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "sudden": {
    "word": "sudden",
    "meaning": "กะทันหัน / ทันใด",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "electrical blackout": {
    "word": "electrical blackout",
    "meaning": "ไฟฟ้าดับ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "because of": {
    "word": "because of",
    "meaning": "เนื่องจาก... / เพราะว่า... (ตามด้วยคำนามหรือ V-ing เท่านั้น!)",
    "pos": "Compound Preposition",
    "note": "💡 ต่างจาก because: because + S + V | because of + Noun"
  },
  "be allowed to + v.1": {
    "word": "be allowed to + V.1",
    "meaning": "ได้รับอนุญาตให้...",
    "pos": "passive phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "laboratory (lab)": {
    "word": "laboratory (lab)",
    "meaning": "ห้องปฏิบัติการทดลอง",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "proper": {
    "word": "proper",
    "meaning": "เหมาะสม / ถูกต้องตามระเบียบ",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "prefer + v-ing / noun": {
    "word": "prefer + V-ing / Noun",
    "meaning": "ชอบ...มากกว่า",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "twin brother": {
    "word": "twin brother",
    "meaning": "พี่ชายหรือน้องชายฝาแฝด",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "while": {
    "word": "while",
    "meaning": "ในขณะที่ (เปรียบเทียบความต่าง)",
    "pos": "conj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "illustrate": {
    "word": "illustrate",
    "meaning": "แสดงให้เห็น / อธิบายด้วยภาพ",
    "pos": "v.",
    "note": "O-NET 2568"
  },
  "ownership": {
    "word": "ownership",
    "meaning": "การเป็นเจ้าของ",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "significant increase": {
    "word": "significant increase",
    "meaning": "การเพิ่มขึ้นอย่างมาก / อย่างมีนัยสำคัญ",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "deal with": {
    "word": "deal with",
    "meaning": "รับมือกับ / จัดการกับ",
    "pos": "phr.v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "loss": {
    "word": "loss",
    "meaning": "การสูญเสีย",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "mentor": {
    "word": "mentor",
    "meaning": "อาจารย์ที่ปรึกษา / ผู้ชี้แนะ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "prepare": {
    "word": "prepare",
    "meaning": "เตรียมตัว / เตรียมความพร้อม",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "charity run": {
    "word": "charity run",
    "meaning": "การวิ่งเพื่อการกุศล",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "worried about": {
    "word": "worried about",
    "meaning": "รู้สึกเป็นกังวลเกี่ยวกับ... (+ Noun หรือ V-ing)",
    "pos": "Adjective + Preposition",
    "note": "💡 O-NET 2565 ข้อ 25: worried about me spending so much time"
  },
  "pay attention to": {
    "word": "pay attention to",
    "meaning": "ให้ความสนใจ / ตั้งใจฟัง / จดจ่อกับ... (ห้ามแปลว่า จ่ายความสนใจ!)",
    "pos": "Collocation / Phrase",
    "note": "💡 O-NET TRAP: ออกสอบคู่กับคำว่า pay เสมอ เช่น pay more attention to my studies (O-NET 2565 ข้อ 26)"
  },
  "concern": {
    "word": "concern",
    "meaning": "ความห่วงใย / ความกังวล",
    "pos": "n./v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "from now on": {
    "word": "from now on",
    "meaning": "นับจากนี้เป็นต้นไป",
    "pos": "phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "spacious": {
    "word": "spacious",
    "meaning": "กว้างขวาง / โปร่งสบาย",
    "pos": "adj.",
    "note": "O-NET 2566"
  },
  "well equipped": {
    "word": "well equipped",
    "meaning": "ที่ติดตั้งอุปกรณ์ไว้อย่างครบครัน",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "all-in-one": {
    "word": "all-in-one",
    "meaning": "ครบวงจรในหนึ่งเดียว / แบบรวมศูนย์ทุกฟังก์ชันในเครื่องเดียว",
    "pos": "Compound Adjective",
    "note": "💡 O-NET 2566 ข้อ 25: ขยาย models เช่น latest all-in-one models"
  },
  "look forward to + v-ing": {
    "word": "look forward to + V-ing",
    "meaning": "ตั้งตารอคอยที่จะ... (สำนวนออกสอบบ่อยมาก)",
    "pos": "phrase / idiom",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "as though": {
    "word": "as though",
    "meaning": "ราวกับว่า (= as if)",
    "pos": "conj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "live action": {
    "word": "live action",
    "meaning": "ภาพยนตร์ที่ใช้คนแสดงจริง (ไม่ใช่แอนิเมชัน)",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "gritty": {
    "word": "gritty",
    "meaning": "สมจริง / ดิบเถื่อน / เข้มข้น",
    "pos": "adj.",
    "note": "O-NET 2566"
  },
  "stunning": {
    "word": "stunning",
    "meaning": "น่าทึ่ง / สวยสะกดตา / ยอดเยี่ยม",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "cameo": {
    "word": "cameo",
    "meaning": "นักแสดงรับเชิญบทสั้นๆ",
    "pos": "n.",
    "note": "O-NET 2566"
  },
  "tacked on": {
    "word": "tacked on",
    "meaning": "ถูกแปะเพิ่มเข้ามาทีหลัง",
    "pos": "phr.v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "withdrawn": {
    "word": "withdrawn",
    "meaning": "เก็บตัว / เงียบขรึม / สันโดษ",
    "pos": "adj.",
    "note": "O-NET 2567"
  },
  "rural": {
    "word": "rural",
    "meaning": "ในชนบท (ตรงข้ามกับ urban = ในเมือง)",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "pregnancy": {
    "word": "pregnancy",
    "meaning": "การตั้งครรภ์",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "stand out": {
    "word": "stand out",
    "meaning": "โดดเด่นสะดุดตา / เด่นกว่าสิ่งอื่นอย่างเห็นได้ชัด",
    "pos": "Phrasal Verb",
    "note": "💡 O-NET 2567 ข้อ 31: This movie surely stands out among this year's movies."
  },
  "nominate": {
    "word": "nominate",
    "meaning": "เสนอชื่อเข้าชิงรางวัล",
    "pos": "v.",
    "note": "O-NET 2567"
  },
  "thoroughly": {
    "word": "thoroughly",
    "meaning": "อย่างละเอียด / อย่างยิ่ง",
    "pos": "adv.",
    "note": "O-NET 2568"
  },
  "impressed": {
    "word": "impressed",
    "meaning": "รู้สึกประทับใจ",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "fantastic": {
    "word": "fantastic",
    "meaning": "ยอดเยี่ยม / มหัศจรรย์",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "frantic": {
    "word": "frantic",
    "meaning": "ดุเดือด / คลั่งไคล้ / วุ่นวายอย่างรวดเร็ว",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "release": {
    "word": "release",
    "meaning": "ปล่อย / ออกฉาย / เผยแพร่",
    "pos": "v.",
    "note": "O-NET 2568"
  },
  "heavy → heavier → heaviest": {
    "word": "heavy → heavier → heaviest",
    "meaning": "หนัก → หนักกว่า → หนักที่สุด",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "carry": {
    "word": "carry",
    "meaning": "ถือ / แบก / ขน",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "densely populated": {
    "word": "densely populated",
    "meaning": "ที่มีประชากรอาศัยอยู่หนาแน่น",
    "pos": "adj. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "southeast asia": {
    "word": "Southeast Asia",
    "meaning": "ภูมิภาคเอเชียตะวันออกเฉียงใต้",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "accent": {
    "word": "accent",
    "meaning": "สำเนียงการพูด",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "much better": {
    "word": "much better",
    "meaning": "ดีขึ้นกว่าเดิมมาก",
    "pos": "comparative phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "early → earlier": {
    "word": "early → earlier",
    "meaning": "เร็ว / แต่เนิ่นๆ → เร็วกว่า",
    "pos": "adv./adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "prepare for": {
    "word": "prepare for",
    "meaning": "เตรียมตัวสำหรับ...",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "confident": {
    "word": "confident",
    "meaning": "มั่นใจ",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "without + n./v-ing": {
    "word": "without + N./V-ing",
    "meaning": "โดยปราศจาก / โดยไม่...",
    "pos": "prep.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "helmet": {
    "word": "helmet",
    "meaning": "หมวกกันน็อก / หมวกนิรภัย",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "public transport": {
    "word": "public transport",
    "meaning": "ระบบขนส่งสาธารณะ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "in general": {
    "word": "in general",
    "meaning": "โดยทั่วไป / โดยภาพรวม",
    "pos": "วลี (adv. phrase)",
    "note": "เช่น In general, younger people... (O-NET 2568)"
  },
  "be likely to + v.1": {
    "word": "be likely to + V.1",
    "meaning": "มีแนวโน้มที่จะ... / น่าจะ...",
    "pos": "adj. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "own": {
    "word": "own",
    "meaning": "เป็นเจ้าของ",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "cinematography": {
    "word": "cinematography",
    "meaning": "การกำกับภาพ / งานภาพยนตร์",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "definitely": {
    "word": "definitely",
    "meaning": "อย่างแน่นอน",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "fantastic view": {
    "word": "fantastic view",
    "meaning": "ทัศนียภาพ/วิวที่สวยงามน่าทึ่ง",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "furthermore": {
    "word": "furthermore",
    "meaning": "นอกจากนี้ / ยิ่งไปกว่านั้น (= moreover)",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "one of the most famous restaurants": {
    "word": "one of the most famous restaurants",
    "meaning": "หนึ่งในร้านอาหารที่มีชื่อเสียงที่สุดหลายแห่ง",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "on duty": {
    "word": "on duty",
    "meaning": "ที่เข้าเวร / ปฏิบัติหน้าที่ประจำวัน",
    "pos": "prep. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "are cleaned": {
    "word": "are cleaned",
    "meaning": "ถูกทำความสะอาด",
    "pos": "passive v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "parcel": {
    "word": "parcel",
    "meaning": "พัสดุไปรษณีย์ / กล่องพัสดุ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "send → sent → sent": {
    "word": "send → sent → sent",
    "meaning": "ส่ง",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "return": {
    "word": "return",
    "meaning": "นำมาคืน / ส่งคืน",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "semester": {
    "word": "semester",
    "meaning": "ภาคเรียน / เทอม",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "historical temple": {
    "word": "historical temple",
    "meaning": "วัดสำคัญทางประวัติศาสตร์ / วัดโบราณ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "thousands of": {
    "word": "thousands of",
    "meaning": "หลายพัน...",
    "pos": "phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "community": {
    "word": "community",
    "meaning": "ชุมชน",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "officially": {
    "word": "officially",
    "meaning": "อย่างเป็นทางการ",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "governor": {
    "word": "governor",
    "meaning": "ผู้ว่าราชการจังหวัด",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "be nominated for": {
    "word": "be nominated for",
    "meaning": "ได้รับการเสนอชื่อเข้าชิงรางวัล...",
    "pos": "passive phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "feature film": {
    "word": "feature film",
    "meaning": "ภาพยนตร์ขนาดยาว (ที่ฉายในโรงภาพยนตร์)",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "amazing experience": {
    "word": "amazing experience",
    "meaning": "ประสบการณ์ที่ยอดเยี่ยมน่าทึ่ง",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "solve the problem": {
    "word": "solve the problem",
    "meaning": "แก้ไขปัญหา",
    "pos": "v. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "be limited to": {
    "word": "be limited to",
    "meaning": "ถูกจำกัดไว้ที่...",
    "pos": "passive phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "safe level": {
    "word": "safe level",
    "meaning": "ระดับที่ปลอดภัย",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "documentary": {
    "word": "documentary",
    "meaning": "ภาพยนตร์สารคดี / รายการสารคดี",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "marine animals": {
    "word": "marine animals",
    "meaning": "สัตว์ทะเล",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "educational": {
    "word": "educational",
    "meaning": "ซึ่งให้ความรู้ / เชิงการศึกษา",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "extremely": {
    "word": "extremely",
    "meaning": "อย่างยิ่ง / มากที่สุด",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "excited vs exciting": {
    "word": "excited vs exciting",
    "meaning": "รู้สึกตื่นเต้น (คน) vs น่าตื่นเต้น (สิ่งของ)",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "first prize": {
    "word": "first prize",
    "meaning": "รางวัลชนะเลิศอันดับที่ 1",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "fire drill": {
    "word": "fire drill",
    "meaning": "การฝึกซ้อมหนีไฟ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "calmly": {
    "word": "calmly",
    "meaning": "อย่างสงบ / อย่างมีสติ",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "provide": {
    "word": "provide",
    "meaning": "ให้ / จัดหาให้",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "health benefits": {
    "word": "health benefits",
    "meaning": "ประโยชน์ต่อสุขภาพ",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "beneficial": {
    "word": "beneficial",
    "meaning": "ที่เป็นประโยชน์",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "inspiring": {
    "word": "inspiring",
    "meaning": "ที่สร้างแรงบันดาลใจ",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "local youth": {
    "word": "local youth",
    "meaning": "เยาวชนในท้องถิ่น",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "fearful": {
    "word": "fearful",
    "meaning": "หวาดกลัว / น่ากลัว",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "faithless": {
    "word": "faithless",
    "meaning": "ไม่ซื่อสัตย์ / ไร้ศรัทธา",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "fortunate": {
    "word": "fortunate",
    "meaning": "โชคดี (= lucky)",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "similar": {
    "word": "similar",
    "meaning": "คล้ายคลึงกัน",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "slight": {
    "word": "slight",
    "meaning": "เล็กน้อย / บางเบา",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "expectation": {
    "word": "expectation",
    "meaning": "ความคาดหวัง",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "pleasantly surprised": {
    "word": "pleasantly surprised",
    "meaning": "รู้สึกประหลาดใจในทางที่ดี / ประทับใจเกินคาด",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "standard": {
    "word": "standard",
    "meaning": "มาตรฐาน",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "aspect": {
    "word": "aspect",
    "meaning": "แง่มุม / องค์ประกอบ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "believable": {
    "word": "believable",
    "meaning": "น่าเชื่อถือ / สมจริง",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "portrayal": {
    "word": "portrayal",
    "meaning": "การถ่ายทอดบทบาท / การแสดง",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "flawed": {
    "word": "flawed",
    "meaning": "มีข้อบกพร่อง / มีตำหนิ",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "expensive": {
    "word": "expensive",
    "meaning": "ราคาแพง",
    "pos": "adj. (Opinion)",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "leather": {
    "word": "leather",
    "meaning": "หนังสัตว์ / ที่ทำจากหนัง",
    "pos": "n./adj. (Material)",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "department store": {
    "word": "department store",
    "meaning": "ห้างสรรพสินค้า",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "be equipped with": {
    "word": "be equipped with",
    "meaning": "ได้รับการติดตั้งอุปกรณ์ด้วย...",
    "pos": "passive phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "latest": {
    "word": "latest",
    "meaning": "ใหม่ล่าสุด",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "perform": {
    "word": "perform",
    "meaning": "แสดง (ดนตรี/ละคร)",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "charity concert": {
    "word": "charity concert",
    "meaning": "คอนเสิร์ตการกุศล",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "auditorium": {
    "word": "auditorium",
    "meaning": "หอประชุม",
    "pos": "n.",
    "note": "O-NET"
  },
  "rarely": {
    "word": "rarely",
    "meaning": "แทบจะไม่ / นานๆ ครั้ง (= seldom)",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "soft drinks": {
    "word": "soft drinks",
    "meaning": "น้ำอัดลม",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "junk food": {
    "word": "junk food",
    "meaning": "อาหารขยะ (อาหารที่มีประโยชน์น้อย)",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "include": {
    "word": "include",
    "meaning": "รวมเอาไว้ / ใส่เข้าไปด้วย",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "dramatic": {
    "word": "dramatic",
    "meaning": "ตื่นเต้นเร้าใจ / เข้มข้นดราม่า",
    "pos": "adj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "chase scenes": {
    "word": "chase scenes",
    "meaning": "ฉากการไล่ล่า",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "tense": {
    "word": "tense",
    "meaning": "ตึงเครียด / กดดัน",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "action scenes": {
    "word": "action scenes",
    "meaning": "ฉากแอ็กชัน / ฉากต่อสู้",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "frantic music": {
    "word": "frantic music",
    "meaning": "ดนตรีประกอบที่เร่งเร้าตื่นเต้น",
    "pos": "n. phrase",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "once + s + v": {
    "word": "Once + S + V",
    "meaning": "เมื่อ...แล้ว / ทันทีที่...",
    "pos": "conj.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "be registered": {
    "word": "be registered",
    "meaning": "ได้รับการลงทะเบียนเรียบร้อย",
    "pos": "passive v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "announcement": {
    "word": "announcement",
    "meaning": "ประกาศ",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "participant": {
    "word": "participant",
    "meaning": "ผู้เข้าร่วม",
    "pos": "n.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "provide someone with something": {
    "word": "provide someone with something",
    "meaning": "จัดหา/มอบบางสิ่งให้แก่บางคน",
    "pos": "phrase / idiom",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "register": {
    "word": "register",
    "meaning": "ลงทะเบียน / สมัคร",
    "pos": "v.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "onward": {
    "word": "onward",
    "meaning": "เป็นต้นไป (มักใช้คู่กับ from ... onward)",
    "pos": "adv.",
    "note": "คำศัพท์สำคัญ O-NET ม.3"
  },
  "overall": {
    "word": "overall",
    "meaning": "โดยภาพรวม / ทั้งหมด",
    "pos": "adv.",
    "note": "O-NET 2568"
  },
  "percentage": {
    "word": "percentage",
    "meaning": "ร้อยละ / เปอร์เซ็นต์",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "proportion": {
    "word": "proportion",
    "meaning": "สัดส่วน",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "population": {
    "word": "population",
    "meaning": "ประชากร",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "however": {
    "word": "however",
    "meaning": "อย่างไรก็ตาม (มักมี . ข้างหน้า และ , ข้างหลัง)",
    "pos": "คำเชื่อมแสดงความขัดแย้ง (Transition adv.)",
    "note": "เช่น He tried hard. However, he failed. (O-NET 2568 ข้อ 26)"
  },
  "action": {
    "word": "action",
    "meaning": "การกระทำ / ฉากบู๊แอ็กชัน",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "scene": {
    "word": "scene",
    "meaning": "ฉาก (ในภาพยนตร์)",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "expectations": {
    "word": "expectations",
    "meaning": "ความคาดหวัง",
    "pos": "n.",
    "note": "O-NET 2568"
  },
  "troubled": {
    "word": "troubled",
    "meaning": "ที่มีปัญหา / สับสนวุ่นวาย",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "masterful": {
    "word": "masterful",
    "meaning": "เชี่ยวชาญ / ระดับปรมาจารย์",
    "pos": "adj.",
    "note": "O-NET 2568"
  },
  "tacked": {
    "word": "tacked",
    "meaning": "แปะต่อท้าย / ติดเสริม",
    "pos": "v.",
    "note": "O-NET 2566"
  },
  "blackout": {
    "word": "blackout",
    "meaning": "ไฟฟ้าดับ / มืดสนิท",
    "pos": "n.",
    "note": "O-NET"
  },
  "crate": {
    "word": "crate",
    "meaning": "ลังไม้ / ลังใส่ของ",
    "pos": "n.",
    "note": "O-NET"
  },
  "carton": {
    "word": "carton",
    "meaning": "กล่องกระดาษแข็ง",
    "pos": "n.",
    "note": "O-NET"
  },
  "must": {
    "word": "must",
    "meaning": "ต้อง... (บอกความจำเป็นเด็ดขาด หรือ การคาดคะเนที่มีหลักฐานชัดเจน)",
    "pos": "Modal Verb (กริยาช่วย)",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf (กริยาไม่ผัน) เสมอ! เช่น must return, must be cleaned (Passive) | ปฏิเสธ mustn't = ห้ามทำเด็ดขาด"
  },
  "have to": {
    "word": "have to",
    "meaning": "จำเป็นต้อง... (เนื่องจากกฎระเบียบหรือสถานการณ์บังคับ — ห้ามแปลว่า \"มี\"!)",
    "pos": "Semi-Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ เช่น have to get up early (O-NET 2566 ข้อ 27) | ปฏิเสธ don't have to = ไม่จำเป็นต้องทำ"
  },
  "has to": {
    "word": "has to",
    "meaning": "จำเป็นต้อง... (ใช้กับประธานเอกพจน์ He/She/It — ห้ามแปลว่า \"มี\"!)",
    "pos": "Semi-Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เช่น She has to study hard."
  },
  "had to": {
    "word": "had to",
    "meaning": "จำเป็นต้อง...ในอดีต (รูปอดีตของ must และ have to)",
    "pos": "Semi-Modal (Past)",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เช่น We had to cancel the trip."
  },
  "should": {
    "word": "should",
    "meaning": "ควรจะ... (ใช้ให้คำแนะนำ แนะนำสิ่งที่ดีกว่า)",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ เช่น You should drink more water."
  },
  "ought to": {
    "word": "ought to",
    "meaning": "ควรจะ... (ความหมายเท่ากับ should)",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "had better": {
    "word": "had better",
    "meaning": "ควรจะ...ดีกว่า (เตือนว่าถ้าไม่ทำจะเกิดผลเสีย — ห้ามแปลว่า \"มีดีกว่า\"!)",
    "pos": "Idiomatic Modal",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ เช่น You had better hurry up. | ปฏิเสธ: had better not"
  },
  "would rather": {
    "word": "would rather",
    "meaning": "อยากจะ...มากกว่า / ขอเลือก...ดีกว่า (บอกความพึงพอใจ)",
    "pos": "Modal Phrase",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ เช่น I would rather stay home than go out."
  },
  "used to": {
    "word": "used to",
    "meaning": "เคย...ในอดีต (แต่ปัจจุบันไม่ได้ทำแล้ว — ห้ามแปลว่า \"ใช้เพื่อ\"!)",
    "pos": "Semi-Modal",
    "note": "📌 กฎไวยากรณ์: used to + V.inf แปลว่า \"เคยทำ\" | ระวัง! be used to + V-ing แปลว่า \"เคยชินกับ...\""
  },
  "be used to": {
    "word": "be used to",
    "meaning": "เคยชินกับ... / คุ้นเคยกับ... (ตามด้วย Noun หรือ V-ing)",
    "pos": "Idiomatic Phrase",
    "note": "📌 ต่างจาก used to + V.inf: be used to living here = ชินกับการอยู่ที่นี่แล้ว"
  },
  "be going to": {
    "word": "be going to",
    "meaning": "กำลังจะ... / ตั้งใจว่าจะ... (บอกแผนการในอนาคต — ไม่ได้แปลว่า \"กำลังเดินไป\"!)",
    "pos": "Auxiliary Structure",
    "note": "📌 กฎไวยากรณ์: be going to + V.inf เช่น I am going to sleep (O-NET 2566 ข้อ 27)"
  },
  "am going to": {
    "word": "am going to",
    "meaning": "กำลังจะ... / ตั้งใจว่าจะ... (บอกแผนการในอนาคตของประธาน I)",
    "pos": "Auxiliary Structure",
    "note": "📌 ตามด้วย V.inf เช่น am going to sleep (O-NET 2566 ข้อ 27)"
  },
  "could": {
    "word": "could",
    "meaning": "สามารถ...ได้ในอดีต / ขอร้องอย่างสุภาพ",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "may": {
    "word": "may",
    "meaning": "อาจจะ... (ความเป็นไปได้ 50%) / ขออนุญาต...",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "might": {
    "word": "might",
    "meaning": "อาจจะ... (ความเป็นไปได้น้อยกว่า may ราว 30-40%)",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "will": {
    "word": "will",
    "meaning": "จะ... (บอกอนาคต หรือการตัดสินใจในทันที)",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: will + V.inf เสมอ เช่น will increase (อนาคต)"
  },
  "would": {
    "word": "would",
    "meaning": "จะ...ในอดีต / มักจะ... / ใช้ขอร้องอย่างสุภาพ",
    "pos": "Modal Verb",
    "note": "📌 กฎไวยากรณ์: ตามด้วย V.inf เสมอ"
  },
  "be able to": {
    "word": "be able to",
    "meaning": "สามารถ...ได้ (มีความหมายเท่ากับ can)",
    "pos": "Semi-Modal Phrase",
    "note": "📌 ตามด้วย V.inf เสมอ สามารถผันได้ทุก Tense เช่น will be able to, was able to"
  },
  "looking forward to": {
    "word": "looking forward to",
    "meaning": "กำลังตั้งตารอคอยอย่างใจจดใจจ่อ (รูป -ing ของ look forward to)",
    "pos": "Phrasal Verb",
    "note": "💡 O-NET TRAP: ตามด้วย V-ing เช่น looking forward to going to school (O-NET 2566 ข้อ 26)"
  },
  "paid attention to": {
    "word": "paid attention to",
    "meaning": "ได้ให้ความสนใจ / ได้ตั้งใจฟัง (รูปอดีต V.2 ของ pay attention to)",
    "pos": "Collocation (Past)",
    "note": "💡 รูปอดีตของสำนวน pay attention to"
  },
  "well equipped with": {
    "word": "well equipped with",
    "meaning": "เพียบพร้อมไปด้วย... / ติดตั้งอุปกรณ์ครบครันไปด้วย...",
    "pos": "Adjective Phrase",
    "note": "💡 O-NET 2566 ข้อ 25: The computer lab is well equipped with..."
  },
  "come from": {
    "word": "come from",
    "meaning": "มีที่มาจาก... / กำเนิดมาจาก... / สืบเชื้อสายมาจาก...",
    "pos": "Phrasal Verb",
    "note": "💡 O-NET 2568 ข้อ 27: The increases in 2016 came from people aged 45 to 54."
  },
  "came from": {
    "word": "came from",
    "meaning": "มีที่มาจาก...ในอดีต (รูป V.2 ของ come from)",
    "pos": "Phrasal Verb (Past)",
    "note": "💡 O-NET 2568 ข้อ 27: ใช้รูป V.2 เพราะข้อมูลเป็นปี 2016 ในอดีต"
  },
  "stands out": {
    "word": "stands out",
    "meaning": "โดดเด่นสะดุดตา (ประธานเอกพจน์)",
    "pos": "Phrasal Verb",
    "note": "💡 O-NET 2567 ข้อ 31"
  },
  "more likely to": {
    "word": "more likely to",
    "meaning": "มีแนวโน้มที่จะ...มากกว่า / มีโอกาสเป็นไปได้มากกว่า",
    "pos": "Comparison Phrase",
    "note": "💡 O-NET 2568 ข้อ 25: The younger..., the more likely they were to own a smartphone."
  },
  "ran out of": {
    "word": "ran out of",
    "meaning": "ได้หมดเกลี้ยงแล้ว (รูปอดีต V.2 ของ run out of)",
    "pos": "Phrasal Verb (Past)",
    "note": "💡 รูปอดีตของ run out of"
  },
  "in spite of": {
    "word": "in spite of",
    "meaning": "ทั้งๆ ที่... / แม้ว่า... (มีความหมายเท่ากับ despite ตามด้วยคำนามหรือ V-ing)",
    "pos": "Preposition Phrase",
    "note": "💡 ห้ามตามด้วยประโยค S+V เด็ดขาด"
  },
  "as soon as": {
    "word": "as soon as",
    "meaning": "ทันทีที่... (บอกเหตุการณ์ที่เกิดขึ้นต่อกันทันที)",
    "pos": "Conjunction Phrase",
    "note": "💡 As soon as she arrived, the lesson started."
  },
  "in order to": {
    "word": "in order to",
    "meaning": "เพื่อที่จะ... (บอกวัตถุประสงค์ ตามด้วย V.inf เสมอ)",
    "pos": "Prepositional Infinitive",
    "note": "💡 in order to + V.inf"
  },
  "so that": {
    "word": "so that",
    "meaning": "เพื่อที่ว่าจะ... (บอกจุดประสงค์ ตามด้วยประโยค)",
    "pos": "คำเชื่อม (conj.)",
    "note": ""
  },
  "at least": {
    "word": "at least",
    "meaning": "อย่างน้อยที่สุด / อย่างน้อย",
    "pos": "Adverbial Phrase",
    "note": "💡 You should sleep at least 7 hours."
  },
  "rely on": {
    "word": "rely on",
    "meaning": "พึ่งพา / ไว้ใจใน... (ความหมายเท่ากับ depend on)",
    "pos": "Phrasal Verb",
    "note": "💡 We rely on modern technology."
  },
  "interested in": {
    "word": "interested in",
    "meaning": "รู้สึกสนใจใน... (ประธานเป็นคน + interested in + Noun/V-ing)",
    "pos": "Adjective + Preposition",
    "note": "💡 I am interested in science. (ห้ามใช้ interesting in)"
  },
  "features": {
    "word": "features",
    "meaning": "มีจุดเด่นคือ / นำเสนอ / คุณสมบัติเด่น (V.1 เติม s / N. พหูพจน์)",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "เช่น ใน O-NET 2568: The film features stunning action scenes = หนังเรื่องนี้มีฉากบู๊ที่น่าทึ่ง"
  },
  "plays": {
    "word": "plays",
    "meaning": "แสดงบทบาท / รับบทเป็น (ในบริบทหนัง/ละคร) หรือ เล่น (กีฬา/ดนตรี)",
    "pos": "คำกริยา (v.)",
    "note": "💡 ใน O-NET 2568 ข้อ 29: Tom Cruise plays Ethan Hunt = ทอม ครูซ รับบทเป็น อีธาน ฮันต์"
  },
  "play": {
    "word": "play",
    "meaning": "เล่น (กีฬา/เกม/ดนตรี) / แสดงบทบาท / ละครเวที",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "left": {
    "word": "left",
    "meaning": "ทำให้(รู้สึก)... / ทิ้งไว้ / จากไป (ช่อง 2-3 ของ leave) หรือ ข้างซ้าย",
    "pos": "คำกริยา / คำคุณศัพท์",
    "note": "💡 ใน O-NET 2568 ข้อ 30: left me thoroughly impressed = ทำให้ฉันประทับใจอย่างยิ่ง!"
  },
  "leave": {
    "word": "leave",
    "meaning": "จากไป / ทิ้งไว้ / ปล่อยให้ / ลาหยุด",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ช่อง 2-3 คือ left; leave + คน + Adj. = ทำให้ใครรู้สึก..."
  },
  "like": {
    "word": "like",
    "meaning": "เหมือนกับ / คล้ายกับ (คำบุพบท) หรือ ชอบ (คำกริยา)",
    "pos": "คำบุพบท / คำกริยา (prep. / v.)",
    "note": "💡 หลัง verb to be เช่น It looks like... หรือ เหมือนใน O-NET 2568: just like before"
  },
  "released": {
    "word": "released",
    "meaning": "ออกฉาย / เผยแพร่ / ปล่อยตัว (ช่อง 2-3 ของ release)",
    "pos": "คำกริยา / กริยาเติม -ed",
    "note": "💡 ใน O-NET 2568: a movie released in 2023 = หนังที่ถูกปล่อยฉายในปี 2023 (Passive/Participle)"
  },
  "releasing": {
    "word": "releasing",
    "meaning": "กำลังออกฉาย / การปล่อยเผยแพร่",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "owned": {
    "word": "owned",
    "meaning": "เป็นเจ้าของ / ครอบครอง (ช่อง 2-3 ของ own)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "💡 ใน O-NET 2568: who owned a smartphone from 2011 to 2016"
  },
  "increased": {
    "word": "increased",
    "meaning": "เพิ่มขึ้นแล้ว (ช่อง 2-3 ของ increase)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "💡 ใน O-NET 2568 ข้อ 24: เล่าข้อมูลปี 2011–2016 ในอดีต จึงตอบ increased (V.2)!"
  },
  "increases": {
    "word": "increases",
    "meaning": "การเพิ่มขึ้น (คำนามพหูพจน์) หรือ เพิ่มขึ้น (กริยาเอกพจน์)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "💡 ใน O-NET 2568: the most significant increases (คำนามพหูพจน์หลัง most significant)"
  },
  "increasing": {
    "word": "increasing",
    "meaning": "กำลังเพิ่มขึ้น / ที่เพิ่มสูงขึ้นเรื่อยๆ",
    "pos": "คำกริยาวิเศษณ์ / Participle (-ing)",
    "note": ""
  },
  "categories": {
    "word": "categories",
    "meaning": "หมวดหมู่ / ประเภท / กลุ่ม (พหูพจน์ของ category)",
    "pos": "คำนาม (n.)",
    "note": "💡 ใน O-NET 2568: the 55 to 64 categories = ช่วงอายุกลุ่ม 55–64 ปี"
  },
  "aged": {
    "word": "aged",
    "meaning": "มีอายุ (เช่น people aged 45 to 54 = คนอายุ 45 ถึง 54 ปี)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "💡 ใน O-NET 2568 (ลดรูปจาก who were aged 45 to 54)"
  },
  "illustrates": {
    "word": "illustrates",
    "meaning": "แสดงให้เห็น / อธิบายด้วยภาพหรือแผนภูมิ",
    "pos": "คำกริยา (v.)",
    "note": "💡 The chart illustrates... = แผนภูมินี้แสดงให้เห็น... (O-NET 2568 ข้อ 24)"
  },
  "chart": {
    "word": "chart",
    "meaning": "แผนภูมิ / กราฟ / ตารางข้อมูล",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "period": {
    "word": "period",
    "meaning": "ช่วงเวลา / ระยะเวลา / จุดมหัพภาค",
    "pos": "คำนาม (n.)",
    "note": "during the six-year period = ในช่วงระยะเวลา 6 ปี"
  },
  "during": {
    "word": "during",
    "meaning": "ในระหว่าง (ช่วงเวลา) — ตามด้วยคำนามเท่านั้น!",
    "pos": "คำบุพบท (prep.)",
    "note": "different from while (while ต้องตามด้วยประโยค)"
  },
  "general": {
    "word": "general",
    "meaning": "ทั่วไป / โดยรวม",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "in general = โดยทั่วไปแล้ว (O-NET 2568 ข้อ 25)"
  },
  "younger": {
    "word": "younger",
    "meaning": "อายุน้อยกว่า / หนุ่มสาวกว่า (ขั้นกว่าของ young)",
    "pos": "คำคุณศัพท์ (Comparative adj.)",
    "note": "young -> younger -> youngest"
  },
  "young": {
    "word": "young",
    "meaning": "อายุน้อย / หนุ่มสาว",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "those": {
    "word": "those",
    "meaning": "เหล่านั้น / ผู้คนเหล่านั้น (พหูพจน์ของ that)",
    "pos": "คำสรรพนาม / คำนำหน้านาม",
    "note": "เช่น those aged 65 to 74 = ผู้ที่มีอายุ 65–74 ปี (O-NET 2568)"
  },
  "mission": {
    "word": "mission",
    "meaning": "ภารกิจ / หน้าที่สำคัญ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "reckoning": {
    "word": "reckoning",
    "meaning": "การคิดบัญชี / การตัดสินชี้ชะตา",
    "pos": "คำนาม (n.)",
    "note": "Dead Reckoning = ชื่อภาคของภาพยนตร์ Mission: Impossible"
  },
  "scenes": {
    "word": "scenes",
    "meaning": "ฉากต่างๆ (พหูพจน์ของ scene)",
    "pos": "คำนาม (n.)",
    "note": "action scenes = ฉากบู๊แอ็กชัน"
  },
  "chase": {
    "word": "chase",
    "meaning": "ไล่ล่า / การไล่ติดตาม",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "car chase = ฉากไล่ล่ารถยนต์"
  },
  "fans": {
    "word": "fans",
    "meaning": "แฟนคลับ / ผู้ชื่นชอบ / พัดลม",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "believe": {
    "word": "believe",
    "meaning": "เชื่อ / คิดว่า",
    "pos": "คำกริยา (v.)",
    "note": "couldn't believe = แทบไม่อยากจะเชื่อ"
  },
  "before": {
    "word": "before",
    "meaning": "ก่อน / ก่อนหน้านี้",
    "pos": "คำบุพบท / คำเชื่อม / คำวิเศษณ์",
    "note": "before + คำนาม / ประโยค, หรือ วางท้ายประโยคแปลว่า มาก่อน"
  },
  "after": {
    "word": "after",
    "meaning": "หลังจาก / ภายหลัง",
    "pos": "คำบุพบท / คำเชื่อม (prep. / conj.)",
    "note": ""
  },
  "against": {
    "word": "against",
    "meaning": "ต่อต้าน / แข่งกับ / ปะทะกับ / พิงกับ",
    "pos": "คำบุพบท (prep.)",
    "note": "fight against = ต่อสู้กับ"
  },
  "amazing": {
    "word": "amazing",
    "meaning": "น่าทึ่ง / มหัศจรรย์ (ใช้อธิบายสิ่งของ/เรื่องราว)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "-ing = น่า... (ส่วน amazed = รู้สึกทึ่ง)"
  },
  "great": {
    "word": "great",
    "meaning": "ยอดเยี่ยม / ยิ่งใหญ่ / ดีมาก",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "time": {
    "word": "time",
    "meaning": "เวลา / ครั้ง (three times = 3 ครั้ง)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "year": {
    "word": "year",
    "meaning": "ปี",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "years": {
    "word": "years",
    "meaning": "หลายปี (พหูพจน์ของ year)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "six": {
    "word": "six",
    "meaning": "หก (6)",
    "pos": "จำนวน (num.)",
    "note": "six-year period = ช่วงเวลา 6 ปี (มีขีดกลางไม่เติม s ที่ year)"
  },
  "although": {
    "word": "although",
    "meaning": "แม้ว่า / ทั้งๆ ที่ (ตามด้วย ประธาน + กริยา)",
    "pos": "คำเชื่อม (conj.)",
    "note": "ห้ามใช้คู่กับ but ในประโยคเดียวกัน! (เลือกตัวใดตัวหนึ่ง)"
  },
  "though": {
    "word": "though",
    "meaning": "แม้ว่า / ทั้งๆ ที่ / แต่ทว่า (วางท้ายประโยคได้)",
    "pos": "คำเชื่อม / คำวิเศษณ์",
    "note": ""
  },
  "despite": {
    "word": "despite",
    "meaning": "ทั้งๆ ที่ / แม้ว่า (ตามด้วย คำนาม หรือ V-ing ห้ามตามด้วยประโยค!)",
    "pos": "คำบุพบท (prep.)",
    "note": "ความหมายเหมือน In spite of แต่ไม่มี of ต่อท้าย"
  },
  "therefore": {
    "word": "therefore",
    "meaning": "ดังนั้น / เพราะฉะนั้น (บอกผลลัพธ์)",
    "pos": "คำเชื่อมบอกเหตุผล (Transition adv.)",
    "note": "มักมี . หรือ ; ข้างหน้า และ , ข้างหลัง"
  },
  "moreover": {
    "word": "moreover",
    "meaning": "ยิ่งไปกว่านั้น / นอกจากนี้ (เสริมความทิศทางเดียวกัน)",
    "pos": "คำเชื่อมเสริมความ (Transition adv.)",
    "note": "synonym: furthermore, in addition"
  },
  "since": {
    "word": "since",
    "meaning": "เพราะว่า / เนื่องจาก (คำเชื่อมเหตุผล) หรือ ตั้งแต่ (บอกเวลา)",
    "pos": "คำเชื่อม / คำบุพบท",
    "note": "ถ้าหน้า/หลังเป็น Perfect Tense มักแปลว่า ตั้งแต่"
  },
  "so": {
    "word": "so",
    "meaning": "ดังนั้น (เชื่อมประโยคเหตุ->ผล มี , ข้างหน้า) / มากเสียจน",
    "pos": "คำเชื่อม / คำวิเศษณ์",
    "note": "เช่น It rained, so we stayed home."
  },
  "when": {
    "word": "when",
    "meaning": "เมื่อ / ตอนที่ / เมื่อไหร่",
    "pos": "คำเชื่อม / คำถาม (conj. / adv.)",
    "note": ""
  },
  "who": {
    "word": "who",
    "meaning": "ผู้ซึ่ง... (คำเชื่อมขยาย 'คน' ใช้แทนประธานหรือกรรม)",
    "pos": "คำสรรพนามเชื่อมความ (Relative pron.)",
    "note": "ดูข้างหน้าถ้าเป็น 'คน' + ช่องว่าง + กริยา -> ตอบ who ทันที!"
  },
  "whose": {
    "word": "whose",
    "meaning": "ซึ่ง...ของเขา (แสดงความเป็นเจ้าของ ต้องตามด้วยคำนาม!)",
    "pos": "คำสรรพนามเชื่อมความ (Relative pron.)",
    "note": "สูตร: คน/สิ่งของ + whose + คำนาม (เช่น the boy whose dad is a doctor)"
  },
  "which": {
    "word": "which",
    "meaning": "ซึ่ง / อันที่... (คำเชื่อมขยาย 'สิ่งของ/สัตว์/เหตุการณ์')",
    "pos": "คำสรรพนามเชื่อมความ (Relative pron.)",
    "note": ""
  },
  "what": {
    "word": "what",
    "meaning": "อะไร / สิ่งที่...",
    "pos": "คำสรรพนาม / คำถาม (pron.)",
    "note": ""
  },
  "there": {
    "word": "there",
    "meaning": "ที่นั่น / (There is/are = มี...)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "their": {
    "word": "their",
    "meaning": "ของพวกเขา (ต้องมีคำนามตามหลังเสมอ)",
    "pos": "คำแสดงความเป็นเจ้าของ (Possessive adj.)",
    "note": ""
  },
  "once": {
    "word": "once",
    "meaning": "ครั้งหนึ่ง / ทันทีที่ (คำเชื่อม)",
    "pos": "คำกริยาวิเศษณ์ / คำเชื่อม",
    "note": "Once upon a time = กาลครั้งหนึ่งนานมาแล้ว"
  },
  "always": {
    "word": "always",
    "meaning": "สม่ำเสมอ / เสมอๆ (ความถี่ 100%)",
    "pos": "คำกริยาวิเศษณ์บอกความถี่ (Adv. of Frequency)",
    "note": "วางหน้ากริยาแท้ หรือ หลัง Verb to be"
  },
  "usually": {
    "word": "usually",
    "meaning": "โดยปกติ / มักจะ (ความถี่ ~90%)",
    "pos": "คำกริยาวิเศษณ์บอกความถี่",
    "note": ""
  },
  "often": {
    "word": "often",
    "meaning": "บ่อยๆ (ความถี่ ~70%)",
    "pos": "คำกริยาวิเศษณ์บอกความถี่",
    "note": ""
  },
  "sometimes": {
    "word": "sometimes",
    "meaning": "บางครั้งบางคราว (ความถี่ ~50%)",
    "pos": "คำกริยาวิเศษณ์บอกความถี่",
    "note": "ต้องมี s เสมอ (≠ sometime = สักวันหนึ่ง)"
  },
  "never": {
    "word": "never",
    "meaning": "ไม่เคยเลย (ความถี่ 0%)",
    "pos": "คำกริยาวิเศษณ์บอกความถี่",
    "note": "เป็นคำปฏิเสธในตัว ห้ามใช้กับ not"
  },
  "ever": {
    "word": "ever",
    "meaning": "เคย (ใช้ในประโยคคำถาม / ปฏิเสธ / ขั้นสูงสุด)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "Have you ever...? = คุณเคย...ไหม"
  },
  "also": {
    "word": "also",
    "meaning": "ด้วย / เช่นกัน / อีกทั้ง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "วางหน้ากริยาแท้ หรือ หลัง V.to be"
  },
  "even": {
    "word": "even",
    "meaning": "แม้กระทั่ง / แท้จริงแล้ว",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "even though = แม้ว่า"
  },
  "densely": {
    "word": "densely",
    "meaning": "อย่างหนาแน่น",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "densely populated = มีประชากรหนาแน่นมาก"
  },
  "populated": {
    "word": "populated",
    "meaning": "ที่มีผู้อยู่อาศัย / มีประชากร",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "มาจาก populate; densely populated cities"
  },
  "cities": {
    "word": "cities",
    "meaning": "เมืองใหญ่หลายเมือง (พหูพจน์ของ city)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "city": {
    "word": "city",
    "meaning": "เมืองใหญ่ / นคร",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "fever": {
    "word": "fever",
    "meaning": "ไข้ / อาการตัวร้อน",
    "pos": "คำนาม (n.)",
    "note": "have a high fever = มีไข้สูง"
  },
  "advisor": {
    "word": "advisor",
    "meaning": "ที่ปรึกษา / อาจารย์ที่ปรึกษา",
    "pos": "คำนาม (n.)",
    "note": "advise (v.) -> advice (n. นามนับไม่ได้) -> advisor (คน)"
  },
  "complex": {
    "word": "complex",
    "meaning": "ซับซ้อน / ยุ่งยาก / โครงสร้างรวม",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "เช่น complex sentence = ประโยคความซ้อน"
  },
  "mayor": {
    "word": "mayor",
    "meaning": "นายกเทศมนตรี",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "deeply": {
    "word": "deeply",
    "meaning": "อย่างลึกซึ้ง / อย่างมาก",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "deeply touched = ซาบซึ้งใจอย่างยิ่ง"
  },
  "principal": {
    "word": "principal",
    "meaning": "ผู้อำนวยการโรงเรียน (ครูใหญ่) / หลักสำคัญ",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": "ระวังสับสนกับ principle (หลักการ)"
  },
  "benefits": {
    "word": "benefits",
    "meaning": "ประโยชน์ / ผลดี / สวัสดิการ (หรือ เป็นประโยชน์ต่อ)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "storytelling": {
    "word": "storytelling",
    "meaning": "การเล่าเรื่อง / ศิลปะการถ่ายทอดเรื่องราว",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "conscious": {
    "word": "conscious",
    "meaning": "มีสติ / ตระหนักรู้ / ใส่ใจ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "health-conscious = รักสุขภาพ / ใส่ใจสุขภาพ"
  },
  "sugary": {
    "word": "sugary",
    "meaning": "ที่มีน้ำตาลมาก / หวานจัด",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "sugary drinks = เครื่องดื่มผสมน้ำตาล"
  },
  "carbonated": {
    "word": "carbonated",
    "meaning": "ที่อัดแก๊ส / น้ำอัดลม",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "carbonated drinks = น้ำอัดลม"
  },
  "drinks": {
    "word": "drinks",
    "meaning": "เครื่องดื่ม / ดื่ม (กริยาเอกพจน์)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "participants": {
    "word": "participants",
    "meaning": "ผู้เข้าร่วมกิจกรรม / ผู้ร่วมงาน",
    "pos": "คำนาม (n.)",
    "note": "participate (v.) -> participant (n.)"
  },
  "stands": {
    "word": "stands",
    "meaning": "ยืนอยู่ / ตั้งอยู่ / ยืนหยัด (รูปเอกพจน์ของ stand)",
    "pos": "คำกริยา (v.)",
    "note": "stands out = โดดเด่นกว่าใคร"
  },
  "stand": {
    "word": "stand",
    "meaning": "ยืน / ทน (can't stand = ทนไม่ไหว) / แผงลอย",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "acted": {
    "word": "acted",
    "meaning": "แสดง (ละคร/ภาพยนตร์) / ปฏิบัติตัว (ช่อง 2-3 ของ act)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "actor": {
    "word": "actor",
    "meaning": "นักแสดงชาย",
    "pos": "คำนาม (n.)",
    "note": "actress = นักแสดงหญิง"
  },
  "activities": {
    "word": "activities",
    "meaning": "กิจกรรมต่างๆ (พหูพจน์ของ activity)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "allowed": {
    "word": "allowed",
    "meaning": "ได้รับอนุญาต (ช่อง 2-3 ของ allow)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "be allowed to + V.1 = ได้รับอนุญาตให้..."
  },
  "ancient": {
    "word": "ancient",
    "meaning": "โบราณ / เก่าแก่มาก",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "animals": {
    "word": "animals",
    "meaning": "สัตว์ทั้งหลาย (พหูพจน์ของ animal)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "another": {
    "word": "another",
    "meaning": "อีกอันหนึ่ง / อีกคนหนึ่ง (ใช้กับนามเอกพจน์)",
    "pos": "คำสรรพนาม / คำนำหน้านาม",
    "note": "different from other (ตามด้วยนามพหูพจน์)"
  },
  "other": {
    "word": "other",
    "meaning": "อื่นๆ (ตามด้วยคำนามพหูพจน์)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "on the other hand = ในทางกลับกัน"
  },
  "arrives": {
    "word": "arrives",
    "meaning": "มาถึง (รูปกริยาเอกพจน์ของ arrive)",
    "pos": "คำกริยา (v.)",
    "note": "arrive at (สถานที่เล็ก) / arrive in (เมือง/ประเทศ)"
  },
  "asked": {
    "word": "asked",
    "meaning": "ถาม / ขอร้อง (ช่อง 2-3 ของ ask)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "aspects": {
    "word": "aspects",
    "meaning": "แง่มุม / ด้านต่างๆ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "attention": {
    "word": "attention",
    "meaning": "ความสนใจ / ความตั้งใจ",
    "pos": "คำนาม (n.)",
    "note": "pay attention to = ให้ความสนใจต่อ..."
  },
  "award": {
    "word": "award",
    "meaning": "รางวัล / มอบรางวัล",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "win an award = ได้รับรางวัล"
  },
  "away": {
    "word": "away",
    "meaning": "ห่างออกไป / ไปไกล",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "run away = วิ่งหนี, throw away = ทิ้งไป"
  },
  "bad": {
    "word": "bad",
    "meaning": "แย่ / เลว / เสีย",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "badly = อย่างแย่ (adv.)"
  },
  "beautifully": {
    "word": "beautifully",
    "meaning": "อย่างสวยงาม",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "become": {
    "word": "become",
    "meaning": "กลายเป็น / เริ่มเป็น",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: became, ช่อง 3: become"
  },
  "begins": {
    "word": "begins",
    "meaning": "เริ่มต้น (รูปกริยาเอกพจน์ของ begin)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: began, ช่อง 3: begun"
  },
  "bored": {
    "word": "bored",
    "meaning": "รู้สึกเบื่อ (ใช้กับคน/สิ่งมีชีวิต)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "จำง่าย: -ed = รู้สึก (คน), -ing = น่า... (สิ่งของ/เหตุการณ์)"
  },
  "boring": {
    "word": "boring",
    "meaning": "น่าเบื่อ (ใช้อธิบายสิ่งของ/เรื่องราว)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "brand": {
    "word": "brand",
    "meaning": "ยี่ห้อ / แบรนด์สินค้า",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "build": {
    "word": "build",
    "meaning": "สร้าง / ก่อสร้าง",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ built"
  },
  "built": {
    "word": "built",
    "meaning": "สร้างขึ้นแล้ว (ช่อง 2-3 ของ build)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "was built in = ถูกสร้างขึ้นในปี..."
  },
  "calmness": {
    "word": "calmness",
    "meaning": "ความสงบ / ความใจเย็น",
    "pos": "คำนาม (n.)",
    "note": "calm (adj.) + -ness = คำนาม"
  },
  "cancelled": {
    "word": "cancelled",
    "meaning": "ถูกยกเลิก (ช่อง 2-3 ของ cancel)",
    "pos": "คำกริยา / คำคุณศัพท์",
    "note": "was cancelled due to = ถูกยกเลิกเนื่องจาก..."
  },
  "cardboard": {
    "word": "cardboard",
    "meaning": "กระดาษแข็ง / กล่องกระดาษแข็ง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "care": {
    "word": "care",
    "meaning": "ดูแล / ใส่ใจ / ความห่วงใย",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "take care of = ดูแล"
  },
  "caught": {
    "word": "caught",
    "meaning": "จับได้ / รับได้ / ติดเชื้อ (ช่อง 2-3 ของ catch)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "character": {
    "word": "character",
    "meaning": "ตัวละคร / บุคลิก / ลักษณะนิสัย",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "clean": {
    "word": "clean",
    "meaning": "สะอาด / ทำความสะอาด",
    "pos": "คำคุณศัพท์ / คำกริยา (adj. / v.)",
    "note": ""
  },
  "cleaned": {
    "word": "cleaned",
    "meaning": "ทำความสะอาดแล้ว (ช่อง 2-3 ของ clean)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "cleaning": {
    "word": "cleaning",
    "meaning": "กำลังทำความสะอาด / การทำความสะอาด",
    "pos": "คำกริยา (-ing) / คำนาม",
    "note": ""
  },
  "club": {
    "word": "club",
    "meaning": "ชมรม / สโมสร / คลับ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "comic": {
    "word": "comic",
    "meaning": "ตลกขบขัน / หนังสือการ์ตูน (comic book)",
    "pos": "คำคุณศัพท์ / คำนาม",
    "note": ""
  },
  "completely": {
    "word": "completely",
    "meaning": "โดยสมบูรณ์ / อย่างสิ้นเชิง / ทั้งหมด",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "computer": {
    "word": "computer",
    "meaning": "คอมพิวเตอร์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "concert": {
    "word": "concert",
    "meaning": "คอนเสิร์ต / การแสดงดนตรี",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "creation": {
    "word": "creation",
    "meaning": "การสร้างสรรค์ / ผลงานที่สร้างขึ้น",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "creatively": {
    "word": "creatively",
    "meaning": "อย่างสร้างสรรค์",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "dangerous": {
    "word": "dangerous",
    "meaning": "อันตราย",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "danger (n.) -> dangerous (adj.)"
  },
  "dark": {
    "word": "dark",
    "meaning": "มืด / สีเข้ม / ความมืด",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": ""
  },
  "decided": {
    "word": "decided",
    "meaning": "ตัดสินใจแล้ว (ช่อง 2-3 ของ decide)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "decide to + V.1 = ตัดสินใจที่จะ..."
  },
  "decrease": {
    "word": "decrease",
    "meaning": "ลดลง / การลดลง",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ตรงข้ามกับ increase (เพิ่มขึ้น)"
  },
  "deliver": {
    "word": "deliver",
    "meaning": "ส่งของ / จัดส่ง / ส่งมอบ / บรรยาย",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ delivery"
  },
  "directed": {
    "word": "directed",
    "meaning": "กำกับ (ภาพยนตร์/ละคร) / ชี้ทาง (ช่อง 2-3 ของ direct)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "was directed by = ถูกกำกับโดย..."
  },
  "discover": {
    "word": "discover",
    "meaning": "ค้นพบ",
    "pos": "คำกริยา (v.)",
    "note": "คำนามคือ discovery"
  },
  "due": {
    "word": "due",
    "meaning": "เนื่องจาก (due to) / ครบกำหนด",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "due to + คำนาม = เนื่องจาก..."
  },
  "each": {
    "word": "each",
    "meaning": "แต่ละ (ใช้กับคำนามและกริยาเอกพจน์เสมอ!)",
    "pos": "คำนำหน้านาม / คำสรรพนาม",
    "note": "each student has... (ไม่ใช่ have)"
  },
  "earlier": {
    "word": "earlier",
    "meaning": "ก่อนหน้านี้ / เร็วกว่าเดิม / เช้ากว่า",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": ""
  },
  "early": {
    "word": "early",
    "meaning": "แต่เช้า / เร็ว / ก่อนเวลา",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": ""
  },
  "educate": {
    "word": "educate",
    "meaning": "ให้การศึกษา / อบรมสั่งสอน",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "education": {
    "word": "education",
    "meaning": "การศึกษา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "educationally": {
    "word": "educationally",
    "meaning": "ในเชิงการศึกษา",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "emailed": {
    "word": "emailed",
    "meaning": "ส่งอีเมลแล้ว (ช่อง 2-3 ของ email)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "end": {
    "word": "end",
    "meaning": "จบ / สิ้นสุด / ตอนจบ",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "at the end of = ในตอนท้ายของ"
  },
  "enjoys": {
    "word": "enjoys",
    "meaning": "เพลิดเพลิน / ชอบ (รูปกริยาเอกพจน์ — ตามด้วย V-ing!)",
    "pos": "คำกริยา (v.)",
    "note": "ห้ามตามด้วย to V.1! ต้องเป็น enjoy + V-ing"
  },
  "equipped": {
    "word": "equipped",
    "meaning": "ติดตั้ง / เพียบพร้อมไปด้วย",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "well-equipped with = เพียบพร้อมไปด้วย..."
  },
  "evenings": {
    "word": "evenings",
    "meaning": "ช่วงเวลาเย็นของทุกวัน / หลายค่ำคืน",
    "pos": "คำนาม (n.)",
    "note": "in the evening = ตอนเย็น"
  },
  "every": {
    "word": "every",
    "meaning": "ทุกๆ (ตามด้วยคำนามและกริยาเอกพจน์เสมอ!)",
    "pos": "คำนำหน้านาม (det.)",
    "note": ""
  },
  "exam": {
    "word": "exam",
    "meaning": "การสอบ / ข้อสอบ (ย่อจาก examination)",
    "pos": "คำนาม (n.)",
    "note": "take an exam = เข้าสอบ"
  },
  "excited": {
    "word": "excited",
    "meaning": "รู้สึกตื่นเต้น (ใช้กับคน)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "be excited about = รู้สึกตื่นเต้นกับ..."
  },
  "excitement": {
    "word": "excitement",
    "meaning": "ความตื่นเต้น",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "exciting": {
    "word": "exciting",
    "meaning": "น่าตื่นเต้น (ใช้กับสิ่งของ/กิจกรรม)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "exercise": {
    "word": "exercise",
    "meaning": "ออกกำลังกาย / แบบฝึกหัด",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "do exercise = ออกกำลังกาย"
  },
  "family": {
    "word": "family",
    "meaning": "ครอบครัว",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "fear": {
    "word": "fear",
    "meaning": "ความกลัว / เกรงกลัว",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "feel": {
    "word": "feel",
    "meaning": "รู้สึก",
    "pos": "คำกริยา (v.)",
    "note": "Linking Verb ตามด้วย Adj. เช่น feel happy"
  },
  "feeling": {
    "word": "feeling",
    "meaning": "ความรู้สึก / กำลังรู้สึก",
    "pos": "คำนาม / กริยา (-ing)",
    "note": ""
  },
  "feels": {
    "word": "feels",
    "meaning": "รู้สึก (รูปกริยาเอกพจน์ของ feel)",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "felt": {
    "word": "felt",
    "meaning": "รู้สึก (ช่อง 2-3 ของ feel)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "film": {
    "word": "film",
    "meaning": "ภาพยนตร์ / หนัง / ถ่ายทำ",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "filmed": {
    "word": "filmed",
    "meaning": "ถูกถ่ายทำ (ช่อง 2-3 ของ film)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "films": {
    "word": "films",
    "meaning": "ภาพยนตร์หลายเรื่อง (พหูพจน์ของ film)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "find": {
    "word": "find",
    "meaning": "หาเจอ / ค้นพบ / พบว่า",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ found"
  },
  "football": {
    "word": "football",
    "meaning": "ฟุตบอล",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "forecast": {
    "word": "forecast",
    "meaning": "พยากรณ์ / ทำนาย (เช่น weather forecast = พยากรณ์อากาศ)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "forms": {
    "word": "forms",
    "meaning": "รูปแบบต่างๆ / แบบฟอร์ม",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "forward": {
    "word": "forward",
    "meaning": "ไปข้างหน้า / ล่วงหน้า",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "look forward to + V-ing = ตั้งตารอคอย"
  },
  "fully": {
    "word": "fully",
    "meaning": "อย่างเต็มที่ / โดยสมบูรณ์",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "gave": {
    "word": "gave",
    "meaning": "ให้แล้ว / มอบให้ (ช่อง 2 ของ give)",
    "pos": "คำกริยา (v.2)",
    "note": ""
  },
  "get": {
    "word": "get",
    "meaning": "ได้รับ / กลายเป็น / มาถึง / ทำให้ได้",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "gift": {
    "word": "gift",
    "meaning": "ของขวัญ / พรสวรรค์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "gives": {
    "word": "gives",
    "meaning": "ให้ / มอบให้ (รูปกริยาเอกพจน์ของ give)",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "go": {
    "word": "go",
    "meaning": "ไป",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: went, ช่อง 3: gone"
  },
  "going": {
    "word": "going",
    "meaning": "กำลังจะ... / กำลังไป",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "good": {
    "word": "good",
    "meaning": "ดี / เก่ง",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "ขั้นกว่า better, ขั้นสูงสุด best"
  },
  "graduation": {
    "word": "graduation",
    "meaning": "การสำเร็จการศึกษา / พิธีรับปริญญา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "group": {
    "word": "group",
    "meaning": "กลุ่ม / จัดกลุ่ม",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "had": {
    "word": "had",
    "meaning": "มีแล้ว / ได้ทำแล้ว (ช่อง 2-3 ของ have)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "had to = จำเป็นต้อง (ในอดีต)"
  },
  "happiness": {
    "word": "happiness",
    "meaning": "ความสุข",
    "pos": "คำนาม (n.)",
    "note": "happy (adj.) -> happiness (n.)"
  },
  "has": {
    "word": "has",
    "meaning": "มี / รับประทาน (รูปเอกพจน์ของ have)",
    "pos": "คำกริยา (v.)",
    "note": "has to = จำเป็นต้อง (He/She/It)"
  },
  "hate": {
    "word": "hate",
    "meaning": "เกลียด / ไม่ชอบอย่างมาก",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "having": {
    "word": "having",
    "meaning": "กำลังมี / กำลังรับประทาน",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "health": {
    "word": "health",
    "meaning": "สุขภาพ",
    "pos": "คำนาม (n.)",
    "note": "healthy (adj.) = สุขภาพดี"
  },
  "heard": {
    "word": "heard",
    "meaning": "ได้ยินแล้ว (ช่อง 2-3 ของ hear)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "heavier": {
    "word": "heavier",
    "meaning": "หนักกว่า (ขั้นกว่าของ heavy)",
    "pos": "คำคุณศัพท์ (Comparative adj.)",
    "note": ""
  },
  "heaviest": {
    "word": "heaviest",
    "meaning": "หนักที่สุด (ขั้นสูงสุดของ heavy)",
    "pos": "คำคุณศัพท์ (Superlative adj.)",
    "note": ""
  },
  "heavily": {
    "word": "heavily",
    "meaning": "อย่างหนัก (เช่น rain heavily = ฝนตกหนัก)",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "สังเกต: ขยาย verb 'ฝนตก' ต้องใช้ heavily! (O-NET ออกบ่อย)"
  },
  "history": {
    "word": "history",
    "meaning": "ประวัติศาสตร์ / ประวัติ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "hour": {
    "word": "hour",
    "meaning": "ชั่วโมง (อ่านว่า เอา-เออะ ออกเสียง อ นำหน้า ใช้ an hour!)",
    "pos": "คำนาม (n.)",
    "note": "ข้อสอบชอบออก: an hour (ไม่ใช่ a hour)"
  },
  "hours": {
    "word": "hours",
    "meaning": "หลายชั่วโมง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "hundreds": {
    "word": "hundreds",
    "meaning": "หลายร้อย (hundreds of + นามพหูพจน์ = นับร้อยๆ)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "hunt": {
    "word": "hunt",
    "meaning": "ตามล่า / ล่าสัตว์ / การล่า",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "important": {
    "word": "important",
    "meaning": "สำคัญ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "importance (n.) = ความสำคัญ"
  },
  "interested": {
    "word": "interested",
    "meaning": "รู้สึกสนใจ (ใช้กับคน: be interested in)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "interesting": {
    "word": "interesting",
    "meaning": "น่าสนใจ (ใช้กับสิ่งของ/เรื่องราว)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "jumps": {
    "word": "jumps",
    "meaning": "กระโดด (รูปเอกพจน์ของ jump)",
    "pos": "คำกริยา (v.)",
    "note": ""
  },
  "laboratory": {
    "word": "laboratory",
    "meaning": "ห้องปฏิบัติการทางวิทยาศาสตร์ (แล็บ)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "language": {
    "word": "language",
    "meaning": "ภาษา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "last": {
    "word": "last",
    "meaning": "สุดท้าย / ที่แล้ว (last week) / กินเวลานาน",
    "pos": "คำคุณศัพท์ / คำกริยา",
    "note": "ใช้กับ Past Simple เมื่อแปลว่า 'ที่แล้ว'"
  },
  "late": {
    "word": "late",
    "meaning": "สาย / ล่าช้า / ดึก",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "better late than never = มาสายยังดีกว่าไม่มาเลย"
  },
  "learned": {
    "word": "learned",
    "meaning": "เรียนรู้แล้ว (ช่อง 2-3 ของ learn)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "least": {
    "word": "least",
    "meaning": "น้อยที่สุด (ขั้นสูงสุดของ little)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "at least = อย่างน้อยที่สุด"
  },
  "less": {
    "word": "less",
    "meaning": "น้อยกว่า (ขั้นกว่าของ little — ใช้กับนามนับไม่ได้/คำคุณศัพท์)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "less + Adj. + than = ...น้อยกว่า..."
  },
  "letter": {
    "word": "letter",
    "meaning": "จดหมาย / ตัวอักษร",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "library": {
    "word": "library",
    "meaning": "ห้องสมุด",
    "pos": "คำนาม (n.)",
    "note": "librarian = บรรณารักษ์"
  },
  "live": {
    "word": "live",
    "meaning": "อาศัยอยู่ / มีชีวิตอยู่ / ถ่ายทอดสด",
    "pos": "คำกริยา / คำคุณศัพท์ (v. / adj.)",
    "note": ""
  },
  "long": {
    "word": "long",
    "meaning": "ยาว / นาน (how long = นานแค่ไหน)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": ""
  },
  "look": {
    "word": "look",
    "meaning": "มองดู / ดูเหมือนว่า (Linking Verb)",
    "pos": "คำกริยา (v.)",
    "note": "look for = มองหา, look after = ดูแล, look forward to = ตั้งตารอ"
  },
  "looking": {
    "word": "looking",
    "meaning": "กำลังมอง / กำลังหา",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "lot": {
    "word": "lot",
    "meaning": "จำนวนมาก (a lot of = lots of + นามนับได้/ไม่ได้)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "many": {
    "word": "many",
    "meaning": "มากมาย (ใช้นำหน้าคำนามนับได้พหูพจน์เท่านั้น!)",
    "pos": "คำนำหน้านาม (det.)",
    "note": "many people / many books"
  },
  "much": {
    "word": "much",
    "meaning": "มากมาย (ใช้นำหน้าคำนามนับไม่ได้ หรือขยายขั้นกว่า!)",
    "pos": "คำนำหน้านาม / คำวิเศษณ์",
    "note": "much money / much better (ดีกว่ามาก)"
  },
  "match": {
    "word": "match",
    "meaning": "การแข่งขัน / คู่ที่เข้ากัน / ไม้ขีดไฟ / จับคู่",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "mathematics": {
    "word": "mathematics",
    "meaning": "วิชาคณิตศาสตร์ (ลงท้าย s แต่เป็นนามนับไม่ได้ ใช้กริยาเอกพจน์!)",
    "pos": "คำนาม (n.)",
    "note": "Mathematics is difficult."
  },
  "minute": {
    "word": "minute",
    "meaning": "นาที / เล็กน้อยมาก",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "models": {
    "word": "models",
    "meaning": "แบบจำลอง / รุ่น / นางแบบ-นายแบบ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "more": {
    "word": "more",
    "meaning": "มากกว่า / เพิ่มมากขึ้น (ขั้นกว่าของ much / many)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "more + คำคุณศัพท์ยาว + than"
  },
  "most": {
    "word": "most",
    "meaning": "มากที่สุด / ส่วนใหญ่ (most people)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "the most + คำคุณศัพท์ยาว = ...ที่สุด"
  },
  "movie": {
    "word": "movie",
    "meaning": "ภาพยนตร์ / หนัง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "movies": {
    "word": "movies",
    "meaning": "ภาพยนตร์หลายเรื่อง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "music": {
    "word": "music",
    "meaning": "ดนตรี / เพลง (คำนามนับไม่ได้ ห้ามเติม s!)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "mysterious": {
    "word": "mysterious",
    "meaning": "ลึกลับ / น่าพิศวง",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "mystery (n.) -> mysterious (adj.)"
  },
  "new": {
    "word": "new",
    "meaning": "ใหม่",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "newly": {
    "word": "newly",
    "meaning": "อย่างใหม่ๆ / เพิ่งจะ",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": "newly released = เพิ่งปล่อยใหม่"
  },
  "next": {
    "word": "next",
    "meaning": "ถัดไป / ต่อไป / ข้างๆ (next to)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "next week = สัปดาห์หน้า (Future Tense)"
  },
  "nominated": {
    "word": "nominated",
    "meaning": "ถูกเสนอชื่อเข้าชิงรางวัล",
    "pos": "คำกริยา / คำคุณศัพท์",
    "note": "was nominated for = ถูกเสนอชื่อเข้าชิง..."
  },
  "novels": {
    "word": "novels",
    "meaning": "นวนิยายหลายเรื่อง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "now": {
    "word": "now",
    "meaning": "ตอนนี้ / เดี๋ยวนี้ / ปัจจุบัน",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "official": {
    "word": "official",
    "meaning": "เป็นทางการ / เจ้าหน้าที่",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": ""
  },
  "old": {
    "word": "old",
    "meaning": "เก่า / แก่ / อายุ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "how old = อายุเท่าไหร่"
  },
  "one": {
    "word": "one",
    "meaning": "หนึ่ง / อันหนึ่ง / คนหนึ่ง (สรรพนามแทนคำนามที่พูดไปแล้ว)",
    "pos": "จำนวน / คำสรรพนาม",
    "note": ""
  },
  "open": {
    "word": "open",
    "meaning": "เปิด / ที่เปิดอยู่ / เปิดกว้าง",
    "pos": "คำกริยา / คำคุณศัพท์ (v. / adj.)",
    "note": ""
  },
  "opened": {
    "word": "opened",
    "meaning": "เปิดแล้ว (ช่อง 2-3 ของ open)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "opinion": {
    "word": "opinion",
    "meaning": "ความคิดเห็น",
    "pos": "คำนาม (n.)",
    "note": "in my opinion = ในความคิดเห็นของฉัน"
  },
  "organization": {
    "word": "organization",
    "meaning": "องค์กร / การจัดระเบียบ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "organized": {
    "word": "organized",
    "meaning": "จัดขึ้น / จัดระเบียบ (ช่อง 2-3 ของ organize)",
    "pos": "คำกริยา / คำคุณศัพท์",
    "note": "was organized by = ถูกจัดขึ้นโดย..."
  },
  "outdoor": {
    "word": "outdoor",
    "meaning": "กลางแจ้ง / นอกบ้าน",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "outdoor activities = กิจกรรมกลางแจ้ง"
  },
  "panel": {
    "word": "panel",
    "meaning": "คณะกรรมการ / แผงควบคุม / ภาพช่องการ์ตูน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "parents": {
    "word": "parents",
    "meaning": "พ่อแม่ / ผู้ปกครอง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "patience": {
    "word": "patience",
    "meaning": "ความอดทน",
    "pos": "คำนาม (n.)",
    "note": "patient (adj.) = อดทน"
  },
  "pay": {
    "word": "pay",
    "meaning": "จ่าย / ชำระ / ให้ความสำคัญ (pay attention)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ paid"
  },
  "people": {
    "word": "people",
    "meaning": "ผู้คน / ประชาชน (เป็นพหูพจน์เสมอ ใช้ are/were!)",
    "pos": "คำนามพหูพจน์ (n. plural)",
    "note": "ห้ามเติม s เป็น peoples (ยกเว้นหมายถึงชนชาติ)"
  },
  "perfect": {
    "word": "perfect",
    "meaning": "สมบูรณ์แบบ / ยอดเยี่ยมไร้ที่ติ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "phone": {
    "word": "phone",
    "meaning": "โทรศัพท์ / โทรหา",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "planned": {
    "word": "planned",
    "meaning": "วางแผนไว้แล้ว (ช่อง 2-3 ของ plan)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "pleasantly": {
    "word": "pleasantly",
    "meaning": "อย่างน่าพอใจ / อย่างน่ายินดี",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "plot": {
    "word": "plot",
    "meaning": "โครงเรื่อง (หนัง/นิยาย) / แผนการ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "practice": {
    "word": "practice",
    "meaning": "ฝึกฝน / การฝึกซ้อม",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "practice + V-ing = ฝึกทำ..."
  },
  "practicing": {
    "word": "practicing",
    "meaning": "กำลังฝึกฝน / การฝึกซ้อม",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "prefers": {
    "word": "prefers",
    "meaning": "ชอบ...มากกว่า (รูปกริยาเอกพจน์ของ prefer)",
    "pos": "คำกริยา (v.)",
    "note": "prefer A to B = ชอบ A มากกว่า B"
  },
  "prepared": {
    "word": "prepared",
    "meaning": "เตรียมพร้อมแล้ว / จัดเตรียมแล้ว",
    "pos": "คำกริยา / คำคุณศัพท์",
    "note": ""
  },
  "preparing": {
    "word": "preparing",
    "meaning": "กำลังเตรียมตัว / กำลังจัดเตรียม",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "pronunciation": {
    "word": "pronunciation",
    "meaning": "การออกเสียง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "quiet": {
    "word": "quiet",
    "meaning": "เงียบ / สงบ (คำคุณศัพท์)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "ระวังสับสนกับ quite (ค่อนข้าง) — ต่างกันที่ตัว e กับ t"
  },
  "quite": {
    "word": "quite",
    "meaning": "ค่อนข้าง / ทีเดียว",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "quiz": {
    "word": "quiz",
    "meaning": "แบบทดสอบสั้นๆ / เกมตอบคำถาม",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "rain": {
    "word": "rain",
    "meaning": "ฝน / ฝนตก",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": ""
  },
  "rained": {
    "word": "rained",
    "meaning": "ฝนตกแล้ว (ช่อง 2-3 ของ rain)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "raining": {
    "word": "raining",
    "meaning": "ฝนกำลังตก",
    "pos": "คำกริยา (-ing)",
    "note": "It is raining heavily."
  },
  "ran": {
    "word": "ran",
    "meaning": "วิ่ง (ช่อง 2 ของ run)",
    "pos": "คำกริยา (v.2)",
    "note": ""
  },
  "reading": {
    "word": "reading",
    "meaning": "การอ่าน / กำลังอ่าน",
    "pos": "คำนาม / กริยา (-ing)",
    "note": ""
  },
  "ready": {
    "word": "ready",
    "meaning": "พร้อม / เตรียมพร้อม",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "be ready for / get ready = เตรียมพร้อม"
  },
  "real": {
    "word": "real",
    "meaning": "จริง / แท้ / ของจริง",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "really": {
    "word": "really",
    "meaning": "จริงๆ / อย่างมาก",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "received": {
    "word": "received",
    "meaning": "ได้รับแล้ว (ช่อง 2-3 ของ receive)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "registration": {
    "word": "registration",
    "meaning": "การลงทะเบียน / การสมัคร",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "result": {
    "word": "result",
    "meaning": "ผลลัพธ์ / เกิดผล (result in / result from)",
    "pos": "คำนาม / คำกริยา (n. / v.)",
    "note": "as a result = ด้วยเหตุนี้ / ผลที่ตามมา"
  },
  "returned": {
    "word": "returned",
    "meaning": "กลับมาแล้ว / ส่งคืนแล้ว (ช่อง 2-3 ของ return)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "riding": {
    "word": "riding",
    "meaning": "กำลังขี่ / การขี่ (จักรยาน/ม้า)",
    "pos": "คำกริยา (-ing) / คำนาม",
    "note": ""
  },
  "run": {
    "word": "run",
    "meaning": "วิ่ง / บริหารจัดการ / หมด (run out of)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: ran, ช่อง 3: run"
  },
  "runs": {
    "word": "runs",
    "meaning": "วิ่ง / ฉากวิ่ง / บริหารงาน (รูปเอกพจน์ของ run)",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "safe": {
    "word": "safe",
    "meaning": "ปลอดภัย / ตู้เซฟ",
    "pos": "คำคุณศัพท์ / คำนาม (adj. / n.)",
    "note": "safety (n.) = ความปลอดภัย"
  },
  "safer": {
    "word": "safer",
    "meaning": "ปลอดภัยกว่า (ขั้นกว่าของ safe)",
    "pos": "คำคุณศัพท์ (Comparative adj.)",
    "note": ""
  },
  "safest": {
    "word": "safest",
    "meaning": "ปลอดภัยที่สุด (ขั้นสูงสุดของ safe)",
    "pos": "คำคุณศัพท์ (Superlative adj.)",
    "note": ""
  },
  "safety": {
    "word": "safety",
    "meaning": "ความปลอดภัย",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "say": {
    "word": "say",
    "meaning": "พูด / กล่าว / บอก",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ said"
  },
  "school": {
    "word": "school",
    "meaning": "โรงเรียน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "science": {
    "word": "science",
    "meaning": "วิทยาศาสตร์",
    "pos": "คำนาม (n.)",
    "note": "scientific (adj.) = ทางวิทยาศาสตร์"
  },
  "see": {
    "word": "see",
    "meaning": "เห็น / พบ / เข้าใจ (I see = เข้าใจแล้ว)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: saw, ช่อง 3: seen"
  },
  "seem": {
    "word": "seem",
    "meaning": "ดูเหมือนว่า (Linking Verb ตามด้วย Adj.)",
    "pos": "คำกริยา (v.)",
    "note": "It seems interesting."
  },
  "seen": {
    "word": "seen",
    "meaning": "เห็นแล้ว (ช่อง 3 ของ see)",
    "pos": "คำกริยา (v.3)",
    "note": ""
  },
  "send": {
    "word": "send",
    "meaning": "ส่ง (จดหมาย/ข้อความ)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ sent"
  },
  "sent": {
    "word": "sent",
    "meaning": "ส่งแล้ว / ถูกส่ง (ช่อง 2-3 ของ send)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "several": {
    "word": "several",
    "meaning": "หลาย... / สองสาม... (ตามด้วยคำนามพหูพจน์)",
    "pos": "คำนำหน้านาม (det.)",
    "note": "several years ago = หลายปีมาแล้ว"
  },
  "shipping": {
    "word": "shipping",
    "meaning": "การจัดส่งสินค้า / การขนส่งทางเรือ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "shot": {
    "word": "shot",
    "meaning": "ถูกยิง / ถูกถ่ายทำ / ช็อตภาพ / ฉีดยา",
    "pos": "คำกริยา / คำนาม",
    "note": "ช่อง 2-3 ของ shoot"
  },
  "sick": {
    "word": "sick",
    "meaning": "ป่วย / ไม่สบาย",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "feel sick = รู้สึกไม่สบาย / คลื่นไส้"
  },
  "simply": {
    "word": "simply",
    "meaning": "อย่างง่ายๆ / เพียงแค่ / อย่างแท้จริง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "skills": {
    "word": "skills",
    "meaning": "ทักษะต่างๆ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "sleep": {
    "word": "sleep",
    "meaning": "นอนหลับ / การนอน",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ช่อง 2-3 คือ slept"
  },
  "soda": {
    "word": "soda",
    "meaning": "น้ำอัดลม / โซดา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "some": {
    "word": "some",
    "meaning": "บางส่วน / บ้าง (ใช้ในประโยคบอกเล่า)",
    "pos": "คำนำหน้านาม (det.)",
    "note": ""
  },
  "someone": {
    "word": "someone",
    "meaning": "ใครบางคน (ใช้กริยาเอกพจน์เสมอ)",
    "pos": "คำสรรพนาม (pron.)",
    "note": ""
  },
  "southeast": {
    "word": "southeast",
    "meaning": "ตะวันออกเฉียงใต้",
    "pos": "คำนาม / คำคุณศัพท์",
    "note": "Southeast Asia = เอเชียตะวันออกเฉียงใต้"
  },
  "space": {
    "word": "space",
    "meaning": "อวกาศ / พื้นที่ว่าง / ช่องว่าง",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "speaking": {
    "word": "speaking",
    "meaning": "กำลังพูด / ทักษะการพูด",
    "pos": "คำกริยา (-ing) / คำนาม",
    "note": ""
  },
  "spite": {
    "word": "spite",
    "meaning": "in spite of = ทั้งๆ ที่ / แม้ว่า",
    "pos": "คำนาม / วลี",
    "note": ""
  },
  "sports": {
    "word": "sports",
    "meaning": "กีฬา",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "staff": {
    "word": "staff",
    "meaning": "พนักงาน / บุคลากร / คณะทำงาน (เป็นนามรวมหมู่)",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "starting": {
    "word": "starting",
    "meaning": "กำลังเริ่มต้น / จุดเริ่มต้น",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "stay": {
    "word": "stay",
    "meaning": "พักอาศัย / อยู่ต่อ / รักษาสภาพ",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "stay at home = อยู่บ้าน"
  },
  "stayed": {
    "word": "stayed",
    "meaning": "พักอยู่แล้ว / อยู่ต่อ (ช่อง 2-3 ของ stay)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "story": {
    "word": "story",
    "meaning": "เรื่องราว / นิทาน / ชั้นของตึก",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "strongest": {
    "word": "strongest",
    "meaning": "แข็งแรงที่สุด / แรงที่สุด",
    "pos": "คำคุณศัพท์ (Superlative adj.)",
    "note": ""
  },
  "students": {
    "word": "students",
    "meaning": "นักเรียนหลายคน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "studies": {
    "word": "studies",
    "meaning": "เรียน / ศึกษา (รูปกริยาเอกพจน์) / งานวิจัย",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": ""
  },
  "studying": {
    "word": "studying",
    "meaning": "กำลังเรียน / กำลังศึกษา",
    "pos": "คำกริยา (-ing)",
    "note": ""
  },
  "superhero": {
    "word": "superhero",
    "meaning": "ซูเปอร์ฮีโร่ / ยอดมนุษย์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "surely": {
    "word": "surely",
    "meaning": "อย่างแน่นอน / ย่อมต้อง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "surprised": {
    "word": "surprised",
    "meaning": "รู้สึกประหลาดใจ (ใช้กับคน)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "be surprised at / by = รู้สึกประหลาดใจกับ..."
  },
  "surprising": {
    "word": "surprising",
    "meaning": "น่าประหลาดใจ (ใช้กับเรื่องราว/สิ่งของ)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "tall": {
    "word": "tall",
    "meaning": "สูง (ใช้กับคน/ต้นไม้/ตึก)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "taller": {
    "word": "taller",
    "meaning": "สูงกว่า (ขั้นกว่าของ tall)",
    "pos": "คำคุณศัพท์ (Comparative adj.)",
    "note": ""
  },
  "tallest": {
    "word": "tallest",
    "meaning": "สูงที่สุด (ขั้นสูงสุดของ tall)",
    "pos": "คำคุณศัพท์ (Superlative adj.)",
    "note": ""
  },
  "teachers": {
    "word": "teachers",
    "meaning": "คุณครูหลายคน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "teenagers": {
    "word": "teenagers",
    "meaning": "วัยรุ่น",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "tells": {
    "word": "tells",
    "meaning": "บอก / เล่าเรื่อง (รูปกริยาเอกพจน์ของ tell)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ told"
  },
  "temple": {
    "word": "temple",
    "meaning": "วัด / วิหาร / ขมับ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "than": {
    "word": "than",
    "meaning": "กว่า... (ใช้ในการเปรียบเทียบขั้นกว่า)",
    "pos": "คำเชื่อมเปรียบเทียบ (conj.)",
    "note": "taller than, more expensive than"
  },
  "things": {
    "word": "things",
    "meaning": "สิ่งของต่างๆ / เรื่องราวต่างๆ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "thriller": {
    "word": "thriller",
    "meaning": "ภาพยนตร์หรือนิยายแนวระทึกขวัญ",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "thrilling": {
    "word": "thrilling",
    "meaning": "น่าตื่นเต้นเร้าใจ / ระทึกขวัญ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "tomorrow": {
    "word": "tomorrow",
    "meaning": "วันพรุ่งนี้ (มักใช้กับ Future Tense)",
    "pos": "คำนาม / คำวิเศษณ์ (n. / adv.)",
    "note": ""
  },
  "tone": {
    "word": "tone",
    "meaning": "น้ำเสียง / โทนอารมณ์ของบทความ",
    "pos": "คำนาม (n.)",
    "note": "tone of the passage = น้ำเสียงของผู้เขียน"
  },
  "tourists": {
    "word": "tourists",
    "meaning": "นักท่องเที่ยว",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "traveling": {
    "word": "traveling",
    "meaning": "กำลังเดินทาง / การท่องเที่ยว",
    "pos": "คำกริยา (-ing) / คำนาม",
    "note": ""
  },
  "true": {
    "word": "true",
    "meaning": "จริง / ถูกต้อง",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": "come true = เป็นจริงขึ้นมา"
  },
  "twin": {
    "word": "twin",
    "meaning": "ฝาแฝด / คู่แฝด",
    "pos": "คำนาม / คำคุณศัพท์ (n. / adj.)",
    "note": ""
  },
  "understand": {
    "word": "understand",
    "meaning": "เข้าใจ",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2-3 คือ understood"
  },
  "very": {
    "word": "very",
    "meaning": "มาก / อย่างยิ่ง",
    "pos": "คำกริยาวิเศษณ์ (adv.)",
    "note": ""
  },
  "visit": {
    "word": "visit",
    "meaning": "เยี่ยมชม / ไปเที่ยว / ไปเยี่ยม",
    "pos": "คำกริยา / คำนาม (v. / n.)",
    "note": "ไม่ต้องใส่ to หลัง visit เช่น visit Chiang Mai"
  },
  "visited": {
    "word": "visited",
    "meaning": "ไปเยี่ยมแล้ว / ไปเที่ยวชมแล้ว (ช่อง 2-3 ของ visit)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "walked": {
    "word": "walked",
    "meaning": "เดินแล้ว (ช่อง 2-3 ของ walk)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "warned": {
    "word": "warned",
    "meaning": "เตือนแล้ว / ตักเตือน (ช่อง 2-3 ของ warn)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": ""
  },
  "wear": {
    "word": "wear",
    "meaning": "สวมใส่ (เสื้อผ้า/แว่นตา/รองเท้า)",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: wore, ช่อง 3: worn"
  },
  "weather": {
    "word": "weather",
    "meaning": "สภาพอากาศ / ดินฟ้าอากาศ",
    "pos": "คำนาม (n.)",
    "note": "ระวังสับสนกับ whether (หรือไม่)"
  },
  "week": {
    "word": "week",
    "meaning": "สัปดาห์",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "well": {
    "word": "well",
    "meaning": "ดี / อย่างดี (เป็นคำกริยาวิเศษณ์) / บ่อน้ำ",
    "pos": "คำกริยาวิเศษณ์ / คำนาม",
    "note": "play well (adv.) ขยายกริยา; well = สบายดี (adj.)"
  },
  "went": {
    "word": "went",
    "meaning": "ไปแล้ว (ช่อง 2 ของ go)",
    "pos": "คำกริยา (v.2)",
    "note": ""
  },
  "windows": {
    "word": "windows",
    "meaning": "หน้าต่างหลายบาน",
    "pos": "คำนาม (n.)",
    "note": ""
  },
  "won": {
    "word": "won",
    "meaning": "ชนะแล้ว / ได้รับรางวัล (ช่อง 2-3 ของ win)",
    "pos": "คำกริยา (v.2/v.3)",
    "note": "won an Oscar"
  },
  "wonderful": {
    "word": "wonderful",
    "meaning": "ยอดเยี่ยม / มหัศจรรย์ / ดีเลิศ",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "world": {
    "word": "world",
    "meaning": "โลก",
    "pos": "คำนาม (n.)",
    "note": "around the world = รอบโลก"
  },
  "worried": {
    "word": "worried",
    "meaning": "รู้สึกกังวลใจ (be worried about)",
    "pos": "คำคุณศัพท์ (adj.)",
    "note": ""
  },
  "worse": {
    "word": "worse",
    "meaning": "แย่กว่า (ขั้นกว่าของ bad / badly)",
    "pos": "คำคุณศัพท์ / คำกริยาวิเศษณ์",
    "note": "bad -> worse -> worst"
  },
  "write": {
    "word": "write",
    "meaning": "เขียน",
    "pos": "คำกริยา (v.)",
    "note": "ช่อง 2: wrote, ช่อง 3: written"
  },
  "written": {
    "word": "written",
    "meaning": "ถูกเขียน / เขียนแล้ว (ช่อง 3 ของ write)",
    "pos": "คำกริยา (v.3)",
    "note": "was written by = ถูกเขียนขึ้นโดย..."
  },
  "wrote": {
    "word": "wrote",
    "meaning": "เขียนแล้ว (ช่อง 2 ของ write)",
    "pos": "คำกริยา (v.2)",
    "note": ""
  },
  "yesterday": {
    "word": "yesterday",
    "meaning": "เมื่อวานนี้ (คำบอกเวลา Past Simple V.2)",
    "pos": "คำนาม / คำวิเศษณ์",
    "note": ""
  }
};



export const KNOWN_PHRASES: string[] = [
  "better late than never",
  "looking forward to",
  "well equipped with",
  "paid attention to",
  "on the other hand",
  "pay attention to",
  "look forward to",
  "more likely to",
  "make ends meet",
  "interested in",
  "worried about",
  "would rather",
  "leave a scar",
  "be going to",
  "am going to",
  "in spite of",
  "in order to",
  "had better",
  "be used to",
  "be able to",
  "all-in-one",
  "stands out",
  "in general",
  "run out of",
  "ran out of",
  "figure out",
  "take place",
  "because of",
  "as soon as",
  "as well as",
  "come from",
  "came from",
  "stand out",
  "turn down",
  "ought to",
  "at least",
  "have to",
  "used to",
  "so that",
  "give up",
  "rely on",
  "has to",
  "had to",
  "should",
  "could",
  "might",
  "would",
  "must",
  "will",
  "can",
  "may"
];

// Runtime client-side cache to avoid repeat fetches
const runtimeCache = new Map<string, WordDefinition>();

export function lookupWordLocally(rawWord: string): WordDefinition | null {
  if (!rawWord) return null;
  const clean = rawWord.toLowerCase().replace(/[^a-zA-Z\s-]/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) return null;

  if (runtimeCache.has(clean)) {
    return runtimeCache.get(clean)!;
  }

  if (LOCAL_DICTIONARY[clean]) {
    const def = { ...LOCAL_DICTIONARY[clean], source: 'local' as const };
    runtimeCache.set(clean, def);
    return def;
  }

  // Try singularizing simple plurals (e.g., increases -> increase, scenes -> scene)
  if (clean.endsWith('s') && clean.length > 3) {
    const singular = clean.slice(0, -1);
    if (LOCAL_DICTIONARY[singular]) {
      const def = { ...LOCAL_DICTIONARY[singular], word: clean, source: 'local' as const };
      runtimeCache.set(clean, def);
      return def;
    }
  }

  // Try past tense -ed (e.g., increased -> increase)
  if (clean.endsWith('ed') && clean.length > 4) {
    const base = clean.slice(0, -2);
    if (LOCAL_DICTIONARY[base]) {
      const def = { ...LOCAL_DICTIONARY[base], word: clean, source: 'local' as const };
      runtimeCache.set(clean, def);
      return def;
    }
    const baseE = clean.slice(0, -1); // e.g. increased -> increase
    if (LOCAL_DICTIONARY[baseE]) {
      const def = { ...LOCAL_DICTIONARY[baseE], word: clean, source: 'local' as const };
      runtimeCache.set(clean, def);
      return def;
    }
  }

  // Try -ing (e.g., running -> run, spending -> spend)
  if (clean.endsWith('ing') && clean.length > 5) {
    const base = clean.slice(0, -3);
    if (LOCAL_DICTIONARY[base]) {
      const def = { ...LOCAL_DICTIONARY[base], word: clean, source: 'local' as const };
      runtimeCache.set(clean, def);
      return def;
    }
  }

  return null;
}

export async function translateWordOnline(rawWord: string): Promise<WordDefinition> {
  const clean = rawWord.toLowerCase().replace(/[^a-zA-Z\s-]/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) {
    return { word: rawWord, meaning: 'ไม่สามารถแปลได้', source: 'online' };
  }

  // Check local cache first (< 1ms)
  const local = lookupWordLocally(clean);
  if (local) return local;

  // Query translation API
  try {
    const res = await fetch(`/api/translate?word=${encodeURIComponent(clean)}`);
    if (res.ok) {
      const data = await res.json();
      const def: WordDefinition = {
        word: clean,
        meaning: data.meaning || 'ไม่พบคำแปล',
        pos: data.pos,
        source: 'online',
      };
      runtimeCache.set(clean, def);
      return def;
    }
  } catch (err) {
    console.error('Translation fetch error:', err);
  }

  return {
    word: clean,
    meaning: 'ไม่พบคำแปล',
    source: 'online',
  };
}
