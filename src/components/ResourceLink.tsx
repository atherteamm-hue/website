import React from 'react';
import { usePdfViewer } from './pdfViewerContext.tsx';

interface ResourceLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Human-readable name used as the viewer heading for PDF resources. */
  resourceTitle?: string;
}

const isPdf = (url: string | undefined): boolean =>
  Boolean(url && /\.pdf(?:[?#]|$)/i.test(url));

/**
 * A normal link for videos/DOCX files, but PDFs open in the in-app viewer
 * instead of forcing a download. Modified clicks keep native browser behavior
 * (open in new tab, download, etc.).
 */
export const ResourceLink: React.FC<ResourceLinkProps> = ({
  href,
  resourceTitle,
  onClick,
  children,
  ...rest
}) => {
  const openPdf = usePdfViewer();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      isPdf(href)
    ) {
      event.preventDefault();
      openPdf({ url: href as string, title: resourceTitle || String(children || 'PDF') });
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
