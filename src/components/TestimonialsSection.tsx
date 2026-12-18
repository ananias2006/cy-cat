import { useState } from 'react';
import {
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  MoreVertical,
  Share2,
  Star,
  ThumbsUp,
} from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  GOOGLE_PLACE_INFO,
  GOOGLE_REVIEWS,
  type GoogleReview,
} from '../data/hotelData';
import { RevealBlock } from './RevealBlock';
import { WaveDivider } from './WaveDivider';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

function GoogleGMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function LocalGuideBadge() {
  return (
    <span
      className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-br from-[#F9AB00] via-[#FBBC04] to-[#E37400] ring-2 ring-white flex items-center justify-center"
      aria-hidden="true"
    >
      <Star className="w-2.5 h-2.5 text-white fill-white" strokeWidth={1.5} />
    </span>
  );
}

function ReviewAvatar({ review }: { review: GoogleReview }) {
  if (review.avatarSrc) {
    return (
      <div className="relative w-11 h-11 shrink-0">
        <img
          src={review.avatarSrc}
          alt={`Foto de ${review.author}`}
          className="w-11 h-11 rounded-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="relative w-11 h-11 shrink-0">
      <div
        className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-medium text-lg select-none ${
          review.avatarBg === '#E8710A' ? 'bg-[#E8710A]' : 'bg-[#1A73E8]'
        }`}
        aria-hidden="true"
      >
        {review.avatarInitial}
      </div>
      {review.isLocalGuide && <LocalGuideBadge />}
    </div>
  );
}

export function TestimonialsSection({
  onOpenWhatsApp,
}: TestimonialsSectionProps) {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [sharedId, setSharedId] = useState<string | null>(null);

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = async (id: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(GOOGLE_MAPS_URL);
      }
      setSharedId(id);
      window.setTimeout(() => {
        setSharedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setSharedId(id);
      window.setTimeout(() => {
        setSharedId((current) => (current === id ? null : current));
      }, 2200);
    }
  };

  return (
    <section
      id="depoimentos"
      className="relative bg-[#CC3E6B] text-white pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <RevealBlock className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#FFFDFD]">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-sm">
              <GoogleGMark className="w-3.5 h-3.5" />
            </span>
            <span>Avaliações no Google</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            O que nossos clientes{' '}
            <span className="text-[#431B29]">dizem</span>
          </h2>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed">
            Avaliações reais publicadas por tutores no perfil oficial do Cy Cat
            Hotel no Google Maps.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {GOOGLE_REVIEWS.map((review, idx) => {
            const isLiked = Boolean(likedIds[review.id]);
            const isShared = sharedId === review.id;

            return (
              <RevealBlock
                key={review.id}
                as="article"
                delayMs={idx * 80}
                className="flex flex-col justify-between rounded-2xl border border-[#E8EAED] bg-white text-[#202124] p-6 shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <ReviewAvatar review={review} />
                      <div className="min-w-0">
                        <p className="font-sans font-semibold text-[15px] leading-snug text-[#202124] truncate">
                          {review.author}
                        </p>
                        <p className="text-xs leading-snug text-[#5F6368]">
                          {review.meta}
                        </p>
                      </div>
                    </div>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver avaliação de ${review.author} no Google Maps`}
                      className="text-[#5F6368] hover:text-[#202124] p-1 -mr-1 rounded-full hover:bg-[#F1F3F4] transition-colors shrink-0"
                    >
                      <MoreVertical className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-4 mb-2.5">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Avaliação ${review.rating} de 5 estrelas`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 text-[#FBBC04] fill-[#FBBC04]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-[13px] text-[#5F6368]">
                      {review.timeAgo}
                    </span>
                    {review.isNew && (
                      <span className="text-[11px] font-semibold tracking-wide uppercase text-[#202124] border border-[#DADCE0] rounded px-1.5 py-0.5 leading-none">
                        NOVA
                      </span>
                    )}
                  </div>

                  <p className="text-[15px] leading-[1.5] text-[#202124]">
                    {review.text}
                    {review.isTruncated && (
                      <>
                        {' ... '}
                        <a
                          href={GOOGLE_MAPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#0B7F8F] hover:underline whitespace-nowrap"
                        >
                          Mais
                        </a>
                      </>
                    )}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F3F4] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(review.id)}
                      aria-pressed={isLiked}
                      className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer py-1 ${
                        isLiked
                          ? 'text-[#1A73E8]'
                          : 'text-[#3C4043] hover:text-[#202124]'
                      }`}
                    >
                      <ThumbsUp
                        className={`w-4 h-4 ${isLiked ? 'fill-[#1A73E8]' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isLiked ? 'Curtido' : 'Gostei'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(review.id)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3C4043] hover:text-[#202124] transition-colors cursor-pointer py-1"
                    >
                      {isShared ? (
                        <Check
                          className="w-4 h-4 text-[#34A853]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Share2 className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{isShared ? 'Link copiado' : 'Compartilhar'}</span>
                    </button>
                  </div>

                  <GoogleGMark className="w-4 h-4 shrink-0 opacity-90" />
                </div>
              </RevealBlock>
            );
          })}

          <RevealBlock
            as="article"
            delayMs={160}
            className="flex flex-col justify-between rounded-2xl border border-[#E8EAED] bg-white text-[#202124] p-6 shadow-xl md:col-span-2 lg:col-span-1"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F8F9FA] border border-[#E8EAED]">
                    <GoogleGMark className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-sans font-semibold text-[15px] text-[#202124] leading-tight">
                      {GOOGLE_PLACE_INFO.name}
                    </p>
                    <p className="text-[13px] text-[#5F6368] leading-tight">
                      {GOOGLE_PLACE_INFO.category}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 py-1">
                <span className="font-display font-bold text-4xl leading-none tabular-nums text-[#202124]">
                  {GOOGLE_PLACE_INFO.rating}
                </span>
                <div>
                  <div
                    className="flex items-center gap-0.5 mb-1"
                    aria-label="Nota máxima 5,0 de 5 estrelas no Google"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5 text-[#FBBC04] fill-[#FBBC04]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-[12px] font-medium text-[#5F6368]">
                    Avaliações no Google Maps
                  </p>
                </div>
              </div>

              <p className="flex items-start gap-2 text-[13px] text-[#5F6368] leading-relaxed">
                <MapPin
                  className="w-4 h-4 text-[#CC3E6B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{GOOGLE_PLACE_INFO.address}</span>
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F1F3F4] flex flex-col gap-2.5">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-semibold transition-colors"
              >
                <span>Ver todas no Google</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Enviar Depoimento')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-[#DADCE0] hover:bg-[#F8F9FA] text-[#3C4043] text-[13px] font-medium transition-colors cursor-pointer"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#CC3E6B]"
                  aria-hidden="true"
                />
                <span>Enviar avaliação pelo WhatsApp</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </div>

      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#431B29" accentLayer accentColor="#F29BB5" />
      </div>
    </section>
  );
}
