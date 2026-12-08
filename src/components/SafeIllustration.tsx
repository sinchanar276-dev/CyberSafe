import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeIllustrationProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SafeIllustration({
  src,
  alt,
  fallbackTitle,
  className = '',
}: SafeIllustrationProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0C1D3A] to-cyan-950 text-slate-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shield className="w-10 h-10 text-cyan-400 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-slate-100">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
