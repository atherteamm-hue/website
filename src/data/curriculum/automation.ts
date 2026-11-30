import type { Course } from './types.ts';

export const automationCourses: Record<string, Course> = {
assembly: { 
    coords: { x: 26.01, y: 37.34, w: 5.71, h: 5.01 }, 
    content: {
      titleEn: "Assembly", 
      titleAr: "أنظمة المعالجات الدقيقة", 
      credits: 3,
      group: 'common-electrical',
      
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
      group: 'common-electrical',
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
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
sensors_lab: { 
    coords: { x: 16.66, y: 48.94, w: 6.84, h: 9.1 }, 
    content: {
      titleEn: "Sensors Lab", titleAr: "مختبر المجسات والمشغلات", credits: 1,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
industrial_processes: { 
    coords: { x: 44.95, y: 43.94, w: 6.62, h: 5.46 }, 
    content: {
      titleEn: " Processes control", titleAr: " التجهيزات الصناعية والتحكم بالعمليات", credits: 3,
      group: 'mechatronics',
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
      group: 'mechatronics',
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
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
hydraulic_drive: { 
    coords: { x: 41.53, y: 66.92, w: 6.5, h: 5.46 }, 
    content: {
      titleEn: "Hydraulic Drive", titleAr: "قيادة هيدروليكية", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
hydraulic_lab: { 
    coords: { x: 52.14, y: 66.23, w: 8.45, h: 6.37 }, 
    content: {
      titleEn: "Hydraulic Lab", titleAr: "مختبر هيدروليك", credits: 1,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
robotics_dynamics: { 
    coords: { x: 31.03, y: 73.06, w: 6.28, h: 7.05 }, 
    content: {
      titleEn: "Robotics Dynamics", titleAr: "ديناميكا الروبوتات", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
robotics_lab: { 
    coords: { x: 18.6, y: 61.68, w: 7.98, h: 8.65 }, 
    content: {
      titleEn: "Robotics Lab", titleAr: "مختبر روبوتات", credits: 1,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
mechatronics_design: { 
    coords: { x: 53.28, y: 80.57, w: 5.48, h: 5.46 }, 
    content: {
      titleEn: "Mechatronics Design", titleAr: "تصميم أنظمة ميكاترونكس", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
electric_drive: { 
    coords: { x: 63.32, y: 89.34, w: 5.25, h: 5 }, 
    content: {
      titleEn: "Electric Drive", titleAr: "قيادة كهربائية", credits: 3,
      group: 'mechatronics',
      books: [
        { 
          label: "Hybrid Vehicles Freebook", 
          url: "/Electrical-Drives/books/Hybrid-Vehicles-Freebook.pdf",
          coverUrl: "/BooksCover/Hybrid-Vehicles-Freebook.webp"
        },
        { 
          label: "Power Electronics Thyristor Controlled Motor Drives", 
          url: "/Electrical-Drives/books/Power-Electronics-Thyristor-Controlled-Motor-Drives.pdf",
          coverUrl: "/BooksCover/Power-Electronics-Thyristor-Controlled-Motor-Drives.webp"
        },
        { 
          label: "Power Semiconductor Controlled Drives", 
          url: "/Electrical-Drives/books/Power-Semiconductor-Controlled-Drives.pdf",
          coverUrl: "/BooksCover/Power-Semiconductor-Controlled-Drives.webp"
        }
      ], 
      summaries: [
        { label: "Electric Drives Booklet SPARK Team", url: "/Electrical-Drives/Summaries/Electric-Drives-Booklet-SPARK-Team.pdf" },
        { label: "Electric Drives Booklet", url: "/Electrical-Drives/Summaries/Electric-Drives-Booklet.pdf" },
        { label: "Fundamentals of Electric Drives SPARK Team Duplicate", url: "/Electrical-Drives/Summaries/Fundamentals-of-Electric-Drives-SPARK-Team-Duplicate.pdf" },
        { label: "Fundamentals of Electric Drives SPARK Team", url: "/Electrical-Drives/Summaries/Fundamentals-of-Electric-Drives-SPARK-Team.pdf" },
        {
          label: "Course Slides",
          type: 'folder',
          items: [
            { label: "Unit 01 Concepts and Classification", url: "/Electrical-Drives/Summaries/Slides-Unit-01-Concepts-and-Classification.pdf" },
            { label: "Unit 01A Loads Classification", url: "/Electrical-Drives/Summaries/Slides-Unit-01A-Loads-Classification.pdf" },
            { label: "Unit 02 Multiquadrant Operation", url: "/Electrical-Drives/Summaries/Slides-Unit-02-Multiquadrant-Operation.pdf" },
            { label: "Unit 02 Problems Multiquadrant Operation", url: "/Electrical-Drives/Summaries/Slides-Unit-02-Problems-Multiquadrant-Operation.pdf" },
            { label: "Unit 02A Dynamics of Electric Drive", url: "/Electrical-Drives/Summaries/Slides-Unit-02A-Dynamics-of-Electric-Drive.pdf" },
            { label: "Unit 03 Stability of Drive System", url: "/Electrical-Drives/Summaries/Slides-Unit-03-Stability-of-Drive-System.pdf" },
            { label: "Unit 04 Transient Conditions", url: "/Electrical-Drives/Summaries/Slides-Unit-04-Transient-Conditions.pdf" },
            { label: "Unit 05 Automatic Starting", url: "/Electrical-Drives/Summaries/Slides-Unit-05-Automatic-Starting.pdf" },
            { label: "Unit 06 Heating and Cooling", url: "/Electrical-Drives/Summaries/Slides-Unit-06-Heating-and-Cooling.pdf" },
            { label: "Unit 07 Determination of Power Ratings", url: "/Electrical-Drives/Summaries/Slides-Unit-07-Determination-of-Power-Ratings.pdf" },
            { label: "Unit 09 Rectifier Fed DC Motor Speed Control", url: "/Electrical-Drives/Summaries/Slides-Unit-09-Rectifier-Fed-DC-Motor-Speed-Control.pdf" },
            { label: "Unit 10 Static Characteristics of AC Motors", url: "/Electrical-Drives/Summaries/Slides-Unit-10-Static-Characteristics-of-AC-Motors.pdf" },
            { label: "Unit 10A Inverters", url: "/Electrical-Drives/Summaries/Slides-Unit-10A-Inverters.pdf" },
            { label: "Unit 11 Scalar Control of AC Motors", url: "/Electrical-Drives/Summaries/Slides-Unit-11-Scalar-Control-of-AC-Motors.pdf" },
            { label: "Unit 11A Slip Ring AC Motor Speed Control", url: "/Electrical-Drives/Summaries/Slides-Unit-11A-Slip-Ring-AC-Motor-Speed-Control.pdf" },
            { label: "Unit 12 Variable Frequency Drive Control", url: "/Electrical-Drives/Summaries/Slides-Unit-12-Variable-Frequency-Drive-Control.pdf" },
            { label: "Unit 12A Vector Control of Induction Motors", url: "/Electrical-Drives/Summaries/Slides-Unit-12A-Vector-Control-of-Induction-Motors.pdf" }
          ]
        }
      ], 
      videos: [], 
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "Quiz 1 Screens", url: "/Electrical-Drives/Past-Papers/Quizzes/Quiz-1-Screens.pdf" },
            { label: "Quiz 1", url: "/Electrical-Drives/Past-Papers/Quizzes/Quiz-Question-1.png" },
            { label: "Quiz 2", url: "/Electrical-Drives/Past-Papers/Quizzes/Quiz-Question-2.png" },
            { label: "Quiz Screens", url: "/Electrical-Drives/Past-Papers/Quizzes/Quiz-Compiled-Screens-and-Solutions.pdf" },
            { label: "Quiz Bank", url: "/Electrical-Drives/Past-Papers/Quizzes/Quiz-Question-Bank.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2025", url: "/Electrical-Drives/Past-Papers/Mid/Mid-2025.pdf" },
        { label: "2024", url: "/Electrical-Drives/Past-Papers/Mid/Mid-2024-Semester1.pdf" },
        { label: "2023", url: "/Electrical-Drives/Past-Papers/Mid/Mid-2023-Semester2.pdf" },
        { label: "2022", url: "/Electrical-Drives/Past-Papers/Mid/Mid-2022-Solved.pdf" },
        { label: "Mid", url: "/Electrical-Drives/Past-Papers/Mid/Mid-Compiled-Questions-New.pdf" },
        { label: "Mid", url: "/Electrical-Drives/Past-Papers/Mid/Mid-Compiled-Questions.pdf" }
      ], 
      final: [
        { label: "Final", url: "/Electrical-Drives/Past-Papers/Final/Final-Exam-A.pdf" }
      ]
    } 
  },
electric_drive_lab: { 
    coords: { x: 52.6, y: 88.66, w: 6.73, h: 6.14 }, 
    content: {
      titleEn: "Electric Drive Lab", titleAr: "مختبر قيادة كهربائية", credits: 1,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
renewable_energy: { 
    coords: { x: 24.42, y: 83.88, w: 6.96, h: 7.05 }, 
    content: {
      titleEn: "Renewable Energy", titleAr: "طاقة متجددة", credits: 3,
      group: 'mechatronics',
      books: [
        { 
          label: "Advances in Renewable Energies", 
          url: "/11-Renewable energy/books/textbook-advances-renewable-energies.pdf", 
          coverUrl: "/BooksCover/textbook-advances-renewable-energies.webp" 
        },
        { 
          label: "Renewable and Efficient Electric Power Systems", 
          url: "/11-Renewable energy/books/textbook-renewable-efficient-power-systems.pdf", 
          coverUrl: "/BooksCover/textbook-renewable-efficient-power-systems.webp" 
        }
      ], 
      summaries: [], 
      videos: [], 
      mid: [], 
      final: []
    } 
  },
mems: { 
    coords: { x: 35.6, y: 88.07, w: 5.25, h: 5.46 }, 
    content: {
      titleEn: "MEMS", titleAr: "أنظمة كهروميكانيكية صغرية", credits: 3,
      group: 'mechatronics',
      books: [
        { 
          label: "Foundations of MEMS", 
          url: "/MEMS/Foundations of MEMS.pdf", 
          coverUrl: "/BooksCover/Foundations of MEMS.webp" 
        },
        { 
          label: "MEMS and Microsystems Design and Manufacture", 
          url: "/MEMS/MEMS and Microsystems Design and Manufacture.pdf", 
          coverUrl: "/BooksCover/MEMS and Microsystems Design and Manufacture.webp" 
        },
        { 
          label: "Microsystem Technology and Microrobotics", 
          url: "/MEMS/Microsystem Technology and Microrobotics.pdf", 
          coverUrl: "/BooksCover/Microsystem Technology and Microrobotics.webp" 
        }
      ], 
      summaries: [], 
      videos: [], 
      mid: [], 
      final: []
    } 
  },
cnc: { 
    coords: { x: 43.81, y: 88.3, w: 5.48, h: 5.46 }, 
    content: {
      titleEn: "CNC", titleAr: "تحكم رقمي باستخدام الحاسوب", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
robotics_eng: { 
    coords: { x: 19.51, y: 72.83, w: 6.5, h: 5.46 }, 
    content: {
      titleEn: "Robotics Engineering", titleAr: "هندسة روبوتات", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
scada: { 
    coords: { x: 90.71, y: 66.69, w: 6.5, h: 5.69 }, 
    content: {
      titleEn: "SCADA", titleAr: "التحكم الاشرافي والتقاط البيانات ", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
cam_cad: { 
    coords: { x: 34, y: 52.36, w: 6.28, h: 6.59 }, 
    content: {
      titleEn: "CAM/CAD", titleAr: "تصميم عناصر الالة والتصميم بالحاسوب", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
special_topics: { 
    coords: { x: 30.92, y: 62.82, w: 6.16, h: 6.83 }, 
    content: {
      titleEn: "Special Topics", titleAr: "موضوعات خاصة في هندسة الميكاترونكس ", credits: 3,
      group: 'mechatronics',
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
protection_devices: { 
    coords: { x: 67.2, y: 73.97, w: 6.62, h: 5.46 }, 
    content: {
      titleEn: "Protection Devices", 
      titleAr: "اجهزة الحماية", credits: 3,
      group: 'mechatronics',
      // 1. Books
      books: [
        { 
          label: "Protection Relaying Principles and Applications", 
          url: "/protection/books/protection_relaying_principles_and_applications.pdf",
          coverUrl: "/BooksCover/protection_relaying_principles_and_applications.webp" 
        },
        { 
          label: "Electrical Installation Handbook (Protection & Control)", 
          url: "/protection/books/electrical_installation_handbook_protection_control_electrical_devices.pdf",
          coverUrl: "/BooksCover/electrical_installation_handbook_protection_control_electrical_devices.webp" 
        },
        { 
          label: "Handbook for Protection Engineers", 
          url: "/protection/books/handbook_for_protection_engineers.pdf",
          coverUrl: "/BooksCover/handbook_for_protection_engineers.webp" 
        }
      ], 
      
      // 2. Summaries & Slides
      summaries: [
        {
          label: "Numbered Slides",
          type: 'folder',
          items: [
            { label: "01 Fuses", url: "/protection/summaries/slides/01_fuses.pdf" },
            { label: "02 Fuses", url: "/protection/summaries/slides/02_fuses.pdf" },
            { label: "03 Fuses", url: "/protection/summaries/slides/03_fuses.pdf" },
            { label: "04 Circuit Breakers", url: "/protection/summaries/slides/04_circuit_breakers.pdf" },
            { label: "05 Circuit Breakers", url: "/protection/summaries/slides/05_circuit_breakers.pdf" },
            { label: "06 Circuit Breakers", url: "/protection/summaries/slides/06_circuit_breakers.pdf" },
            { label: "07 Circuit Breakers", url: "/protection/summaries/slides/07_circuit_breakers.pdf" },
            { label: "08 Circuit Breakers", url: "/protection/summaries/slides/08_circuit_breakers.pdf" },
            { label: "09 Circuit Breakers", url: "/protection/summaries/slides/09_circuit_breakers.pdf" },
            { label: "10 Circuit Breakers", url: "/protection/summaries/slides/10_circuit_breakers.pdf" },
            { label: "12 Control Relays", url: "/protection/summaries/slides/12_control_relays.pdf" },
            { label: "13 Contactors", url: "/protection/summaries/slides/13_contactors.pdf" },
            { label: "14 Solenoid Valves", url: "/protection/summaries/slides/14_solenoid_valves.pdf" },
            { label: "16 Voltage & Current Transformers", url: "/protection/summaries/slides/16_voltage_and_current_transformers.pdf" },
            { label: "17 Solid State Relay", url: "/protection/summaries/slides/17_solid_state_relay.pdf" }
          ]
        },
        {
          label: "Subject Slides (Categorized)",
          type: 'folder',
          items: [
            // Circuit Breakers
            { label: "CB: Lighting", url: "/protection/summaries/subject_slides/circuit_breakers/11_circuit_breakers_lighting.pdf" },
            { label: "CB: Distribution Boards", url: "/protection/summaries/subject_slides/circuit_breakers/distribution_boards.pdf" },
            { label: "CB: EIG H LV Switchgear", url: "/protection/summaries/subject_slides/circuit_breakers/eig_h_lv_switchgear.pdf" },
            { label: "CB: Electrical Installations", url: "/protection/summaries/subject_slides/circuit_breakers/electrical_installations_dr_mohammad_aly.pdf" },
            { label: "CB: Fuses & Switchgear", url: "/protection/summaries/subject_slides/circuit_breakers/fuses_switchgear_circuit_breakers.pdf" },
            { label: "CB: Industrial Control", url: "/protection/summaries/subject_slides/circuit_breakers/industrial_and_automatic_electrical_control.pdf" },
            // Contactors
            { label: "Contactors & Relays 1", url: "/protection/summaries/subject_slides/contactors/contactors_and_relays.pdf" },
            { label: "Contactors & Relays 2", url: "/protection/summaries/subject_slides/contactors/contactors_relays.pdf" },
            { label: "Contactors: Motor Starter", url: "/protection/summaries/subject_slides/contactors/motor_starter.pdf" },
            // Electrical Switches
            { label: "Switches: 03", url: "/protection/summaries/subject_slides/electrical_switches/03.pdf" },
            { label: "Switches: Symbols & Diagrams", url: "/protection/summaries/subject_slides/electrical_switches/electrical_symbols_and_line_diagrams.pdf" },
            { label: "Switches: Induction Type", url: "/protection/summaries/subject_slides/electrical_switches/induction_type_of_switches.pdf" },
            { label: "Switches: Industrial Control", url: "/protection/summaries/subject_slides/electrical_switches/industrial_control.pdf" },
            { label: "Switches: Residential Devices", url: "/protection/summaries/subject_slides/electrical_switches/residential_electrical_devices.pdf" },
            { label: "Switches: Basics Web08", url: "/protection/summaries/subject_slides/electrical_switches/switch_basics_web08.pdf" },
            { label: "Switches: General", url: "/protection/summaries/subject_slides/electrical_switches/switches.pdf" },
            // Fuses
            { label: "Fuses: 02 Characteristics", url: "/protection/summaries/subject_slides/fuses/02_fuse_characteristics.pdf" },
            { label: "Fuses: 03 Fuses", url: "/protection/summaries/subject_slides/fuses/03_fuses.pdf" },
            { label: "Fuses: ESD Components", url: "/protection/summaries/subject_slides/fuses/esd_1_electrical_components.pdf" },
            { label: "Fuses: Classes", url: "/protection/summaries/subject_slides/fuses/fuse_classes.pdf" },
            { label: "Fuses: Switchgear & CB", url: "/protection/summaries/subject_slides/fuses/fuses_switchgear_circuit_breakers.pdf" },
            { label: "Fuses: gG Fuses", url: "/protection/summaries/subject_slides/fuses/gpeu_ferrule_gG_fuses.pdf" },
            { label: "Fuses: Selection Guide", url: "/protection/summaries/subject_slides/fuses/guide_to_fuse_selection.pdf" },
            { label: "Fuses: IP Protection Classes", url: "/protection/summaries/subject_slides/fuses/ip_protection_classes_01.pdf" },
            { label: "Fuses: Safety Switches", url: "/protection/summaries/subject_slides/fuses/safety_switches_fuses.pdf" },
            // Others
            { label: "Others: Electromechanical Devices", url: "/protection/summaries/subject_slides/others/electromechanical_components_devices.pdf" },
            // Relays
            { label: "Relays: Lecture 1", url: "/protection/summaries/subject_slides/relays/01_lecture_1.pdf" },
            { label: "Relays: Timer Relays", url: "/protection/summaries/subject_slides/relays/07_timer_relays.pdf" },
            { label: "Relays: Automobile Types", url: "/protection/summaries/subject_slides/relays/automobile_relay_types.pdf" },
            { label: "Relays: General", url: "/protection/summaries/subject_slides/relays/relays.pdf" },
            { label: "Relays: Schematics & Contactors", url: "/protection/summaries/subject_slides/relays/schematics_contactors_and_relays.pdf" },
            { label: "Relays: Sheldon Munns", url: "/protection/summaries/subject_slides/relays/sheldon_munns_a.pdf" },
            { label: "Relays: Time Delay Applications", url: "/protection/summaries/subject_slides/relays/time_delay_relay_applications.pdf" },
            // Resistors
            { label: "Resistors: Potentiometers", url: "/protection/summaries/subject_slides/resistors/linear_potentiometers_structural_engineering.pdf" },
            { label: "Resistors: Resistance", url: "/protection/summaries/subject_slides/resistors/resistance.pdf" },
            { label: "Resistors: General", url: "/protection/summaries/subject_slides/resistors/resistors.pdf" },
            { label: "Resistors: & Resistance", url: "/protection/summaries/subject_slides/resistors/resistors_and_resistance.pdf" },
            { label: "Resistors: Colour Coding", url: "/protection/summaries/subject_slides/resistors/resistors_colour_coding.pdf" },
            { label: "Resistors: Semiconductor Electronics", url: "/protection/summaries/subject_slides/resistors/semiconductor_electronics.pdf" },
            // Sensors
            { label: "Sensors: Basics", url: "/protection/summaries/subject_slides/sensors/basic_of_sensors.pdf" },
            { label: "Sensors: Fundamentals", url: "/protection/summaries/subject_slides/sensors/fundamentals_of_sensing.pdf" }
          ]
        }
      ], 
      
      quizzes: [], // فضيناها ونقلناها للـ testBanks
      testBanks: [
        {
          label: "MCQs & Test Banks",
          type: 'folder',
          items: [
            { label: "Circuit Breaker MCQs 1", url: "/protection/past_papers/circuit_breaker_multiple_choice_questions.pdf" },
            { label: "Circuit Breaker MCQs 2", url: "/protection/past_papers/circuit_breakers_mcqs.pdf" },
            { label: "Electrical Fuse MCQ eBook", url: "/protection/past_papers/electrical_fuse_mcq_ebook.pdf" },
            { label: "Electrical Switches Objective Qs", url: "/protection/past_papers/electrical_switches_objective_questions.pdf" },
            { label: "Protection & Switchgear Test Bank", url: "/protection/past_papers/protection_and_switch_gear_test_bank.pdf" },
            { label: "SAP MCQ Question Bank", url: "/protection/past_papers/sap_mcq_question_bank_e2_d.pdf" },
            { label: "Sensors & Transducers Objective Qs", url: "/protection/past_papers/sensors_and_transducers_objective_questions.pdf" }
          ]
        }
      ],

      // 4. Mid Exams (مرتبة تنازلياً)
      mid: [
        { label: "2026", url: "/protection/past_papers/mid_2026.pdf" },
        { label: "2025", url: "/protection/past_papers/mid_2025.pdf" },
        { label: "2025", url: "/protection/past_papers/mid_2025_exam.pdf" },
        { label: "2024", url: "/protection/past_papers/mid_2024.pdf" },
        { label: "2024", url: "/protection/past_papers/mid_exam_2024.pdf" },
        { label: "2016", url: "/protection/past_papers/mid_2016.pdf" },
        { label: "2015", url: "/protection/past_papers/mid_2015.pdf" },
        { label: "Mid", url: "/protection/past_papers/mid.pdf" }
      ], 
      
      // 5. Final Exams
      final: [
        { label: "Screen", url: "/protection/past_papers/final_screens.pdf" }
      ]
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
  }

};
