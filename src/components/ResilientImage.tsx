import { useState } from 'react';
import { Cat } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {failed ? (
        <div
          className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#FCEEF2] via-[#F5C7D6] to-[#CC3E6B]/30 flex flex-col items-center justify-center p-6 text-center text-[#431B29]"
          role="img"
          aria-label={alt}
        >
          <Cat className="w-10 h-10 text-[#CC3E6B] mb-2" aria-hidden="true" />
          <span className="text-xs font-medium max-w-[28ch] opacity-85">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={loading}
          className={className}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
