import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#132038] to-[#080D16] text-[#F1F5F9] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-[#60A5FA] mb-3" strokeWidth={1.5} />
        <span className="font-display text-lg tracking-wide text-[#F1F5F9]">
          {title || 'De-Avila Hotel'}
        </span>
        <span className="text-xs text-[#CBD5E1]/70 mt-1">Gated Boutique Residence</span>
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
