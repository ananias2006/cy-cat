import { useState } from 'react';
import { Heart, Pause, Play } from 'lucide-react';
import { GALLERY_MOMENTS } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealBlock } from './RevealBlock';
import { WaveDivider } from './WaveDivider';

export function GalleryMarquee() {
  const [paused, setPaused] = useState(false);
  const loopMoments = [...GALLERY_MOMENTS, ...GALLERY_MOMENTS];

  return (
    <section
      id="momentos"
      className="relative bg-[#FCEEF2] text-[#431B29] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <RevealBlock className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#CC3E6B]">
            <span>Nossa Galeria</span>
            <Heart
              className="w-4 h-4 fill-[#CC3E6B]/25 text-[#CC3E6B]"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#431B29]">
            Momentos felizes,{' '}
            <span className="text-[#CC3E6B]">todos os dias!</span>
          </h2>
        </RevealBlock>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#CC3E6B]/30 bg-[#FFFDFD] hover:bg-white text-sm font-medium text-[#431B29] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={paused}
        >
          {paused ? (
            <Play className="w-4 h-4 text-[#CC3E6B]" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4 text-[#431B29]" aria-hidden="true" />
          )}
          <span>{paused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div
          className={`animate-marquee gap-5 sm:gap-7 px-3 ${
            paused ? 'paused' : ''
          }`}
        >
          {loopMoments.map((moment, idx) => (
            <figure
              key={`${moment.id}-${idx}`}
              className={`${moment.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#431B29] group`}
            >
              <ResilientImage
                src={moment.src}
                alt={moment.caption}
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#2F111C]/90 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {moment.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#CC3E6B" />
      </div>
    </section>
  );
}
