const BLOG_POSTS = [
  {
    id: 1,
    tag: "Python",
    date: "อัปเดตล่าสุด",
    title: "พัฒนาการของ Python ในงาน AI และ Automation",
    summary: "แนวทางการเลือกใช้เครื่องมือสมัยใหม่ เช่น uv และ type hints เพื่อช่วยให้โปรเจกต์ Python เร็วและดูแลรักษาง่ายขึ้น"
  },
  {
    id: 2,
    tag: "Rust",
    date: "Systems News",
    title: "ทำไม Rustlings ถึงเป็นคู่หูที่ดีที่สุดของ The Rust Book",
    summary: "สรุปเทคนิคการฝึก Ownership และ Borrowing ผ่านแบบฝึกหัดแก้โค้ดจริงสำหรับผู้เริ่มต้น"
  },
  {
    id: 3,
    tag: "Zig",
    date: "Version Watch",
    title: "ข้อควรรู้ก่อนเริ่มเรียน Zig: เช็กเวอร์ชันทุกครั้งก่อนรันโค้ด",
    summary: "เพราะ Zig ยังมีการเปลี่ยนแปลง API ในแต่ละรุ่นย่อย การอ้างอิงจาก Zig Official Learn ช่วยลดปัญหาโค้ดพังได้มาก"
  },
  {
    id: 4,
    tag: "Go",
    date: "Backend Tools",
    title: "เริ่มต้นสร้าง Web API และเชื่อมต่อฐานข้อมูลด้วย Go",
    summary: "แนะนำเส้นทางเรียนฟรีจาก A Tour of Go ต่อยอดสู่คอร์สภาษาไทยจาก BorntoDev"
  },
  {
    id: 5,
    tag: "TypeScript & JS",
    date: "Web Dev",
    title: "ยกระดับโค้ด JavaScript ด้วย TypeScript Handbook",
    summary: "ทำความเข้าใจ Basic Types, Generics และ Type Manipulation สำหรับเว็บแอปขนาดใหญ่"
  },
  {
    id: 6,
    tag: "HTML & CSS",
    date: "Frontend",
    title: "จัด Layout สมัยใหม่ด้วย Responsive Design และ web.dev",
    summary: "รวมหลักการออกแบบหน้าเว็บให้รองรับทุกขนาดหน้าจออย่างเป็นระบบผ่านคู่มือ MDN และ web.dev"
  }
];

const LANGUAGES_DATA = [
  {
    id: "python",
    name: "Python",
    badge: "TH + EN ครบครัน",
    summary: "แหล่งเรียนรู้ภาษาไทยค่อนข้างหลากหลาย เหมาะสำหรับผู้เริ่มต้น การพัฒนาโปรแกรม วิทยาการข้อมูล AI และ Automation",
    note: "MarcusCode ครอบคลุมเนื้อหาตั้งแต่พื้นฐานไปจนถึง OOP และ Thai MOOC มีเนื้อหาพื้นฐานเกี่ยวกับฟังก์ชัน ชนิดข้อมูล การควบคุมโปรแกรม และการจัดการไฟล์",
    history: "พัฒนาโดย Guido van Rossum และเปิดตัวครั้งแรกในปี 1991 โดยออกแบบให้โค้ดอ่านง่ายคล้ายภาษาอังกฤษและลดความซับซ้อนของไวยากรณ์",
    pros: ["ไวยากรณ์อ่านง่าย เหมาะกับผู้เริ่มต้นมาก", "มี Library ด้าน AI, Data Science และ Automation ใหญ่ที่สุดในโลก", "ชุมชนขนาดใหญ่ทั้งไทยและต่างประเทศ"],
    cons: ["ความเร็วในการรันช้ากว่าภาษาที่คอมไพล์อย่าง C++, Rust หรือ Go", "ใช้หน่วยความจำค่อนข้างมากในบางงาน", "การจัดการแพ็กเกจบางครั้งอาจสับสนสำหรับมือใหม่"],
    highlight: "เป็นภาษามาตรฐานอันดับต้นๆ ในงาน AI, Machine Learning และการสร้างสคริปต์อัตโนมัติ",
    consider: "หากต้องการนำไปสร้างแอปที่เน้นความเร็วสูงหรือ Mobile App อาจต้องพิจารณาใช้ร่วมกับภาษาอื่น",
    resources: [
      { lang: "TH", name: "MarcusCode - Python", url: "https://marcuscode.com/lang/python", desc: "บทเรียนภาษาไทยละเอียด ตั้งแต่ตัวแปร ชนิดข้อมูล ฟังก์ชัน OOP ไปจนถึงโครงสร้างข้อมูล" },
      { lang: "TH", name: "Python Thailand", url: "https://python-thailand.github.io/", desc: "ศูนย์รวมชุมชน ข่าวสาร และแหล่งเรียนรู้ Python สำหรับนักพัฒนาชาวไทย" },
      { lang: "TH", name: "Thai MOOC - Python", url: "https://lms.thaimooc.org/courses/course-v1%3ARMUTT%2BRMUTT013%2B2018/about?utm_source=chatgpt.com", desc: "หลักสูตรออนไลน์พื้นฐานภาษาไทย เรียนฟรี มีแบบทดสอบและโครงสร้างชัดเจน" },
      { lang: "EN", name: "Official Python Tutorial", url: "https://docs.python.org/3/tutorial/", desc: "เอกสารทางการจากทีมผู้พัฒนา Python อัปเดตตรงตามเวอร์ชันล่าสุด" },
      { lang: "EN", name: "Google Python Class", url: "https://developers.google.com/edu/python", desc: "คอร์สเรียนฟรีจาก Google พร้อมวิดีโอบรรยายและแบบฝึกหัดลงมือทำจริง" },
      { lang: "EN", name: "Exercism Python", url: "https://exercism.org/tracks/python", desc: "แพลตฟอร์มฝึกทำโจทย์โค้ดพร้อมระบบรีวิวและให้คำแนะนำจาก Mentor" }
    ]
  },
  {
    id: "rust",
    name: "Rust",
    badge: "เน้น EN + มีพื้นฐาน TH",
    summary: "ภาษาไทยยังมีแหล่งเรียนรู้ไม่มาก เหมาะสำหรับ Systems Programming, Memory Safety, Backend และ Performance",
    note: "แนะนำให้ใช้ The Rust Programming Language เป็นหลัก แล้วเรียน Rustlings ควบคู่กันเพื่อฝึกการใช้งานจริง",
    history: "เริ่มต้นโดย Graydon Hoare ที่ Mozilla ในปี 2006 และเปิดตัวอย่างเป็นทางการในปี 2010 เพื่อแก้ปัญหาเรื่องความปลอดภัยของหน่วยความจำใน C/C++",
    pros: ["ปลอดภัยด้านหน่วยความจำ (Memory Safety) โดยไม่ต้องใช้ Garbage Collector", "ประสิทธิภาพสูงเทียบเท่า C และ C++", "เครื่องมือครบครัน (Cargo, rustc) และข้อความแจ้ง Error อ่านเข้าใจง่าย"],
    cons: ["ช่วงเริ่มต้นเรียนรู้ค่อนข้างชัน (Steep Learning Curve) โดยเฉพาะเรื่อง Ownership & Borrow Checker", "ใช้เวลา Compile นานกว่าบางภาษา", "แหล่งเรียนรู้ภาษาไทยยังมีไม่มาก"],
    highlight: "ครองตำแหน่งภาษาที่นักพัฒนาชื่นชอบมากที่สุดต่อเนื่องหลายปี และถูกนำไปใช้ในแกนหลักของระบบใหญ่ๆ เช่น Linux Kernel",
    consider: "ต้องเตรียมใจใช้เวลาทำความเข้าใจแนวคิด Ownership และ Lifetimes ในช่วงแรกให้แม่น",
    resources: [
      { lang: "TH", name: "Mikelopster - Rust Basic", url: "https://mikelopster.dev/", desc: "บทความและบทเรียนภาษาไทยที่อธิบายพื้นฐาน Ownership และ Borrowing ให้เข้าใจง่าย" },
      { lang: "TH", name: "Rust ภาษาไทยเพิ่มเติม", url: "https://github.com/rust-lang/book", desc: "ค้นหาคู่มือและคำแปลชุมชนจากโปรเจกต์โอเพนซอร์ส" },
      { lang: "EN", name: "The Rust Programming Language", url: "https://doc.rust-lang.org/book/", desc: "หนังสือหลักอย่างเป็นทางการ ('The Book') ครอบคลุมตั้งแต่พื้นฐานถึงขั้นสูง" },
      { lang: "EN", name: "Rust By Example", url: "https://doc.rust-lang.org/rust-by-example/", desc: "เรียนรู้แนวคิดของ Rust ผ่านตัวอย่างโค้ดสั้นๆ ที่ทดลองรันได้ทันที" },
      { lang: "EN", name: "Rustlings", url: "https://github.com/rust-lang/rustlings", desc: "ชุดแบบฝึกหัดขนาดเล็กสำหรับฝึกแก้โค้ดและเข้าใจ Compiler ของ Rust" },
      { lang: "EN", name: "Exercism Rust", url: "https://exercism.org/tracks/rust", desc: "ฝึกเขียน Rust ผ่านโจทย์หลากหลายระดับพร้อมคำแนะนำจากชุมชน" }
    ]
  },
  {
    id: "zig",
    name: "Zig",
    badge: "EN เป็นหลัก",
    summary: "เน้นแหล่งภาษาอังกฤษ เหมาะสำหรับ Systems Programming, Low-level Programming และการพัฒนาโปรแกรมประสิทธิภาพสูง",
    note: "ข้อแนะนำ: สำหรับ Zig ควรแสดงสถานะว่าเป็นแหล่งเรียนรู้ภาษาอังกฤษเป็นหลัก และระบุเวอร์ชัน Zig ที่หลักสูตรนั้นใช้อยู่ด้วย",
    history: "สร้างขึ้นโดย Andrew Kelley เปิดตัวในปี 2016 ด้วยเป้าหมายให้เป็นภาษา Systems ยุคใหม่ที่เรียบง่าย โปร่งใส และทำงานร่วมกับโค้ด C ได้อย่างไร้รอยต่อ",
    pros: ["ไวยากรณ์เรียบง่าย ไม่มีคำสั่งซ่อนเร้น (No hidden control flow)", "ทำงานร่วมกับโค้ด C/C++ ได้ดีมาก และมีฟีเจอร์ comptime ที่ทรงพลัง", "Binary ที่ได้มีขนาดเล็กและเร็วมาก"],
    cons: ["ยังอยู่ในระหว่างการพัฒนาสู่เวอร์ชัน 1.0 API อาจเปลี่ยนแปลงในแต่ละรุ่นย่อย", "ยังไม่มีแหล่งเรียนรู้ภาษาไทยที่เป็นระบบ", "Ecosystem และ Library ยังเล็กกว่า Rust หรือ C++"],
    highlight: "ถูกจับตามองว่าเป็นตัวแทนยุคใหม่ของภาษา C ที่ทันสมัยและควบคุมหน่วยความจำได้แม่นยำ",
    consider: "ต้องตรวจสอบเวอร์ชันของ Zig ที่บทเรียนนั้นใช้งานทุกครั้ง เพราะโค้ดเก่าอาจ Compile ไม่ผ่านในรุ่นล่าสุด",
    resources: [
      { lang: "EN", name: "Zig Official Learn", url: "https://ziglang.org/learn/", desc: "ศูนย์รวมเอกสารทางการสำหรับเริ่มต้นเรียนรู้ Zig จากผู้พัฒนาโดยตรง" },
      { lang: "EN", name: "Zig Guide", url: "https://zig.guide/", desc: "บทเรียนเรียงลำดับเป็นขั้นตอน เหมาะสำหรับคนที่ต้องการอ่านตามสเต็ป" },
      { lang: "EN", name: "Ziglings", url: "https://codeberg.org/ziglings/exercises/", desc: "แบบฝึกหัดแก้โปรแกรมขนาดเล็กที่สอนแนวคิดของ Zig ทีละข้อ" },
      { lang: "EN", name: "Exercism Zig", url: "https://exercism.org/tracks/zig", desc: "แพลตฟอร์มฝึกโจทย์ภาษา Zig พร้อมตัวอย่างจากผู้เรียนคนอื่น" }
    ]
  },
  {
    id: "c",
    name: "C",
    badge: "TH + EN",
    summary: "มีบทเรียนภาษาไทย เหมาะสำหรับพื้นฐานการเขียนโปรแกรม การจัดการหน่วยความจำ ระบบปฏิบัติการ และ Embedded Systems",
    note: "Learn-C.org มีระบบทดลองรันโค้ดในเบราว์เซอร์ ส่วน Beej's Guide เหมาะกับการเรียนเชิงลึกเพิ่มเติม",
    history: "พัฒนาโดย Dennis Ritchie ที่ Bell Labs ในช่วงปี 1972 เพื่อใช้พัฒนาระบบปฏิบัติการ Unix และกลายเป็นรากฐานของภาษาสมัยใหม่แทบทั้งหมด",
    pros: ["เข้าใจการทำงานลึกถึงระดับหน่วยความจำและฮาร์ดแวร์", "ความเร็วในการทำงานสูงมากและใช้ทรัพยากรน้อย", "เป็นรากฐานที่ช่วยให้เรียนภาษาอื่นอย่าง C++, Rust, Go ได้ง่ายขึ้น"],
    cons: ["ต้องจัดการหน่วยความจำเอง (malloc/free) เสี่ยงต่อบั๊กอย่าง Memory Leak", "ไม่มี OOP หรือฟีเจอร์ระดับสูงในตัว", "การจัดการข้อความ (String) ซับซ้อนกว่าภาษาสมัยใหม่"],
    highlight: "ภาษาอมตะที่ยังคงขับเคลื่อน OS, Microcontroller และระบบฝังตัวทั่วโลก",
    consider: "เหมาะอย่างยิ่งสำหรับปูพื้นฐานวิทยาการคอมพิวเตอร์และงาน Hardware/Embedded",
    resources: [
      { lang: "TH", name: "MarcusCode - C", url: "https://marcuscode.com/lang/c", desc: "บทเรียนภาษาไทยครอบคลุม Pointer, Array, Function และ Struct" },
      { lang: "TH", name: "ครูบาส - C Programming", url: "https://kru-bas.com/newkrubas/lessons/c.php", desc: "บทเรียนภาษาไทยเรียงตามหัวข้อพร้อมแบบฝึกหัดเข้าใจง่าย" },
      { lang: "EN", name: "Learn-C.org", url: "https://www.learn-c.org/", desc: "บทเรียนโต้ตอบที่สามารถทดลองรันโค้ด C บนเบราว์เซอร์ได้ทันที" },
      { lang: "EN", name: "Beej's Guide to C", url: "https://beej.us/guide/bgc/", desc: "หนังสือออนไลน์ฟรีที่อธิบายภาษา C อย่างละเอียดและเป็นกันเอง" },
      { lang: "EN", name: "cppreference - C", url: "https://en.cppreference.com/w/c", desc: "คลังเอกสารอ้างอิงมาตรฐานภาษา C ที่ครบถ้วนและแม่นยำที่สุด" }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    badge: "TH + EN",
    summary: "มีบทเรียนภาษาไทย เหมาะสำหรับ Game Development, Competitive Programming, Software Engineering และ Systems Programming",
    note: "LearnCpp.com เป็นหนึ่งในแหล่งเรียนรู้ที่แนะนำเป็นพิเศษ เพราะมีเนื้อหาตั้งแต่พื้นฐานไปจนถึง Modern C++ ขั้นสูง",
    history: "พัฒนาต่อยอดจากภาษา C โดย Bjarne Stroustrup ในปี 1979 เพื่อเพิ่มความสามารถด้าน Object-Oriented Programming (OOP) โดยไม่ลดทอนความเร็ว",
    pros: ["ประสิทธิภาพระดับสูงสุด เหมาะกับเกม AAA และ Competitive Programming", "มี STL (Standard Template Library) ที่ทรงพลังมาก", "รองรับหลากหลายรูปแบบการเขียน (Procedural, OOP, Generic)"],
    cons: ["ภาษาใหญ่และซับซ้อน มีรายละเอียดปลีกย่อยเยอะ", "มีโอกาสเกิดบั๊กด้านหน่วยความจำหากไม่ใช้ Modern C++", "ใช้เวลาเรียนรู้และตั้งค่าเครื่องมือนานกว่าภาษาสคริปต์"],
    highlight: "หัวใจหลักของ Game Engine ชื่อดังอย่าง Unreal Engine และระบบประมวลผลความเร็วสูง",
    consider: "แนะนำให้เรียนแนวทาง Modern C++ (C++17/20+) เพื่อให้โค้ดปลอดภัยและทันสมัย",
    resources: [
      { lang: "TH", name: "MarcusCode - C++", url: "https://marcuscode.com/lang/cpp", desc: "บทเรียนภาษาไทยอธิบายตั้งแต่ Pointer, OOP ไปจนถึงโครงสร้างข้อมูล" },
      { lang: "TH", name: "Programming.in.th", url: "https://programming.in.th/", desc: "แหล่งรวมโจทย์แข่งขันเขียนโปรแกรมและ Data Structures ภาษาไทย" },
      { lang: "EN", name: "LearnCpp.com", url: "https://www.learncpp.com/", desc: "คู่มือ Modern C++ ที่ได้รับการยอมรับว่าดีและครบถ้วนที่สุดในโลกออนไลน์" },
      { lang: "EN", name: "Learn-Cpp.org", url: "https://www.learn-cpp.org/", desc: "ฝึกเขียนและทดลองรันโค้ด C++ ออนไลน์ได้ทันที" },
      { lang: "EN", name: "cppreference - C++", url: "https://en.cppreference.com/w/", desc: "เอกสารอ้างอิงมาตรฐาน C++ ครบทุกเวอร์ชัน" }
    ]
  },
  {
    id: "go",
    name: "Go (Golang)",
    badge: "มีคอร์ส TH ฟรี",
    summary: "มีหลักสูตรภาษาไทยฟรี เหมาะสำหรับ Backend Development, Cloud, API, Microservices และ CLI",
    note: "คอร์ส Go ของ BorntoDev มีทั้งพื้นฐานภาษา Struct, Interface, Channel, HTTP และการเชื่อมต่อฐานข้อมูล",
    history: "ออกแบบโดย Robert Griesemer, Rob Pike และ Ken Thompson ที่ Google เปิดตัวในปี 2009 เพื่อแก้ปัญหาการสร้างระบบ Backend ขนาดใหญ่",
    pros: ["ไวยากรณ์เรียบง่ายมาก อ่านโค้ดคนอื่นได้เร็ว", "รองรับ Concurrency ด้วย Goroutine และ Channel ได้ยอดเยี่ยม", "Compile เร็วและสร้างไฟล์ Binary เดียวจบ Deployment ง่าย"],
    cons: ["ไม่เหมาะกับงาน UI หรือ Game Development", "การจัดการ Error (`if err != nil`) อาจดูซ้ำซากสำหรับบางคน", "ฟีเจอร์ภาษามีน้อยโดยเจตนา อาจไม่ถูกใจคนที่ชอบภาษาซับซ้อน"],
    highlight: "ภาษาหลักเบื้องหลังเครื่องมือ Cloud ระดับโลกอย่าง Docker, Kubernetes และ Terraform",
    consider: "เหมาะมากสำหรับคนที่ต้องการสร้าง Backend API ที่เร็ว เสถียร และรองรับผู้ใช้จำนวนมาก",
    resources: [
      { lang: "TH", name: "BorntoDev - Go", url: "https://school.borntodev.com/", desc: "หลักสูตรเรียน Go ฟรีใน Open Access Academy ครอบคลุมตั้งแต่พื้นฐาน" },
      { lang: "TH", name: "BorntoDev - Go 4 ชั่วโมง", url: "https://www.youtube.com/watch?v=fjEB75Xotxc", desc: "สรุปพื้นฐานภาษาไปจนถึงการสร้าง Web API และเชื่อมต่อ Database" },
      { lang: "TH", name: "Mikelopster - Go", url: "https://mikelopster.dev/", desc: "บทความและคู่มือการใช้งาน Go ในโปรเจกต์จริงเป็นภาษาไทย" },
      { lang: "EN", name: "A Tour of Go", url: "https://go.dev/tour/", desc: "บทเรียนโต้ตอบออนไลน์ทางการจากทีมผู้พัฒนา Go" },
      { lang: "EN", name: "Go by Example", url: "https://gobyexample.com/", desc: "เรียนรู้ Go แบบกระชับผ่านตัวอย่างโค้ดที่ใช้งานได้จริง" },
      { lang: "EN", name: "Exercism Go", url: "https://exercism.org/tracks/go", desc: "ชุดแบบฝึกหัดพัฒนาทักษะการเขียน Go อย่างเป็นระบบ" }
    ]
  },
  {
    id: "typescript",
    name: "TypeScript",
    badge: "TH + EN",
    summary: "มีบทเรียนภาษาไทย เหมาะสำหรับ Frontend, Backend, Web Applications และโปรเจกต์ JavaScript ขนาดใหญ่",
    note: "คู่มือทางการของ TypeScript มีเนื้อหาสำคัญทั้ง Basic Types, Generics, Classes, Modules และ Type Manipulation",
    history: "พัฒนาโดย Microsoft และเปิดตัวในปี 2012 เพื่อเพิ่มระบบ Static Typing ให้กับ JavaScript ช่วยลดบั๊กในโปรเจกต์เว็บขนาดใหญ่",
    pros: ["ตรวจจับข้อผิดพลาดได้ตั้งแต่ตอนเขียนโค้ด (Compile-time)", "Autocomplete และเอกสารใน IDE แม่นยำมาก", "ใช้งานร่วมกับโค้ดและ Library ของ JavaScript ได้ 100%"],
    cons: ["ต้องผ่านขั้นตอน Compile/Transpile เป็น JavaScript ก่อนรัน", "โค้ดยาวขึ้นเล็กน้อยเพราะต้องกำหนด Type", "แนวคิด Generics ขั้นสูงอาจต้องใช้เวลาทำความเข้าใจ"],
    highlight: "กลายเป็นมาตรฐานใหม่ของอุตสาหกรรมในการพัฒนา Web App ขนาดกลางถึงใหญ่",
    consider: "ควรมีพื้นฐาน JavaScript มาก่อน จะช่วยให้เข้าใจประโยชน์ของ TypeScript ได้ชัดเจนขึ้น",
    resources: [
      { lang: "TH", name: "MarcusCode - TypeScript", url: "https://marcuscode.com/lang/typescript", desc: "บทเรียนภาษาไทยครอบคลุมตั้งแต่พื้นฐานไปจนถึง OOP" },
      { lang: "TH", name: "BorntoDev School", url: "https://school.borntodev.com/", desc: "มีคอร์ส Get Started with TypeScript ให้เรียนฟรี" },
      { lang: "EN", name: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", desc: "คู่มือทางการจาก Microsoft ครอบคลุมครบทุกฟีเจอร์สำคัญ" },
      { lang: "EN", name: "Exercism TypeScript", url: "https://exercism.org/tracks/typescript", desc: "ฝึกเขียน TypeScript ผ่านโจทย์และคำแนะนำจาก Mentor" }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    badge: "TH + EN จำนวนมาก",
    summary: "มีแหล่งเรียนรู้ทั้งไทยและอังกฤษจำนวนมาก เหมาะสำหรับ Web Development, Frontend, Backend, Full-stack และ Application Development",
    note: "JavaScript.info เป็นแหล่งเรียนรู้ที่ดีสำหรับคนที่ต้องการศึกษาต่อเนื่อง ส่วน MDN เหมาะสำหรับใช้เป็นเอกสารอ้างอิงระยะยาว",
    history: "สร้างขึ้นโดย Brendan Eich ในปี 1995 ใช้เวลาเพียง 10 วันเพื่อทำให้หน้าเว็บสามารถโต้ตอบกับผู้ใช้ได้ และปัจจุบันรันได้ทุกที่ทั้งเบราว์เซอร์และเซิร์ฟเวอร์",
    pros: ["ภาษาเดียวที่ทำงานได้บนทุกเว็บเบราว์เซอร์โดยไม่ต้องติดตั้งอะไรเพิ่ม", "ทำได้ทั้ง Frontend, Backend (Node.js) และ Mobile App", "มีชุมชนและแพ็กเกจ (npm) ใหญ่ที่สุดในโลก"],
    cons: ["ระบบ Dynamic Type อาจทำให้เกิดบั๊กแปลกๆ หากไม่ระวัง", "Ecosystem เปลี่ยนแปลงเร็ว มี Framework ใหม่เกิดขึ้นตลอดเวลา", "พฤติกรรมของ `this` และการแปลงชนิดข้อมูลอาจชวนสับสน"],
    highlight: "ภาษาที่เป็นหัวใจของโลกเว็บยุคใหม่ และมีโอกาสทางสายอาชีพกว้างมาก",
    consider: "ควรฝึกพื้นฐาน Vanilla JavaScript (ES6+) ให้แน่นก่อนกระโดดไปเรียน Framework",
    resources: [
      { lang: "TH", name: "MarcusCode - JavaScript", url: "https://marcuscode.com/lang/javascript", desc: "บทเรียนภาษาไทยครบตั้งแต่พื้นฐาน DOM ไปจนถึง OOP" },
      { lang: "TH", name: "BorntoDev - JavaScript", url: "https://school.borntodev.com/", desc: "หลักสูตร Introduction to JavaScript เรียนฟรีสำหรับผู้เริ่มต้น" },
      { lang: "TH", name: "Mikelopster", url: "https://mikelopster.dev/", desc: "บทความและบทเรียน JavaScript และ Web Dev เชิงปฏิบัติภาษาไทย" },
      { lang: "EN", name: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", desc: "คู่มืออ้างอิงมาตรฐานโลกที่ละเอียดและเชื่อถือได้ที่สุด" },
      { lang: "EN", name: "JavaScript.info", url: "https://javascript.info/", desc: "คอร์สอ่านฟรีตั้งแต่พื้นฐานจนถึงหัวข้อขั้นสูงที่อธิบายเป็นระบบมาก" },
      { lang: "EN", name: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/", desc: "เรียนรู้ผ่านการลงมือเขียนโค้ดและทำโปรเจกต์จริงฟรี 100%" },
      { lang: "EN", name: "Exercism JavaScript", url: "https://exercism.org/tracks/javascript", desc: "ฝึกแก้โจทย์ JavaScript พร้อมระบบตรวจสอบโค้ด" }
    ]
  },
  {
    id: "luau",
    name: "Luau",
    badge: "EN เป็นหลัก",
    summary: "เน้นภาษาอังกฤษ เหมาะสำหรับ Roblox Studio และ Game Development",
    note: "Roblox Creator Hub มีบทเรียนเรื่อง Variables, Functions, Events, Conditionals, Loops, Arrays และ Dictionaries",
    history: "พัฒนาต่อยอดจากภาษา Lua โดยบริษัท Roblox เพื่อเพิ่มประสิทธิภาพความเร็วและความปลอดภัยด้าน Type สำหรับการพัฒนาเกมบนแพลตฟอร์ม Roblox",
    pros: ["ไวยากรณ์สั้น กระชับ เข้าใจง่ายสำหรับผู้เริ่มทำเกม", "ผสานเข้ากับ Roblox Studio ได้สมบูรณ์แบบ ทดสอบเกมได้ทันที", "เร็วและปลอดภัยกว่า Lua ดั้งเดิม"],
    cons: ["ใช้งานเฉพาะกลุ่ม (ส่วนใหญ่อยู่ใน Roblox Ecosystem)", "แหล่งเรียนรู้ภาษาไทยที่เป็นระบบยังมีน้อย", "หากต้องการย้ายไปทำเกมบน Engine อื่นต้องเรียนภาษาใหม่ เช่น C# หรือ C++"],
    highlight: "ประตูบานแรกที่สนุกที่สุดสำหรับคนที่อยากสร้างเกมออนไลน์ที่มีผู้เล่นจริงบน Roblox",
    consider: "เหมาะกับผู้ที่สนใจสาย Game Development บน Roblox โดยเฉพาะ",
    resources: [
      { lang: "EN", name: "Roblox Creator Hub - Luau", url: "https://create.roblox.com/docs/luau", desc: "เอกสารทางการสำหรับเรียนรู้ภาษา Luau และ API ของ Roblox" },
      { lang: "EN", name: "Coding Fundamentals", url: "https://create.roblox.com/docs/tutorials/fundamentals/coding-1/coding-fundamentals", desc: "บทเรียนพื้นฐานการเขียนโค้ดบน Roblox Studio" },
      { lang: "EN", name: "Introduction to Coding", url: "https://create.roblox.com/docs/tutorials/use-case-tutorials/scripting/basic-scripting/intro-to-scripting", desc: "แนะนำการเริ่มต้นเขียนสคริปต์สร้างเกมอย่างเป็นขั้นตอน" },
      { lang: "EN", name: "Luau GitHub", url: "https://github.com/luau-lang/luau", desc: "ซอร์สโค้ดและเอกสารเชิงลึกของภาษา Luau" }
    ]
  },
  {
    id: "html",
    name: "HTML",
    badge: "TH + EN",
    summary: "มีหลักสูตรภาษาไทย เหมาะสำหรับผู้เริ่มต้นพัฒนาเว็บไซต์และเรียนรู้โครงสร้างของเว็บ",
    note: "MDN มีหลักสูตรด้าน HTML และ CSS ที่ครอบคลุมทั้งโครงสร้างหน้าเว็บ การจัดรูปแบบข้อความ การจัด Layout และ Responsive Design",
    history: "คิดค้นโดย Tim Berners-Lee ในปี 1991 เพื่อใช้เชื่อมโยงและแสดงผลเอกสารบน World Wide Web (ไม่ใช่ภาษาโปรแกรมเชิงตรรกะ แต่เป็น Markup Language)",
    pros: ["เรียนรู้ง่ายที่สุด เห็นผลลัพธ์บนเบราว์เซอร์ได้ทันที", "เป็นโครงสร้างหลักที่ทุกเว็บไซต์บนโลกต้องใช้", "ช่วยให้เข้าใจหลักการ Accessibility และ SEO"],
    cons: ["ไม่สามารถคำนวณหรือสร้างตรรกะซับซ้อนได้ด้วยตัวเอง", "ต้องใช้งานคู่กับ CSS และ JavaScript เพื่อให้เว็บสวยและโต้ตอบได้"],
    highlight: "ก้าวแรกที่สำคัญที่สุดของการเป็น Web Developer",
    consider: "ควรฝึกใช้ Semantic HTML เช่น `<header>`, `<main>`, `<section>` เพื่อโครงสร้างเว็บที่ดี",
    resources: [
      { lang: "TH", name: "BorntoDev - HTML5", url: "https://school.borntodev.com/", desc: "คอร์สเรียนฟรีพื้นฐาน HTML5 และ CSS3 ภาษาไทย" },
      { lang: "TH", name: "Free Programming Books - Thai", url: "https://github.com/EbookFoundation/free-programming-books", desc: "แหล่งรวมลิงก์หนังสือและเอกสารเรียนเขียนเว็บฟรีภาษาไทย" },
      { lang: "EN", name: "MDN HTML Learning", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML", desc: "คู่มือโครงสร้างเว็บมาตรฐานสากลจาก Mozilla" },
      { lang: "EN", name: "freeCodeCamp - HTML", url: "https://www.freecodecamp.org/learn/", desc: "ฝึกสร้างหน้าเว็บทีละสเต็ปผ่านแบบฝึกหัดออนไลน์" },
      { lang: "EN", name: "W3Schools HTML", url: "https://www.w3schools.com/html/", desc: "เรียนรู้ไวด้วยตัวอย่างโค้ดที่แก้และรันดูผลได้ทันที" }
    ]
  },
  {
    id: "css",
    name: "CSS",
    badge: "TH + EN",
    summary: "มีหลักสูตรภาษาไทย เหมาะสำหรับการตกแต่งเว็บไซต์ การจัด Layout, Responsive Design และ Animation",
    note: "MDN มีหลักสูตรด้าน HTML และ CSS ที่ครอบคลุมทั้งโครงสร้างหน้าเว็บ การจัดรูปแบบข้อความ การจัด Layout และ Responsive Design",
    history: "เสนอโดย Håkon Wium Lie ในปี 1994 เพื่อแยกส่วนการตกแต่งหน้าตาเว็บไซต์ออกจากโครงสร้าง HTML ทำให้ดูแลและปรับแต่งดีไซน์ได้ง่ายขึ้น",
    pros: ["เนรมิตหน้าเว็บให้สวยงาม ทันสมัย และรองรับทุกหน้าจอ (Responsive)", "สร้าง Animation และ Transition ได้ลื่นไหลโดยไม่ต้องพึ่ง JS", "มีระบบ Flexbox และ CSS Grid ที่จัด Layout ได้ทรงพลังมาก"],
    cons: ["การจัดการ CSS ในโปรเจกต์ใหญ่อาจรกและซ้อนทับกันได้หากไม่มีระบบ", "พฤติกรรมของบางคุณสมบัติอาจแตกต่างกันเล็กน้อยในแต่ละเบราว์เซอร์"],
    highlight: "เครื่องมือสร้างประสบการณ์ผู้ใช้ (UI/UX) ที่ทำให้เว็บไซต์โดดเด่นและน่าใช้งาน",
    consider: "ฝึก Flexbox และ Grid ให้คล่อง จะช่วยให้จัดหน้าเว็บได้เร็วขึ้นหลายเท่า",
    resources: [
      { lang: "TH", name: "BorntoDev - CSS", url: "https://school.borntodev.com/", desc: "เรียน CSS ร่วมกับ HTML5 ฟรีตั้งแต่พื้นฐานการจัดสีและ Layout" },
      { lang: "TH", name: "Free Programming Books - Thai", url: "https://github.com/EbookFoundation/free-programming-books", desc: "แหล่งรวมหนังสือและคู่มือการออกแบบเว็บภาษาไทย" },
      { lang: "EN", name: "MDN CSS Learning", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS", desc: "คู่มือเจาะลึก Selector, Box Model, Flexbox และ Grid" },
      { lang: "EN", name: "web.dev - Learn CSS", url: "https://web.dev/learn/css/", desc: "หลักสูตร CSS สมัยใหม่จากทีม Google ที่อธิบายภาพชัดเจนมาก" },
      { lang: "EN", name: "W3Schools CSS", url: "https://www.w3schools.com/css/", desc: "คู่มือค้นหา Property และทดลองปรับแต่งสไตล์ได้ทันที" }
    ]
  }
];
