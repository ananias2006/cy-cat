import { MessageCircle, Phone } from 'lucide-react';
import { MEDIA, PHONE_DISPLAY, PHONE_HREF } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealBlock } from './RevealBlock';
import { WaveDivider } from './WaveDivider';

interface ContactSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export function ContactSection({ onOpenWhatsApp }: ContactSectionProps) {
  return (
    <section
      id="contato"
      className="relative bg-[#431B29] text-white pt-12 sm:pt-16 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <RevealBlock
            variant="scale"
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div
                className="absolute -inset-3 bg-[#CC3E6B] rounded-[3.25rem_2.25rem_3.75rem_2.5rem] rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 bg-[#F08AA9] rounded-[3rem_2rem_3.5rem_2.25rem] -rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.75rem_1.75rem_3.25rem_2rem] aspect-[4/3] shadow-2xl bg-[#2F111C]">
                <ResilientImage
                  src={MEDIA.nichoRosaEspiando}
                  alt="Gatinho curioso e tranquilo no nicho rosa do Cy Cat Hotel"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </RevealBlock>

          <RevealBlock className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] text-white">
              Faça já a reserva do seu gatinho!
            </h2>
            <p className="text-base sm:text-xl text-white/90 leading-relaxed max-w-[50ch] mx-auto lg:mx-0">
              Entre em contato com o Cy Cat Hotel para garantir uma hospedagem
              tranquila, segura e cheia de carinho exclusiva para o seu gato.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#CC3E6B] hover:bg-[#B02E58] text-white font-bold text-sm sm:text-base tracking-wide rounded-full shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F29BB5]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>RESERVAR PELO WHATSAPP</span>
              </button>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-semibold text-white hover:text-[#F59BB7] transition-colors py-2 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-[#F59BB7]" aria-hidden="true" />
                <span className="tabular-nums">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>

      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#CC3E6B" accentLayer accentColor="#F29BB5" />
      </div>
    </section>
  );
}
