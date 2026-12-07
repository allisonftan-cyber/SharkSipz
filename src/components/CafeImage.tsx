import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function CafeImage({ src, alt, className = '' }: CafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#D4EBF4] via-[#E4EEF7] to-[#FCF5E8] text-[#16467A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-7 h-7 opacity-70 mb-1.5" strokeWidth={1.75} />
        <span className="text-[11px] font-medium px-2 text-center leading-tight opacity-80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      draggable={false}
    />
  );
}
