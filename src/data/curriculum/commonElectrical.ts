import type { Course } from './types.ts';

export const commonElectricalCourses: Record<string, Course> = {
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
    },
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

circuits_1: { 
    coords: { x: 63.21, y: 26.65, w: 5.48, h: 5.68 }, 
    content: {
      titleEn: "Circuits 1", 
      titleAr: " دوائر كهربائية 1", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Analysis of Electrical Electronic Circuits", 
          url: "/Circuit_1/books/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.pdf",
          coverUrl: "/BooksCover/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.webp",
          isArabic: true
        },
        { 
          label: "Solutions Manual (Arabic)", 
          url: "/Circuit_1/books/Book_Solutions_Analysis_of_Electrical_Electronic_Circuits_Arabic.pdf",
          coverUrl: "/BooksCover/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.webp",
          isArabic: true,
          isSolution: true 
        },
        { 
          label: "Fundamentals of Circuits 7th Ed", 
          url: "/Circuit_1/books/Book_Fundamentals_of_Circuits_7th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Fundamentals_of_Circuits_7th_Edition.webp"
        },
        { 
          label: "Solutions Manual (7th Ed)", 
          url: "/Circuit_1/books/Book_Solutions_Fundamentals_of_Circuits_7th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Fundamentals_of_Circuits_7th_Edition.webp",
          isSolution: true 
        },
        { 
          label: "Engineering Circuit Analysis 9th Ed", 
          url: "/Circuit_1/books/Book_Engineering_Circuit_Analysis_9th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Engineering_Circuit_Analysis_9th_Edition.webp"
        },
        { 
          label: "Solutions Manual (9th Ed)", 
          url: "/Circuit_1/books/Book_Solutions_Engineering_Circuit_Analysis_9th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Engineering_Circuit_Analysis_9th_Edition.webp",
          isSolution: true 
        },
        { 
          label: "Electric Circuits 11th Edition", 
          url: "/Circuit_1/books/Book_Electric_Circuits_11th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Electric_Circuits_11th_Edition.webp"
        },
        { 
          label: "Electronics Fundamentals 8th Ed", 
          url: "/Circuit_1/books/Book_Electronics_Fundamentals_Circuits_Devices_Applications_8th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Electronics_Fundamentals_Circuits_Devices_Applications_8th_Edition.webp"
        },
        { 
          label: "Introductory Circuit Analysis 13th Ed", 
          url: "/Circuit_1/books/Book_Introductory_Circuit_Analysis_13th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Introductory_Circuit_Analysis_13th_Edition.webp"
        }
      ], 
      
      videos: [
        { label: "Spark Team", url: "https://www.youtube.com/playlist?list=PL4Itv3LsZJuyWPRdr8mR849IKdb05XNX1" },
        { label: "Samer Issa", url: "https://www.youtube.com/playlist?list=PLawhbyHTpbgG2VR16b5y8v05-yW4kB-jP" },
        { label: "Tesla Team", url: "https://www.youtube.com/playlist?list=PL2C_OpeEqP-LgiDcixQR4QyN2n9EQTwuR" },
        { label: "SREE", url: "https://www.youtube.com/playlist?list=PLNBj23z192s-4nPfxC8jTxyayuuJRyTGz" },
        { label: "CNE", url: "https://youtube.com/playlist?list=PLJwCQtAhsso_vLmqT9lV1VGCHDAKsK1CS&si=GZoRfqQhvQ4-GQaZ" }
      ],

      summaries: [
        { label: "Dr. Amjad Al-Hindi Notebook", url: "/Circuit_1/Summaries/Notebook_Dr_Amjad_AlHindi.pdf" },
        { label: "Eng. Yaseen Slides", url: "/Circuit_1/Summaries/Slides_Eng_Yaseen_Circuit1.pdf" },
        { label: "Spark Team Summary", url: "/Circuit_1/Summaries/Summary_Spark_Circuit1.pdf" },
        { label: "Spark Team Summary (New)", url: "/Circuit_1/Summaries/Summary_Spark_New_Circuit1.pdf" },
        { label: "Zero One Team Summary", url: "/Circuit_1/Summaries/Zero_One_Circuit1.pdf" },
        { label: "Electric Circuits 1 Mid – MAE & Athar", url: "/Circuit_1/Summaries/Electric_Circuits_Mid_1_MAE_Athar.pdf" }
      ], 

      quizzes: [
        {
          label: "Quizzes Archive",
          type: 'folder',
          items: [
            { label: "Quiz 1", url: "/Circuit_1/Quizzes/Quiz_1.pdf" },
            { label: "Quiz 2", url: "/Circuit_1/Quizzes/Quiz_2.pdf" },
            { label: "Quiz 3", url: "/Circuit_1/Quizzes/Quiz_3.pdf" }
          ]
        }
      ],
      
      mid: [
        { label: "2026", url: "/Circuit_1/PastPapers/Mid_2026-27_T1_Circuit1.pdf" },
        { label: "2026", url: "/Circuit_1/PastPapers/Mid_2026_Circuit1.pdf" },
        { label: "2026", url: "/Circuit_1/PastPapers/Mid_2025_Sem2_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Alt_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Sem1_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_Makeup_2025_Circuit1.pdf" },
        { label: "2024", url: "/Circuit_1/PastPapers/Mid_2024_Circuit1.pdf" },
        { label: "2024", url: "/Circuit_1/PastPapers/Mid_2024_Summer_Circuit1.pdf" },
        { label: "2023", url: "/Circuit_1/PastPapers/Mid_2023_Circuit1.pdf" },
        { label: "2020-2021 Screens", url: "/Circuit_1/PastPapers/Mid_Screens_2020-2021_Circuit1.pdf" },
        { label: "2015", url: "/Circuit_1/PastPapers/Mid_2015_Circuit1.pdf" },
        { label: "2014", url: "/Circuit_1/PastPapers/Mid_2014_Circuit1.pdf" },
        { label: "Mid", url: "/Circuit_1/PastPapers/Mid_Exam_Circuit1.pdf" },
        { label: "Mid", url: "/Circuit_1/PastPapers/Mid_Exam_Circuit1_2.pdf" }
      ], 
      
      final: [
        { label: "2024", url: "/Circuit_1/PastPapers/Final_2024_Circuit1.pdf" },
        { label: "2015", url: "/Circuit_1/PastPapers/Final_2015-2018_Circuit1.pdf" }
      ]
    },
  },


circuits_2: { 
    coords: { x: 78.61, y: 21.87, w: 5.25, h: 5.91 }, 
    content: {
      titleEn: "Circuits 2", 
      titleAr: "دوائر كهربائية 2", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Analysis of Electrical Electronic Circuits", 
          url: "/Circuit_1/books/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.pdf",
          coverUrl: "/BooksCover/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.webp",
          isArabic: true
        },
        { 
          label: "Solutions Manual (Arabic)", 
          url: "/Circuit_1/books/Book_Solutions_Analysis_of_Electrical_Electronic_Circuits_Arabic.pdf",
          coverUrl: "/BooksCover/Book_Analysis_of_Electrical_Electronic_Circuits_Arabic.webp",
          isArabic: true,
          isSolution: true 
        },
        { 
          label: "Fundamentals of Circuits 7th Ed", 
          url: "/Circuit_1/books/Book_Fundamentals_of_Circuits_7th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Fundamentals_of_Circuits_7th_Edition.webp"
        },
        { 
          label: "Solutions Manual (7th Ed)", 
          url: "/Circuit_1/books/Book_Solutions_Fundamentals_of_Circuits_7th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Fundamentals_of_Circuits_7th_Edition.webp",
          isSolution: true 
        },
        { 
          label: "Engineering Circuit Analysis 9th Ed", 
          url: "/Circuit_1/books/Book_Engineering_Circuit_Analysis_9th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Engineering_Circuit_Analysis_9th_Edition.webp"
        },
        { 
          label: "Solutions Manual (9th Ed)", 
          url: "/Circuit_1/books/Book_Solutions_Engineering_Circuit_Analysis_9th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Engineering_Circuit_Analysis_9th_Edition.webp",
          isSolution: true 
        },
        { 
          label: "Electric Circuits 11th Edition", 
          url: "/Circuit_1/books/Book_Electric_Circuits_11th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Electric_Circuits_11th_Edition.webp"
        },
        { 
          label: "Electronics Fundamentals 8th Ed", 
          url: "/Circuit_1/books/Book_Electronics_Fundamentals_Circuits_Devices_Applications_8th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Electronics_Fundamentals_Circuits_Devices_Applications_8th_Edition.webp"
        },
        { 
          label: "Introductory Circuit Analysis 13th Ed", 
          url: "/Circuit_1/books/Book_Introductory_Circuit_Analysis_13th_Edition.pdf",
          coverUrl: "/BooksCover/Book_Introductory_Circuit_Analysis_13th_Edition.webp"
        }
      ], 
      
      videos: [
        { label: "Ahmad Khawaja", url: "https://www.youtube.com/playlist?list=PLfHIBOSWCljUsYwx7Q9HxH-ZK9B8uiv94" },
        { label: "Eng. Kareem", url: "https://www.youtube.com/playlist?list=PLFM6wDAJoh-88gjdMrSJ28aPkw2-9uR6f" },
        { label: "CNE", url: "https://www.youtube.com/playlist?list=PLJwCQtAhsso9OHZiNjPkdHXrsp3dCkpxA" }
      ],

      summaries: [
        { label: "Ahmad Khawaja Summary", url: "/Circuit_2/Summaries/Ahmad_Khawaja_Circuit2.pdf" },
        { label: "Eng. Yaseen Slides", url: "/Circuit_2/Summaries/Slides_Eng_Yaseen_Circuit2.pdf" }
      ], 
      
      mid: [
        { label: "2025", url: "/Circuit_2/PastPapers/Mid_2025_Circuit2.pdf" },
        { label: "2024", url: "/Circuit_2/PastPapers/Mid_2024_Circuit2.pdf" },
        { label: "2024", url: "/Circuit_2/PastPapers/Mid_2024_Alt_Circuit2.pdf" },
        { label: "2024", url: "/Circuit_2/PastPapers/Mid_Exam_2024_Circuit2.pdf" },
        { label: "2023", url: "/Circuit_2/PastPapers/Mid_Exam_2023_Circuit2.pdf" },
        { label: "2023", url: "/Circuit_2/PastPapers/Mid_2023_Circuit2.pdf" },
        { label: "2023", url: "/Circuit_2/PastPapers/Mid_2023_Alt_Circuit2.pdf" },
        { label: "2022", url: "/Circuit_2/PastPapers/Mid_2022_Circuit2.pdf" },
        { label: "2019", url: "/Circuit_2/PastPapers/Mid_2019_Circuit2.pdf" },
        { label: "2016", url: "/Circuit_2/PastPapers/Mid_2016_Circuit2.pdf" },
        { label: "Mid", url: "/Circuit_2/PastPapers/Mid_Exam_Circuit2.pdf" }
      ], 
      
      final: [
        { label: "2023", url: "/Circuit_2/PastPapers/Final_2023_Circuit2.pdf" },
        { label: "2022", url: "/Circuit_2/PastPapers/Final_2022_Circuit2.pdf" },
        { label: "Final", url: "/Circuit_2/PastPapers/Final_Circuit2.pdf" }
      ]
    } 
  },

circuits_lab: { 
    coords: { x: 77.81, y: 31.65, w: 6.85, h: 5.92 }, 
    content: {
      titleEn: "Circuits Lab", 
      titleAr: " مختبر دوائر كهربائية", credits: 1,
      group: 'common-electrical',
      books: [], // فارغ، سيختفي القسم
      
      summaries: [
    
      ], 
      
      videos: [], // فارغ، سيختفي القسم
      
      mid: [], // فارغ
      
      final: [
        { label: "Screen", url: "/Lab_Circuit/Lab_Screens_Final.pdf" }
      ]
    } 
  },

communication: { 
    coords: { x: 47.81, y: 36.2, w: 5.36, h: 5.46 }, 
    content: {
      titleEn: "Communication", 
      titleAr: "اتصالات وتراسل بيانات", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Data Communication and Networking", 
          url: "/communication/Books/Book_Data_Communication_and_Networking.pdf",
          coverUrl: "/BooksCover/Data-Communications-And-Networking.webp" 
        },
        { 
          label: "Solutions Manual", 
          url: "/communication/Books/Book_Solutions_Data_Communication_and_Networking.pdf",
          coverUrl: "/BooksCover/Data-Communications-And-Networking.webp",
          isSolution: true 
        },
        { 
          label: "Data and Computer Communications", 
          url: "/communication/Books/Book_Data_and_Computer_Communications.pdf",
          coverUrl: "/BooksCover/Data-and-Computer-Communications-tenth-edition.webp" 
        }
      ], 
      
      summaries: [
        { 
          label: "Notes & Summaries", 
          type: 'folder', 
          items: [
            { label: "Dr. Amjad Al-Hindi Notebook", url: "/communication/Notes/Notebook_Dr_Amjad_AlHindi.pdf" },
            { label: "Roaa Bassam Summary (2021)", url: "/communication/Notes/Summary_Network_Roaa_Bassam_2021.pdf" }
          ] 
        },
        { 
          label: "Dr. Majid Slides", 
          type: 'folder', 
          items: [
            { label: "Chapter 1: Introduction", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch01_Introduction.pdf" },
            { label: "Chapter 2: Network Models", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch02_Network_Models.pdf" },
            { label: "Chapter 3: Physical Layer", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch03_Physical_Layer.pdf" },
            { label: "Chapter 4: Digital Transmission", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch04_Digital_Transmission.pdf" },
            { label: "Chapter 5: Analog Transmission", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch05_Analog_Transmission.pdf" },
            { label: "Chapter 6: Bandwidth Utilization", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch06_Bandwidth_Utilization.pdf" },
            { label: "Chapter 7: Transmission Media", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch07_Transmission_Media.pdf" },
            { label: "Chapter 8: Error Detection", url: "/communication/Slides/Dr_Majid/Dr_Majid_Ch08_Error_Detection.pdf" }
          ] 
        },
        { 
          label: "Highlighted Slides", 
          type: 'folder', 
          items: [
            { label: "Chapter 1 Highlighted", url: "/communication/Slides/Highlighted/Chapter_01_Highlighted.pdf" },
            { label: "Chapter 2 Highlighted", url: "/communication/Slides/Highlighted/Chapter_02_Highlighted.pdf" },
            { label: "Chapter 3 Highlighted", url: "/communication/Slides/Highlighted/Chapter_03_Highlighted.pdf" },
            { label: "Chapter 4 Highlighted", url: "/communication/Slides/Highlighted/Chapter_04_Highlighted.pdf" },
            { label: "Chapter 5 Highlighted", url: "/communication/Slides/Highlighted/Chapter_05_Highlighted.pdf" },
            { label: "Chapter 6 Highlighted", url: "/communication/Slides/Highlighted/Chapter_06_Highlighted.pdf" },
            { label: "Chapter 7 Highlighted", url: "/communication/Slides/Highlighted/Chapter_07_Highlighted.pdf" },
            { label: "Chapter 8", url: "/communication/Slides/Highlighted/Chapter_08.pdf" },
            { label: "Chapter 10", url: "/communication/Slides/Highlighted/Chapter_10.pdf" }
          ] 
        }
      ], 
      
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "Quiz 1-2026", url: "/communication/pastpapers/Quizzes/Quiz_1_2026.pdf" },
            { label: "Quiz 1-2023", url: "/communication/pastpapers/Quizzes/Quiz_Ch4_T2_2023-24.pdf" }, 
            { label: "Quiz 1-2023", url: "/communication/pastpapers/Quizzes/Quiz_1_T3_2023.pdf" },
            { label: "Quiz 1-2022", url: "/communication/pastpapers/Quizzes/Quiz_1_2022.pdf" },
            { label: "Quiz 2-2023", url: "/communication/pastpapers/Quizzes/Quiz_2_T3_2023.pdf" },
            { label: "Quiz 2-2022", url: "/communication/pastpapers/Quizzes/Quiz_2_2022.pdf" },
            { label: "Quiz 3-2023", url: "/communication/pastpapers/Quizzes/Quiz_3_T3_2023.pdf" },
            { label: "Quiz 3-2022", url: "/communication/pastpapers/Quizzes/Quiz_3_2022.pdf" } 
          ]
        }
      ],

      mid: [
        { label: "2026", url: "/communication/pastpapers/Mids/Mid_2026.pdf" },
        { label: "2025", url: "/communication/pastpapers/Mids/Mid_2025.pdf" },
        { label: "2025", url: "/communication/pastpapers/Mids/Mid_25-26_1st_Semester_MAE.pdf" },
        { label: "2024", url: "/communication/pastpapers/Mids/Mid_2024.pdf" },
        { label: "2024", url: "/communication/pastpapers/Mids/Mid_Exam_2024.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_T2_2023.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_T3_2023.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_2023.pdf" },
        { label: "2022", url: "/communication/pastpapers/Mids/Mid_2022_Additional.pdf" },
        { label: "2022", url: "/communication/pastpapers/Mids/Mid_Fall_2022-23.pdf" }
      ], 
      
      final: [
        { label: "2026", url: "/communication/pastpapers/Finals/Final_Exam_2026.pdf" },
        { label: "2026", url: "/communication/pastpapers/Finals/Final_Summer_2026.pdf" },
        { label: "2024", url: "/communication/pastpapers/Finals/Final_Summer_2024-25.pdf" },
        { label: "2023", url: "/communication/pastpapers/Finals/Final_T3_2023_Version1.pdf" },
        { label: "2023", url: "/communication/pastpapers/Finals/Final_T3_2023_Version2.pdf" },
        { label: "2023", url: "/communication/pastpapers/Finals/Final_T3_2023_Version3.pdf" },
        { label: "2022", url: "/communication/pastpapers/Finals/Final_Exam_2022.pdf" }
      ]
    } 
  },

control: { 
    coords: { x: 63.32, y: 48.49, w: 5.25, h: 5.23 }, 
    content: {
      titleEn: "Control", titleAr: "أنظمة تحكم", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Modern Control Engineering (Ogata)", 
          url: "/control/books/Book_Modern-Control-Engineering_Ogata.pdf", 
          coverUrl: "/BooksCover/Book_Modern-Control-Engineering_Ogata.webp" 
        },
        { 
          label: "Solutions Manual (Ogata)", 
          url: "/control/books/Book_Solutions-Manual_Modern-Control-Engineering_Ogata.pdf", 
          coverUrl: "/BooksCover/Book_Modern-Control-Engineering_Ogata.webp",
          isSolution: true
        }
      ], 
      summaries: [
        { label: "Slides Control Systems 2022 October", url: "/control/summarize/Slides_Control-Systems_2022-October.pdf" },
        { label: "Summary Control Systems MAE", url: "/control/summarize/Summary_Control-Systems_MAE.pdf" }
      ], 
      videos: [
        { label: "MAE", url: "https://youtube.com/playlist?list=PLRNaExsfJ1qs6LF5rdDHq9w0S3YueJQwS&si=hQ0kp3VZRL_AMyiy" }
      ], 
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "Quiz 1", url: "/control/past papers/quizzes/Quiz_1.pdf" },
            { label: "Quiz 2", url: "/control/past papers/quizzes/Quiz_2.pdf" },
            { label: "Quiz 3", url: "/control/past papers/quizzes/Quiz_3.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2025", url: "/control/past papers/mid/Midterm_2025.pdf" },
        { label: "2016", url: "/control/past papers/mid/Midterm_2016.pdf" },
        { label: "Mid", url: "/control/past papers/mid/Midterm_Control-Systems_MAE.pdf" }
      ], 
      final: [
        { label: "Final", url: "/control/past papers/final/Final_Control-Systems_MAE.pdf" }
      ]
    } 
  },

control_lab: { 
    coords: { x: 71.77, y: 48.03, w: 6.61, h: 6.37 }, 
    content: {
      titleEn: "Control Lab", titleAr: "مختبر أنظمة التحكم", credits: 1,
      group: 'common-electrical',
      books: [
        { 
          label: "Control System Lab Manual", 
          url: "/Control Lab/books/control-system-lab-manual.pdf", 
          coverUrl: "/BooksCover/control-system-lab-manual.webp" 
        }
      ], 
      summaries: [
        { label: "Hilmi Nazzal Booklet", url: "/Control Lab/summarize/hilmi-nazzal-booklet-3rd-edition.pdf" },
        { label: "Lab Summary New", url: "/Control Lab/summarize/lab-summary-new.pdf" }
      ], 
      videos: [
    { label: "Anas Majdi", url: "https://youtube.com/playlist?list=PLU2kX7wjsVFg&si=-3Q7qCP-4M_yoepv" }
      ], 
      mid: [
        { label: "2024", url: "/Control Lab/past-papers/mid/mid-2024-2025-solved.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-izd9-1.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-izd9-2.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-izd9-3.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-paper-1.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-paper-2.pdf" },
        { label: "Mid", url: "/Control Lab/past-papers/mid/mid-past-years.pdf" }
      ], 
      final: [
        { label: "2024", url: "/Control Lab/past-papers/final/final-2024-2025-solved.pdf" },
        { label: "Final", url: "/Control Lab/past-papers/final/final-paper-1.pdf" },
        { label: "Final", url: "/Control Lab/past-papers/final/final-paper-2.pdf" },
        { label: "Final", url: "/Control Lab/past-papers/final/final-paper-3.pdf" },
        { label: "Final", url: "/Control Lab/past-papers/final/final-paper-4.pdf" }
      ]
    } 
  },

digital_logic: { 
    coords: { x: 37.88, y: 25.28, w: 5.25, h: 5.46 }, 
    content: {
      titleEn: "Digital Logic", titleAr: "تصميم المنطق رقمي", credits: 3,
      group: 'common-electrical',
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
    },
  },


electrical_machines: { 
    coords: { x: 91.51, y: 25.96, w: 5.24, h: 5.24 }, 
    content: {
      titleEn: "Electrical Machines 1", titleAr: "آلات كهربائية 1", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Electric Machinery Fundamentals 4th Edition", 
          url: "/electric-machines-1/books/01_electric-machinery-fundamentals-4th-edition.pdf", 
          coverUrl: "/BooksCover/01_electric-machinery-fundamentals-4th-edition.webp" 
        },
        { 
          label: "Solutions Manual (Fundamentals 4th Ed)", 
          url: "/electric-machines-1/books/04_solutions-of-electric-machinery-fundamentals-4th-edition.pdf", 
          coverUrl: "/BooksCover/01_electric-machinery-fundamentals-4th-edition.webp", 
          isSolution: true 
        },
        { 
          label: "Principles of Electric Machines and Power Electronics", 
          url: "/electric-machines-1/books/02_principles-of-electric-machines-and-power-electronics-3rd-edition.pdf", 
          coverUrl: "/BooksCover/02_principles-of-electric-machines-and-power-electronics-3rd-edition.webp" 
        },
        { 
          label: "Electromagnetic and Electromechanical Machines", 
          url: "/electric-machines-1/books/03_electromagnetic-and-electromechanical-machines-3rd-edition.pdf", 
          coverUrl: "/BooksCover/03_electromagnetic-and-electromechanical-machines-3rd-edition.webp" 
        }
      ], 
      summaries: [
        { label: "Spark Team Summary", url: "/electric-machines-1/past_papers/04_ملخص-سبارك.pdf" },
        { label: "Rules Summary by MAE", url: "/electric-machines-1/summarize/02_machines-rules-summary-by-mae.pdf" },
        { label: "Slides", url: "/electric-machines-1/summarize/03_machine-slides.pdf" },
        { label: "Eng. Yassin Slides", url: "/electric-machines-1/summarize/01_dr-yassin-machine-slides.pdf" }
      ], 
      videos: [
        { label: "CNE", url: "https://youtube.com/playlist?list=PLJwCQtAhsso9W8OA0W2Dx1sWA1dDqvixz&si=cu7raPTQ9r5PN8Xv" }
      ], 
      quizzes: [], // فضيناها ونقلناها تحت
      testBanks: [
        {
          label: "Test Banks & MCQs",
          type: 'folder',
          items: [
            { label: "Test Bank by MAE", url: "/electric-machines-1/past_papers/01_machines-test-bank-by-mae.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2026", url: "/electric-machines-1/past_papers/06_ميد-2026.pdf" },
        { label: "2023", url: "/electric-machines-1/past_papers/05_ميد-2023.pdf" }
      ], 
      final: [
        { label: "Screen", url: "/electric-machines-1/past_papers/02_شاشات-سبارك.pdf" },
        { label: "2010", url: "/electric-machines-1/past_papers/03_فاينل-2010.pdf" }
      ]
    } 
  },

machines_lab: { 
    coords: { x: 90.71, y: 35.75, w: 6.73, h: 6.37 }, 
    content: {
      titleEn: "Electrical Machines Lab", titleAr: "مختبر آلات كهربائية", credits: 1,
      group: 'common-electrical',
      books: [],
      summaries: [],
      videos: [
  { label: "Athar Team", url: "https://youtube.com/playlist?list=PLdER5pPOUrhE&si=0lDT28Dwz87BfKHj" }
], 
      mid: [],
      final: []
    } 
  },

electronics_1: { 
    coords: { x: 80.44, y: 45.53, w: 5.7, h: 5.46 }, 
    content: {
      titleEn: "Electronics 1", titleAr: "إلكترونيات 1", credits: 3,
      group: 'common-electrical',
      books: [
        { 
          label: "Electronic Devices and Circuit Theory 11th Ed", 
          url: "/electronics1/books/electronics_devices_circuit_theory_11th_edition.pdf", 
          coverUrl: "/BooksCover/electronics_devices_circuit_theory_11th_edition.webp" 
        },
        { 
          label: "Solutions Manual (11th Ed)", 
          url: "/electronics1/books/electronics_devices_circuit_theory_11th_edition_solutions.pdf", 
          coverUrl: "/BooksCover/electronics_devices_circuit_theory_11th_edition.webp", 
          isSolution: true 
        }
      ], 
      summaries: [
        { label: "Eng. Khoula Notebook", url: "/electronics1/summarize/notebook_m_khoula.pdf" },
        { label: "Dr. Majed Slides", url: "/electronics1/summarize/slides_dr_majed.pdf" },
        { label: "Mohammed Aid Slides", url: "/electronics1/summarize/slides_mohammed_aid.pdf" }
      ], 
      videos: [
        { label: "Spark Team", url: "https://www.youtube.com/playlist?list=PL4Itv3LsZJuyt-6bhNl99zDhkwf2zyaHo" },
        { label: "Mohammed Aid", url: "https://www.youtube.com/playlist?list=PLkXK5Ys6YkPJeYfEHo8Rei1dToH6hB5e1" }
      ], 
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "2025", url: "/electronics1/past papers/كويزات/quiz_1_2025.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2026", url: "/electronics1/past_papers/midterm_2026.pdf" },
        { label: "2025", url: "/electronics1/past_papers/midterm_2025.pdf" },
        { label: "2024", url: "/electronics1/past_papers/midterm_2024.pdf" },
        { label: "2023", url: "/electronics1/past_papers/midterm_2023.pdf" },
        { label: "2023", url: "/electronics1/past_papers/electronics_midterm_2023.pdf" },
        { label: "2023", url: "/electronics1/past_papers/electronics_paper_2023.pdf" },
        { label: "2022", url: "/electronics1/past_papers/midterm_2022.pdf" },
        { label: "2016", url: "/electronics1/past_papers/midterm_2016.pdf" },
        { label: "2012", url: "/electronics1/past_papers/midterm_2012.pdf" }
      ], 
      final: [
        { label: "2025", url: "/electronics1/past_papers/final_2025.pdf" },
        { label: "2024", url: "/electronics1/past_papers/final_2024.pdf" },
        { label: "Screen", url: "/electronics1/past_papers/screens_final.pdf" }
      ]
    },
  },


electronics_1_lab: { 
    coords: { x: 90.82, y: 44.62, w: 6.73, h: 6.6 }, 
    content: {
      titleEn: "Electronics 1 Lab", titleAr: "مختبر إلكترونيات", credits: 1,
      group: 'common-electrical',
      books: [
        { 
          label: "Electronics Lab Manual (2021)", 
          url: "/Electronics Lab/books/electronics-lab-manual-2021.pdf",
          coverUrl: "/BooksCover/electronics-lab-manual-2021.webp"
        }
      ], 
      summaries: [
        { label: "Experiment Solutions", url: "/Electronics Lab/summarize/experiment-solutions.pdf" },
        { label: "Lab Explanation", url: "/Electronics Lab/summarize/lab-explanation.pdf" },
        { label: "Lab Slides Dr Majed Al Duwari", url: "/Electronics Lab/summarize/lab-slides-dr-majed-al-duwari.pdf" },
        { label: "Lab Summary New", url: "/Electronics Lab/summarize/lab-summary-new.pdf" },
        { label: "Summary Lin Abu Shuweimah", url: "/Electronics Lab/summarize/summary-lin-abu-shuweimah.pdf" }
      ], 
      videos: [], 
      mid: [
        { label: "2020", url: "/Electronics Lab/past-papers/mid/mid-2020-2021.pdf" },
        { label: "2019", url: "/Electronics Lab/past-papers/mid/mid-2019-2020.pdf" },
        { label: "Mid", url: "/Electronics Lab/past-papers/mid/mid-paper.pdf" }
      ], 
      final: [
        { label: "2020", url: "/Electronics Lab/past-papers/final/final-2020-2021.pdf" },
        { label: "Final", url: "/Electronics Lab/past-papers/final/final-lab-electronics.pdf" }
      ]
    } 
  },

signals: { 
    coords: { x: 63.21, y: 38.93, w: 5.48, h: 5.46 }, 
    content: {
      titleEn: "Signals & Systems", 
      titleAr: "انظمة واشارات", credits: 3,
      group: 'common-electrical',
      // 1. Books
      books: [
        { 
          label: "Signals and Systems 2nd Ed (Schaum Outline)", 
          url: "/Signal/books/Signals and Systems 2nd Edition - Schaum Outline_compressed.pdf",
          coverUrl: "/BooksCover/Signals and Systems 2nd Edition - Schaum Outline_compressed.webp" 
        },
        { 
          label: "Signals and Systems 2nd Ed (Alan V. Oppenheim)", 
          url: "/Signal/books/Signals and Systems 2nd Edition - alan v_compressed.pdf", 
          coverUrl: "/BooksCover/Signals and Systems 2nd Edition - alan v_compressed.webp" 
        }
      ],
      
      // 2. Videos / Lectures
      videos: [
        { label: "Spectrum Team", url: "https://www.youtube.com/watch?v=ARB7PBRlPGc" },
        { label: "Bashar Zayoud (EES)", url: "https://www.youtube.com/playlist?list=PLdL3o9rqPLb6pX0jukRtna5XE-1ZKPGCI" },
        { label: "Arabic Playlist", url: "https://www.youtube.com/watch?v=2mz2alVD8f4&list=PLmtVLconakTY6y0Thd050QsvkHTJF8TWa&index=1" },
        { label: "Hazem Masoud", url: "https://www.youtube.com/watch?v=HB1kOC7yWRw&list=PL2Ii6Wj70DwEfieCcOUh-EIrZkjab2YYl" }
      ],

      // 3. Summaries & Notes
      summaries: [
        { label: "Fourier & Laplace Transform", url: "/Signal/summaries/Fourier Transform and Laplace Transform.pdf" },
        { label: "Signals & Systems By MAE & AF", url: "/Signal/summaries/Signals & Systems By MAE & AF.pdf" },
        { label: "Eng. Nibal Notes", url: "/Signal/summaries/دوسية م.نبال_.pdf" },
        { label: "Dr. Jawdat Slides", url: "/Signal/summaries/سلايدات د.جودت_.pdf" }
      ], 
      
      // 4. Mid Exams (مرتبة تنازلياً)
      mid: [
        { label: "2025", url: "/Signal/pastpapers/midterms/ميد 2025_.pdf" },
        { label: "2024", url: "/Signal/pastpapers/midterms/ميد 2024_.pdf" },
        { label: "2023", url: "/Signal/pastpapers/midterms/Signal Midterm 2023.pdf" },
        { label: "2023", url: "/Signal/pastpapers/midterms/امتحان ميد 2023_.pdf" },
        { label: "2023", url: "/Signal/pastpapers/midterms/ميد 2023_.pdf" },
        { label: "2008", url: "/Signal/pastpapers/midterms/ميد 2008_.pdf" },
        { label: "2008", url: "/Signal/pastpapers/midterms/Midterm 2008.pdf" },
        { label: "2006", url: "/Signal/pastpapers/midterms/Midterm 2006.pdf" },
        { label: "2005", url: "/Signal/pastpapers/midterms/Exam Midterm 2005.pdf" },
        { label: "2005", url: "/Signal/pastpapers/midterms/Midterm 2005.pdf" },
        { label: "2005", url: "/Signal/pastpapers/midterms/Midterm Exam 2005.pdf" },
        { label: "2004", url: "/Signal/pastpapers/midterms/Midterm 2004.pdf" },
        { label: "2004", url: "/Signal/pastpapers/midterms/Midterm Exam 2004.pdf" }
      ], 
      
      // 5. Final Exams (مرتبة تنازلياً)
      final: [
        { label: "2025", url: "/Signal/pastpapers/finals/فاينل 2025.pdf" },
        { label: "2023", url: "/Signal/pastpapers/finals/فاينل 2023.pdf" }
      ]
    } 
  },
};
