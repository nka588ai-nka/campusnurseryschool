import React, { useEffect, useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

/**
 * Renders an image safely when a valid src exists, or a tidy placeholder
 * slot if the path is intentionally blank (e.g. pending staff/council photo)
 * or fails to load from the server.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackLabel = 'Photo Slot',
  fallbackClassName = 'w-full h-full flex items-center justify-center bg-[var(--cns-surface-tint)] border border-dashed border-[var(--cns-accent)]/50 text-[var(--cns-accent-deep)] font-display font-bold text-xs text-center p-2',
  className,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const resolvedSrc =
    src && src.startsWith('./') ? `/${src.slice(2)}` : src;

  if (!resolvedSrc || hasError) {
    return (
      <div className={fallbackClassName} role="img" aria-label={alt}>
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
