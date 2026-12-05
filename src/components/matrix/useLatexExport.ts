import { useState } from 'react';
import { stepsToLatexDocument, type MathStep } from '../../utils/matrix/index';

export function useLatexExport(
  steps: MathStep[], defLabel: string, operation: string,
  setError: (message: string) => void
) {
  const [copied, setCopied] = useState<boolean>(false);

  const latexText = () => stepsToLatexDocument(`Athar Matrix Studio: ${defLabel}`, steps, true);

  const copyLatex = async () => {
    try {
      await navigator.clipboard.writeText(latexText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setError('Could not access the clipboard. Use "Download .tex" instead.'); }
  };

  const downloadLatex = () => {
    const blob = new Blob([latexText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `athar-${operation}.tex`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return { copied, copyLatex, downloadLatex };
}
