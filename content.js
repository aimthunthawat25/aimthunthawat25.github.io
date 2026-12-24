/*
  เนื้อหาทั้งหมดของเว็บอยู่ในไฟล์นี้ ภาษาไทยอยู่ด้านบน ภาษาอังกฤษอยู่ด้านล่าง แก้แล้วต้องแก้ทั้งสองภาษา
  - ข้อความใน [วงเล็บเหลี่ยม] คือจุดที่ยังรอข้อมูลจริง บนเว็บจะแสดงเป็นเส้นประใต้ข้อความ
  - shape ของผลงาน เลือกได้: pose, pin, network, globe, wave, knot, cube, mountain
  - image ของผลงาน ใส่ชื่อไฟล์รูป เช่น "images/work1.jpg" หรือเว้นว่าง ""
*/
window.CONTENT = {};
window.CONTENT.th = {
  firstName: "ธันธวัส",
  lastName: "ไชยคำ",
  otherName: "Thunthawat Chaikham",
  greeting: "สวัสดีครับ ผม",
  role: "เชี่ยวชาญการใช้ AI และทำเว็บ",

  about: {
    title: "คนเบื้องหลังจุดพวกนี้",
    text: [
      "นักศึกษาวิศวกรรมคอมพิวเตอร์ปีสุดท้าย พัฒนาเว็บแอปพลิเคชันได้ครบทั้งหน้าเว็บ ระบบหลังบ้าน และฐานข้อมูล ผลงานหลักคือ Rehab Care ระบบฟื้นฟูสมรรถภาพผู้สูงอายุที่ตรวจจับท่าทางผ่านกล้อง ทดสอบแล้วถูกต้องร้อยละ 95.88",
      "เคยพัฒนาโปรเจกต์ร่วมกับบริษัท อีวี มี พลัส จำกัด และได้รับรางวัลชมเชยจาก Beyond Coding 2023 ปัจจุบันฝึกงานฝ่ายวิจัยเทคโนโลยีอวกาศที่ GISTDA มองหาโอกาสทำงานด้านพัฒนาเว็บ หรือการนำ Machine Learning ไปแก้ปัญหาจริง"
    ],
    resume: "resume/Thunthawat-Chaikham-Resume-TH.pdf",
    facts: [
      ["อยู่ที่", "อุตรดิตถ์"],
      ["กำลังเรียน ใกล้จบ", "วิศวกรรมคอมพิวเตอร์\nมหาวิทยาลัยราชภัฏอุตรดิตถ์"],
      ["ภาษา", "ไทย, อังกฤษ"],
      ["นอกเวลางาน", "เตะฟุตซอล ฟุตบอล ตีแบด เล่น\u2060เกม"]
    ]
  },

  works: [
    {
      name: "Rehab Care",
      kind: "ปริญญานิพนธ์",
      shape: "pose",
      image: "",
      text: "เว็บแอปช่วยประเมินและติดตามการฟื้นฟูสมรรถภาพทางกายของผู้สูงอายุ กล้องจับท่าทาง เช่น การยกแขนและยกขา ด้วย MediaPipe Pose แล้วบันทึกผลการฝึกให้ ทดสอบจับท่าทาง 170 ครั้ง ถูกต้องร้อยละ 95.88 เป็นปริญญานิพนธ์ของทีม 2 คน ผมพัฒนาทุกส่วนของระบบ ทั้งหน้าเว็บ ระบบหลังบ้าน ฐานข้อมูล และระบบจับท่าทาง",
      tools: ["React", "Python", "Flask", "MySQL", "MediaPipe"],
      link: ""
    },
    {
      name: "AI Office",
      kind: "โปรเจกต์ส่วนตัว",
      shape: "network",
      image: "",
      text: "เครื่องมือที่ผมพัฒนาขึ้น ใช้ติดตามงานของทีม AI และส่งคำสั่งให้ Claude Code, OpenAI Codex หรือ Google Gemini จากหน้าเดียว เมื่อเอนจินหนึ่งถึงขีดจำกัด ระบบจะส่งงานเดิมไปให้อีกตัวทำต่อ",
      tools: ["JavaScript", "Node.js", "Playwright"],
      link: ""
    },
    {
      name: "Activity Finder",
      kind: "เว็บค้นหากิจกรรม",
      shape: "pin",
      image: "",
      text: "เว็บค้นหากิจกรรมในประเทศไทย ทั้งวิ่ง เดินป่า เต้น ท่องเที่ยว ช้อปปิ้ง และดนตรี กรองได้ตามจังหวัด วันที่ และราคา มีหน้าสำหรับผู้ดูแลไว้จัดการร่างและเผยแพร่กิจกรรม",
      tools: ["Next.js", "React", "TypeScript", "MySQL", "Prisma"],
      link: ""
    },
    {
      name: "ระบบให้ GISTDA",
      kind: "งานฝึกงาน",
      shape: "globe",
      image: "",
      text: "ผมพัฒนาระบบให้กับ GISTDA ระหว่างฝึกงานในฝ่ายวิจัยเทคโนโลยีอวกาศ งานนี้เปิดเผยข้อมูลไม่ได้",
      tools: [],
      link: ""
    }
  ],

  skills: {
    title: "กล่องเครื่องมือ",
    groups: [
      ["เชี่ยวชาญการใช้ AI", ["Claude Code", "Codex", "Gemini", "ChatGPT", "Cursor", "Grok", "n8n"]],
      ["ภาษา", ["JavaScript", "Python", "PHP", "C#", "Dart", "HTML"]],
      ["เว็บ แอป และข้อมูล", ["React", "Node.js", "Flutter", "MySQL", "Machine Learning"]]
    ]
  },

  journey: {
    title: "ทางที่เดินมา",
    items: [
      ["2569", "ฝึกงานที่ GISTDA ศรีราชา", "ฝ่ายวิจัยเทคโนโลยีอวกาศ 9 พ.ย. 2569 ถึง 26 ก.พ. 2570 สำนักงานพัฒนาเทคโนโลยีอวกาศและภูมิสารสนเทศ (องค์การมหาชน) พัฒนาระบบให้กับ GISTDA"],
      ["ใกล้จบ", "วิศวกรรมคอมพิวเตอร์", "มหาวิทยาลัยราชภัฏอุตรดิตถ์"],
      ["2569", "ฝึกประสบการณ์วิชาชีพ 30 ชั่วโมง", "ศูนย์พัฒนาคุณภาพการศึกษาบูรณาการกับการทำงาน มหาวิทยาลัยราชภัฏอุตรดิตถ์ ใบรับรองลงวันที่ 1 เม.ย. 2569"],
      ["2569", "เจาะลึกเครื่องมือ AI และการเขียนเรซูเม่", "อบรมเตรียมสหกิจศึกษา 14 มี.ค. 2569 มหาวิทยาลัยราชภัฏอุตรดิตถ์ ร่วมกับ JOBBKK"],
      ["2569", "การเตรียมตัวทำงาน และเทรนด์ตำแหน่งงานปี 2026", "อบรมเตรียมสหกิจศึกษา 25 ก.พ. 2569 มหาวิทยาลัยราชภัฏอุตรดิตถ์ ร่วมกับ Major Group"],
      ["2569", "ระบบอัตโนมัติและการบูรณาการข้อมูลด้วย n8n", "อบรมเชิงปฏิบัติการและผ่านการทดสอบสมรรถนะ 11 ถึง 12 ก.พ. 2569 มหาวิทยาลัยราชภัฏอุตรดิตถ์ ร่วมกับ JOBBKK"],
      ["2569", "ประชุมเชิงปฏิบัติการ CWIE", "ประจำปีงบประมาณ 2569 สำนักงานปลัดกระทรวง อว. ร่วมกับมหาวิทยาลัยราชภัฏอุตรดิตถ์"],
      ["2569", "9 พฤติกรรม 9 สู่ความสำเร็จ", "วุฒิบัตร 18 ชั่วโมง กรมพัฒนาฝีมือแรงงาน"],
      ["2568", "ETDA Digital Citizen Plus", "วุฒิบัตร 3 ชั่วโมง กรมพัฒนาฝีมือแรงงาน ร่วมกับ ETDA"],
      ["2568", "ประชุมวิชาการ AUCC2025", "เข้าร่วมการประชุมวิชาการระดับปริญญาตรีด้านคอมพิวเตอร์ภูมิภาคเอเชีย ครั้งที่ 13 วันที่ 19 ถึง 21 ก.พ. 2568"],
      ["2567", "วิเคราะห์ข้อมูลขนาดใหญ่ด้วย Google BigQuery", "อบรมเชิงปฏิบัติการ มหาวิทยาลัยราชภัฏอุตรดิตถ์"],
      ["2566", "Data Science และ Machine Learning", "อบรมเข้มข้น โครงการ Beyond Coding 5 ถึง 11 พ.ย. 2566 มหาวิทยาลัยนเรศวร"]
    ]
  },

  // ใบรับรอง: ["ชื่อไฟล์ในโฟลเดอร์ certs", "ชื่อ", "รายละเอียด"] แต่ละใบมีสองไฟล์ คือ ชื่อ.jpg และ ชื่อ-small.jpg
  certs: {
    title: "ใบรับรอง",
    items: [
      ["nine-behaviors", "9 พฤติกรรม 9 สู่ความสำเร็จ", "13 ถึง 15 ก.พ. 2569"],
      ["etda", "ETDA Digital Citizen Plus", "7 ก.ค. 2568"],
      ["data-science", "Data Science และ Machine Learning", "5 ถึง 11 พ.ย. 2566 มหาวิทยาลัยนเรศวร"],
      ["internship", "ฝึกประสบการณ์วิชาชีพ 30 ชั่วโมง", "1 เม.ย. 2569"],
      ["n8n-pass", "ผ่านการทดสอบสมรรถนะ n8n", "12 ก.พ. 2569"],
      ["n8n-join", "อบรมระบบอัตโนมัติด้วย n8n", "11 ถึง 12 ก.พ. 2569"],
      ["ai-resume", "เครื่องมือ AI และการเขียนเรซูเม่", "14 มี.ค. 2569"],
      ["bigquery", "วิเคราะห์ข้อมูลด้วย Google BigQuery", "4 ก.พ. 2567"],
      ["aucc2025", "ประชุมวิชาการ AUCC2025", "19 ถึง 21 ก.พ. 2568"],
      ["career-2026", "การเตรียมตัวทำงาน ปี 2026", "25 ก.พ. 2569"],
      ["cwie", "ประชุมเชิงปฏิบัติการ CWIE", "ปีงบประมาณ 2569"]
    ]
  },

  contact: {
    bigWord: "ทักมา!",
    text: "มีงานอยากให้ช่วย หรืออยากคุยเรื่องไหน ส่งข้อความมาได้เลย",
    email: "aimthunthawat@gmail.com",
    links: [                      // ["ชื่อ", "ลิงก์"] ถ้ายังไม่มีลิงก์ให้เว้น ""
      ["LINE: gmaim123456", "https://line.me/ti/p/~gmaim123456"],
      ["Facebook", "https://www.facebook.com/thunthawat.chaikham/"],
      ["Instagram", "https://www.instagram.com/a.im25_/"]
    ]
  }
};

/* English version. Same structure as the Thai one above: change both when you edit. */
window.CONTENT.en = {
  firstName: "Thunthawat",
  lastName: "Chaikham",
  otherName: "ธันธวัส ไชยคำ",
  greeting: "Hi, I'm",
  role: "I specialize in using AI and building websites",

  about: {
    title: "The person behind the dots",
    text: [
      "Final-year Computer Engineering student who develops complete web applications: front end, back end and database. My main project, Rehab Care, helps older adults with physical rehabilitation by reading their posture through a camera, and was correct in 95.88% of tests.",
      "I also developed a ride-sharing project with EVme Plus that earned an honorable mention at Beyond Coding 2023. Now an intern in space technology research at GISTDA, I am looking for a role in web development or applied machine learning."
    ],
    resume: "resume/Thunthawat-Chaikham-Resume-EN.pdf",
    facts: [
      ["Based in", "Uttaradit, Thailand"],
      ["Studying, final year", "Computer Engineering\nUttaradit Rajabhat University"],
      ["Languages", "Thai, English"],
      ["Off the clock", "Futsal, football, badminton, games"]
    ]
  },

  works: [
    {
      name: "Rehab Care", kind: "Capstone project", shape: "pose", image: "",
      text: "A web app that assesses and tracks physical rehabilitation for older adults. A camera follows movements such as arm and leg raises with MediaPipe Pose, then the app saves the results. It read poses correctly in 95.88% of 170 tests. This was a two-person capstone, and I developed every part of the system: the web pages, back end, database and pose detection.",
      tools: ["React", "Python", "Flask", "MySQL", "MediaPipe"], link: ""
    },
    {
      name: "AI Office", kind: "Personal project", shape: "network", image: "",
      text: "A tool I developed to follow the work of an AI team and send instructions to Claude Code, OpenAI Codex or Google Gemini from one page. When one engine reaches its limit, the same task goes to another one.",
      tools: ["JavaScript", "Node.js", "Playwright"], link: ""
    },
    {
      name: "Activity Finder", kind: "Activity search site", shape: "pin", image: "",
      text: "A site for finding activities in Thailand: running, hiking, dancing, travel, shopping and music. Visitors filter by province, date and price, and administrators manage drafts and publish activities.",
      tools: ["Next.js", "React", "TypeScript", "MySQL", "Prisma"], link: ""
    },
    {
      name: "System for GISTDA", kind: "Internship", shape: "globe", image: "",
      text: "I developed a system for GISTDA during my internship in space technology research. The details of this work are confidential.",
      tools: [], link: ""
    }
  ],

  skills: {
    title: "Toolbox",
    groups: [
      ["Specialized in using AI", ["Claude Code", "Codex", "Gemini", "ChatGPT", "Cursor", "Grok", "n8n"]],
      ["Languages", ["JavaScript", "Python", "PHP", "C#", "Dart", "HTML"]],
      ["Web, apps and data", ["React", "Node.js", "Flutter", "MySQL", "Machine Learning"]]
    ]
  },

  journey: {
    title: "The road so far",
    items: [
      ["2026", "Internship at GISTDA, Si Racha", "Space technology research, 9 Nov 2026 to 26 Feb 2027. Geo-Informatics and Space Technology Development Agency (Public Organization). Developing a system for GISTDA"],
      ["Final year", "Computer Engineering", "Uttaradit Rajabhat University"],
      ["2026", "Professional experience training, 30 hours", "Center for work-integrated education, Uttaradit Rajabhat University. Certificate dated 1 Apr 2026"],
      ["2026", "AI tools and resume writing", "Cooperative education preparation, 14 Mar 2026, Uttaradit Rajabhat University with JOBBKK"],
      ["2026", "Preparing for work and 2026 job trends", "Cooperative education preparation, 25 Feb 2026, Uttaradit Rajabhat University with Major Group"],
      ["2026", "Automation and data integration with n8n", "Workshop and competency test passed, 11 to 12 Feb 2026, Uttaradit Rajabhat University with JOBBKK"],
      ["2026", "CWIE workshop", "Fiscal year 2026, Ministry of Higher Education, Science, Research and Innovation with Uttaradit Rajabhat University"],
      ["2026", "9 Behaviors 9 for Success", "18-hour certificate, Department of Skill Development"],
      ["2025", "ETDA Digital Citizen Plus", "3-hour certificate, Department of Skill Development with ETDA"],
      ["2025", "AUCC2025 conference", "Attended the 13th Asia Undergraduate Conference on Computing, 19 to 21 Feb 2025"],
      ["2024", "Big data analysis with Google BigQuery", "Workshop, Uttaradit Rajabhat University"],
      ["2023", "Data Science and Machine Learning", "Intensive onsite training, Beyond Coding, 5 to 11 Nov 2023, Naresuan University"]
    ]
  },

  certs: {
    title: "Certificates",
    items: [
      ["nine-behaviors", "9 Behaviors 9 for Success", "13 to 15 Feb 2026"],
      ["etda", "ETDA Digital Citizen Plus", "7 Jul 2025"],
      ["data-science", "Data Science and Machine Learning", "5 to 11 Nov 2023, Naresuan University"],
      ["internship", "Professional experience, 30 hours", "1 Apr 2026"],
      ["n8n-pass", "n8n competency test, passed", "12 Feb 2026"],
      ["n8n-join", "n8n automation workshop", "11 to 12 Feb 2026"],
      ["ai-resume", "AI tools and resume writing", "14 Mar 2026"],
      ["bigquery", "Data analysis with Google BigQuery", "4 Feb 2024"],
      ["aucc2025", "AUCC2025 conference", "19 to 21 Feb 2025"],
      ["career-2026", "Preparing for work in 2026", "25 Feb 2026"],
      ["cwie", "CWIE workshop", "Fiscal year 2026"]
    ]
  },

  contact: {
    bigWord: "Say hi!",
    text: "Have a project in mind, or just want to talk? Send me a message.",
    email: "aimthunthawat@gmail.com",
    links: [
      ["LINE: gmaim123456", "https://line.me/ti/p/~gmaim123456"],
      ["Facebook", "https://www.facebook.com/thunthawat.chaikham/"],
      ["Instagram", "https://www.instagram.com/a.im25_/"]
    ]
  }
};
