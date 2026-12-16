import React, { useState } from 'react';
// pdf-lib is ~350 KB — pull it in on demand instead of shipping it
// with the page bundle. The first click pays for it, the rest is cached.
const loadPdfLib = () => import('pdf-lib');

import { FileUp, Trash2, FileText, ArrowDownUp } from 'lucide-react';

export function PdfReverse() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && e.target.files[0].type === 'application/pdf') {
      setFile(e.target.files[0]);
    }
  };

  const reversePdf = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const { PDFDocument } = await loadPdfLib();
      const arrayBuffer = await file.arrayBuffer();
      const sourceDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = sourceDoc.getPageCount();

      if (pageCount <= 1) {
        alert('This PDF needs at least two pages to reverse.');
        return;
      }

      const reversedDoc = await PDFDocument.create();
      const reversedIndices = Array.from({ length: pageCount }, (_, i) => pageCount - 1 - i);
      const copiedPages = await reversedDoc.copyPages(sourceDoc, reversedIndices);
      copiedPages.forEach(page => reversedDoc.addPage(page));

      const pdfBytes = await reversedDoc.save();
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Reversed_${file.name}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert("Error reversing PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white border border-black/10 rounded-[30px] p-8 shadow-sm flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-black text-white rounded-xl"><ArrowDownUp size={24} /></div>
        <div>
          <h3 className="text-xl font-bold uppercase tracking-tighter text-black">Reverse PDF</h3>
          <p className="text-xs text-neutral-400 font-medium">Last page becomes the first</p>
        </div>
      </div>
      <div className="space-y-4 flex-1">
        {!file ? (
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-300 rounded-2xl hover:bg-neutral-50 hover:border-black transition-all cursor-pointer group">
            <FileUp size={28} className="text-neutral-400 group-hover:text-black mb-2 transition-colors" />
            <span className="text-sm font-bold text-neutral-600 group-hover:text-black">Upload PDF</span>
            <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
          </label>
        ) : (
          <div className="bg-neutral-50 rounded-2xl p-4 space-y-4 border border-neutral-100">
            <div className="flex items-center justify-between bg-white p-3 border border-neutral-100 rounded-xl">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileText size={16} className="text-red-500 shrink-0" />
                <span className="text-xs font-bold truncate text-black max-w-[150px]">{file.name}</span>
              </div>
              <button onClick={() => setFile(null)} className="text-neutral-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>
            </div>
          </div>
        )}
      </div>
      <button onClick={reversePdf} disabled={!file || isProcessing} className={`w-full py-4 mt-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all ${!file ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed' : 'bg-black text-white hover:scale-[1.02] shadow-lg'}`}>
        {isProcessing ? 'Reversing...' : (!file ? 'Upload a file' : 'Reverse & Download')}
      </button>
    </div>
  );
}
