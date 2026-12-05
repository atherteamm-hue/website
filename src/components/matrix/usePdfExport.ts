import type { Dispatch, SetStateAction } from 'react';
import type { Frac, MathStep } from '../../utils/matrix/index';

export function usePdfExport(
  steps: MathStep[], operation: string, fmt: (v: Frac) => string,
  setError: Dispatch<SetStateAction<string>>,
  setIsExporting: Dispatch<SetStateAction<boolean>>
) {
  // Export Academic PDF Worksheet (Direct Download via CDN)
  const handleExportPDF = async () => {
    try {
      setIsExporting(true);
      
      // Load html2pdf dynamically from CDN to avoid npm install errors on GitHub
      if (!(window as any).html2pdf) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      
      const html2pdf = (window as any).html2pdf;

      const escapeHtml = (unsafe: string) => 
        (unsafe ?? '').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

      const renderMatrixHtml = (mat: Frac[][], aug?: Frac[][], label?: string) => {
        if (!mat) return '';
        const rCount = mat.length;
        const rowsHtml = Array.from({ length: rCount }, (_, r) => {
          const cells = mat[r].map(v => `<td style="padding:6px 12px; text-align:center; font-family:monospace; font-weight:700;">${fmt(v)}</td>`).join('');
          const augCells = aug
            ? aug[r].map((v, c) => `<td style="padding:6px 12px; ${c === 0 ? 'border-left:2px dashed #94a3b8;' : ''} color:#1d4ed8; font-family:monospace; font-weight:700; text-align:center;">${fmt(v)}</td>`).join('')
            : '';
          return `<tr>${cells}${augCells}</tr>`;
        }).join('');
        
        const labelHtml = label ? `<div style="text-align:center; font-size:12px; font-weight:bold; color:#64748b; margin-bottom:4px;">${escapeHtml(label)}</div>` : '';

        return `<div style="display:inline-block; margin: 10px 20px 10px 0; vertical-align: top;">
                  ${labelHtml}
                  <table style="border-collapse:collapse; border-left:2.5px solid #0f172a; border-right:2.5px solid #0f172a;">${rowsHtml}</table>
                </div>`;
      };

      const stepsHtml = steps.map((st, idx) => {
        let html = `<div style="border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:14px; page-break-inside:avoid;">`;
        
        html += `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:15px;">Step ${idx + 1}: ${escapeHtml(st.title)}</strong>
                  ${st.operationBadge ? `<span style="background:#0f172a; color:#fff; padding:3px 10px; border-radius:99px; font-family:monospace; font-size:12px;">${escapeHtml(st.operationBadge)}</span>` : ''}
                </div>`;
        
        if (st.description) {
           html += `<div style="color:#475569; font-size:13px; white-space:pre-line; margin-bottom:12px;">${escapeHtml(st.description)}</div>`;
        }

        if (st.parametricSolution) {
           html += `<div style="margin-bottom:12px; padding:10px; background:#fff7ed; border:1px solid #fed7aa; border-radius:8px;">
                      <strong style="font-size:12px; color:#9a3412;">Parametric Solution:</strong>
                      <div style="font-family:monospace; font-size:13px; color:#7c2d12; margin-top:4px;">
                        ${st.parametricSolution.map(eq => `<div>• ${escapeHtml(eq)}</div>`).join('')}
                      </div>
                    </div>`;
        }

        html += `<div style="display:flex; flex-wrap:wrap; align-items:center; gap: 15px; margin-bottom:10px;">`;
        
        if (st.fracMatrix) {
            html += renderMatrixHtml(st.fracMatrix, st.augMatrix, st.matrixLabel);
        }
        if (st.fracVector) {
            const vecHtml = st.fracVector.map(v => `<div style="padding:4px 12px; font-family:monospace; font-weight:700; color:#1d4ed8; text-align:center;">${fmt(v)}</div>`).join('');
            html += `<div style="display:inline-block; vertical-align:top; margin: 10px 0;">
                       ${st.vectorLabel ? `<div style="text-align:center; font-size:12px; font-weight:bold; color:#64748b; margin-bottom:4px;">${escapeHtml(st.vectorLabel)}</div>` : ''}
                       <div style="border-left:2.5px solid #1d4ed8; border-right:2.5px solid #1d4ed8;">${vecHtml}</div>
                     </div>`;
        }
        if (st.extraMatrices) {
            st.extraMatrices.forEach(em => {
               html += renderMatrixHtml(em.matrix, undefined, em.label);
            });
        }

        html += `</div>`; // end matrices flex

        if (st.verification) {
           const color = st.verification.passed ? '#065f46' : '#991b1b';
           const bg = st.verification.passed ? '#ecfdf5' : '#fef2f2';
           const border = st.verification.passed ? '#a7f3d0' : '#fecaca';
           html += `<div style="margin-top:12px; padding:10px; background:${bg}; border:1px solid ${border}; border-radius:8px;">
                      <strong style="font-size:12px; color:${color};">Verification:</strong>
                      <div style="font-family:monospace; font-size:12px; color:${color}; margin-top:4px;">
                        ${st.verification.equations.map(eq => `<div>${escapeHtml(eq)}</div>`).join('')}
                      </div>
                    </div>`;
        }

        if (st.resultText && st.status !== 'info') {
           html += `<div style="margin-top:12px; padding:10px 14px; background:#0f172a; color:#fff; border-radius:8px; font-family:monospace; font-size:13px; font-weight:700;">
                      ${escapeHtml(st.resultText)}
                    </div>`;
        }

        html += `</div>`;
        return html;
      }).join('');

      // تجميع الكود النهائي في عنصر DOM وهمي
      const container = document.createElement('div');
      container.innerHTML = `
        <div style="font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 32px;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f172a; padding-bottom:16px; margin-bottom:24px;">
            <div>
              <h1 style="margin:0; font-size:24px; text-transform:uppercase;">Athar Matrix Studio</h1>
              <p style="margin:4px 0 0; color:#64748b; font-size:12px; font-weight:700;">ACADEMIC LINEAR ALGEBRA REPORT • OPERATION: ${operation.toUpperCase()}</p>
            </div>
            <div style="text-align:right; font-size:12px; color:#64748b;">
              Date: ${new Date().toLocaleDateString()}
            </div>
          </div>
          ${stepsHtml}
        </div>
      `;

      // إعدادات تصدير الـ PDF
      const opt = {
        margin:       10,
        filename:     `Athar_Matrix_Solution_${operation}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true }, 
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // توليد وتحميل الملف
      await html2pdf().set(opt).from(container).save();
    } catch (err) {
      setError('Failed to generate PDF. Check your internet connection.');
    } finally {
      setIsExporting(false);
    }
  };

  return handleExportPDF;
}
