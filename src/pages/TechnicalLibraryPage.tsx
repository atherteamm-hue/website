import React, { useEffect, useRef } from 'react';
import { assetUrl } from '../utils/assetUrl.ts';
import { technicalLibraryMarkup } from './technical-library/markup.ts';
import { initTechnicalLibrary } from './technical-library/initTechnicalLibrary.js';
import './technical-library/technicalLibrary.css';

export const TechnicalLibraryPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    (window as any).__ATHAR_ASSET__ = (path: string) => assetUrl(path);

    const logo = root.querySelector<HTMLImageElement>('[data-athar-logo]');
    if (logo) logo.src = assetUrl('logo.svg');

    const cleanup = initTechnicalLibrary(root);
    return () => {
      cleanup?.();
      delete (window as any).__ATHAR_ASSET__;
    };
  }, []);

  return <div ref={rootRef} className="technical-library" dangerouslySetInnerHTML={{ __html: technicalLibraryMarkup }} />;
};
