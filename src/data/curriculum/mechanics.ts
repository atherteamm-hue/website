import type { Course } from './types.ts';

export const mechanicsCourses: Record<string, Course> = {
assembly: { 
    coords: { x: 26.01, y: 37.34, w: 5.71, h: 5.01 }, 
    content: {
      titleEn: "Assembly", 
      titleAr: "أنظمة المعالجات الدقيقة", 
      credits: 3,
      
      // 1. Books
      books: [
        { 
          label: "Assembly Language for x86 Processors 7th Ed", 
          url: "/assembly/books/Assembly_Language_for_x86_Processors_7th_Edition.pdf", 
          coverUrl: "/BooksCover/Assembly_Language_for_x86_Processors_7th_Edition.webp" 
        },
        { 
          label: "Assembly Language Step-by-Step (Linux) 3rd Ed", 
          url: "/assembly/books/Assembly_Language_Step_by_Step_Programming_with_Linux_3rd_Edition.pdf", 
          coverUrl: "/BooksCover/Assembly_Language_Step_by_Step_Programming_with_Linux_3rd_Edition.webp" 
        }
      ], 
      
      // 2. Videos / Lectures
      videos: [
        { label: "CNE", url: "https://youtube.com/playlist?list=PLJwCQtAhsso-kEA-V2NTfm5vXr3tq2fez&si=VF9CgTZrO533lkeE" },
        { label: "Spark Team", url: "https://youtube.com/playlist?list=PL4Itv3LsZJuzvacR1ReJxHbayiyr7VqhD&si=P3F78zGw4uG9uIbY" },
        { label: "Zero One Team", url: "https://youtube.com/playlist?list=PLL4N3hz14nvEI2-RTSjySl_BOKfKLsO5r&si=5ORTvnqTl2h1d7kB" },
        { label: "Omar Eid", url: "https://youtube.com/playlist?list=PLF1ZTFPI256E&si=sHipQlddfz34p5Og" }
      ],

      // 3. Summaries & Notes
      summaries: [
        { label: "Spark Team Notebook", url: "/assembly/notes/Notebook_Microprocessor_Systems_Spark_Summer.pdf" },
        { label: "Zero One Team Notebook (Nour El-Zein)", url: "/assembly/notes/Notebook_Assembly_ZeroOne_Summer2023_Nour_ElZein.pdf" },
        { label: "Dr. M. Roz Slides", url: "/assembly/notes/Slides_Microprocessor_Interfacing_MRoz.pdf" }
      ], 

      // 4. Quizzes (مرتبة تنازلياً)
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "2026", url: "/assembly/pastpapers/quizzes/Quiz_Online_2026.pdf" },
            { label: "2025", url: "/assembly/pastpapers/quizzes/Quiz_2025.pdf" }
          ]
        }
      ],

      // 5. Test Banks
      testBanks: [
        {
          label: "Test Banks",
          type: 'folder',
          items: [
            { label: "Test Bank by MAE", url: "/assembly/pastpapers/test banks/Assembly Test Bank By MAE.pdf" }
          ]
        }
      ],
      
      // 6. Mid Exams (مرتبة تنازلياً)
      mid: [
        { label: "2026", url: "/assembly/pastpapers/midterm/Midterm_2026.pdf" },
        { label: "2025", url: "/assembly/pastpapers/midterm/Midterm_2025.pdf" },
        { label: "2023", url: "/assembly/pastpapers/midterm/Midterm_2023.pdf" },
        { label: "2022", url: "/assembly/pastpapers/midterm/Midterm_2022.pdf" },
        { label: "2022", url: "/assembly/pastpapers/midterm/Midterm_2022_Copy.pdf" },
        { label: "2021", url: "/assembly/pastpapers/midterm/Midterm_2021.pdf" },
        { label: "Screen", url: "/assembly/pastpapers/midterm/Midterm_Moodle_Quiz_Screens.pdf" },
        { label: "2018", url: "/assembly/pastpapers/midterm/Midterm_2018.pdf" },
        { label: "2016", url: "/assembly/pastpapers/midterm/Midterm_2016.pdf" }
      ], 
      final: [
        { label: "2025", url: "/assembly/pastpapers/final/Final_2025.pdf" },
        { label: "2023", url: "/assembly/pastpapers/final/Final_2023.pdf" },
        { label: "2022", url: "/assembly/pastpapers/final/Final_2022_Arab_Academy.pdf" },
        { label: "2022", url: "/assembly/pastpapers/final/Final_2022_El_Soor.pdf" },
        { label: "Screen", url: "/assembly/pastpapers/final/Final_Moodle_Quiz_Screens.pdf" },
        { label: "Final", url: "/assembly/pastpapers/final/Final_Undated.pdf" }
      ]
    } 
  },
assembly_lab: { 
    coords: { x: 16.2, y: 36.43, w: 6.85, h: 6.37 }, 
    content: {
      titleEn: "Assembly Lab", titleAr: "مختبر أنظمة المعالجات الدقيقة", credits: 1,
      books: [],
      summaries: [
        { label: "Summary Assembly Lab", url: "/aseembly_lab/summarize/Summary_Assembly-Lab.pdf" },
        { label: "Summary Interrupts", url: "/aseembly_lab/summarize/Summary_Interrupts.pdf" },
        { label: "Summary String Instructions", url: "/aseembly_lab/summarize/Summary_String-Instructions.pdf" },
        {
          label: "Pre-Lab Templates",
          type: 'folder',
          items: [
            { label: "PreLab Lab 02", url: "/aseembly_lab/books/PreLab_Template_Lab-02.docx" },
            { label: "PreLab Lab 03", url: "/aseembly_lab/books/PreLab_Template_Lab-03.docx" },
            { label: "PreLab Lab 04", url: "/aseembly_lab/books/PreLab_Template_Lab-04.docx" },
            { label: "PreLab Lab 05", url: "/aseembly_lab/books/PreLab_Template_Lab-05.docx" },
            { label: "PreLab Lab 06", url: "/aseembly_lab/books/PreLab_Template_Lab-06.docx" },
            { label: "PreLab Lab 07", url: "/aseembly_lab/books/PreLab_Template_Lab-07.docx" },
            { label: "PreLab Lab 08 Part 1", url: "/aseembly_lab/books/PreLab_Template_Lab-08_Part-1.docx" },
            { label: "PreLab Lab 08 Part 2", url: "/aseembly_lab/books/PreLab_Template_Lab-08_Part-2.docx" },
            { label: "PreLab Lab 09 Part 1", url: "/aseembly_lab/books/PreLab_Template_Lab-09_Part-1.docx" },
            { label: "PreLab Lab 09 Part 2", url: "/aseembly_lab/books/PreLab_Template_Lab-09_Part-2.docx" },
            { label: "PreLab Lab 10", url: "/aseembly_lab/books/PreLab_Template_Lab-10.docx" },
            { label: "PreLab Lab 10 Copy", url: "/aseembly_lab/books/PreLab_Template_Lab-10_copy2.docx" },
            { label: "Guide Emulator Setup", url: "/aseembly_lab/books/Guide_Emulator-Setup.pdf" }
          ]
        },
        {
          label: "Solved Pre-Labs",
          type: 'folder',
          items: [
            { label: "Solved PreLab Lab 02", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-02.pdf" },
            { label: "Solved PreLab Lab 03", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-03.pdf" },
            { label: "Solved PreLab Lab 04", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-04.pdf" },
            { label: "Solved PreLab Lab 05", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-05.pdf" },
            { label: "Solved PreLab Lab 06", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-06.pdf" },
            { label: "Solved PreLab Lab 07", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-07.pdf" },
            { label: "Solved PreLab Lab 08", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-08.pdf" },
            { label: "Solved PreLab Lab 08 Alt", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-08_Alt.pdf" },
            { label: "Solved PreLab Lab 09", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-09.pdf" },
            { label: "Solved PreLab Lab 09 Alt", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-09_Alt.pdf" },
            { label: "Solved PreLab Lab 10", url: "/aseembly_lab/summarize/Solved-PreLab_Lab-10.pdf" },
            { label: "Solved PreLab Extra", url: "/aseembly_lab/summarize/Solved-PreLab_Extra.pdf" }
          ]
        }
      ], 
      videos: [
        { label: "Omar Eid", url: "https://youtube.com/playlist?list=PLF1ZTFPI256E&si=At61KLwEFrMCNOmk" }
      ], 
      mid: [
        { label: "2023", url: "/aseembly_lab/past papers/mid/Midterm_2023.pdf" },
        { label: "Mid", url: "/aseembly_lab/past papers/mid/Midterm_Scanned.pdf" }
      ], 
      final: [
        { label: "2024", url: "/aseembly_lab/past papers/final/Final_2024.pdf" },
        { label: "2024", url: "/aseembly_lab/past papers/final/Final_Microprocessor-Systems-Lab_2023-2024.pdf" },
        { label: "2023", url: "/aseembly_lab/past papers/final/Final_2023.pdf" },
        { label: "2022", url: "/aseembly_lab/past papers/final/Final_2022.pdf" },
        { label: "2022", url: "/aseembly_lab/past papers/final/Final_2022_copy2.pdf" },
        { label: "Final", url: "/aseembly_lab/past papers/final/Final_Scanned.pdf" }
      ]
    } 
  },
sensors: { 
    coords: { x: 26.36, y: 50.76, w: 5.24, h: 5.46 }, 
    content: {
      titleEn: "Sensors and Actuators", titleAr: "المجسات والمشغلات", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
sensors_lab: { 
    coords: { x: 16.66, y: 48.94, w: 6.84, h: 9.1 }, 
    content: {
      titleEn: "Sensors Lab", titleAr: "مختبر المجسات والمشغلات", credits: 1,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
industrial_processes: { 
    coords: { x: 44.95, y: 43.94, w: 6.62, h: 5.46 }, 
    content: {
      titleEn: " Processes control", titleAr: " التجهيزات الصناعية والتحكم بالعمليات", credits: 3,
      books: [
        { 
          label: "Process Control Textbook", 
          url: "/process control/books/process-control-lecture-notes.pdf", 
          coverUrl: "/BooksCover/process-control-lecture-notes.webp" 
        }
      ], 
      summaries: [], 
      videos: [], 
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "Quiz 1 Online", url: "/process control/past-papers/quizzes/quiz-1-online.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2024", url: "/process control/past-papers/mid/mid-2024-scan.jpg" },
        { label: "2021", url: "/process control/past-papers/mid/mid-2021.pdf" },
        { label: "2016", url: "/process control/past-papers/mid/mid-2016.pdf" },
        { label: "Mid", url: "/process control/past-papers/mid/process-control-mid-new.pdf" },
        { label: "Mid", url: "/process control/past-papers/mid/process-control-mid-exam-new.pdf" }
      ], 
      final: [
        { label: "Final", url: "/process control/past-papers/final/process-control-final-new.pdf" },
        { label: "Final", url: "/process control/past-papers/final/final-50-questions.pdf" }
      ]
    } 
  },
industrial_processes_Lab: { 
    coords: { x: 33.41, y: 37.33, w: 8.05, h: 6.55 }, 
    content: {
      titleEn: "Industrial Processes Lab", titleAr: "مختبر التجهيزات الصناعية والتحكم", credits: 1,
      books: [
        { 
          label: "Process Control Lab Manual", 
          url: "/Process Control Lab/books/process-control-lab-manual.pdf", 
          coverUrl: "/BooksCover/process-control-lab-manual.webp" 
        }
      ], 
      summaries: [
        { label: "Lab Summary", url: "/Process Control Lab/summarize/lab-summary.pdf" }
      ], 
      videos: [], 
      mid: [
        { label: "Mid", url: "/Process Control Lab/past-papers/mid/mid-paper-page1.jpg" },
        { label: "Mid", url: "/Process Control Lab/past-papers/mid/mid-paper-page2.jpg" }
      ], 
      final: [
        { label: "2026", url: "/Process Control Lab/past-papers/final/final-2026-page1-alt-photo.jpeg" },
        { label: "2026", url: "/Process Control Lab/past-papers/final/final-2026-page1.jpeg" },
        { label: "2026", url: "/Process Control Lab/past-papers/final/final-2026-page2.jpeg" }
      ]
    } 
  },
eng_materials: { 
    coords: { x: 45.07, y: 54.76, w: 6.27, h: 6.82 }, 
    content: {
      titleEn: "Applied Engineering Materials", titleAr: "المواد الهندسية التطبيقية", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
hydraulic_drive: { 
    coords: { x: 41.53, y: 66.92, w: 6.5, h: 5.46 }, 
    content: {
      titleEn: "Hydraulic Drive", titleAr: "قيادة هيدروليكية", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
hydraulic_lab: { 
    coords: { x: 52.14, y: 66.23, w: 8.45, h: 6.37 }, 
    content: {
      titleEn: "Hydraulic Lab", titleAr: "مختبر هيدروليك", credits: 1,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
robotics_dynamics: { 
    coords: { x: 31.03, y: 73.06, w: 6.28, h: 7.05 }, 
    content: {
      titleEn: "Robotics Dynamics", titleAr: "ديناميكا الروبوتات", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
};
