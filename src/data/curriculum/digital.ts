import type { Course } from './types.ts';

export const digitalCourses: Record<string, Course> = {
digital_logic: { 
    coords: { x: 37.88, y: 25.28, w: 5.25, h: 5.46 }, 
    content: {
      titleEn: "Digital Logic", titleAr: "تصميم المنطق رقمي", credits: 3,
      books: [
        { 
          label: "Digital Design 5th Edition", 
          url: "/digital logic design/books/dl_book_01.pdf", 
          coverUrl: "/BooksCover/dl_book_01.webp" 
        },
        { 
          label: "Solutions Manual (5th Ed)", 
          url: "/digital logic design/books/dl_book_02.pdf", 
          coverUrl: "/BooksCover/dl_book_01.webp", 
          isSolution: true 
        }
      ], 
      videos: [
        { label: "Dr. Mohammed Al-Hammouri", url: "https://youtube.com/playlist?list=PLy42_pl2XRL5zomcjQRuiweCbq_TLg73n&si=Z6JZSRH5lMVvxJS6" },
        { label: "Eng. Natalie Al-Kayed", url: "https://youtube.com/playlist?list=PLjiyR6nPcbxy_nbEQHBj5MwGicZRTRM_w&si=ZcOVSBMcilzFiAvA" },
        { label: "Eng. Samer", url: "https://drive.google.com/drive/folders/1bN5m11Z-zCsAMwpOBeZ4bJ6BQ9GOkhht" }
      ],
      summaries: [
        { label: "Dr. Mazen Summary", url: "/digital logic design/summaries/summary_01.pdf" },
        { label: "Course Notebook", url: "/digital logic design/summaries/summary_02.pdf" },
        { label: "Eng. Samah Notebook", url: "/digital logic design/summaries/summary_03.pdf" },
        { label: "Dr. Shurahbeel Slides", url: "/digital logic design/summaries/summary_04.pdf" }
      ], 
      mid: [
        { label: "2026", url: "/digital logic design/pastpapers/pastpaper_15.pdf" },
        { label: "2025", url: "/digital logic design/pastpapers/pastpaper_14.pdf" },
        { label: "2025", url: "/digital logic design/pastpapers/pastpaper_01.pdf" },
        { label: "2023", url: "/digital logic design/pastpapers/pastpaper_13.pdf" },
        { label: "Screen", url: "/digital logic design/pastpapers/pastpaper_03.pdf" },
        { label: "Screen", url: "/digital logic design/pastpapers/pastpaper_04.pdf" },
        { label: "2017", url: "/digital logic design/pastpapers/pastpaper_06.pdf" },
        { label: "2017", url: "/digital logic design/pastpapers/pastpaper_11.pdf" },
        { label: "2016", url: "/digital logic design/pastpapers/pastpaper_10.pdf" },
        { label: "2016", url: "/digital logic design/pastpapers/pastpaper_02.pdf" }
      ], 
      final: [
        { label: "2025", url: "/digital logic design/pastpapers/pastpaper_07.pdf" },
        { label: "2025", url: "/digital logic design/pastpapers/pastpaper_08.pdf" },
        { label: "2016", url: "/digital logic design/pastpapers/pastpaper_05.pdf" },
        { label: "2015", url: "/digital logic design/pastpapers/pastpaper_09.pdf" },
        { label: "Final", url: "/digital logic design/pastpapers/pastpaper_12.pdf" }
      ]
    } 
  },
linear_algebra: { 
    coords: { x: 47.58, y: 24.14, w: 5.59, h: 5.24 }, 
    content: {
      titleEn: "Linear Algebra", 
      titleAr: "جبر خطي", 
      credits: 3,
      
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
dynamic_vibration: { 
    coords: { x: 55.11, y: 25.74, w: 5.36, h: 5.68 }, 
    content: {
      titleEn: "Dynamics and Vibration", titleAr: "ديناميكا واهتزازات", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
};
