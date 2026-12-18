import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Maximize2, X } from 'lucide-react';
import { SPACES, type SpaceItem } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealBlock } from './RevealBlock';

interface SpacesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface InlineSpaceVideoProps {
  space: SpaceItem;
  onExpand: (space: SpaceItem) => void;
}

function VideoSpaceCard({ space, onExpand }: InlineSpaceVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Guarantee HTML attributes required by iOS Safari are present on the element itself
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x5-playsinline', 'true');

    const tryPlay = () => {
      video.muted = true;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          // Controls + poster stay visible so iPhone users can tap Play even in Low Power Mode
        });
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);

    return () => {
      video.removeEventListener('canplay', tryPlay);
    };
  }, [space.src]);

  return (
    <div className={`${space.spanClass} relative flex flex-col overflow-hidden rounded-[2rem] bg-[#431B29] shadow-md`}>
      <div className="relative flex-1 min-h-0 w-full bg-[#2A0F19]">
        <video
          ref={videoRef}
          src={space.src}
          poster={space.poster}
          controls
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain bg-[#2A0F19] block"
          aria-label={space.title}
        />
      </div>
      <div className="shrink-0 px-5 py-4 sm:px-6 sm:py-5 bg-[#431B29] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="block text-xs sm:text-sm font-medium text-[#F59BB7] mb-0.5">
            {space.category}
          </span>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">
            {space.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-2 mt-0.5">
            {space.description}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onExpand(space)}
          aria-label={`Abrir vídeo de ${space.title} em tela cheia`}
          className="shrink-0 w-10 h-10 rounded-full bg-[#CC3E6B] hover:bg-[#B02E58] text-white flex items-center justify-center shadow-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Maximize2 className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function SpacesSection({ onOpenWhatsApp }: SpacesSectionProps) {
  const [selectedSpace, setSelectedSpace] = useState<SpaceItem | null>(null);

  useEffect(() => {
    if (!selectedSpace) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSpace(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSpace]);

  return (
    <section
      id="espaco"
      className="relative bg-[#FCEEF2] text-[#431B29] pt-14 sm:pt-20 pb-20 sm:pb-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealBlock className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#CC3E6B]">
            <span>Nossa Estrutura</span>
            <Heart
              className="w-4 h-4 fill-[#CC3E6B]/25 text-[#CC3E6B]"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#431B29]">
            Um pouquinho do <span className="text-[#CC3E6B]">nosso espaço!</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6E4251] leading-relaxed">
            Cada ambiente do Cy Cat Hotel foi planejado exclusivamente para oferecer
            segurança, conforto e enriquecimento aos gatinhos hospedados.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {SPACES.map((space, idx) =>
            space.mediaType === 'video' ? (
              <VideoSpaceCard
                key={space.id}
                space={space}
                onExpand={setSelectedSpace}
              />
            ) : (
              <RevealBlock
                key={space.id}
                delayMs={Math.min(idx * 50, 250)}
                className={`${space.spanClass} relative group`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSpace(space)}
                  className="w-full h-full block text-left relative overflow-hidden rounded-[2rem] bg-[#431B29] shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC3E6B]"
                  aria-label={`Ampliar foto de ${space.title}`}
                >
                  <ResilientImage
                    src={space.src}
                    alt={space.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    containerClassName="absolute inset-0 w-full h-full"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#2F111C]/92 via-[#2F111C]/20 to-transparent transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <span className="block text-xs sm:text-sm font-medium text-[#F59BB7] mb-1">
                      {space.category}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                      {space.title}
                    </h3>
                    <p className="text-sm text-white/85 leading-relaxed line-clamp-2 max-w-[42ch]">
                      {space.description}
                    </p>
                  </div>
                </button>
              </RevealBlock>
            ),
          )}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Agendar Visita ao Cy Cat Hotel')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#CC3E6B] hover:bg-[#B02E58] text-white font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431B29]"
          >
            <span>Agendar Visita pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {selectedSpace && (
        <div
          className="fixed inset-0 z-50 bg-[#2A0F19]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedSpace(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedSpace.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#431B29] rounded-[2rem] overflow-hidden shadow-2xl border border-white/15"
          >
            <button
              type="button"
              onClick={() => setSelectedSpace(null)}
              aria-label="Fechar visualização"
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#2A0F19]/85 hover:bg-[#CC3E6B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div
              className={`max-h-[68vh] w-full bg-[#2A0F19] flex items-center justify-center ${
                selectedSpace.mediaType === 'video'
                  ? 'h-[58vh] sm:h-auto sm:aspect-[16/10]'
                  : 'aspect-[16/10]'
              }`}
            >
              {selectedSpace.mediaType === 'video' ? (
                <video
                  src={selectedSpace.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  poster={selectedSpace.poster}
                  className="w-full h-full max-h-[68vh] object-contain"
                  aria-label={selectedSpace.title}
                />
              ) : (
                <ResilientImage
                  src={selectedSpace.src}
                  alt={selectedSpace.title}
                  className="w-full h-full max-h-[68vh] object-contain"
                  containerClassName="w-full h-full flex items-center justify-center"
                />
              )}
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#431B29] text-white">
              <div>
                <span className="text-xs font-semibold text-[#F59BB7]">
                  {selectedSpace.category}
                </span>
                <h3 className="font-display font-bold text-2xl mt-0.5">
                  {selectedSpace.title}
                </h3>
                <p className="text-sm sm:text-base text-white/85 mt-1 max-w-[55ch]">
                  {selectedSpace.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const title = selectedSpace.title;
                  setSelectedSpace(null);
                  onOpenWhatsApp(`Conhecer: ${title}`);
                }}
                className="shrink-0 px-6 py-3 rounded-full bg-[#CC3E6B] hover:bg-[#B02E58] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                Falar no WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
