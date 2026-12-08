import type { WritingStudioTask } from './types.ts';

export const WRITING_TASKS: WritingStudioTask[] = [
  // ================= PRE-A1 =================
  {
    id: 'write-pre-a1-1',
    cefrBand: 'Pre-A1',
    thaiStandards: ['ต 1.3', 'ต 2.1'],
    title: 'My Student ID & Simple Sentences',
    subtitle: 'เขียนแนะนำตัวเอง 4 ประโยคพื้นฐาน (ตัวพิมพ์ใหญ่ + จุดท้ายประโยค + Verb to be)',
    genre: 'Personal Profile',
    minWords: 20,
    recommendedMaxWords: 45,
    promptEn: 'Write 4 simple sentences about your name, age, school, and favorite hobby.',
    promptTh: 'เขียนประโยคสั้นๆ 4 ประโยคแนะนำ ชื่อ อายุ โรงเรียน และงานอดิเรกที่ชอบ พร้อมเช็กตัวพิมพ์ใหญ่และจุด full stop (.)',
    l1WritingFocusTh: 'ห้ามลืม Verb to be (am/is/are) หน้าคำนามและคำคุณศัพท์ เช่น "I am happy." ไม่ใช่ "I happy." และลงท้ายทุกประโยคด้วยจุด (.)',
    scaffoldSections: [
      { heading: '1. Name', guideTh: 'บอกชื่อของตัวเอง', starterEn: 'My name is ' },
      { heading: '2. Age & Class', guideTh: 'บอกอายุและระดับชั้น', starterEn: 'I am thirteen years old and I am a student. ' },
      { heading: '3. Hobby', guideTh: 'บอกสิ่งที่ชอบทำ', starterEn: 'I like playing football and reading books. ' },
      { heading: '4. Feeling', guideTh: 'บอกความรู้สึกที่มีต่อการเรียน', starterEn: 'I am very happy at school.' },
    ],
    expectedConnectors: ['and'],
    checkHedging: false,
    modelSampleEn:
      'My name is Namo. I am thirteen years old and I am a student in Bangkok. I like drawing and listening to music. I am very happy to learn English.',
    modelSampleTh:
      'ฉันชื่อนะโม ฉันอายุสิบสามปีและเป็นนักเรียนในกรุงเทพฯ ฉันชอบวาดรูปและฟังเพลง ฉันมีความสุขมากที่ได้เรียนภาษาอังกฤษ',
  },
  {
    id: 'write-pre-a1-2',
    cefrBand: 'Pre-A1',
    thaiStandards: ['ต 1.3', 'ต 4.1'],
    title: 'My Favorite Food & Daily Routine',
    subtitle: 'เขียนบรรยายอาหารที่ชอบและกิจวัตรสั้นๆ ด้วย Present Simple',
    genre: 'Short Description',
    minWords: 22,
    recommendedMaxWords: 50,
    promptEn: 'Write 3–4 sentences about what you eat for breakfast and what you do after school.',
    promptTh: 'เขียนบรรยายอาหารเช้าและกิจกรรมหลังเลิกเรียน 3–4 ประโยค โดยเชื่อมประโยคด้วย and / but',
    l1WritingFocusTh: 'ใช้ประธาน + กริยาให้ครบทุกประโยค (I eat..., It is...) และหลีกเลี่ยงการเขียนติดกันยาวโดยไม่ใส่จุดจบประโยค',
    scaffoldSections: [
      { heading: '1. Morning', guideTh: 'บอกเวลากินข้าวเช้า', starterEn: 'Every morning, I eat rice and eggs. ' },
      { heading: '2. Taste', guideTh: 'บรรยายรสชาติ (อย่าลืม is)', starterEn: 'It is very delicious. ' },
      { heading: '3. After School', guideTh: 'บอกกิจกรรมหลังเลิกเรียน', starterEn: 'After school, I do my homework and play games.' },
    ],
    expectedConnectors: ['and'],
    checkHedging: false,
    modelSampleEn:
      'Every morning, I eat fried rice and drink milk. It is very delicious. After school, I do my homework and walk my dog in the park.',
    modelSampleTh:
      'ทุกเช้าฉันกินข้าวผัดและดื่มนม มันอร่อยมาก หลังเลิกเรียนฉันทำการบ้านและพาสุนัขไปเดินเล่นในสวน',
  },

  // ================= A1 =================
  {
    id: 'write-a1-1',
    cefrBand: 'A1',
    thaiStandards: ['ต 1.2', 'ต 1.3'],
    title: 'Holiday Postcard to a Friend',
    subtitle: 'เขียนโปสการ์ดเล่าทริปสั้นๆ ถึงเพื่อน (เชื่อมประโยคด้วย and, but, because)',
    genre: 'Postcard',
    minWords: 35,
    recommendedMaxWords: 70,
    promptEn: 'Write a short postcard to your friend about a place you visited, the weather, and one fun activity.',
    promptTh: 'เขียนโปสการ์ดถึงเพื่อน เล่าสถานที่ที่ไป สภาพอากาศ และกิจกรรมที่ทำ โดยใช้ and / but / because',
    l1WritingFocusTh: 'ระวังอย่าใช้ "because ... so" ซ้อนกันในประโยคเดียว และเช็กคำกริยาช่อง 2 สำหรับเหตุการณ์ที่ทำไปแล้ว',
    scaffoldSections: [
      { heading: '1. Greeting', guideTh: 'คำทักทายเพื่อน', starterEn: 'Dear Maya, ' },
      { heading: '2. Place & Weather', guideTh: 'อยู่ที่ไหน อากาศเป็นอย่างไร', starterEn: 'I am in Phuket with my family. The weather is hot, but it is sunny. ' },
      { heading: '3. Activity & Reason', guideTh: 'ทำอะไรและเพราะอะไรถึงชอบ', starterEn: 'Yesterday we swam in the sea because the water was clear. ' },
      { heading: '4. Sign-off', guideTh: 'ลงท้ายโปสการ์ด', starterEn: 'See you next week! Best, Mint.' },
    ],
    expectedConnectors: ['but', 'because'],
    checkHedging: false,
    modelSampleEn:
      'Dear Maya, I am in Chiang Mai with my family. The weather is cool, but it is sunny in the afternoon. Yesterday we visited a mountain temple and ate khao soi because it is famous here. See you soon! Best, Mint.',
    modelSampleTh:
      'ถึงมายา ตอนนี้ฉันอยู่ที่เชียงใหม่กับครอบครัว อากาศเย็นสบายแต่ตอนบ่ายแดดดี เมื่อวานเราไปเที่ยววัดบนดอยและกินข้าวซอยเพราะเป็นอาหารขึ้นชื่อที่นี่ แล้วเจอกันเร็วๆ นี้นะ รัก, มิ้นท์',
  },
  {
    id: 'write-a1-2',
    cefrBand: 'A1',
    thaiStandards: ['ต 1.3', 'ต 2.1'],
    title: 'My Best Friend Profile',
    subtitle: 'เขียนแนะนำเพื่อนสนิท (He/She + Verb เติม -s/-es)',
    genre: 'Descriptive Paragraph',
    minWords: 35,
    recommendedMaxWords: 70,
    promptEn: 'Describe your best friend: appearance, personality, and what you like doing together.',
    promptTh: 'เขียนบรรยายเพื่อนสนิท 1 ย่อหน้า (ลักษณะ นิสัย และกิจกรรมที่ชอบทำร่วมกัน) ระวังประธานเอกพจน์ He/She',
    l1WritingFocusTh: 'เมื่อใช้ He/She อย่าลืมเติม is หน้าคำคุณศัพท์ (He is friendly) และเติม -s/-es ท้ายกริยา (She likes / He plays)',
    scaffoldSections: [
      { heading: '1. Introduction', guideTh: 'แนะนำชื่อเพื่อนสนิท', starterEn: 'My best friend is Ton. ' },
      { heading: '2. Appearance & Personality', guideTh: 'รูปร่างและนิสัย', starterEn: 'He is tall and very friendly. ' },
      { heading: '3. Shared Activity', guideTh: 'กิจกรรมที่ทำด้วยกัน', starterEn: 'He likes basketball, so we often play after school because it is fun.' },
    ],
    expectedConnectors: ['and', 'because'],
    checkHedging: false,
    modelSampleEn:
      'My best friend is Ton. He is tall and very friendly. He always helps me with math homework. He likes basketball, and we often play together at the school court because it keeps us healthy.',
    modelSampleTh:
      'เพื่อนสนิทของฉันชื่อต้น เขาตัวสูงและเป็นมิตรมาก เขาช่วยฉันทำการบ้านคณิตศาสตร์เสมอ เขาชอบบาสเกตบอลและเรามักเล่นด้วยกันที่สนามโรงเรียนเพราะช่วยให้สุขภาพดี',
  },

  // ================= A2 =================
  {
    id: 'write-a2-1',
    cefrBand: 'A2',
    thaiStandards: ['ต 1.2', 'ต 1.3'],
    title: 'Email Inviting a Friend to a Weekend Event',
    subtitle: 'เขียนอีเมลเชิญเพื่อนไปงานโรงเรียน/คอนเสิร์ต พร้อมรายละเอียดวันเวลา',
    genre: 'Informal Email',
    minWords: 50,
    recommendedMaxWords: 95,
    promptEn: 'Write an email to invite your friend to a school fair or weekend movie. Include time, place, and why it will be fun.',
    promptTh: 'เขียนอีเมลชวนเพื่อนไปงานโรงเรียนหรือดูหนังสุดสัปดาห์ ระบุวันเวลา สถานที่ และเหตุผล พร้อมใช้คำเชื่อมลำดับและเหตุผล',
    l1WritingFocusTh: 'หลีกเลี่ยงการใช้คำนามนับไม่ได้เติม s (เช่น informations, advices) และไม่ใช้ although...but หรือ because...so ซ้อนกัน',
    scaffoldSections: [
      { heading: '1. Opening', guideTh: 'ทักทายและถามไถ่', starterEn: 'Hi Alex, How are you doing? ' },
      { heading: '2. Invitation & Details', guideTh: 'ชวนไปงานพร้อมวันเวลาและสถานที่', starterEn: 'I am going to visit our school science fair this Saturday at 10 a.m. Would you like to come with me? ' },
      { heading: '3. Why It Is Great', guideTh: 'บอกความน่าสนใจและแผนต่อ', starterEn: 'Although it might be crowded, there will be free robot workshops and great food. ' },
      { heading: '4. Closing', guideTh: 'ขอคำตอบและลงท้าย', starterEn: 'Please let me know by Friday. Take care, Beam.' },
    ],
    expectedConnectors: ['although', 'and'],
    checkHedging: false,
    modelSampleEn:
      'Hi Alex, How are you? I am going to visit the school science fair this Saturday at 10 a.m., and I would love for you to join me. Although the hall might be crowded, there will be cool robot demos and delicious street food. After the fair, we can grab iced tea nearby. Please let me know by Friday if you are free. Best, Beam.',
    modelSampleTh:
      'สวัสดีอเล็กซ์ สบายดีไหม เสาร์นี้สิบโมงเช้าฉันจะไปงานนิทรรศการวิทยาศาสตร์ที่โรงเรียนและอยากชวนนายไปด้วย แม้ว่าหอประชุมอาจจะคนเยอะ แต่จะมีโชว์หุ่นยนต์เจ๋งๆ และอาหารอร่อย หลังจบงานเราไปดื่มชาเย็นแถวนั้นได้นะ บอกฉันภายในวันศุกร์นะถ้าว่าง รัก, บีม',
  },
  {
    id: 'write-a2-2',
    cefrBand: 'A2',
    thaiStandards: ['ต 1.3', 'ต 4.1'],
    title: 'Travel Diary: An Unforgettable Day',
    subtitle: 'เขียนบันทึกการเดินทางด้วย Past Simple + Past Continuous และ Time Sequencers',
    genre: 'Diary Entry',
    minWords: 55,
    recommendedMaxWords: 100,
    promptEn: 'Write a short diary entry about an unforgettable trip or school day using First, Then, Finally, and because/so.',
    promptTh: 'เขียนบันทึกเรื่องวันที่น่าประทับใจโดยใช้ลำดับเหตุการณ์ First / Then / Finally และ Past Tense ให้สอดคล้องกันทั้งเรื่อง',
    l1WritingFocusTh: 'ควบคุม Tense ให้อยู่ในอดีต (Past Simple) ตลอดเรื่อง อย่าสลับกลับเป็น V1 กลางเรื่อง และใช้จุดจบประโยคชัดเจน',
    scaffoldSections: [
      { heading: '1. Setting', guideTh: 'บอกเวลาและสถานที่', starterEn: 'Last Sunday, my classmates and I went to Ayutthaya. ' },
      { heading: '2. Sequence of Events', guideTh: 'ลำดับเหตุการณ์ First / Then', starterEn: 'First, we rented bicycles and rode around the old temples. Then, it suddenly started to rain, so we stopped at a cozy cafe. ' },
      { heading: '3. Ending & Reflection', guideTh: 'สรุปปิดท้าย', starterEn: 'Finally, the sky cleared up and we took amazing photos. It was an unforgettable day.' },
    ],
    expectedConnectors: ['first', 'then', 'finally'],
    checkHedging: false,
    modelSampleEn:
      'Last Sunday, my classmates and I visited Ayutthaya for a history project. First, we rented bicycles and explored the ancient temples. Then, it suddenly started to rain while we were walking near the river, so we waited inside a local cafe. Finally, the rain stopped and we enjoyed a boat ride at sunset. It was an unforgettable day.',
    modelSampleTh:
      'วันอาทิตย์ที่แล้วเพื่อนร่วมห้องกับฉันไปอยุธยาเพื่อทำโครงงานประวัติศาสตร์ ขั้นแรกเราเช่าจักรยานปั่นชมวัดโบราณ จากนั้นฝนก็ตกลงมาอย่างกะทันหันขณะเราเดินริมแม่น้ำ เราจึงหลบฝนในคาเฟ่ท้องถิ่น สุดท้ายฝนก็หยุดและเราได้นั่งเรือชมพระอาทิตย์ตก เป็นวันที่น่าจดจำมาก',
  },

  // ================= B1 =================
  {
    id: 'write-b1-1',
    cefrBand: 'B1',
    thaiStandards: ['ต 1.3', 'ต 3.1', 'ต 4.1'],
    title: 'Opinion Paragraph: Homework vs. Free Time',
    subtitle: 'เขียนย่อหน้าแสดงความคิดเห็นแบบมีโครงสร้าง Topic Sentence + Reasons + Example',
    genre: 'Opinion Paragraph',
    minWords: 75,
    recommendedMaxWords: 130,
    promptEn: 'Should schools reduce daily homework so students have more time for sleep and hobbies? Write one well-structured paragraph.',
    promptTh: 'เขียนย่อหน้าแสดงความเห็นหัวข้อ "โรงเรียนควรลดการบ้านรายวันหรือไม่?" โดยใช้ Topic Sentence + คำเชื่อมเหตุผล/ขัดแย้ง (However, Furthermore, For example, Therefore)',
    l1WritingFocusTh: 'ห้ามใช้ "despite of", ห้ามเติม -s ที่ homework (ใช้ homework ไม่ใช่ homeworks) และเช็กไม่ให้มีประโยคยาวเกิน 38 คำโดยไม่มีเครื่องหมายวรรคตอน',
    scaffoldSections: [
      { heading: '1. Topic Sentence', guideTh: 'เปิดจุดยืนชัดเจน', starterEn: 'In my opinion, schools should reduce daily homework so that students can maintain a healthy balance. ' },
      { heading: '2. Reason + Example', guideTh: 'เหตุผลหลักและตัวอย่าง', starterEn: 'First, excessive homework leaves teenagers with very little sleep. For example, many students stay up past midnight finishing worksheets. ' },
      { heading: '3. Counterpoint & Rebuttal', guideTh: 'มองอีกด้านแล้วเชื่อมด้วย However', starterEn: 'Although practice is important for memory, shorter focused assignments are far more effective. ' },
      { heading: '4. Concluding Sentence', guideTh: 'สรุปด้วย Therefore', starterEn: 'Therefore, quality should matter more than quantity when assigning homework.' },
    ],
    expectedConnectors: ['however', 'for example', 'therefore'],
    checkHedging: false,
    modelSampleEn:
      'In my opinion, schools should reduce daily homework so that students can protect both their sleep and natural curiosity. First, heavy workloads often exhaust teenagers after a full day of classes and extracurricular activities. For example, many students stay up past midnight completing repetitive worksheets and feel too tired to concentrate the next morning. However, short and meaningful tasks still help learners review key concepts effectively. Therefore, assigning focused homework rather than large amounts would significantly benefit student learning.',
    modelSampleTh:
      'ในความเห็นของฉัน โรงเรียนควรลดการบ้านรายวันเพื่อให้นักเรียนรักษาทั้งการนอนและความใฝ่รู้ได้ ประการแรก ภาระงานที่หนักเกินไปมักทำให้วัยรุ่นอ่อนล้าหลังเรียนมาทั้งวัน ตัวอย่างเช่น นักเรียนจำนวนมากต้องนอนดึกเพื่อทำใบงานซ้ำๆ จนง่วงและขาดสมาธิในเช้าวันถัดไป อย่างไรก็ตาม งานที่กระชับและมีความหมายยังคงช่วยทบทวนเนื้อหาสำคัญได้อย่างมีประสิทธิภาพ ดังนั้นการมอบหมายการบ้านที่ตรงจุดแทนที่จะเน้นปริมาณมากจะส่งผลดีต่อการเรียนรู้ของนักเรียน',
  },
  {
    id: 'write-b1-2',
    cefrBand: 'B1',
    thaiStandards: ['ต 1.2', 'ต 2.1', 'ต 4.1'],
    title: 'Semi-Formal Email: Requesting Club Information',
    subtitle: 'เขียนอีเมลกึ่งทางการสอบถามข้อมูลค่ายภาษาอังกฤษ/ชมรม',
    genre: 'Semi-Formal Email',
    minWords: 75,
    recommendedMaxWords: 130,
    promptEn: 'Write a semi-formal email to a camp coordinator asking about the schedule, registration fee, and required equipment.',
    promptTh: 'เขียนอีเมลกึ่งทางการถึงผู้จัดค่ายภาษาอังกฤษ สอบถามตารางกิจกรรม ค่าลงทะเบียน และอุปกรณ์ที่ต้องเตรียม โดยใช้ Indirect Questions',
    l1WritingFocusTh: 'ระวังคำนามนับไม่ได้: information, equipment (ห้ามเติม s หรือใช้ an information / an equipment) และใช้โครงสร้างคำถามสุภาพ Could you tell me what the fee is?',
    scaffoldSections: [
      { heading: '1. Salutation & Purpose', guideTh: 'คำขึ้นต้นและจุดประสงค์', starterEn: 'Dear Camp Coordinator, I am writing to request more information about the upcoming English Summer Camp. ' },
      { heading: '2. Indirect Questions', guideTh: 'ถามรายละเอียดอย่างสุภาพ', starterEn: 'First, could you please let me know what the registration fee includes? In addition, I would like to ask whether students need to bring any special equipment. ' },
      { heading: '3. Closing', guideTh: 'ขอบคุณและลงชื่อแบบกึ่งทางการ', starterEn: 'Thank you very much for your time. I look forward to hearing from you. Sincerely, Pimchanok.' },
    ],
    expectedConnectors: ['first', 'in addition'],
    checkHedging: false,
    modelSampleEn:
      'Dear Camp Coordinator, I am writing to request further information about the upcoming English Summer Camp next month. I am a Grade 9 student who is eager to improve my speaking skills. First, could you please tell me how much the registration fee is and what it covers? In addition, I would like to know whether participants need to bring any equipment or textbooks. Thank you for your assistance. I look forward to hearing from you. Sincerely, Pimchanok.',
    modelSampleTh:
      'เรียนผู้ประสานงานค่าย ดิฉันเขียนอีเมลนี้เพื่อขอทราบข้อมูลเพิ่มเติมเกี่ยวกับค่ายภาษาอังกฤษฤดูร้อนในเดือนหน้า ดิฉันเป็นนักเรียนชั้น ม.3 ที่ตั้งใจพัฒนาทักษะการพูด ประการแรก รบกวนแจ้งได้ไหมคะว่าค่าลงทะเบียนเท่าไรและครอบคลุมอะไรบ้าง นอกจากนี้ดิฉันอยากทราบว่าผู้เข้าร่วมต้องเตรียมอุปกรณ์หรือตำราเรียนใดๆ หรือไม่ ขอบคุณสำหรับความช่วยเหลือและรอการตอบกลับค่ะ ขอแสดงความนับถือ พิมพ์ชนก',
  },

  // ================= B2 =================
  {
    id: 'write-b2-1',
    cefrBand: 'B2',
    thaiStandards: ['ต 1.3', 'ต 3.1', 'ต 4.2'],
    title: 'B2 Academic PEEL Paragraph: AI & Critical Thinking',
    subtitle: 'เขียนเรียงความวิชาการระดับ B2 ด้วยโครงสร้าง PEEL + Hedging + Formal Register',
    genre: 'Academic Essay Body (PEEL)',
    minWords: 95,
    recommendedMaxWords: 170,
    promptEn: 'Discuss whether generative AI tools help or weaken students’ critical thinking. Use formal B2 register, concession, and hedging language.',
    promptTh: 'เขียนย่อหน้าเชิงวิชาการระดับ B2 วิเคราะห์ผลกระทบของ AI ต่อการคิดเชิงวิพากษ์ โดยห้ามใช้คำย่อภาษาพูด (don\'t/can\'t/kids/a lot of) และต้องมี Hedging อย่างน้อย 2 จุด (may, tend to, appears to, suggests that)',
    l1WritingFocusTh: 'ระดับ B2 ต้องเปลี่ยนจากภาษาพูดเป็น Formal Register (do not แทน don\'t, considerable แทน a lot of) หลีกเลี่ยงคำตัดสิน 100% (always/never) และใช้ Concession (While/Despite) + Hedging',
    scaffoldSections: [
      { heading: 'P — Point (Claim with Hedging)', guideTh: 'ประเด็นหลักแบบระมัดระวังไม่เหมารวม', starterEn: 'While generative AI can accelerate research, over-reliance on automated answers may weaken students’ independent reasoning. ' },
      { heading: 'E — Evidence / Explanation', guideTh: 'อธิบายเหตุผลเชิงลึกพร้อม Hedging', starterEn: 'Recent classroom studies suggest that learners who copy AI summaries tend to retain less conceptual knowledge. ' },
      { heading: 'E — Example / Counter-perspective', guideTh: 'ยกตัวอย่างและมุมมองสมดุล', starterEn: 'Nevertheless, when teachers require students to verify sources and critique AI drafts, the technology can serve as a valuable cognitive scaffold. ' },
      { heading: 'L — Link / Concluding Judgment', guideTh: 'สรุปเชื่อมกลับประเด็นใหญ่', starterEn: 'Consequently, the impact of AI on critical thinking appears to depend largely on pedagogical guidance rather than the software itself.' },
    ],
    expectedConnectors: ['while', 'nevertheless', 'consequently'],
    checkHedging: true,
    modelSampleEn:
      'While generative AI tools can accelerate initial research and vocabulary brainstorming, uncritical reliance on automated answers may gradually weaken independent reasoning among secondary students. Classroom observations suggest that learners who accept generated summaries without verification tend to retain less conceptual depth and struggle when asked to defend arguments orally. Nevertheless, despite these valid concerns, artificial intelligence can become a productive cognitive partner when educators require students to evaluate its claims against primary evidence and rewrite drafts in their own voice. Consequently, the long-term effect of AI on critical thinking appears to depend largely on how thoughtfully teachers guide learners to question its output.',
    modelSampleTh:
      'แม้ว่าเครื่องมือ AI เชิงสร้างสรรค์จะช่วยเร่งการค้นคว้าเบื้องต้นได้ แต่การพึ่งพาคำตอบอัตโนมัติโดยไม่ไตร่ตรองอาจค่อยๆ บั่นทอนการให้เหตุผลด้วยตนเอง การสังเกตในห้องเรียนชี้ว่าผู้เรียนที่รับบทสรุปจาก AI โดยไม่ตรวจสอบมักจดจำความเข้าใจเชิงมโนทัศน์ได้น้อยลง อย่างไรก็ตาม แม้จะมีความเสี่ยงดังกล่าว AI สามารถกลายเป็นคู่คิดทางการเรียนรู้ที่มีประสิทธิภาพเมื่อผู้สอนให้นักเรียนตรวจสอบข้ออ้างของมันกับหลักฐานปฐมภูมิ ดังนั้นผลกระทบของปัญญาประดิษฐ์ต่อการคิดเชิงวิพากษ์จึงดูจะขึ้นอยู่กับแนวทางการชี้แนะให้นักเรียนตั้งคำถามกับผลลัพธ์เป็นสำคัญ',
  },
  {
    id: 'write-b2-2',
    cefrBand: 'B2',
    thaiStandards: ['ต 1.3', 'ต 3.1', 'ต 4.2'],
    title: 'B2 Paraphrasing & Synthesis: Urban Green Spaces',
    subtitle: 'สังเคราะห์ข้อดี-ข้อจำกัดและเสนอทางออกอย่างเป็นทางการ (Formal Report Style)',
    genre: 'Analytical Synthesis',
    minWords: 95,
    recommendedMaxWords: 170,
    promptEn: 'Synthesize why cities should expand public parks while addressing high land costs. Use formal connectors (Furthermore, However, Therefore) and hedging.',
    promptTh: 'เขียนบทสังเคราะห์ระดับ B2 ว่าเหตุใดเมืองควรเพิ่มสวนสาธารณะพร้อมตอบโจทย์เรื่องต้นทุนที่ดินสูง โดยใช้ภาษาทางการและ Hedging',
    l1WritingFocusTh: 'หลีกเลี่ยงการใช้คำย่อ (don\'t/won\'t) คำภาษาพูด (stuff/kids/a lot of) และใช้ Nominalization / Formal verbs (reduce, contribute to, offset)',
    scaffoldSections: [
      { heading: '1. Thesis & Concession', guideTh: 'ยอมรับเรื่องต้นทุนก่อนเสนอคุณค่า', starterEn: 'Despite high land acquisition costs, expanding urban green spaces appears to offer long-term public health benefits. ' },
      { heading: '2. Supporting Analysis', guideTh: 'เหตุผลสนับสนุนด้วย Furthermore', starterEn: 'Research suggests that shaded parks tend to lower neighborhood temperatures and encourage regular physical activity. Furthermore, accessible green areas may reduce stress among urban residents. ' },
      { heading: '3. Practical Solution', guideTh: 'เสนอทางออกด้วย However / Therefore', starterEn: 'However, dense cities rarely have large empty plots available. Therefore, converting rooftops and unused transit corridors into pocket parks could provide a realistic alternative.' },
    ],
    expectedConnectors: ['despite', 'furthermore', 'therefore'],
    checkHedging: true,
    modelSampleEn:
      'Despite high land acquisition and maintenance costs, expanding urban green spaces appears to deliver substantial long-term benefits for public health and climate resilience. Urban planning studies suggest that shaded parks tend to lower neighborhood temperatures during heatwaves while encouraging regular physical exercise among residents of all ages. Furthermore, accessible natural environments may contribute to lower stress levels and stronger community ties in densely populated districts. However, major metropolitan cities often lack large vacant plots suitable for traditional parks. Therefore, transforming underused rooftops, school courtyards, and canal walkways into connected pocket parks could offer a realistic and cost-effective solution for modern cities.',
    modelSampleTh:
      'แม้ว่าต้นทุนการจัดซื้อที่ดินจะสูง การขยายพื้นที่สีเขียวในเมืองดูจะมอบผลประโยชน์ระยะยาวอย่างมากต่อสาธารณสุขและความยืดหยุ่นต่อสภาพภูมิอากาศ งานวิจัยชี้ว่าสวนที่มีร่มเงามักช่วยลดอุณหภูมิในพื้นที่พร้อมกระตุ้นการออกกำลังกายสม่ำเสมอของผู้อยู่อาศัย นอกจากนี้สภาพแวดล้อมธรรมชาติที่เข้าถึงได้ง่ายอาจช่วยลดระดับความเครียดในย่านประชากรหนาแน่น อย่างไรก็ตามเมืองใหญ่มักขาดที่ดินว่างผืนใหญ่สำหรับสวนแบบดั้งเดิม ดังนั้นการปรับเปลี่ยนดาดฟ้าและทางเดินริมคลองที่ใช้งานไม่เต็มที่ให้เป็นสวนขนาดย่อมที่เชื่อมต่อกันจึงอาจเป็นทางออกที่ทำได้จริงและคุ้มค่า',
  },
];
