import type { Course } from './types.ts';

export const electronicsCourses: Record<string, Course> = {
electronics_1: { 
    coords: { x: 80.44, y: 45.53, w: 5.7, h: 5.46 }, 
    content: {
      titleEn: "Electronics 1", titleAr: "إلكترونيات 1", credits: 3,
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
    } 
  },
electronics_1_lab: { 
    coords: { x: 90.82, y: 44.62, w: 6.73, h: 6.6 }, 
    content: {
      titleEn: "Electronics 1 Lab", titleAr: "مختبر إلكترونيات", credits: 1,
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
power_electronics: { 
    coords: { x: 80.44, y: 57.36, w: 5.7, h: 5.23 }, 
    content: {
      titleEn: "Power Electronics", titleAr: "إلكترونيات القدرة", credits: 3,
      books: [
        { 
          label: "Power Electronics Converters Applications and Design", 
          url: "/power/books/Book_Power-Electronics_Converters-Applications-and-Design.pdf", 
          coverUrl: "/BooksCover/Book_Power-Electronics_Converters-Applications-and-Design.webp" 
        },
        { 
          label: "Power Electronics Daniel W Hart", 
          url: "/power/books/Book_Power-Electronics_Daniel-W-Hart.pdf", 
          coverUrl: "/BooksCover/Book_Power-Electronics_Daniel-W-Hart.webp" 
        },
        { 
          label: "Power Electronics Handbook Muhammad H Rashid", 
          url: "/power/books/Book_Power-Electronics-Handbook_Muhammad-H-Rashid.pdf", 
          coverUrl: "/BooksCover/Book_Power-Electronics-Handbook_Muhammad-H-Rashid.webp" 
        },
        { 
          label: "Power Semiconductor Circuits Dewan Straughen", 
          url: "/power/books/Book_Power-Semiconductor-Circuits_Dewan-Straughen.pdf", 
          coverUrl: "/BooksCover/Book_Power-Semiconductor-Circuits_Dewan-Straughen.webp" 
        },
         { 
          label: "Power electronics arabic", 
          url: "/power/books/power electronics arabic.pdf", 
          coverUrl: "/BooksCover/power electronics arabic.webp",
          isArabic: true
        }
      ], 
      summaries: [
        {
          label: "Course Slides",
          type: 'folder',
          items: [
            { label: "Chapter 01", url: "/power/summarize/Slides_Chapter-01.pdf" },
            { label: "Chapter 02 Power Calculations", url: "/power/summarize/Slides_Chapter-02_Power-Calculations.pdf" },
            { label: "Chapter 03 Half Wave Rectifiers", url: "/power/summarize/Slides_Chapter-03_Half-Wave-Rectifiers.pdf" },
            { label: "Chapter 04 Full Wave Rectifiers", url: "/power/summarize/Slides_Chapter-04_Full-Wave-Rectifiers.pdf" },
            { label: "Chapter 04 3 Three Phase Controlled Rectifiers", url: "/power/summarize/Slides_Chapter-04-3_Three-Phase-Controlled-Rectifiers.pdf" },
            { label: "Chapter 04 3 Three Phase Uncontrolled Rectifiers", url: "/power/summarize/Slides_Chapter-04-3_Three-Phase-Uncontrolled-Rectifiers.pdf" },
            { label: "Chapter 04 4 Three Phase Full Wave Controlled Rectifiers", url: "/power/summarize/Slides_Chapter-04-4_Three-Phase-Full-Wave-Controlled-Rectifiers.pdf" },
            { label: "Chapter 05 AC Voltage Controllers", url: "/power/summarize/Slides_Chapter-05_AC-Voltage-Controllers.pdf" },
            { label: "Chapter 06 DC DC Converters", url: "/power/summarize/Slides_Chapter-06_DC-DC-Converters.pdf" },
            { label: "DC DC Converters 1", url: "/power/summarize/Slides_DC-DC-Converters-1.pdf" },
            { label: "Inverters 1", url: "/power/summarize/Slides_Inverters-1.pdf" }
          ]
        },
        { label: "Summary SPARK Scanned Notes", url: "/power/summarize/Summary_SPARK_Scanned-Notes.pdf" },
        { label: "joengineer Website", url: "https://joengineer656.github.io/university-courses/power-electronics/" }
        
      ], 
      videos: [
        { label: "Spectrum", url: "https://www.youtube.com/playlist?list=PLRNaExsfJ1qtLOy1R4l4n-r1Qnz8JMdNg" }
      ], 
      quizzes: [
        {
          label: "Quizzes",
          type: 'folder',
          items: [
            { label: "Quizzes MCQ", url: "/power/past papers/quizzes/Quizzes_Power-Electronics-MCQ.pdf" }
          ]
        }
      ],
      mid: [
        { label: "2025", url: "/power/past papers/mid/Mid_2025_Power-Electronics.pdf" },
        { label: "2017", url: "/power/past papers/mid/Midterm_2017.pdf" },
        { label: "Mid", url: "/power/past papers/Past-Years-Questions_Power-Electronics.pdf" },
        { label: "Mid", url: "/power/past papers/Past-Years-Solved_Power-Electronics_SPARK-Team.pdf" }
      ], 
      final: [
        { label: "Final", url: "/power/past papers/Past-Years-Solved_Power-Electronics_SPARK-Team.pdf" }
      ]
    } 
  },
power_electronics_lab: { 
    coords: { x: 91.16, y: 56.91, w: 6.85, h: 6.37 }, 
    content: {
      titleEn: "Power Electronics Lab", titleAr: "مختبر إلكترونيات القدرة", credits: 1,
      books: [], summaries: [], videos: [], mid: [], final: []
    } 
  },
electrical_machines: { 
    coords: { x: 91.51, y: 25.96, w: 5.24, h: 5.24 }, 
    content: {
      titleEn: "Electrical Machines 1", titleAr: "آلات كهربائية 1", credits: 3,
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
        { label: "Spark Team Summary", url: "/electric-machines-1/past_papers/04_ملخص-سبارك.pdf" }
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
      books: [],
      summaries: [],
      videos: [
  { label: "Athar Team", url: "https://youtube.com/playlist?list=PLdER5pPOUrhE&si=0lDT28Dwz87BfKHj" }
], 
      mid: [],
      final: []
    } 
  },
plc: { 
    coords: { x: 73.71, y: 65.78, w: 6.84, h: 5.46 }, 
    content: {
      titleEn: "PLC", titleAr: "متحكمات منطقية مبرمجة", credits: 3,
      books: [
        { 
          label: "Ourdev PLC Book", 
          url: "/plc/books/plc_book_01_ourdev.pdf", 
          coverUrl: "/BooksCover/plc_book_01_ourdev.webp" 
        },
        { 
          label: "Process Control Instrumentation Technology", 
          url: "/plc/books/plc_book_02_process_control_instrumentation_technology.pdf", 
          coverUrl: "/BooksCover/plc_book_02_process_control_instrumentation_technology.webp" 
        },
        { 
          label: "Programmable Logic Controllers - Petruzella", 
          url: "/plc/books/plc_book_03_programmable_logic_controllers_petruzella.pdf", 
          coverUrl: "/BooksCover/plc_book_03_programmable_logic_controllers_petruzella.webp" 
        }
      ], 
      summaries: [
        { label: "Timers & Counters Example", url: "/plc/summaries/plc_summary_01_timers_counters_example.pdf" },
        { label: "PLC Slides", url: "/plc/summaries/plc_summary_02_plc_slides.pdf" },
        { label: "Dr. Moezz Alsalahat", url: "/plc/summaries/plc_summary_03_dr_moezz_alsalahat.pdf" },
        { label: "PLC Summary", url: "/plc/summaries/plc_summary_04_summary.pdf" },
        { label: "PLC Theory Summary", url: "/plc/summaries/plc_summary_05_summary_plc_theory.pdf" }
      ], 
      videos: [], 
      quizzes: [],
      mid: [
        { label: "2025", url: "/plc/pastpapers/plc_pastpaper_08_mid_2025.pdf" },
        { label: "2025", url: "/plc/pastpapers/plc_pastpaper_10_mid_2025_mae.pdf" },
        { label: "2024", url: "/plc/pastpapers/plc_pastpaper_07_mid_2024.pdf" },
        { label: "2023", url: "/plc/pastpapers/plc_pastpaper_06_mid_2023.pdf" },
        { label: "2016", url: "/plc/pastpapers/plc_pastpaper_05_mid_2016.pdf" },
        { label: "2016", url: "/plc/pastpapers/plc_pastpaper_04_mid_2016_exam.pdf" }
      ], 
      final: [
        { label: "2024", url: "/plc/pastpapers/plc_pastpaper_01_final_2024.pdf" },
        { label: "Screen", url: "/plc/pastpapers/plc_pastpaper_03_final_screens.pdf" },
        { label: "Final", url: "/plc/pastpapers/plc_pastpaper_02_final_mcqs.pdf" },
        { label: "Final", url: "/plc/pastpapers/plc_pastpaper_09_final_mahmoud.pdf" }
      ]
    } 
  },
plc_lab: { 
    coords: { x: 74.51, y: 81.7, w: 5.24, h: 6.6 }, 
    content: {
      titleEn: "PLC Lab", titleAr: "مختبر PLC", credits: 1,
      books: [
        { 
          label: "PLC Lab Manual", 
          url: "/PLC Lab/books/plc-lab-manual.pdf", 
          coverUrl: "/BooksCover/plc-lab-manual.webp" 
        }
      ], 
      summaries: [
        { label: "Lab Reports", url: "/PLC Lab/summarize/lab-reports.pdf" },
        { label: "Lab Summary", url: "/PLC Lab/summarize/lab-summary.pdf" },
        { label: "Summary Mohammad Mahmoud", url: "/PLC Lab/summarize/summary-mohammad-mahmoud.pdf" }
      ], 
      videos: [], 
      mid: [], 
      final: [
        { label: "Final", url: "/PLC Lab/past-papers/final/final-electronic-exam.pdf" }
      ]
    } 
  },
};
