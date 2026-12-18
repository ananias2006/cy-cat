import {
  Camera,
  Cat,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { RevealBlock } from './RevealBlock';

const REASONS = [
  {
    icon: Cat,
    title: '100% exclusivo para gatos',
    description:
      'Sem presença de cães ou barulhos estressantes: um ambiente sereno feito sob medida para felinos.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e telas de proteção',
    description:
      'Todas as janelas e áreas de circulação são teladas e monitoradas 24 horas para proteção total.',
  },
  {
    icon: Sparkles,
    title: 'Ambiente limpo e higienizado',
    description:
      'Limpeza diária cuidadosa das suítes, potes e caixas de areia com produtos seguros para gatos.',
  },
  {
    icon: Clock,
    title: 'Rotina personalizada',
    description:
      'Respeitamos os horários de alimentação, preferências de descanso e temperamento de cada gatinho.',
  },
  {
    icon: HeartHandshake,
    title: 'Muito carinho e atenção',
    description:
      'Cuidado próximo com brincadeiras leves, escovação e companhia acolhedora todos os dias.',
  },
  {
    icon: Camera,
    title: 'Notícias diárias no WhatsApp',
    description:
      'Enviamos fotos e vídeos do seu gatinho para você viajar tranquilo e matar a saudade.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="relative bg-[#FFF8FA] text-[#431B29] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealBlock className="max-w-3xl mb-14 sm:mb-18 space-y-3">
          <span className="inline-block text-sm font-semibold tracking-wide text-[#CC3E6B]">
            Por que escolher o Cy Cat Hotel?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#431B29]">
            Aqui seu gato{' '}
            <span className="text-[#CC3E6B]">se sente em casa!</span>
          </h2>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <RevealBlock
                key={reason.title}
                delayMs={idx * 45}
                className="group flex flex-col items-start pt-6 border-t border-[#431B29]/12"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#CC3E6B] text-white flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#431B29]">
                  <Icon className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#431B29] mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6E4251] leading-relaxed">
                  {reason.description}
                </p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
