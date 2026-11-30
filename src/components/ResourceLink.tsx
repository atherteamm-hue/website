import React from 'react';

interface ResourceLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Kept for call-site compatibility; resources are now plain download links. */
  resourceTitle?: string;
}

/**
 * Library resources are plain links. GitHub release files are served with
 * `Content-Disposition: attachment`, so clicking a PDF downloads it directly.
 * Videos and DOCX templates keep their normal open-in-new-tab behavior.
 */
export const ResourceLink: React.FC<ResourceLinkProps> = ({
  resourceTitle,
  href,
  target,
  children,
  ...rest
}) => {
  void resourceTitle;
  const isPdf = typeof href === 'string' && /\.pdf(?:[?#]|$)/i.test(href);

  return (
    <a
      href={href}
      download={isPdf ? '' : undefined}
      target={isPdf ? undefined : target}
      {...rest}
    >
      {children}
    </a>
  );
};
