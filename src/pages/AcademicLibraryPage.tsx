// src/pages/AcademicLibraryPage.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { FileArchive, FileEdit, GraduationCap, ArrowRight } from 'lucide-react';
import { curriculumData } from '../data/curriculumData.ts';
import { CourseModal } from '../components/CourseModal.tsx';
import { PdfMerger } from '../components/pdf-tools/PdfMerger.tsx';
import { PdfSplitter } from '../components/pdf-tools/PdfSplitter.tsx';
import { ImgToPdf } from '../components/pdf-tools/ImgToPdf.tsx';
import { PdfWatermark } from '../components/pdf-tools/PdfWatermark.tsx';
import { PdfRotate } from '../components/pdf-tools/PdfRotate.tsx';
import { PdfPageNumbers } from '../components/pdf-tools/PdfPageNumbers.tsx';
import { PdfReverse } from '../components/pdf-tools/PdfReverse.tsx';
import { MaeSimulations } from '../components/MaeSimulations.tsx';
import { assetUrl } from '../utils/assetUrl.ts';

// ═══════════════ GPA CONSTANTS ═══════════════
const GRADE_LABELS = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"];
const NEW_WEIGHTS = [4, 3.75, 3.5, 3.25, 3, 2.75, 2.5, 2, 1.75, 1.25, 1, 0.5];
const OLD_WEIGHTS = [4, 3.75, 3.5, 3, 2.75, 2.5, 2, 1.75, 1.5, 1, 0.75, 0.5];

interface CourseState {
  id: number;
  enabled: boolean;
  name: string;
  hours: number;
  gradeIndex: number;
  isRepeated: boolean;
  isOldWeight: boolean;
  oldGradeIndex: number;
}

export function AcademicLibraryPage() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');
  
  const [completedCourses, setCompletedCourses] = useState<string[]>([]);
  const [electiveCount, setElectiveCount] = useState<number>(0);

  // Modal State for GPA Calculator
  const [isGpaModalOpen, setIsGpaModalOpen] = useState(false);

  // ═══════════════ GPA CALCULATOR STATE ═══════════════
  const [currentH, setCurrentH] = useState<string>('');
  const [currentG, setCurrentG] = useState<string>('');
  const [courses, setCourses] = useState<CourseState[]>(
    Array.from({ length: 9 }, (_, i) => ({
      id: i,
      enabled: i < 4,
      name: '',
      hours: 3,
      gradeIndex: 0,
      isRepeated: false,
      isOldWeight: false,
      oldGradeIndex: -1,
    }))
  );

  useEffect(() => {
    const savedCourses = localStorage.getItem('athar_completed_courses');
    if (savedCourses) {
      try {
        setCompletedCourses(JSON.parse(savedCourses));
      } catch (e) {
        console.error("Error parsing completed courses", e);
      }
    }
    
    const savedElectives = localStorage.getItem('athar_elective_count');
    if (savedElectives) {
      setElectiveCount(parseInt(savedElectives));
    }
  }, []);

  const toggleCourseCompletion = (courseKey: string) => {
    setCompletedCourses(prev => {
      const isCompleted = prev.includes(courseKey);
      const newCompleted = isCompleted 
        ? prev.filter(k => k !== courseKey)
        : [...prev, courseKey];
      
      localStorage.setItem('athar_completed_courses', JSON.stringify(newCompleted));
      return newCompleted;
    });
  };

  const handleElectiveChange = (count: number) => {
    setElectiveCount(count);
    localStorage.setItem('athar_elective_count', count.toString());
  };

  const totalCompletedHours = useMemo(() => {
    const coreHours = completedCourses.reduce((sum, courseKey) => {
      const course = curriculumData[courseKey];
      return sum + (course?.content?.credits || 0);
    }, 0);
    
    return coreHours + (electiveCount * 3);
  }, [completedCourses, electiveCount]);

  const gpaResult = useMemo(() => {
    // Ignore negative hours/GPA and clamp the GPA to the 0–4 scale so a typo
    // can never produce an impossible result.
    const parsedH = parseFloat(currentH);
    const parsedG = parseFloat(currentG);
    const curH = Number.isFinite(parsedH) ? Math.max(parsedH, 0) : 0;
    const curG = Number.isFinite(parsedG) ? Math.min(Math.max(parsedG, 0), 4) : 0;

    // A repeated course needs an explicit previous grade; otherwise indexing
    // the weight arrays with -1 produces NaN and a meaningless result.
    const missingPreviousGrade = courses.some(
      (c) => c.enabled && c.isRepeated && c.oldGradeIndex < 0
    );
    if (missingPreviousGrade) {
      return {
        gpa: '---',
        hours: curH,
        rate: 'Select previous grade',
        invalid: true,
      };
    }

    let totalPts = curH * curG;
    let totalH = curH;

    courses.forEach((c) => {
      if (!c.enabled) return;
      const h = c.hours;
      const g = NEW_WEIGHTS[c.gradeIndex];

      if (c.isRepeated) {
        const oldWeightValue = c.isOldWeight
          ? OLD_WEIGHTS[c.oldGradeIndex]
          : NEW_WEIGHTS[c.oldGradeIndex];
        // The old grade is already included in the cumulative hours/points;
        // replace it with the new grade instead of adding the course twice.
        totalPts = totalPts - h * oldWeightValue + h * g;
      } else {
        totalPts += h * g;
        totalH += h;
      }
    });

    const res = totalH > 0 ? Math.min(Math.max(totalPts / totalH, 0), 4) : 0;

    let rate = '---';
    if (totalH > 0) {
      if (res >= 3.65) rate = 'Excellent';
      else if (res >= 3.00) rate = 'Good';
      else if (res >= 2.50) rate = 'Satisfactory';
      else if (res >= 2.00) rate = 'Minimally Acceptable';
      else rate = 'Fail';
    }

    return { gpa: res.toFixed(2), hours: totalH, rate, invalid: false };
  }, [courses, currentH, currentG]);

  useEffect(() => {
    if (!isGpaModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsGpaModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isGpaModalOpen]);

  const updateCourse = (id: number, updates: Partial<CourseState>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  return (
    <div className="relative z-[5] min-h-screen bg-[#fafafa] pt-32 pb-20 px-5 sm:px-10 antialiased">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-12 border-b border-black/10 pb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600 mb-4">
              Curriculum Journey
            </h2>
            <h1 className="text-5xl font-black tracking-tighter uppercase text-black">
              Academic Library
            </h1>
          </div>
          
          <div className="flex flex-col items-end gap-4">
            <button 
              onClick={() => setLang(l => l === 'EN' ? 'AR' : 'EN')}
              className="px-8 py-3 bg-black text-white rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 hover:bg-neutral-800 transition-all shadow-md"
            >
              {lang === 'EN' ? 'VIEW ARABIC' : 'VIEW ENGLISH'}
            </button>
            
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
              <div className="flex items-center gap-2 bg-white border border-neutral-200 shadow-sm rounded-full px-3 py-1.5">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest pl-2">
                  {lang === 'EN' ? 'Electives Done:' : 'مواد اختياري:'}
                </span>
                <div className="flex gap-1 bg-neutral-100 rounded-full p-0.5">
                  {[0, 1, 2].map(num => (
                    <button
                      key={num}
                      onClick={() => handleElectiveChange(num)}
                      className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                        electiveCount === num 
                          ? 'bg-black text-white shadow-sm' 
                          : 'text-neutral-500 hover:bg-white hover:text-black'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-neutral-200 shadow-sm rounded-full px-5 py-2 flex items-center gap-2 h-[40px]">
                 <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                   {lang === 'EN' ? 'Passed Hours:' : 'الساعات المقطوعة:'}
                 </span>
                 <span className="font-mono text-xl font-black text-black">{totalCompletedHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Flowchart Section */}
        <div className="relative w-full border border-black/10 shadow-2xl rounded-[40px] overflow-hidden bg-white mb-24">
          <img
            src={assetUrl(lang === 'EN' ? 'flowchart-en.svg' : 'flowchart-ar.svg')}
            width={4000}
            height={2002}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto block pointer-events-none select-none"
            alt="Curriculum Flowchart"
          />
          <div className="absolute inset-0">
            {Object.entries(curriculumData).map(([key, course]) => {
              const isCompleted = completedCourses.includes(key);
              return (
                <button
                  key={key}
                  onClick={(e) => { e.stopPropagation(); setSelectedCourse(key); }}
                  className={`absolute rounded-lg transition-all cursor-pointer flex items-center justify-center outline-none ${
                    isCompleted ? 'z-10' : 'z-0'
                  }`}
                  style={{
                    left: `${course.coords.x}%`,
                    top: `${course.coords.y}%`,
                    width: `${course.coords.w}%`,
                    height: `${course.coords.h}%`,
                  }}
                  title={lang === 'EN' ? course.content.titleEn : course.content.titleAr}
                >
                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 shadow-md animate-in zoom-in">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ═══════════════ DEDICATED GPA CALCULATOR BANNER (Clean Light Theme) ═══════════════ */}
        <button
          type="button"
          onClick={() => setIsGpaModalOpen(true)}
          className="relative w-full text-left bg-white border border-neutral-200 rounded-[40px] p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-xl hover:border-black/20 overflow-hidden cursor-pointer group transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 w-full text-center md:text-left">
            <div className="p-5 bg-neutral-50 rounded-3xl border border-neutral-200 text-black group-hover:scale-105 group-hover:bg-black group-hover:text-white transition-all duration-500">
              <GraduationCap size={48} strokeWidth={1.5} />
            </div>
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <span className="bg-black text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  By Athar
                </span>
              </div>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-3 text-black">
                GPA Calculator
              </h3>
              <p className="text-neutral-500 max-w-md font-medium text-sm leading-relaxed">
                Track your academic progress. Calculate your cumulative & semester GPA, and simulate repeated courses easily.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 md:mt-0 flex items-center gap-6 shrink-0">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Target Score</div>
              <div className="text-5xl font-black font-mono text-black group-hover:text-neutral-600 transition-colors duration-300">4.00</div>
            </div>
            <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-500">
              <ArrowRight size={24} strokeWidth={2.5} aria-hidden="true" />
            </div>
          </div>
        </button>

        {/* ═══════════════ ACADEMIC TOOLKIT (PDF TOOLS) ═══════════════ */}
        <div className="border-t border-black/10 pt-16">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-500 mb-2 text-center">
            Athar Tools & More
          </h2>
          <h3 className="text-3xl font-black tracking-tighter uppercase text-black text-center mb-10">
            Academic Toolkit
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfMerger />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfSplitter />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <ImgToPdf />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfWatermark />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfRotate />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfPageNumbers />
            </div>
            <div className="relative group">
              <span className="absolute -top-3 left-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10 shadow-sm pointer-events-none">By Athar</span>
              <PdfReverse />
            </div>

            <a 
              href="https://www.sejda.com/compress-pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-8 bg-white border border-neutral-200 rounded-3xl hover:border-black hover:shadow-xl transition-all group h-full"
            >
              <FileArchive size={32} className="text-neutral-400 group-hover:text-black mb-4 transition-colors" />
              <h4 className="font-black text-lg text-black uppercase tracking-tight mb-2">Compress PDF</h4>
              <p className="text-xs font-medium text-neutral-500 text-center leading-relaxed">Reduce file size while optimizing for maximal PDF quality.</p>
            </a>

            <a 
              href="https://www.sejda.com/pdf-editor" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-8 bg-white border border-neutral-200 rounded-3xl hover:border-black hover:shadow-xl transition-all group h-full"
            >
              <FileEdit size={32} className="text-neutral-400 group-hover:text-black mb-4 transition-colors" />
              <h4 className="font-black text-lg text-black uppercase tracking-tight mb-2">PDF Editor</h4>
              <p className="text-xs font-medium text-neutral-500 text-center leading-relaxed">Fill out PDF forms, add text, images, and edit existing text.</p>
            </a>
          </div>
        </div>

        {/* ═══════════════ ACADEMIC TOOLBOX (Simulations & Tools) ═══════════════ */}
        <MaeSimulations />

      </div>

      {/* Curriculum Course Modal */}
      {selectedCourse && curriculumData[selectedCourse] && (
        <CourseModal 
          content={curriculumData[selectedCourse].content} 
          onClose={() => setSelectedCourse(null)} 
          isCompleted={completedCourses.includes(selectedCourse)}
          onToggleComplete={() => toggleCourseCompletion(selectedCourse)}
        />
      )}

      {/* ═══════════════ GPA CALCULATOR MODAL ═══════════════ */}
      {isGpaModalOpen && createPortal(
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-4 pt-20 bg-black/40 backdrop-blur-sm" onClick={() => setIsGpaModalOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gpa-dialog-title"
            className="w-full max-w-2xl bg-white rounded-2xl p-6 shadow-2xl border border-neutral-200 text-black"
            onClick={e => e.stopPropagation()}
          >

            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
              <span id="gpa-dialog-title" className="text-xs uppercase font-mono tracking-widest text-neutral-500">
                ATHAR // GPA CALCULATOR
              </span>
              <button type="button" aria-label="Close GPA calculator" autoFocus onClick={() => setIsGpaModalOpen(false)} className="text-neutral-400 hover:text-black text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">✕</button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 bg-neutral-50 p-4 rounded-xl">
                <div>
                  <label htmlFor="gpa-hours" className="block text-[10px] uppercase tracking-tighter text-neutral-500 mb-1">Total Earned Hours</label>
                  <input id="gpa-hours" type="number" min="0" step="1" value={currentH} onChange={e => setCurrentH(e.target.value)} placeholder="0" className="w-full bg-transparent border-b border-neutral-300 focus:border-black outline-none py-1 font-bold" />
                </div>
                <div>
                  <label htmlFor="gpa-current" className="block text-[10px] uppercase tracking-tighter text-neutral-500 mb-1">Current Cumulative GPA</label>
                  <input id="gpa-current" type="number" min="0" max="4" step="0.01" value={currentG} onChange={e => setCurrentG(e.target.value)} placeholder="0.00" className="w-full bg-transparent border-b border-neutral-300 focus:border-black outline-none py-1 font-bold" />
                </div>
              </div>

              <div className="space-y-3">
                {courses.map((course, idx) => (
                  <div key={idx} className={`p-3 border rounded-xl transition-all ${course.enabled ? 'border-neutral-200 shadow-sm bg-white' : 'border-neutral-100 opacity-50 bg-neutral-50'}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <input type="checkbox" checked={course.enabled} onChange={e => updateCourse(idx, { enabled: e.target.checked })} className="accent-black w-4 h-4 cursor-pointer" />
                      <input type="text" placeholder={`Course ${idx + 1} Name`} value={course.name} onChange={e => updateCourse(idx, { name: e.target.value })} disabled={!course.enabled} className="flex-1 text-sm font-bold bg-transparent outline-none border-b border-transparent focus:border-neutral-200" />
                    </div>
                    
                    {course.enabled && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        <div className="flex flex-col">
                          <label className="text-neutral-500 mb-1">Hours</label>
                          <select value={course.hours} onChange={e => updateCourse(idx, { hours: parseInt(e.target.value) })} className="bg-white border border-neutral-200 rounded p-1.5 outline-none font-medium">
                            {[3, 2, 1, 0].map(h => <option key={h} value={h}>{h} Hours</option>)}
                          </select>
                        </div>
                        <div className="flex flex-col">
                          <label className="text-neutral-500 mb-1">Expected Grade</label>
                          <select value={course.gradeIndex} onChange={e => updateCourse(idx, { gradeIndex: parseInt(e.target.value) })} className="bg-white border border-neutral-200 rounded p-1.5 outline-none font-bold">
                            {GRADE_LABELS.map((g, i) => <option key={g} value={i}>{g} ({NEW_WEIGHTS[i]})</option>)}
                          </select>
                        </div>
                        <div className="flex flex-col justify-end sm:col-span-2">
                          <label className="flex items-center gap-2 cursor-pointer py-1.5 font-medium">
                            <input type="checkbox" checked={course.isRepeated} onChange={e => updateCourse(idx, { isRepeated: e.target.checked })} className="accent-black w-3.5 h-3.5" />
                            Repeating a course?
                          </label>
                        </div>
                      </div>
                    )}

                    {course.enabled && course.isRepeated && (
                      <div className="mt-3 pt-3 border-t border-dashed border-neutral-200">
                         <div className="flex flex-wrap gap-4 items-end">
                            <div className="flex gap-4">
                               <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer"><input type="radio" checked={!course.isOldWeight} onChange={() => updateCourse(idx, { isOldWeight: false })} className="accent-black w-3.5 h-3.5" /> New Weight</label>
                               <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer"><input type="radio" checked={course.isOldWeight} onChange={() => updateCourse(idx, { isOldWeight: true })} className="accent-black w-3.5 h-3.5" /> Old Weight</label>
                            </div>
                            <div className="flex flex-col gap-1">
                              <select
                                aria-label={`Previous grade for course ${idx + 1}`}
                                aria-invalid={course.oldGradeIndex < 0}
                                aria-describedby={`old-grade-error-${idx}`}
                                value={course.oldGradeIndex}
                                onChange={e => updateCourse(idx, { oldGradeIndex: parseInt(e.target.value, 10) })}
                                className="text-[11px] bg-white border border-neutral-200 rounded p-1.5 outline-none font-bold"
                              >
                                <option value="-1" disabled>Select Previous Grade...</option>
                                {GRADE_LABELS.map((g, i) => (
                                  <option key={g} value={i}>{g} ({course.isOldWeight ? OLD_WEIGHTS[i] : NEW_WEIGHTS[i]})</option>
                                ))}
                              </select>
                              {course.oldGradeIndex < 0 && (
                                <span id={`old-grade-error-${idx}`} role="alert" className="text-[10px] text-red-600 font-medium">
                                  Choose the grade you previously earned.
                                </span>
                              )}
                            </div>
                         </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="sticky bottom-0 bg-white pt-5 pb-2 border-t border-neutral-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex gap-8 text-center sm:text-left w-full sm:w-auto">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Expected GPA</div>
                    <div className="text-4xl font-black font-mono tracking-tighter text-black">{gpaResult.gpa}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Rating</div>
                    <div className={`text-base font-bold mt-1.5 ${gpaResult.invalid ? 'text-neutral-500' : gpaResult.rate === 'Fail' ? 'text-red-600' : 'text-emerald-600'}`}>
                      {gpaResult.rate}
                    </div>
                  </div>
                </div>

                <div className="text-[9px] border border-neutral-200 p-3 rounded-xl bg-neutral-50 font-mono w-full sm:w-auto shadow-inner">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-neutral-600">
                    <span>Excellent: ≥ 3.65</span>
                    <span>Good: ≥ 3.00</span>
                    <span>Satisfactory: ≥ 2.50</span>
                    <span>Acceptable: ≥ 2.00</span>
                    <span className="text-red-600 font-bold col-span-2 text-center mt-1">Fail: &lt; 2.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
