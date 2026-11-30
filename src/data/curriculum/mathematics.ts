import type { Course } from './types.ts';

export const mathematicsCourses: Record<string, Course> = {
calculus_1: { 
    coords: { x: 35.14, y: 3.6, w: 5.22, h: 5.61 }, 
    content: {
      titleEn: "Calculus 1", 
      titleAr: "تفاضل وتكامل 1", 
      credits: 3,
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
    } 
  },
calculus_2: { 
    coords: { x: 44.48, y: 3.8, w: 5.32, h: 5.61 }, 
    content: {
      titleEn: "Calculus 2", 
      titleAr: "تفاضل وتكامل 2", 
      credits: 3,
      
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
diff_eq: { 
    coords: { x: 26.91, y: 15.82, w: 5.22, h: 5.6 }, 
    content: {
      titleEn: "Differential Equations", titleAr: "معادلات تفاضلية", credits: 3,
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
numerical: { 
    coords: { x: 34.24, y: 16.02, w: 5.42, h: 5 }, 
    content: {
      titleEn: "Numerical Methods", 
      titleAr: "تقنيات عددية", 
      credits: 3,
      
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
probability: {
    coords: { x: 41.57, y: 15.22, w: 5.62, h: 5.4 },
    content: {
      titleEn: "Probability", titleAr: "احصاء واحتمالات للهندسة", credits: 3,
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
};
