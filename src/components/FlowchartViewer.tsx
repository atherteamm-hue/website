import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Minus, Plus, X } from 'lucide-react';
import { curriculumData } from '../data/curriculumData.ts';
import { assetUrl } from '../utils/assetUrl.ts';

interface FlowchartViewerProps {
  lang: 'EN' | 'AR';
  completedCourses: string[];
  onSelectCourse: (key: string) => void;
}

const ZOOMS = [1, 1.5, 2] as const;

const controlClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-300 text-black transition-colors hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-neutral-300 disabled:hover:bg-white disabled:hover:text-black focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black';

export function FlowchartViewer({ lang, completedCourses, onSelectCourse }: FlowchartViewerProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [panning, setPanning] = useState(false);
  const inlineScrollRef = useRef<HTMLDivElement>(null);
  const fullscreenScrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ x: 0, y: 0, left: 0, top: 0 });
  const zoom = ZOOMS[zoomIndex];

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [fullscreen]);

  const scrollRef = fullscreen ? fullscreenScrollRef : inlineScrollRef;

  const startPan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom === 1 || (event.target as HTMLElement).closest('button')) return;
    const element = scrollRef.current;
    if (!element) return;
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: element.scrollLeft,
      top: element.scrollTop,
    };
    setPanning(true);
    element.setPointerCapture(event.pointerId);
  };

  const movePan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!panning) return;
    const element = scrollRef.current;
    if (!element) return;
    element.scrollLeft = dragRef.current.left - (event.clientX - dragRef.current.x);
    element.scrollTop = dragRef.current.top - (event.clientY - dragRef.current.y);
  };

  const endPan = () => setPanning(false);

  const renderChart = () => (
    <div
      className="relative mx-auto"
      style={{ width: `${zoom * 100}%`, aspectRatio: '4000 / 2002' }}
    >
      <img
        src={assetUrl(lang === 'EN' ? 'flowchart-en.svg' : 'flowchart-ar.svg')}
        width={4000}
        height={2002}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none"
        alt="Curriculum Flowchart"
      />
      <div className="absolute inset-0">
        {Object.entries(curriculumData).map(([key, course]) => {
          const isCompleted = completedCourses.includes(key);
          const title = lang === 'EN' ? course.content.titleEn : course.content.titleAr;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectCourse(key)}
              aria-label={title}
              className={`group absolute flex items-center justify-center rounded-[4px] border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black ${
                isCompleted
                  ? 'z-10 border-black bg-black/10'
                  : 'z-0 border-transparent hover:border-black/50 hover:bg-black/5'
              }`}
              style={{
                left: `${course.coords.x}%`,
                top: `${course.coords.y}%`,
                width: `${course.coords.w}%`,
                height: `${course.coords.h}%`,
              }}
            >
              <span className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[4px] border border-black/15 bg-white px-2 py-1 font-mono text-[10px] normal-case tracking-normal text-black opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${course.coords.y < 20 ? 'top-full mt-1' : 'bottom-full mb-1'}`}>
                {title}
              </span>
              {isCompleted && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-white">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderControls = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-5 py-3">
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoomIndex === 0}
          onClick={() => setZoomIndex((i) => Math.max(i - 1, 0))}
          className={controlClass}
        >
          <Minus size={14} strokeWidth={2} aria-hidden="true" />
        </button>
        <span className="w-12 text-center font-mono text-[10px] tracking-widest text-neutral-500">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoomIndex === ZOOMS.length - 1}
          onClick={() => setZoomIndex((i) => Math.min(i + 1, ZOOMS.length - 1))}
          className={controlClass}
        >
          <Plus size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => setFullscreen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-md border border-neutral-300 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
      >
        {fullscreen ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
        {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
      </button>
    </div>
  );

  const renderLegend = () => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-100 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
      <span className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-[3px] border border-black/25" /> Available
      </span>
      <span className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-[3px] border border-black bg-black/10" /> Completed
      </span>
      <span className="ml-auto normal-case tracking-normal">Click a course to open its resources</span>
    </div>
  );

  return (
    <>
      <section className="mb-24 overflow-hidden rounded-[40px] border border-black/10 bg-white shadow-2xl" aria-label="Curriculum flowchart">
        <div
          ref={inlineScrollRef}
          onPointerDown={startPan}
          onPointerMove={movePan}
          onPointerUp={endPan}
          onPointerCancel={endPan}
          className={`${zoom > 1 ? 'cursor-grab overflow-auto' : 'overflow-hidden'} ${panning ? 'cursor-grabbing' : ''}`}
        >
          {renderChart()}
        </div>
        {renderControls()}
        {renderLegend()}
      </section>

      {fullscreen && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-white" role="dialog" aria-modal="true" aria-label="Curriculum flowchart">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 sm:px-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">ATHAR // CURRICULUM</div>
              <h2 className="text-lg font-medium tracking-tight text-black">Flowchart</h2>
            </div>
            <button
              type="button"
              aria-label="Close flowchart"
              onClick={() => setFullscreen(false)}
              className={controlClass}
            >
              <X size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <div className="min-h-0 flex-1 p-4 sm:p-6">
            <div
              ref={fullscreenScrollRef}
              onPointerDown={startPan}
              onPointerMove={movePan}
              onPointerUp={endPan}
              onPointerCancel={endPan}
              className={`h-full w-full overflow-auto ${zoom > 1 ? 'cursor-grab' : ''} ${panning ? 'cursor-grabbing' : ''}`}
            >
              {renderChart()}
            </div>
          </div>
          <div className="border-t border-neutral-200 px-5 sm:px-8">
            {renderControls()}
            {renderLegend()}
          </div>
        </div>
      )}
    </>
  );
}
