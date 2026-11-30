import React, { createContext, lazy, Suspense, useContext, useState } from 'react';

const PdfViewerModal = lazy(() =>
  import('./PdfViewerModal.tsx').then((m) => ({ default: m.PdfViewerModal }))
);

export interface PdfDocumentRequest {
  url: string;
  title: string;
}

type OpenPdf = (request: PdfDocumentRequest) => void;

const PdfViewerContext = createContext<OpenPdf>(() => {});

/** Use inside the Academic Library to open PDFs in the in-app viewer. */
export const usePdfViewer = (): OpenPdf => useContext(PdfViewerContext);

export const PdfViewerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [request, setRequest] = useState<PdfDocumentRequest | null>(null);

  return (
    <PdfViewerContext.Provider value={setRequest}>
      {children}
      {request && (
        <Suspense fallback={null}>
          <PdfViewerModal
            url={request.url}
            title={request.title}
            onClose={() => setRequest(null)}
          />
        </Suspense>
      )}
    </PdfViewerContext.Provider>
  );
};
