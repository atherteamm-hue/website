import type { Course } from './types.ts';

export const electricalCourses: Record<string, Course> = {
circuits_1: { 
    coords: { x: 63.21, y: 26.65, w: 5.48, h: 5.68 }, 
    content: {
      titleEn: "Circuits 1", 
      titleAr: " دوائر كهربائية 1", credits: 3, 
      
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
        { label: "2026", url: "/Circuit_1/PastPapers/Mid_2026_Circuit1.pdf" },
        { label: "2026", url: "/Circuit_1/PastPapers/Mid_2025_Sem2_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Alt_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_2025_Sem1_Circuit1.pdf" },
        { label: "2025", url: "/Circuit_1/PastPapers/Mid_Makeup_2025_Circuit1.pdf" },
        { label: "2024", url: "/Circuit_1/PastPapers/Mid_2024_Circuit1.pdf" },
        { label: "2024", url: "/Circuit_1/PastPapers/Mid_2024_Summer_Circuit1.pdf" },
        { label: "2023", url: "/Circuit_1/PastPapers/Mid_2023_Circuit1.pdf" },
        { label: "Screen", url: "/Circuit_1/PastPapers/Mid_Screens_2020-2021_Circuit1.pdf" },
        { label: "2015", url: "/Circuit_1/PastPapers/Mid_2015_Circuit1.pdf" },
        { label: "2014", url: "/Circuit_1/PastPapers/Mid_2014_Circuit1.pdf" },
        { label: "Mid", url: "/Circuit_1/PastPapers/Mid_Exam_Circuit1.pdf" },
        { label: "Mid", url: "/Circuit_1/PastPapers/Mid_Exam_Circuit1_2.pdf" }
      ], 
      
      final: [
        { label: "2024", url: "/Circuit_1/PastPapers/Final_2024_Circuit1.pdf" },
        { label: "2015", url: "/Circuit_1/PastPapers/Final_2015-2018_Circuit1.pdf" }
      ]
    } 
  },
circuits_2: { 
    coords: { x: 78.61, y: 21.87, w: 5.25, h: 5.91 }, 
    content: {
      titleEn: "Circuits 2", 
      titleAr: "دوائر كهربائية 2", credits: 3, 
      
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
signals: { 
    coords: { x: 63.21, y: 38.93, w: 5.48, h: 5.46 }, 
    content: {
      titleEn: "Signals & Systems", 
      titleAr: "انظمة واشارات", credits: 3, 
      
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
        { label: "Mid", url: "/Signal/pastpapers/midterms/ميد 2008_.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm 2008.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm 2006.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Exam Midterm 2005.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm 2005.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm Exam 2005.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm 2004.pdf" },
        { label: "Mid", url: "/Signal/pastpapers/midterms/Midterm Exam 2004.pdf" }
      ], 
      
      // 5. Final Exams (مرتبة تنازلياً)
      final: [
        { label: "2025", url: "/Signal/pastpapers/finals/فاينل 2025.pdf" },
        { label: "2023", url: "/Signal/pastpapers/finals/فاينل 2023.pdf" }
      ]
    } 
  },
communication: { 
    coords: { x: 47.81, y: 36.2, w: 5.36, h: 5.46 }, 
    content: {
      titleEn: "Communication", 
      titleAr: "اتصالات وتراسل بيانات", credits: 3, 
      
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
        { label: "2024", url: "/communication/pastpapers/Mids/Mid_2024.pdf" },
        { label: "2024", url: "/communication/pastpapers/Mids/Mid_Exam_2024.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_T2_2023.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_T3_2023.pdf" },
        { label: "2023", url: "/communication/pastpapers/Mids/Mid_2023.pdf" },
        { label: "2022", url: "/communication/pastpapers/Mids/Mid_2022_Additional.pdf" },
        { label: "Mid", url: "/communication/pastpapers/Mids/Mid_25-26_1st_Semester_MAE.pdf" },
        { label: "Mid", url: "/communication/pastpapers/Mids/Mid_Fall_2022-23.pdf" }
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
      videos: [], 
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
advance_control: { 
    coords: { x: 55.91, y: 57.13, w: 5.59, h: 5.24 }, 
    content: {
      titleEn: "Advanced Control", titleAr: "تحكم متقدم", credits: 3,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
};
