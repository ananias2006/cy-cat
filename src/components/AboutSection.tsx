import { ArrowRight, Cat, Heart } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, MEDIA } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealBlock } from './RevealBlock';
import { WaveDivider } from './WaveDivider';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export function AboutSection({ onOpenWhatsApp }: AboutSectionProps) {
  return (
    <section
      id="conheca"
      className="relative bg-[#FFF8FA] text-[#431B29] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <RevealBlock className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#CC3E6B]">
              <span>Sobre o Cy Cat Hotel</span>
              <Heart
                className="w-4 h-4 fill-[#CC3E6B]/25 text-[#CC3E6B]"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#431B29]">
              Mais que um hotel,{' '}
              <span className="text-[#CC3E6B]">um lar para o seu gato.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#6E4251] leading-relaxed max-w-[60ch]">
              No Cy Cat Hotel, criamos um refúgio tranquilo, acolhedor e pensado
              exclusivamente para o comportamento e bem-estar dos felinos. Aqui seu
              gatinho recebe cuidado próximo, carinho diário e atenção individual para
              se sentir em casa enquanto você viaja tranquilo.
            </p>

            <ul className="space-y-3 pt-2">
              {ABOUT_HIGHLIGHTS.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[#431B29]/90 text-sm sm:text-base font-medium"
                >
                  <Cat
                    className="w-4 h-4 text-[#CC3E6B] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer o Cy Cat Hotel')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#CC3E6B] hover:bg-[#B02E58] text-white font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431B29]"
              >
                <span>Falar com a Cy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </RevealBlock>

          <RevealBlock variant="scale" className="lg:col-span-6 relative">
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#CC3E6B]/15 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#F08AA9]/30 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative max-w-lg mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-xl aspect-[4/3] bg-[#FCEEF2] ring-4 ring-[#FFFDFD]">
                <ResilientImage
                  src={MEDIA.cyWithCat}
                  alt="Cy segurando um gatinho acolhido com carinho no Cy Cat Hotel"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>

      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#CC3E6B" />
      </div>
    </section>
  );
}
