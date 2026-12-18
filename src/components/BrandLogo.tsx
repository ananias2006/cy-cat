import { useState } from 'react';
import { Cat } from 'lucide-react';
import { MEDIA } from '../data/hotelData';

interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 42 }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="rounded-full bg-[#FFF8FA] p-0.5 shadow-sm ring-2 ring-[#CC3E6B]/35 overflow-hidden shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {failed ? (
        <Cat className="w-1/2 h-1/2 text-[#CC3E6B]" aria-hidden="true" />
      ) : (
        <img
          alt="Logo Cy Cat Hotel"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full"
          src={MEDIA.logoEmblem}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
