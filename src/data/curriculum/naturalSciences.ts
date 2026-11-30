import type { Course } from './types.ts';

export const naturalScienceCourses: Record<string, Course> = {
physics_1: { 
    coords: { x: 73.09, y: 3.8, w: 5.83, h: 5.21 }, 
    content: {
      titleEn: "Physics 1", titleAr: "فيزياء 1", credits: 3,
      books: [
        { label: "Physics for Scientists and Engineers 9ed", 
         url: "https://ia601005.us.archive.org/34/items/SerwayJewettPhysicsForScientistsAndEngineersWithModernPhysics9ed/Serway%20&%20Jewett%20-%20Physics%20for%20Scientists%20and%20Engineers%20with%20Modern%20Physics%209ed.pdf",
         coverUrl: "/BooksCover/physics-cover.webp" 
        },
        { label: "Physics Solutions Manual",
         url: "https://dn790006.ca.archive.org/0/items/SerwayJewettPhysicsForScientistsAndEngineersWithModernPhysics9ed/Serway%20&%20Jewett%20-%20Physics%20for%20Scientists%20and%20Engineers%20with%20Modern%20Physics%209ed%20[solutions].pdf",
         coverUrl: "/BooksCover/PhysicsSolution-cover.webp" ,
         isSolution: true
        }
      ],
      videos: [
        { label: "Dr. Ahmed Awad", url: "https://youtube.com/playlist?list=PLxRkgs4bYI6_CQSgywl7YKsjI6HT_8blD&si=qpyRcGcIU9_nnjDv" },
        { label: "Eng. Hussam Alzamel", url: "https://youtube.com/playlist?list=PL1GsKyC4pE5XJ-xd3Uue5F23R07zOEY_h&si=nErmWaaDlG1ECrJf" }
      ],
      summaries: [
        { label: "Summary of Laws", url: "/physics1/ملخصات/Summary of the Laws of General Physics 101.pdf" },
        { label: "General Summary", url: "/physics1/ملخصات/ملخص فيزياء 1.pdf" },
        {
          label: "Dr. Ziad Slides",
          type: 'folder',
          items: [
            { label: "Chapter 1", url: "/physics1/سلايدات د.زياد/chapter1.pdf" },
            { label: "Problems Ch1", url: "/physics1/سلايدات د.زياد/proplems chapter 1 (1).pdf" },
            { label: "Chapter 2", url: "/physics1/سلايدات د.زياد/chapter2.pdf" },
            { label: "Problems Ch2", url: "/physics1/سلايدات د.زياد/problems chapter 2 (1).pdf" },
            { label: "Chapter 3", url: "/physics1/سلايدات د.زياد/chapter3.pdf" },
            { label: "Problems Ch3", url: "/physics1/سلايدات د.زياد/proplems chapter 3.pdf" },
            { label: "Chapter 4", url: "/physics1/سلايدات د.زياد/chapter4.pdf" },
            { label: "Problems Ch4", url: "/physics1/سلايدات د.زياد/proplems chapter 4.pdf" },
            { label: "Chapter 5", url: "/physics1/سلايدات د.زياد/Chapter5.pdf" },
            { label: "Problems Ch5", url: "/physics1/سلايدات د.زياد/proplems chapter 5.pdf" },
            { label: "Chapter 6", url: "/physics1/سلايدات د.زياد/Chapter6.pdf" },
            { label: "Chapter 7", url: "/physics1/سلايدات د.زياد/Chapter7.pdf" },
            { label: "Problems Ch7", url: "/physics1/سلايدات د.زياد/proplems chapter 7.pdf" },
            { label: "Chapter 8", url: "/physics1/سلايدات د.زياد/Chapter8.pdf" },
            { label: "Problems Ch8", url: "/physics1/سلايدات د.زياد/proplems chapter 8.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2023", url: "/physics1/سنوات/Mid Exam 2023-2024 A.pdf" },
        { label: "2023", url: "/physics1/سنوات/Mid Exam 2023-2024 B.pdf" }
      ], 
      final: [
        { label: "Final", url: "/physics1/سنوات/Final physics.pdf" },
        { label: "Final", url: "/physics1/سنوات/Physics final exam.pdf" },
        { label: "Final", url: "/physics1/سنوات/100_laws_of_motion_practice_questions.pdf" }
      ]
    } 
  },
physics_2: { 
    coords: { x: 73.39, y: 14.62, w: 5.53, h: 5.4 }, 
    content: {
      titleEn: "Physics 2", titleAr: "فيزياء 2", credits: 3,
      books: [
        { 
          label: "Physics for Scientists and Engineers 9ed",
          url: "https://ia601005.us.archive.org/34/items/SerwayJewettPhysicsForScientistsAndEngineersWithModernPhysics9ed/Serway%20&%20Jewett%20-%20Physics%20for%20Scientists%20and%20Engineers%20with%20Modern%20Physics%209ed.pdf",
          coverUrl: "/BooksCover/physics-cover.webp" 
        },
        { 
          label: "Physics Solutions Manual", 
          url: "https://dn790006.ca.archive.org/0/items/SerwayJewettPhysicsForScientistsAndEngineersWithModernPhysics9ed/Serway%20&%20Jewett%20-%20Physics%20for%20Scientists%20and%20Engineers%20with%20Modern%20Physics%209ed%20[solutions].pdf", 
          coverUrl: "/BooksCover/PhysicsSolution-cover.webp",
          isSolution: true
        }
      ],
      summaries: [
        { label: "Formulas Summary", url: "/physics2/summaries/Physics2-Formulas-Summary.pdf" },
        { label: "Full Summary Dr. Sokainah", url: "/physics2/summaries/Physics2-Full-Summary-Dr-Sokainah.pdf" },
        { label: "Summary Dr. Ahmed Awad", url: "/physics2/summaries/Physics2-Summary-Dr-Ahmed-Awad.pdf" },
        { label: "Summary Student Aws", url: "/physics2/summaries/Physics2-Summary-Student-Aws.pdf" },
        {
          label: "Dr. Wasan Slides",
          type: 'folder',
          items: [
            { label: "Chapter 23", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch23.pdf" },
            { label: "Chapter 23 Problems", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch23-Problems.pdf" },
            { label: "Chapter 24", url: "/physics2/summaries/Physics2-summaries-Slides-Dr-Wasan-Ch24.pdf" },
            { label: "Chapter 24 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch24-Problems-Solved.pdf" },
            { label: "Chapter 25", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch25.pdf" },
            { label: "Chapter 25 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch25-Problems-Solved.pdf" },
            { label: "Chapter 26", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch26.pdf" },
            { label: "Chapter 26 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch26-Problems-Solved.pdf" },
            { label: "Chapter 27", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch27.pdf" },
            { label: "Chapter 27 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch27-Problems-Solved.pdf" },
            { label: "Chapter 28", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch28.pdf" },
            { label: "Chapter 28 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Wasan-Ch28-Problems-Solved.pdf" }
          ]
        },
        {
          label: "Dr. Ziad Slides",
          type: 'folder',
          items: [
            { label: "Chapter 23", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch23.pdf" },
            { label: "Chapter 23 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch23-Problems-Solved.pdf" },
            { label: "Chapter 24", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch24.pdf" },
            { label: "Chapter 24 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch24-Problems-Solved.pdf" },
            { label: "Chapter 25", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch25.pdf" },
            { label: "Chapter 25 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch25-Problems-Solved.pdf" },
            { label: "Chapter 26", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch26.pdf" },
            { label: "Chapter 26 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch26-Problems-Solved.pdf" },
            { label: "Chapter 27", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch27.pdf" },
            { label: "Chapter 27 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch27-Problems-Solved.pdf" },
            { label: "Chapter 28", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch28.pdf" },
            { label: "Chapter 28 Problems Solved", url: "/physics2/summaries/Physics2-Slides-Dr-Ziad-Ch28-Problems-Solved.pdf" }
          ]
        }
      ], 
      videos: [
        { label: "Anas Majdi", url: "https://www.youtube.com/playlist?list=PLDrXseE-DVt4" },
        { label: "Ahmed Awad", url: "https://youtube.com/playlist?list=PLGfzCRt_uWkeed0GtFGOvXvtkhihL2b2z&si=HRcHAXB3u8EdMUT3" }
      ], 
      mid: [
        { label: "2026", url: "/physics2/Past-Papers/Mid/Mid-2026-Semester2.pdf" },
        { label: "2025", url: "/physics2/Past-Papers/Mid/Mid-2025-Semester2.pdf" },
        { label: "Mid", url: "/physics2/Past-Papers/Mid/Mid-Compiled-Paper-Years.pdf" }
      ], 
      final: [
        { label: "2026", url: "/physics2/Past-Papers/Final/Final-2026.pdf" },
        { label: "2024", url: "/physics2/Past-Papers/Final/Final-2024-Semester2.pdf" }
      ]
    } 
  },
physics_lab: { 
    coords: { x: 62.55, y: 14.01, w: 6.73, h: 6.21 }, 
    content: {
      titleEn: "Physics Lab", titleAr: "مختبر فيزياء عامة", credits: 1,
      books: [
        { 
          label: "Solved Lab Manual All Experiments", 
          url: "/Physics-Lab/Books/Solved-Lab-Manual-All-Experiments.pdf", 
          coverUrl: "/BooksCover/Physics-lab.webp",
          isSolution: true
        },
        { 
          label: "Solved Lab Reports Final", 
          url: "/Physics-Lab/Books/Solved-Lab-Reports-Final.pdf", 
          coverUrl: "/BooksCover/Physics-lab.webp",
          isSolution: true
        },
        { 
          label: "Solved Lab Reports Mid", 
          url: "/Physics-Lab/Books/Solved-Lab-Reports-Mid.pdf", 
          coverUrl: "/BooksCover/Physics-lab.webp",
          isSolution: true
        }
      ], 
      summaries: [
        { label: "Experiments Explained Dr Anwar Al Shishani", url: "/Physics-Lab/Summaries/Experiments-Explained-Dr-Anwar-Al-Shishani.pdf" },
        { label: "Experiments Explained Moh Ali", url: "/Physics-Lab/Summaries/Experiments-Explained-Moh-Ali.pdf" },
        { label: "Formulas Summary Short", url: "/Physics-Lab/Summaries/Formulas-Summary-Short.pdf" },
        { label: "Formulas Summary", url: "/Physics-Lab/Summaries/Formulas-Summary.pdf" },
        { label: "Summary Dr Anwar Al Shishani", url: "/Physics-Lab/Summaries/Summary-Dr-Anwar-Al-Shishani.pdf" },
        { label: "Summary Hussam Zamel", url: "/Physics-Lab/Summaries/Summary-Hussam-Zamel.pdf" }
      ], 
      videos: [
        { label: "ENG.Husam zamel", url: "https://youtube.com/playlist?list=PL1GsKyC4pE5V61WBjFGUbVRFSiaAHmkYL&si=IzvI6VmHnL9FEZ7u" }
      ], 
      mid: [
        { label: "2026", url: "/Physics-Lab/Past-Papers/Mid/Mid-Paper-Scan-2026.pdf" },
        { label: "2024", url: "/Physics-Lab/Past-Papers/Mid/Mid-2024-Questions.pdf" },
        { label: "2023", url: "/Physics-Lab/Past-Papers/Mid/Mid-2023-Term2.pdf" },
        { label: "2022", url: "/Physics-Lab/Past-Papers/Mid/Mid-2022-Term2.pdf" },
        { label: "Screen", url: "/Physics-Lab/Past-Papers/Mid/Mid-Screens-Part-1.pdf" },
        { label: "Screen", url: "/Physics-Lab/Past-Papers/Mid/Mid-Screens-Part-2.pdf" },
        { label: "Screen", url: "/Physics-Lab/Past-Papers/Mid/Mid-Screens.pdf" },
        { label: "Mid", url: "/Physics-Lab/Past-Papers/Mid/Mid-Lab-1B.pdf" },
        { label: "Mid", url: "/Physics-Lab/Past-Papers/Mid/Mid-Paper-New.pdf" }
      ], 
      final: [
        { label: "2022", url: "/Physics-Lab/Past-Papers/Final/Final-2022-Term2.pdf" },
        { label: "Screen", url: "/Physics-Lab/Past-Papers/Final/Final-Screens-1.pdf" },
        { label: "Screen", url: "/Physics-Lab/Past-Papers/Final/Final-Screens-2.pdf" },
        { label: "Final", url: "/Physics-Lab/Past-Papers/Final/Final-Exam-A.pdf" },
        { label: "Final", url: "/Physics-Lab/Past-Papers/Final/Final-New.pdf" },
        { label: "Final", url: "/Physics-Lab/Past-Papers/Final/Final-Online.pdf" },
        { label: "Final", url: "/Physics-Lab/Past-Papers/Final/Final-Questions-Solved.pdf" }
      ]
    } 
  },
gen_chemistry: { 
    coords: { x: 91.77, y: 3.6, w: 5.42, h: 5.01 }, 
    content: {
      titleEn: "General Chemistry", 
      titleAr: "الكيمياء العامة", 
      credits: 3,
      
      // 1. Books
      books: [
        { 
          label: "Chemistry Textbook", 
          url: "/Chemistry/Books/Chemistry1-Textbook.pdf", 
          coverUrl: "/BooksCover/Chemistry1-Textbook.webp" 
        },
        { 
          label: "Solutions Manual", 
          url: "/Chemistry/Books/Chemistry1-Textbook-Solutions.pdf", 
          coverUrl: "/BooksCover/Chemistry1-Textbook.webp", 
          isSolution: true 
        }
      ], 
      
      // 2. Videos
      videos: [
        { label: "Dr. Reem", url: "https://youtube.com/playlist?list=PLFUszXtJ26-4YwfUoCy64U3TUeiLT7sLZ&si=-wbaVMIWTLPRiJXA" },
        { label: "Midterm Revision - Dr. Reem", url: "https://youtube.com/playlist?list=PLFUszXtJ26-7BXY4hepzQgQibP6bSc1Vs&si=sB0ZSuKs9YTFTlRC" }
      ],

      // 3. Summaries & Notes
      summaries: [
        { label: "Dr. Reem", url: "/Chemistry/Summaries/Chemistry1-Slides-Dr-Reem.pdf" },
        { label: "Dr. Heba", url: "/Chemistry/Summaries/Chemistry1-Slides-Dr-Heba.pdf" },
        { label: "Dr. Ali", url: "/Chemistry/Summaries/Chemistry1-Slides-Dr-Ali.pdf" },
        { label: "Dr. Mansour Notes", url: "/Chemistry/Summaries/Chemistry1-Notes-Dr-Mansour.pdf" },
        { label: "SPU Summary", url: "/Chemistry/Summaries/Chemistry1-SPU-Summary.pdf" },
        { label: "Formulas Summary (2021)", url: "/Chemistry/Summaries/Chemistry1-Formulas-Summary-2021.pdf" },
        { label: "Formulas Summary", url: "/Chemistry/Summaries/Chemistry1-Formulas-Summary.pdf" }
      ], 
      
      // 4. Mid Exams (مرتبة تنازلياً)
      mid: [
        { label: "Screen", url: "/Chemistry/Past-Papers/Mid/Mid-Screens-Solved.pdf" },
        { label: "2018", url: "/Chemistry/Past-Papers/Mid/Mid-2018-Semester1.pdf" },
        { label: "Mid", url: "/Chemistry/Past-Papers/Mid/Mid-Online-Questions.pdf" },
        { label: "Mid", url: "/Chemistry/Past-Papers/Mid/Mid-Question-Bank.pdf" },
        { label: "Mid", url: "/Chemistry/Past-Papers/Mid/Mid-Compiled-Question-Bank.pdf" }
      ], 
      
      // 5. Final Exams (مرتبة تنازلياً)
      final: [
        { label: "2024", url: "/Chemistry/Past-Papers/Final/Final-2024-Paper-4.pdf" },
        { label: "2023", url: "/Chemistry/Past-Papers/Final/Final-2023-Paper-3.pdf" },
        { label: "2023", url: "/Chemistry/Past-Papers/Final/Final-2023-Paper-2.pdf" },
        { label: "2016", url: "/Chemistry/Past-Papers/Final/Final-2016-Semester1.pdf" },
        { label: "2011", url: "/Chemistry/Past-Papers/Final/Final-2011-2014.pdf" },
        { label: "Final", url: "/Chemistry/Past-Papers/Final/Final-Paper-1.pdf" },
        { label: "Final", url: "/Chemistry/Past-Papers/Final/Final-Paper-Part-3-Compilation.pdf" },
        { label: "Final", url: "/Chemistry/Past-Papers/Final/Final-Electronic-Part-1-Compilation.pdf" }
      ]
    } 
  },
chem_lab: { 
    coords: { x: 91.27, y: 15.02, w: 6.72, h: 4.8 }, 
    content: {
      titleEn: "Chemistry Lab", titleAr: "مختبر الكيمياء العامة", credits: 1,
      books: [
        { 
          label: "Chemistry Lab Manual", 
          url: "/Chemistry-Lab/Books/Chemistry-Lab-Manual.pdf", 
          coverUrl: "/BooksCover/Chemistry-Lab-Manual.webp" 
        },
      ], 
      videos: [
        { label: "Dr. Reem", url: "https://youtube.com/playlist?list=PLFUszXtJ26-6-HO1W70DC17Bhmg1vb4T3&si=q-FJHHan1n0UaHpI" },
        { label: "Dr. Heba", url: "https://youtube.com/playlist?list=PLFUszXtJ26-47CybMirDoAsPaspzgtKAW&si=ux30_zMtoYfoFLrs" }
      ],
      summaries: [
        { label: "Laws Summary", url: "/Chemistry-Lab/Summaries/Chemistry-Lab-Formulas-Summary.pdf" },
        { label: "Dr. Reem Notes", url: "/Chemistry-Lab/Summaries/Chemistry-Lab-Notes-Dr-Reem.pdf" }
      ], 
      mid: [
        { label: "2026", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2026-Summer.pdf" },
        { label: "2026", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2026-Semester2.pdf" },
        { label: "2026", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2026-Semester1.pdf" },
        { label: "2025", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2025-Model-2.pdf" },
        { label: "2025", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2025-Model-1.pdf" },
        { label: "2024", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2024-Summer.pdf" },
        { label: "2024", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2024.pdf" },
        { label: "2023", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2023-Semester1.pdf" },
        { label: "2022", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2022-2.pdf" },
        { label: "2022", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2022.pdf" },
        { label: "2021", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-2021.pdf" },
        { label: "Screen", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-Screens.pdf" },
        { label: "Mid", url: "/Chemistry-Lab/Past-Papers/Mid/Mid-Compiled-Years.pdf" }
      ], 
      final: [
        { label: "2025", url: "/Chemistry-Lab/Past-Papers/Final/Final-2025.pdf" },
        { label: "2024", url: "/Chemistry-Lab/Past-Papers/Final/Final-2024.pdf" },
        { label: "2023", url: "/Chemistry-Lab/Past-Papers/Final/Final-2023.pdf" },
        { label: "Screen", url: "/Chemistry-Lab/Past-Papers/Final/Final-Screens.pdf" },
        { label: "Final", url: "/Chemistry-Lab/Past-Papers/Final/Final-Paper-2.pdf" },
        { label: "Final", url: "/Chemistry-Lab/Past-Papers/Final/Final-Compiled-Years.pdf" },
        { label: "Final", url: "/Chemistry-Lab/Past-Papers/Final/Final-Lab-Questions-1.pdf" },
        { label: "Final", url: "/Chemistry-Lab/Past-Papers/Final/Final-Lab-Questions-2.pdf" },
        { label: "Final", url: "/Chemistry-Lab/Past-Papers/Final/Final-Question-Bank.pdf" }
      ]
    } 
  },
cpp: { 
    coords: { x: 28.64, y: 25.28, w: 5.25, h: 5.23 }, 
    content: {
      titleEn: "C++", titleAr: "البرمجة للمهندسين (C++)", credits: 3,
      books: [
        { 
          label: "C++ Course Book", 
          url: "/CPP/books/cpp-course-book.pdf", 
          coverUrl: "/BooksCover/cpp-course-book.webp" 
        },
        { 
          label: "C++ How to Program (7th Ed)", 
          url: "/CPP/books/cpp-how-to-program-7th-edition.pdf", 
          coverUrl: "/BooksCover/cpp-how-to-program-7th-edition.webp" 
        }
      ], 
      videos: [
        { label: "Adel Nasim", url: "https://youtube.com/playlist?list=PLCInYL3l2AajFAiw4s1U4QbGszcQ-rAb3&si=4wrDl-yF9NA8s0H9" },
        { label: "CNE", url: "https://youtube.com/playlist?list=PLJwCQtAhsso_YNp8gh6b6sMkNJ8XzK9AP&si=WWpyxGq95d-x4Syz" }
      ],
      summaries: [
        { label: "Solved Examples", url: "/CPP/summarize/cpp-solved-examples.pdf" },
        { label: "Examples", url: "/CPP/summarize/cpp-examples.pdf" },
        { label: "Functions Assignment", url: "/CPP/summarize/cpp-functions-assignment.pdf" },
        { label: "Eng. Samah Slides", url: "/CPP/summarize/slides-samah-programming.pdf" }
      ], 
      mid: [
        { label: "2025", url: "/CPP/past-papers/mid/mid-2025-solved.pdf" },
        { label: "Mid", url: "/CPP/past-papers/mid/mid-paper-scan.pdf" }
      ], 
      final: [
        { label: "2025", url: "/CPP/past-papers/final/final-2025-solved.pdf" },
        { label: "Screen", url: "/CPP/past-papers/final/final-past-years.pdf" }
      ]
    } 
  },
};
