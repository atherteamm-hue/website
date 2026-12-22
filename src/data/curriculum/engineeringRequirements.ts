import type { Course } from './types.ts';

export const engineeringRequirementsCourses: Record<string, Course> = {
app_arabic: { 
    coords: { x: 10.64, y: 14.82, w: 5.22, h: 5.4 }, 
    content: {
      titleEn: "Applied Arabic", 
      titleAr: "لغة عربية تطبيقية", 
      credits: 3,
      group: 'engineering-requirements',
      
      books: [
        { 
          label: "Applied Arabic Textbook", 
          url: "/arabic101/books/textbook-applied-arabic.pdf", 
          coverUrl: "/BooksCover/textbook-applied-arabic.webp",
          isArabic: true
        },
        { 
          label: "Textbook Solutions (Units 1-3)", 
          url: "/arabic101/books/textbook-solutions-units-1-2-3.pdf", 
          coverUrl: "/BooksCover/textbook-applied-arabic.webp",
          isArabic: true,
          isSolution: true
        }
      ], 
      
      summaries: [
        { label: "Book Plan By Years 2025", url: "/arabic101/summarize/book-plan-by-years-2025.pdf" },
        { label: "Study Guide - Rama Aldaifi", url: "/arabic101/summarize/study-guide-rama-aldaifi.pdf" }
      ], 
      
      videos: [], 
      
      quizzes: [],
      
      testBanks: [],
      
      mid: [
        { label: "Mid", url: "/arabic101/past-papers/mid/mid-unit-1-past-years-solved.pdf" },
        { label: "Mid", url: "/arabic101/past-papers/mid/mid-unit-2-past-years-solved.pdf" }
      ], 
      
      final: [
        { label: "Final", url: "/arabic101/past-papers/final/final-unit-3-solved.pdf" },
        { label: "Final", url: "/arabic101/past-papers/final/final-unit-4-solved.pdf" },
        { label: "Final", url: "/arabic101/past-papers/final/final-unit-5-solved.pdf" },
        { label: "Final", url: "/arabic101/past-papers/final/final-unit-6-solved.pdf" }
      ]
    } 
  },

eng_materials: { 
    coords: { x: 45.07, y: 54.76, w: 6.27, h: 6.82 }, 
    content: {
      titleEn: "Applied Engineering Materials", titleAr: "المواد الهندسية التطبيقية", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },

cpp: { 
    coords: { x: 28.64, y: 25.28, w: 5.25, h: 5.23 }, 
    content: {
      titleEn: "C++", titleAr: "البرمجة للمهندسين (++C)", credits: 3,
      group: 'engineering-requirements',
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

calculus_1: { 
    coords: { x: 35.14, y: 3.6, w: 5.22, h: 5.61 }, 
    content: {
      titleEn: "Calculus 1", 
      titleAr: "تفاضل وتكامل 1", 
      credits: 3,
      group: 'engineering-requirements',
      books: [
        { 
          label: "Calculus 10th Edition", 
          url: "/calc1/books/textbook-calculus-101-10th-edition.pdf", 
          coverUrl: "/BooksCover/textbook-calculus-101-10th-edition.webp" 
        },
        { 
          label: "Solutions Manual", 
          url: "/calc1/books/solutions-manual-calculus-101-10th-edition.pdf", 
          coverUrl: "/BooksCover/textbook-calculus-101-10th-edition.webp", 
          isSolution: true 
        }
      ], 
      summaries: [
        { label: "Ahmed Arafa Summary", url: "/calc1/summarize/summary-ahmed-arafa-calculus-101.pdf" }
      ], 
      videos: [
        { label: "Dr. Kamel Fleifel", url: "https://youtube.com/playlist?list=PLSr-OUj6vInvJL5SXMDPjhrg0YEg3ysng&si=0jjX_iMRiflQwHHC" },
        { label: "Dr. Abdellatif Yousef", url: "https://youtube.com/playlist?list=PLVlLjjK9xCyd_8kMA8F2fNmr3LefBxuOy&si=8QQGW2_kXsrAvyS4" }
      ], 
      quizzes: [],
      testBanks: [],
      mid: [
        { label: "2026", url: "/calc1/past-papers/mid/mid-2026-chapter-2-dr-maamoun.pdf" },
        { label: "2024", url: "/calc1/past-papers/mid/mid-2024-chapter-1.pdf" },
        { label: "2022", url: "/calc1/past-papers/mid/mid-2022.pdf" }
      ], 
      final: [
        { label: "2025", url: "/calc1/past-papers/final/final-2025.pdf" },
        { label: "2017", url: "/calc1/past-papers/final/final-2017-2018.pdf" },
        { label: "Final", url: "/calc1/past-papers/final/final-solved-exam-handwritten.pdf" },
        { label: "Final", url: "/calc1/past-papers/final/final-solutions-scanned-32-pages.pdf" }
      ]
    },
  },


calculus_2: { 
    coords: { x: 44.48, y: 3.8, w: 5.32, h: 5.61 }, 
    content: {
      titleEn: "Calculus 2", 
      titleAr: "تفاضل وتكامل 2", 
      credits: 3,
      group: 'engineering-requirements',
      
      books: [
        { 
          label: "Calculus Textbook", 
          url: "/calc2/Books/Calculus2-Textbook.pdf", 
          coverUrl: "/BooksCover/Calculus2-Textbook.webp" 
        },
        { 
          label: "Solutions Manual", 
          url: "/calc2/Books/Calculus2-Textbook-Solutions.pdf", 
          coverUrl: "/BooksCover/Calculus2-Textbook.webp", 
          isSolution: true 
        }
      ], 
      
      summaries: [
        { label: "Dr. Ghaleb Notes", url: "/calc2/Summaries/Calculus2-Notes-Dr-Ghaleb.pdf" },
        { label: "Iman Notes", url: "/calc2/Summaries/Calculus2-Notes-Iman.pdf" },
        { label: "Dr. Kamel Slides", url: "/calc2/Summaries/Calculus2-Slides-Dr-Kamel.pdf" }
      ], 
      
      videos: [
        { label: "Dr. Abdellatif Yousef", url: "https://youtube.com/playlist?list=PLFi1eGgZ7jfW-rAw6mDCNCB-7jCBFPZWu&si=XzlFvUEigBc1Xh5v" },
        { label: "Dr. Kamel Fleifel", url: "https://youtube.com/playlist?list=PLSr-OUj6vInu6gHD6q3LBd5jP-3LWuWtc&si=RczgkOV_bNptBzuF" }
      ], 
      
      quizzes: [],
      
      testBanks: [],
      
      mid: [
        { label: "2026", url: "/calc2/Past-Papers/Mid/Mid-2026-Summer.pdf" },
        { label: "2026", url: "/calc2/Past-Papers/Mid/Mid-2026-Semester2.pdf" },
        { label: "2025", url: "/calc2/Past-Papers/Mid/Mid-2025-Dr-Mamoun.pdf" },
        { label: "2025", url: "/calc2/Past-Papers/Mid/Mid-2025.pdf" },
        { label: "2024", url: "/calc2/Past-Papers/Mid/Mid-2024-Semester2-Answer-Key.pdf" },
        { label: "2023", url: "/calc2/Past-Papers/Mid/Mid-2023-Semester2-Solutions.pdf" },
        { label: "2023", url: "/calc2/Past-Papers/Mid/Mid-2023-Semester2.pdf" }
      ], 
      
      final: [
        { label: "2026", url: "/calc2/Past-Papers/Final/Final-2026.pdf" },
        { label: "2025", url: "/calc2/Past-Papers/Final/Final-2025-Solutions-Two-Models-Essay.pdf" },
        { label: "2024", url: "/calc2/Past-Papers/Final/Final-2024-Semester2.pdf" },
        { label: "2024", url: "/calc2/Past-Papers/Final/Final-2024-Semester1.pdf" },
        { label: "2023", url: "/calc2/Past-Papers/Final/Final-2023.pdf" },
        { label: "2020", url: "/calc2/Past-Papers/Final/Final-2020.pdf" }
      ]
    } 
  },

chem_lab: { 
    coords: { x: 91.27, y: 15.02, w: 6.72, h: 4.8 }, 
    content: {
      titleEn: "Chemistry Lab", titleAr: "مختبر الكيمياء العامة", credits: 1,
      group: 'engineering-requirements',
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

comp_skills: { 
    coords: { x: 17.77, y: 17.82, w: 6.73, h: 6 }, 
    content: {
      titleEn: "Computer Skills", titleAr: "مهارات حاسوب", credits: 1,
      group: 'engineering-requirements',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },

diff_eq: { 
    coords: { x: 26.91, y: 15.82, w: 5.22, h: 5.6 }, 
    content: {
      titleEn: "Differential Equations", titleAr: "معادلات تفاضلية", credits: 3,
      group: 'engineering-requirements',
      books: [
        { label: "Differential Equations Textbook", url: "/differential-equations/books/differential-equations-textbook.pdf", coverUrl: "/BooksCover/differential-equations-textbook.webp" },
        { label: "Elementary Differential Equations & Boundary Value Problems (Solutions)", url: "/differential-equations/books/elementary-differential-equations-boundary-value-problems-solutions.pdf", coverUrl: "/BooksCover/differential-equations-textbook.webp", isSolution: true },
      ],
      summaries: [
        { label: "Mid Summary – Ameen Sweedan", url: "/differential-equations/summarize/summary-mid-ameen-sweedan.pdf" },
        { label: "Dr. Jaafar Slides – Solutions", url: "/differential-equations/summarize/slides-solutions-jaafar.pdf" },
        { label: "Notebook – Dr. Kamel Fleifel", url: "/differential-equations/summarize/notebook-dr-kamel-fleifel.pdf" },
        { label: "Differential Equations Notebook", url: "/differential-equations/summarize/differential-equations-notebook.pdf" },
        { label: "Slides – Dr. Jaafar Al-Omari", url: "/differential-equations/summarize/slides-dr-jaafar-al-omari.pdf" },
        { label: "Slides – Dr. Shureida Al-Omari", url: "/differential-equations/summarize/slides-dr-shureida-al-omari.pdf" },
        { label: "Integration & Differentiation Laws", url: "/differential-equations/summarize/integration-and-differentiation-laws.pdf" },
        { label: "Differential Equations Book Summary", url: "/differential-equations/summarize/differential-equations-book-summary.pdf" },
        { label: "Differential Equations Summary", url: "/differential-equations/summarize/differential-equations-summary.pdf" },
      ],
      videos: [
      { label: "Abdallah anati", url: "https://youtube.com/playlist?list=PLjFOLuN4m9NYzFigTZ28QL4FNiGzi7u8j&si=2RzYqrReneZcXyzB" },
      { label: "Waseem Odeh", url: "https://youtube.com/playlist?list=PLwGy02azD1Dw7PNd6jzdYCu_SwawLTQB3&si=8Wgpco1_blf7X4HV" }
      ],
      quizzes: [],
      testBanks: [],
      mid: [
        { label: "2026", url: "/differential-equations/past-papers/mid/mid-2026.pdf" },
        { label: "2026", url: "/differential-equations/past-papers/mid/mid-summer-2026-two-models.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/mid/mid-summer-2025.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/mid/mid-2025-sem2.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/mid/mid-2025-sem2-makeup.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/mid/mid-2025-sem1.pdf" },
        { label: "2024", url: "/differential-equations/past-papers/mid/mid-summer-2024.pdf" },
        { label: "2024", url: "/differential-equations/past-papers/mid/mid-2024-sem1.pdf" },
        { label: "2024", url: "/differential-equations/past-papers/mid/mid-2024-sem2.pdf" },
        { label: "2023", url: "/differential-equations/past-papers/mid/mid-2023-sem1.pdf" },
        { label: "2023", url: "/differential-equations/past-papers/mid/mid-2023-sem2.pdf" },
        { label: "2022", url: "/differential-equations/past-papers/mid/mid-summer-2022.pdf" },
        { label: "2022", url: "/differential-equations/past-papers/mid/mid-2022.pdf" },
        { label: "2022", url: "/differential-equations/past-papers/mid/mid-2022-2.pdf" },
        { label: "2021", url: "/differential-equations/past-papers/mid/mid-2021.pdf" },
        { label: "2015", url: "/differential-equations/past-papers/mid/mid-2015.pdf" },
        { label: "2014", url: "/differential-equations/past-papers/mid/mid-2014.pdf" }
      ],
      final: [
        { label: "2026", url: "/differential-equations/past-papers/final/final-2026.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/final/final-2025.pdf" },
        { label: "2025", url: "/differential-equations/past-papers/final/final-summer-2025-dr-ghalib.pdf" },
        { label: "2024", url: "/differential-equations/past-papers/final/final-summer-2024.pdf" },
        { label: "Screen", url: "/differential-equations/past-papers/final/final-screens.pdf" },
        { label: "Final", url: "/differential-equations/past-papers/final/final.pdf" },
        { label: "Final", url: "/differential-equations/past-papers/final/final-2.pdf" }
      ]
    } 
  },

dynamic_vibration: { 
    coords: { x: 55.11, y: 25.74, w: 5.36, h: 5.68 }, 
    content: {
      titleEn: "Dynamics and Vibration", titleAr: "ديناميكا واهتزازات", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },

eng_drawing: { 
    coords: { x: 19.88, y: 3, w: 2.71, h: 8.61 }, 
    content: {
      titleEn: "Engineering Drawing", titleAr: "رسم هندسي", credits: 2,
      group: 'engineering-requirements',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },

eng_economy: { 
    coords: { x: 82.95, y: 3.44, w: 4.9, h: 7.05 }, 
    content: {
      titleEn: "Engineering Economy", titleAr: "اقتصاد هندسي", credits: 3,
      group: 'engineering-requirements',
      books: [
        { 
          label: "Engineering Economy Textbook", 
          url: "/Engineering Economy/books/textbook-engineering-economy.pdf", 
          coverUrl: "/BooksCover/textbook-engineering-economy.webp" 
        }
      ], 
      summaries: [
        { label: "Compound Interest Tables", url: "/Engineering Economy/summarize/compound-interest-tables.pdf" },
        { label: "Formulas", url: "/Engineering Economy/summarize/formulas-engineering-economy.pdf" },
        { label: "Mohamed Saeed Summary", url: "/Engineering Economy/summarize/summary-mohamed-saeed.pdf" },
        { label: "Yaseen Hassan Summary", url: "/Engineering Economy/summarize/summary-yaseen-hassan.pdf" }
      ], 
      videos: [
        { label: "Civil Team", url: "https://youtube.com/playlist?list=PLFz-6NJG8G4T2rkx0XLUHbud1iId0v0pp&si=aUhCNs-4Ap8erp8k" }
      ], 
      mid: [
        { label: "2026", url: "/Engineering Economy/past-papers/mid/mid-2026.pdf" },
        { label: "2025", url: "/Engineering Economy/past-papers/mid/mid-2025-summer.pdf" },
        { label: "Screen", url: "/Engineering Economy/past-papers/mid/mid-question-bank-screens.pdf" },
        { label: "Mid", url: "/Engineering Economy/past-papers/mid/mid-paper-scan.pdf" }
      ], 
      final: [
        { label: "2025", url: "/Engineering Economy/past-papers/final/final-2025-two-versions.pdf" },
        { label: "Screen", url: "/Engineering Economy/past-papers/final/final-question-bank-screens.pdf" },
        { label: "Final", url: "/Engineering Economy/past-papers/final/final-past-questions.pdf" }
      ]
    } 
  },

workshop: { 
    coords: { x: 26.61, y: 3, w: 6.62, h: 6.41 }, 
    content: {
      titleEn: "Engineering Workshop", titleAr: "مشاغل هندسية", credits: 1,
      group: 'engineering-requirements',
      books: [
        { 
          label: "Workshop Carpentry and Decor", 
          url: "/workshop_lab/books/Book_Workshop-Carpentry-and-Decor.pdf",
          coverUrl: "/BooksCover/Book_Workshop-Carpentry-and-Decor.webp"
        },
        { 
          label: "Workshop Electrical", 
          url: "/workshop_lab/books/Book_Workshop-Electrical.pdf",
          coverUrl: "/BooksCover/Book_Workshop-Electrical.webp"
        },
        { 
          label: "Workshop Lathe and Fitting", 
          url: "/workshop_lab/books/Book_Workshop-Lathe-and-Fitting.pdf",
          coverUrl: "/BooksCover/Book_Workshop-Lathe-and-Fitting.webp"
        },
        { 
          label: "Workshop Welding", 
          url: "/workshop_lab/books/Book_Workshop-Welding.pdf",
          coverUrl: "/BooksCover/Book_Workshop-Welding.webp"
        }
      ], 
      summaries: [
        { label: "Carpentry Summary", url: "/workshop_lab/summarize/Summary_Carpentry.pdf" },
        { label: "Electrical Theory Summary", url: "/workshop_lab/summarize/Summary_Electrical-Theory.pdf" },
        { label: "Lathe Theory Summary", url: "/workshop_lab/summarize/Summary_Lathe-Theory.pdf" },
        { label: "Welding Theory Summary", url: "/workshop_lab/summarize/Summary_Welding-Theory.pdf" }
      ], 
      videos: [], 
      mid: [], 
      final: [
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-1.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-2.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-3.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-4.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-5.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-6.pdf" },
        { label: "Final", url: "/workshop_lab/past papers/Past-Papers_Workshop-7.pdf" }
      ]
    } 
  },

english_1: { 
    coords: { x: 2.21, y: 4, w: 5.32, h: 5.21 }, 
    content: {
      titleEn: "English 1", 
      titleAr: "لغة إنجليزية 1", 
      credits: 3,
      group: 'engineering-requirements',
      books: [
        { label: "English 101 Textbook", url: "/english101/books/textbook-english-101.pdf", coverUrl: "/BooksCover/textbook-english-101.webp" },
        { label: "Textbook Solutions", url: "/english101/books/textbook-solutions.pdf", coverUrl: "/BooksCover/textbook-english-101.webp", isSolution: true }
      ], 
      summaries: [
        { label: "Grammar Summary", url: "/english101/summarize/grammar-summary.pdf" },
        { label: "Study Guide (DOCX)", url: "/english101/summarize/study-guide-videos.docx" },
        { label: "English 101 Summary", url: "/english101/summarize/summary-english-101.pdf" }
      ], 
      videos: [
        { label: "Dr. Raghda AlSharabati", url: "https://youtube.com/playlist?list=PL2ZbvaoJe0oSXhkaBMp6EuTygRGgAxU5g&si=P7lQBt9BCTraFk97" },
      ], 
      mid: [
        { label: "Mid", url: "/english101/past-papers/mid/mid-unit-1-solved.pdf" },
        { label: "Mid", url: "/english101/past-papers/mid/mid-unit-2-solved.pdf" },
        { label: "Mid", url: "/english101/past-papers/mid/mid-unit-3-solved.pdf" }
      ], 
      final: [
        { label: "Final", url: "/english101/past-papers/final/final-unit-4-solved.pdf" },
        { label: "Final", url: "/english101/past-papers/final/final-unit-5-solved.pdf" },
        { label: "Final", url: "/english101/past-papers/final/final-unit-6-solved.pdf" }
      ]
    },
  },


english_2: { 
    coords: { x: 2.31, y: 15.42, w: 5.22, h: 5.2 }, 
    content: {
      titleEn: "English 2", 
      titleAr: "لغة إنجليزية 2", 
      credits: 3,
      group: 'engineering-requirements',
      books: [
        { label: "English 102 Textbook", url: "/english102/books/textbook-english-102.pdf", coverUrl: "/BooksCover/textbook-english-102.webp" },
        { label: "Textbook Solutions", url: "/english102/books/textbook-solutions.pdf", coverUrl: "/BooksCover/textbook-english-102.webp", isSolution: true }
      ], 
      summaries: [
        { label: "Grammar Summary", url: "/english102/summarize/grammar-summary.pdf" },
        { label: "Study Guide (DOCX)", url: "/english102/summarize/study-guide-videos.docx" },
        { label: "Vocabulary Meanings", url: "/english102/summarize/vocabulary-meanings.pdf" }
      ], 
      videos: [
        { label: "Dr. Raghda AlSharabati", url: "https://youtube.com/playlist?list=PL2ZbvaoJe0oTIivT7eXW0xH6OlhdWFIYp&si=HoR3fwzvHv56c2vj" },
      ], 
      mid: [
        { label: "Mid", url: "/english102/past-papers/mid/mid-unit-1-solved.pdf" },
        { label: "Mid", url: "/english102/past-papers/mid/mid-unit-2-solved.pdf" }
      ], 
      final: [
        { label: "Final", url: "/english102/past-papers/final/final-unit-3-solved.pdf" },
        { label: "Final", url: "/english102/past-papers/final/final-unit-4-solved.pdf" },
        { label: "Final", url: "/english102/past-papers/final/final-unit-5-solved.pdf" }
      ]
    } 
  },

gen_chemistry: { 
    coords: { x: 91.77, y: 3.6, w: 5.42, h: 5.01 }, 
    content: {
      titleEn: "General Chemistry", 
      titleAr: "الكيمياء العامة", 
      credits: 3,
      group: 'engineering-requirements',
      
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

innovation: { 
    coords: { x: 11.55, y: 25.03, w: 3.41, h: 8.4 }, 
    content: {
      titleEn: "Innovation", titleAr: "الريادة والابتكار", credits: 2,
      group: 'engineering-requirements',
      books: [
        { 
          label: "Innovation Textbook", 
          url: "/Innovation-Organized/Books/Innovation-Textbook.pdf", 
          coverUrl: "/BooksCover/Innovation-Textbook.webp",
          isArabic: true // بفرض إنه الكتاب بالعربي بما إنها مادة متطلبات
        }
      ], 
      summaries: [
        { label: "Course Summary", url: "/Innovation-Organized/Summaries/Innovation-Course-Summary.pdf" },
        { label: "SWOT Analysis Summary", url: "/Innovation-Organized/Summaries/SWOT-Analysis-Summary.pdf" }
      ], 
      videos: [], 
      mid: [
        { label: "2025 Screens", url: "/Innovation-Organized/Past-Papers/Mid/Mid-2025-Screens.pdf" },
        { label: "Mid", url: "/Innovation-Organized/Past-Papers/Mid/Mid-Question-Bank.pdf" },
        { label: "Mid", url: "/Innovation-Organized/Past-Papers/Mid/Mid-Review-Questions.pdf" }
      ], 
      final: [
        { label: "2025 Screens", url: "/Innovation-Organized/Past-Papers/Final/Final-2025-Screens.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Compiled-Solved.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Question-Bank.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Review-Questions.pdf" }
      ]
    } 
  },

linear_algebra: { 
    coords: { x: 47.58, y: 24.14, w: 5.59, h: 5.24 }, 
    content: {
      titleEn: "Linear Algebra", 
      titleAr: "جبر خطي", 
      credits: 3,
      group: 'engineering-requirements',
      
      books: [
        { 
          label: "Linear Algebra (Anton 12th Edition)", 
          url: "/linear/Books/Linear-Algebra-Anton-12th-Edition.pdf", 
          coverUrl: "/BooksCover/Linear-Algebra-Anton-12th-Edition.webp" 
        },
        { 
          label: "Linear Algebra (Kolman 8th Edition - Spanish)", 
          url: "/linear/Books/Linear-Algebra-Kolman-8th-Edition-Spanish.pdf", 
          coverUrl: "/BooksCover/Linear-Algebra-Kolman-8th-Edition-Spanish.webp" 
        },
        { 
          label: "Manga Guide to Linear Algebra", 
          url: "/linear/Books/Linear-Algebra-Manga-Guide.pdf", 
          coverUrl: "/BooksCover/Linear-Algebra-Manga-Guide.webp" 
        },
        { 
          label: "Linear Algebra (Strang 4th Edition)", 
          url: "/linear/Books/Linear-Algebra-Strang-4th-Edition.pdf", 
          coverUrl: "/BooksCover/Linear-Algebra-Strang-4th-Edition.webp" 
        }
      ],
      
      videos: [
        { label: "Dr. Eman", url: "https://youtube.com/playlist?list=PLFUszXtJ26-68uQf4z7S5wjekW1IPIP7I&si=aG7zdf3ct2vVvVYz" },
        { label: "Anas Abu Zahra", url: "https://youtube.com/playlist?list=PLvuToPs04FnD1lFBolGr4ROQaxQ_zyC1c&si=rGJuOrbq_9tOdu5E" },
        { label: "CNE", url: "https://youtube.com/playlist?list=PLJwCQtAhsso8zTABIMUd0-BVAmRRbYsna&si=B4XPNp3lK1aocKQq" }
      ],

      summaries: [
        { label: "Dr. Eman Notes", url: "/linear/Summaries/Linear-Algebra-Notes-Dr-Eman.pdf" },
        { label: "Dr. Kamel Notes", url: "/linear/Summaries/Linear-Algebra-Notes-Dr-Kamel.pdf" }
      ],
      
      mid: [
        { label: "2026", url: "/linear/Past-Papers/Mid/Mid-2026.pdf" },
        { label: "2025", url: "/linear/Past-Papers/Mid/Mid-2025-Summer.pdf" },
        { label: "2025", url: "/linear/Past-Papers/Mid/Mid-2025-Semester2.pdf" },
        { label: "2025", url: "/linear/Past-Papers/Mid/Mid-2025-Semester1-Two-Models.pdf" },
        { label: "2022", url: "/linear/Past-Papers/Mid/Mid-2022-Summer-Solved.pdf" },
        { label: "2022", url: "/linear/Past-Papers/Mid/Mid-2022-Solved.pdf" }
      ],
      
      final: [
        { label: "2023", url: "/linear/Past-Papers/Final/Final-2023-2024-Term1.pdf" },
        { label: "2023", url: "/linear/Past-Papers/Final/Final-2023-Term1.pdf" },
        { label: "Final", url: "/linear/Past-Papers/Final/Final-Undated-1.pdf" },
        { label: "Final", url: "/linear/Past-Papers/Final/Final-Undated-2.pdf" }
      ]
    } 
  },

machine_components: { 
    coords: { x: 54.99, y: 14.59, w: 5.48, h: 5.23 }, 
    content: {
      titleEn: "Machine Components", titleAr: "مكونات الالة ", credits: 3,
      group: 'mechatronics',
      books: [
        { 
          label: "Machines and Mechanisms 4th Edition", 
          url: "/machine components/books/Book_Machines-and-Mechanisms_4th-Edition.pdf", 
          coverUrl: "/BooksCover/Book_Machines-and-Mechanisms_4th-Edition.webp" 
        },
        { 
          label: "Solutions Manual Machines and Mechanisms 4th Edition", 
          url: "/machine components/books/Book_Solutions-Manual_Machines-and-Mechanisms_4th-Edition.pdf", 
          coverUrl: "/BooksCover/Book_Machines-and-Mechanisms_4th-Edition.webp",
          isSolution: true
        }
      ], 
      summaries: [
        { label: "Summary Machine Components", url: "/machine components/summarize/Summary_Machine-Components_First.pdf" }
      ], 
      videos: [], 
      mid: [
        { label: "2022", url: "/machine components/past papers/mid/Midterm_2022_Spring_Page-1.jpg" },
        { label: "2022", url: "/machine components/past papers/mid/Midterm_2022_Spring_Page-2.jpg" },
        { label: "2022", url: "/machine components/past papers/mid/Midterm_2022_Spring_Page-3.jpg" },
        { label: "2022", url: "/machine components/past papers/mid/Midterm_2022_Spring_Page-4.jpg" }
      ], 
      final: []
    } 
  },

military: { 
    coords: { x: 82.83, y: 13, w: 5.02, h: 7.28 }, 
    content: {
      titleEn: "Military Sciences", 
      titleAr: "علوم عسكرية", 
      credits: 3,
      group: 'engineering-requirements',
      
      books: [
        { 
          label: "كتاب المادة", 
          url: "/Military Sciences/books/textbook-military-science.pdf", 
          coverUrl: "/BooksCover/textbook-military-science.webp",
          isArabic: true 
        }
      ], 
      
      summaries: [
        { label: "Military Science Summary", url: "/Military Sciences/summarize/summary-military-science.pdf" }
      ], 
      
      videos: [], 
      
      quizzes: [],
      
      testBanks: [],
      
      mid: [
        { label: "Mid", url: "/Military Sciences/past-papers/mid/mid-part-1.pdf" },
        { label: "Mid", url: "/Military Sciences/past-papers/mid/mid-part-2.pdf" }
      ], 
      
      final: [
        { label: "2014", url: "/Military Sciences/past-papers/final/final-2014-scanned.pdf" },
        { label: "Final", url: "/Military Sciences/past-papers/final/final-past-years-questions.pdf" }
      ]
    } 
  },

nat_edu: { 
    coords: { x: 10.14, y: 5.01, w: 5.62, h: 5.4 }, 
    content: {
      titleEn: "National Education", titleAr: "تربية وطنية", credits: 3,
      group: 'engineering-requirements',
      books: [
        { 
          label: "كتاب التربية الوطنية", 
          url: "/Books/مدخل الى الثقافة الوطنية والمدنية_compressed.pdf", 
          coverUrl: "/BooksCover/national-cover.webp", 
          isArabic: true 
        }
      ], 
      summaries: [], 
      videos: [], 
      mid: [
        { label: "Mid", url: "/National Education/past-papers/mid/mid-question-bank.pdf" }
      ], 
      final: [
        { label: "2025", url: "/National Education/past-papers/final/final-2025-bank.pdf" },
        { label: "Screen", url: "/National Education/past-papers/final/final-question-bank-screens.pdf" }
      ]
    } 
  },

numerical: { 
    coords: { x: 34.24, y: 16.02, w: 5.42, h: 5 }, 
    content: {
      titleEn: "Numerical Methods", 
      titleAr: "تقنيات عددية", 
      credits: 3,
      group: 'engineering-requirements',
      
      books: [
        { 
          label: "Numerical Methods Textbook", 
          url: "/Numerical Methods/books/textbook-numerical-methods.pdf", 
          coverUrl: "/BooksCover/textbook-numerical-methods.webp" 
        },
        { 
          label: "Solutions Manual", 
          url: "/Numerical Methods/books/solutions-manual-numerical-methods.pdf", 
          coverUrl: "/BooksCover/textbook-numerical-methods.webp", 
          isSolution: true 
        }
      ], 
      
      summaries: [
        { label: "Course Notes Handwritten (Full)", url: "/Numerical Methods/summarize/course-notes-handwritten-full.pdf" },
        { label: "Notebook Dr. Amjad", url: "/Numerical Methods/summarize/notebook-dr-amjad.pdf" },
        { label: "Summary and Mid Past Years", url: "/Numerical Methods/summarize/summary-and-mid-past-years.pdf" },
        { label: "Summary Videos", url: "/Numerical Methods/summarize/summary-videos.pdf" }
      ], 
      
      videos: [
        { label: "Civil By Turk - Midterm", url: "https://youtube.com/playlist?list=PL-_Vu9osHhTRehWrWvTYCeKWJxTbXZfKc&si=f02c1cvlnUQOr5ew" },
        { label: "Civil By Turk - Final", url: "https://youtube.com/playlist?list=PL-_Vu9osHhTRgn-daobThwirk71lulg7Q&si=DqcMrSLKT9XXoDCy" }
      ], 
      
      quizzes: [],
      
      testBanks: [],
      
      mid: [
        { label: "2026", url: "/Numerical Methods/past-papers/mid/mid-2026-summer.pdf" },
        { label: "2026", url: "/Numerical Methods/past-papers/mid/mid-2026-sem2.pdf" },
        { label: "2025", url: "/Numerical Methods/past-papers/mid/mid-2025-summer-solved.pdf" },
        { label: "2025", url: "/Numerical Methods/past-papers/mid/mid-2025-sem2.pdf" },
        { label: "2025", url: "/Numerical Methods/past-papers/mid/mid-2025-sem1.pdf" },
        { label: "2025", url: "/Numerical Methods/past-papers/mid/mid-2025-sem1-key.pdf" },
        { label: "2024", url: "/Numerical Methods/past-papers/mid/mid-2024-summer-solved.pdf" },
        { label: "2024", url: "/Numerical Methods/past-papers/mid/mid-2024-solved.pdf" },
        { label: "2024", url: "/Numerical Methods/past-papers/mid/mid-2024-sem1-solved.pdf" },
        { label: "2023", url: "/Numerical Methods/past-papers/mid/mid-2023-t2.pdf" },
        { label: "2023", url: "/Numerical Methods/past-papers/mid/mid-2023-t1.pdf" },
        { label: "2023", url: "/Numerical Methods/past-papers/mid/mid-2023-summer.pdf" },
        { label: "2023", url: "/Numerical Methods/past-papers/mid/mid-2023-sem2.pdf" }
      ], 
      
      final: [
        { label: "2025", url: "/Numerical Methods/past-papers/final/final-2025-set2.pdf" },
        { label: "2025", url: "/Numerical Methods/past-papers/final/final-2025-set1.pdf" },
        { label: "2024", url: "/Numerical Methods/past-papers/final/final-2024-summer.pdf" },
        { label: "2024", url: "/Numerical Methods/past-papers/final/final-2024-sem2.pdf" },
        { label: "2023", url: "/Numerical Methods/past-papers/final/final-2023.pdf" },
        { label: "Final", url: "/Numerical Methods/past-papers/final/final-mcq-paper.pdf" }
      ]
    } 
  },

physics_1: { 
    coords: { x: 73.09, y: 3.8, w: 5.83, h: 5.21 }, 
    content: {
      titleEn: "Physics 1", titleAr: "فيزياء 1", credits: 3,
      group: 'engineering-requirements',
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
    },
  },


physics_2: { 
    coords: { x: 73.39, y: 14.62, w: 5.53, h: 5.4 }, 
    content: {
      titleEn: "Physics 2", titleAr: "فيزياء 2", credits: 3,
      group: 'engineering-requirements',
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
      group: 'engineering-requirements',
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

probability: {
    coords: { x: 41.57, y: 15.22, w: 5.62, h: 5.4 },
    content: {
      titleEn: "Probability", titleAr: "احصاء واحتمالات للهندسة", credits: 3,
      group: 'engineering-requirements',
      books: [
        {
          label: "Probability and Statistics Book",
          url: "/Probability/books/كتاب احصاء و احتمالات.pdf",
          coverUrl: "/BooksCover/Screenshot 2026-10-30 224436.webp",
        },
        {
          label: "Book Solutions",
          url: "/Probability/books/حلول كتاب احصاء و احتمالات.pdf",
          coverUrl: "/BooksCover/Screenshot 2026-10-30 224436.webp",
          isSolution: true
        }
      ],
      summaries: [
        { label: "Zero One Summary", url: "/Probability/Summaries/zero one.pdf" },
        { label: "Mohammed Fouad Summary", url: "/Probability/Summaries/احصاء ملخص محمد فؤاد .pdf" },
        { label: "Dr. Mohammed Fouad Notebook", url: "/Probability/Summaries/احصاء واحتمالات - دفتر د.محمد فؤاد.pdf" },
        { label: "Spark Rules Summary", url: "/Probability/Summaries/سبارك ملخص القوانين.pdf" }
      ],
      videos: [
        { label: "Dr.Mohammed Fouad", url: "https://youtube.com/playlist?list=PLFUszXtJ26-7Lox-o7iM7J-5SfSrsESsz&si=kHrfjOEnP8YAVCSJ" }
      ],
      quizzes: [],
      testBanks: [],
      mid: [
        { label: "2026", url: "/Probability/pastpapers/سنوات ميد/احصاء ميد 2026 - صيفي.pdf" },
        { label: "2026", url: "/Probability/pastpapers/سنوات ميد/احصاء ميد 2026 - فصل2.pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات ميد/ميد 2025 - الفصل2 (النموذجين).pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات ميد/ميد 2025 (صيفي).pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات ميد/احصاء 2025 - فصل 1.pdf" },
        { label: "2023", url: "/Probability/pastpapers/سنوات ميد/ميد 2023 (فصل2) - احصاء.pdf" },
        { label: "2023", url: "/Probability/pastpapers/سنوات ميد/ميد 2023 (فصل1) - احصاء.pdf" }
      ],
      final: [
        { label: "2026", url: "/Probability/pastpapers/سنوات فاينل/Probability-2026 final (1).pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات فاينل/فاينال احصاء الصيفي 2025 - محلول.pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات فاينل/احصاء فاينال ف2 - 2025 محلول.pdf" },
        { label: "2025", url: "/Probability/pastpapers/سنوات فاينل/احصاء فاينال ف1 - 2025 محلول.pdf" },
        { label: "2024", url: "/Probability/pastpapers/سنوات فاينل/فاينال احصاء الصيفي - 2024 محلول.pdf" },
        { label: "2024", url: "/Probability/pastpapers/سنوات فاينل/احصاء فاينال - 2024 محلول.pdf" }
      ]
    }
  },

statics: { 
    coords: { x: 55.32, y: 3.6, w: 5.12, h: 5.81 }, 
    content: {
      titleEn: "Statics", titleAr: "ستاتيكا", credits: 3,
      group: 'engineering-requirements',
      books: [
        { label: "Engineering Mechanics: Statics", url: "/statics/books/engineering-mechanics-statics.pdf", coverUrl: "/BooksCover/engineering-mechanics-statics.webp" },
        { label: "Engineering Mechanics: Statics (Solutions)", url: "/statics/books/engineering-mechanics-statics-solutions.pdf", coverUrl: "/BooksCover/engineering-mechanics-statics.webp", isSolution: true },
      ],
      summaries: [
        { label: "Mohamad Mazen Summary (2014)", url: "/statics/summarize/summary-mohamad-mazen-2014.pdf" },
        { label: "Murad Tarman Summary", url: "/statics/summarize/summary-murad-tarman.pdf" },
        { label: "Mechanical Committee Summary", url: "/statics/summarize/summary-mechanical-committee.pdf" },
        { label: "Civil Team Summary", url: "/statics/summarize/summary-civil-team.pdf" },
        { label: "Mohammad Salameh Summary", url: "/statics/summarize/summary-mohammad-salameh.pdf" },
        {
          label: "Suggested Questions",
          type: 'folder',
          items: [
              { label: "Chapter 3", url: "/statics/summarize/suggested-questions/statics-ch3.pdf" },
              { label: "Chapter 4", url: "/statics/summarize/suggested-questions/statics-ch4.pdf" },
              { label: "Chapter 5", url: "/statics/summarize/suggested-questions/statics-ch5.pdf" },
              { label: "Chapter 6", url: "/statics/summarize/suggested-questions/statics-ch6.pdf" },
              { label: "Chapter 7", url: "/statics/summarize/suggested-questions/statics-ch7.pdf" },
          ]
        }
      ],
      videos: [
      { label: "Dr. Ahmed Awad", url: "https://youtube.com/playlist?list=PLxRkgs4bYI6_g5uELRBTxCvF0VVRxVxRZ&si=JH2fln_3Qh3F9OGa" },
      { label: "Ibrahem Okkeh", url: "https://youtube.com/playlist?list=PLVgrGgkWLpZZBAvvS0I-6JUtCZM_3b-Db&si=pgftWJR2hGKNBeRU" }
      ],
      quizzes: [],
      testBanks: [],
      mid: [
        { label: "2026", url: "/statics/past-papers/mid/mid-2026.pdf" },
        { label: "2026", url: "/statics/past-papers/mid/mid-summer-2026.pdf" },
        { label: "2025", url: "/statics/past-papers/mid/mid-2025-sem2.pdf" },
        { label: "2025", url: "/statics/past-papers/mid/mid-summer-2025.pdf" },
        { label: "2025", url: "/statics/past-papers/mid/mid-2025-sem1.pdf" },
        { label: "2024", url: "/statics/past-papers/mid/mid-summer-2024.pdf" },
        { label: "2024", url: "/statics/past-papers/mid/mid-2024-sem2.pdf" },
        { label: "2023", url: "/statics/past-papers/mid/mid-2023.pdf" },
        { label: "2022", url: "/statics/past-papers/mid/mid-2022.pdf" },
        { label: "Screen", url: "/statics/past-papers/mid/mid-screens.pdf" },
        { label: "Screen", url: "/statics/past-papers/mid/mid-screens-2.pdf" },
        { label: "Mid", url: "/statics/past-papers/mid/mid-paper-scan.pdf" },
        { label: "Mid", url: "/statics/past-papers/mid/mid-quizzes.pdf" }
      ],
      final: [
        { label: "2026", url: "/statics/past-papers/final/final-2026.pdf" },
        { label: "2025", url: "/statics/past-papers/final/final-summer-2025.pdf" },
        { label: "2023", url: "/statics/past-papers/final/final-2023.pdf" },
        { label: "Screen", url: "/statics/past-papers/final/final-screens.pdf" },
        { label: "Screen", url: "/statics/past-papers/final/final-screens-2.pdf" },
        { label: "Final", url: "/statics/past-papers/final/final-paper-scan.pdf" }
      ]
    } 
  },

tech_writing: { 
    coords: { x: 2.21, y: 26.43, w: 5.52, h: 5.2 }, 
    content: {
      titleEn: "Technical Writing", 
      titleAr: "الكتابة التقنية والاخلاقيات المهنية", 
      credits: 3,
      group: 'engineering-requirements',
      
     books: [
        { 
          label: "Technical Writing Part 1", 
          url: "/Technical Writing/books/technical-writing-part-1.pdf",
          coverUrl: "/BooksCover/technical-writing-part-1.webp"
        },
        { 
          label: "Professional Ethics Part 2", 
          url: "/Technical Writing/books/professional-ethics-part-2.pdf",
          coverUrl: "/BooksCover/professional-ethics-part-2.webp"
        }
      ],
      
      summaries: [
        { label: "Midterm Important Notes", url: "/Technical Writing/summaries/midterm-important-notes.pdf" },
        { label: "Technical Writing Full Summary", url: "/Technical Writing/summaries/technical-writing-full-summary.pdf" },
        { label: "Technical Writing Sections 1-7 Summary", url: "/Technical Writing/summaries/technical-writing-sections-1-7-summary.pdf" }
      ], 
      
      videos: [], 
      
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "2024", url: "/Technical Writing/past-papers/quizzes/writing-quizzes.pdf" },
            { label: "Final 2020", url: "/Technical Writing/past-papers/quizzes/final-quizzes.pdf" },
            { label: "2020", url: "/Technical Writing/past-papers/quizzes/technical-writing-quiz.pdf" },
            { label: "General", url: "/Technical Writing/past-papers/quizzes/general-quiz.pdf" },
            { label: "2023", url: "/Technical Writing/past-papers/quizzes/quizzes-summer-2023.pdf" },
            { label: "Section 02", url: "/Technical Writing/past-papers/quizzes/section-02-quiz.pdf" },
            { label: "Section 03", url: "/Technical Writing/past-papers/quizzes/section-03-quiz.pdf" },
            { label: "Section 04", url: "/Technical Writing/past-papers/quizzes/section-04-quiz.pdf" },
            { label: "Section 08", url: "/Technical Writing/past-papers/quizzes/section-08-quiz.pdf" },
            { label: "Section 09", url: "/Technical Writing/past-papers/quizzes/section-09-quiz.pdf" },
            { label: "Section 10", url: "/Technical Writing/past-papers/quizzes/section-10-quiz.pdf" },
            { label: "Section 11", url: "/Technical Writing/past-papers/quizzes/section-11-quiz.pdf" },
            { label: "Section 12", url: "/Technical Writing/past-papers/quizzes/section-12-quiz.pdf" },
            { label: "Section 14", url: "/Technical Writing/past-papers/quizzes/section-14-quiz.pdf" }
          ]
        }
      ],
      
      testBanks: [],
      
      mid: [
        { label: "2021", url: "/Technical Writing/past-papers/mid/midterm-03.pdf" },
        { label: "2021", url: "/Technical Writing/past-papers/mid/midterm-04.pdf" },
        { label: "2020", url: "/Technical Writing/past-papers/mid/midterm-01.pdf" },
        { label: "2020", url: "/Technical Writing/past-papers/mid/midterm-02.pdf" },
        { label: "Screen", url: "/Technical Writing/past-papers/mid/midterm-05.pdf" }
      ], 
      
      final: [
        { label: "2020", url: "/Technical Writing/past-papers/final/final-02.pdf" },
        { label: "Screen", url: "/Technical Writing/past-papers/final/final-01.pdf" },
        { label: "Screen", url: "/Technical Writing/past-papers/final/final-03.pdf" },
        { label: "Screen", url: "/Technical Writing/past-papers/final/final-04.pdf" }
      ]
    } 
  },
};
