import type { Course } from './types.ts';

export const humanitiesCourses: Record<string, Course> = {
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
    } 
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
        { label: "Screen", url: "/Innovation-Organized/Past-Papers/Mid/Mid-2025-Screens.pdf" },
        { label: "Mid", url: "/Innovation-Organized/Past-Papers/Mid/Mid-Question-Bank.pdf" },
        { label: "Mid", url: "/Innovation-Organized/Past-Papers/Mid/Mid-Review-Questions.pdf" }
      ], 
      final: [
        { label: "Screen", url: "/Innovation-Organized/Past-Papers/Final/Final-2025-Screens.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Compiled-Solved.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Question-Bank.pdf" },
        { label: "Final", url: "/Innovation-Organized/Past-Papers/Final/Final-Review-Questions.pdf" }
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
eng_drawing: { 
    coords: { x: 19.88, y: 3, w: 2.71, h: 8.61 }, 
    content: {
      titleEn: "Engineering Drawing", titleAr: "رسم هندسي", credits: 2,
      group: 'engineering-requirements',
      books: [], summaries: [], videos: [], mid: [], final: []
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
};
