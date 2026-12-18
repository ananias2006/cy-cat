export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  mediaSrc: string;
  mediaAlt: string;
  organicRadius: string;
}

export interface SpaceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  src: string;
  spanClass: string;
}

export interface GalleryMoment {
  id: string;
  src: string;
  caption: string;
  aspect: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  isNew?: boolean;
  rating: number;
  text: string;
  isTruncated?: boolean;
  avatarSrc?: string;
  avatarInitial: string;
  avatarBg: string;
  isLocalGuide: boolean;
}

export const MEDIA = {
  logoEmblem:
    '/assets/aistudio/145574100_159854599235344_671059148737016440_n_8afda758.jpg',
  giseleAvatar: '/assets/gisele-avatar.png',
  heroVideo: '/assets/aistudio/sem_dar_zoom_bc5e5165_154ffe81.mp4',
  cyWithCat:
    '/assets/aistudio/SaveClip.App_627147240_18335702407241753_7107919539713040597_n_5acef35c.jpg',
  nichosSuspensos:
    '/assets/aistudio/SaveClip.App_654020837_17983851854976241_1890644014149985991_n_8e153092.jpg',
  suiteLilac:
    '/assets/aistudio/SaveClip.App_651756419_17918239668126605_8813208989125826972_n_870f625d.jpg',
  playgroundRoom:
    '/assets/aistudio/SaveClip.App_656288969_18079249808081176_6724053926185338136_n_9095e861.jpg',
  nichoRosaTricolor:
    '/assets/aistudio/SaveClip.App_657394049_18148937989413389_7770316503693336862_n_b9992104.jpg',
  casinhaSoneca:
    '/assets/aistudio/SaveClip.App_653544549_18095115734107424_7970585405346997761_n_2f73ee09.jpg',
  nichoRosaEspiando:
    '/assets/aistudio/SaveClip.App_658961530_18099854719786445_4300716832695687318_n_0907df0b.jpg',
  suiteSiames:
    '/assets/aistudio/SaveClip.App_655841308_17958102657072976_430737686410866806_n_c7b4fa05.jpg',
} as const;

export const PHONE_DISPLAY = '(11) 98014-6039';
export const PHONE_HREF = 'tel:+5511980146039';
export const WHATSAPP_NUMBER = '5511980146039';

export const NAV_LINKS: NavLink[] = [
  { label: 'Sobre Nós', href: '#conheca' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Estrutura', href: '#espaco' },
  { label: 'Galeria', href: '#momentos' },
  { label: 'Contato', href: '#contato' },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Hotel exclusivo somente para gatos: ambiente calmo e sem estresse',
  'Suítes individuais confortáveis, seguras e 100% higienizadas',
  'Espaços gatificados com nichos, pontes e arranhadores para explorar',
  'Alimentação respeitando a rotina e envio diário de fotos e vídeos',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'hospedagem-felina',
    number: '01',
    title: 'Hospedagem para Gatos',
    subtitle: 'Suítes confortáveis e silenciosas',
    description:
      'Hospedagem completa pensada exclusivamente para felinos, com suítes acolhedoras, caminhas macias, janelas teladas e ambiente calmo longe de latidos.',
    mediaSrc: MEDIA.suiteLilac,
    mediaAlt: 'Suíte aconchegante exclusiva para gatos no Cy Cat Hotel',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
  },
  {
    id: 'gatificacao-recreacao',
    number: '02',
    title: 'Gatificação & Recreação',
    subtitle: 'Circuitos verticais e diversão segura',
    description:
      'Nichos elevados, prateleiras, túneis, arranhadores de sisal e brinquedos interativos supervisionados para estimular a curiosidade natural do seu gatinho.',
    mediaSrc: MEDIA.playgroundRoom,
    mediaAlt: 'Área gatificada com torres e brinquedos para gatos no Cy Cat Hotel',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
  },
  {
    id: 'cuidados-vip',
    number: '03',
    title: 'Cuidados Especiais & Acompanhamento',
    subtitle: 'Rotina respeitada e notícias diárias',
    description:
      'Escovação suave, higiene rigorosa das caixas de areia, respeito à rotina alimentar de cada hóspede e envio diário de fotos e vídeos pelo WhatsApp.',
    mediaSrc: MEDIA.nichoRosaTricolor,
    mediaAlt: 'Gatinha descansando tranquila no nicho rosa do Cy Cat Hotel',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: 'suites-aconchegantes',
    category: 'Hospedagem exclusiva',
    title: 'Suítes Aconchegantes',
    description:
      'Suítes preparadas com camas macias, tocas, túneis e tranquilidade para o seu gatinho.',
    src: MEDIA.suiteSiames,
    spanClass: 'lg:col-span-7 aspect-[16/10]',
  },
  {
    id: 'nichos-pontes',
    category: 'Gatificação nas alturas',
    title: 'Nichos & Pontes Suspensas',
    description:
      'Circuitos elevados que respeitam o instinto felino de observar o ambiente lá do alto.',
    src: MEDIA.nichosSuspensos,
    spanClass: 'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    id: 'playground-exclusivo',
    category: 'Lazer e enriquecimento',
    title: 'Playground Exclusivo',
    description:
      'Torres de escalada, arranhadores de sisal e brinquedos interativos para gastar energia.',
    src: MEDIA.playgroundRoom,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
  {
    id: 'cantinho-soneca',
    category: 'Descanso tranquilo',
    title: 'Cantinho da Soneca',
    description:
      'Tocas e caminhas acolchoadas para longas sonecas com todo conforto e segurança.',
    src: MEDIA.casinhaSoneca,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
  {
    id: 'carinho-acolhimento',
    category: 'Atenção de perto',
    title: 'Carinho & Acolhimento',
    description:
      'Presença amorosa e cuidado individual para que cada hóspede se sinta seguro e amado.',
    src: MEDIA.cyWithCat,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'm1',
    src: MEDIA.cyWithCat,
    caption: 'Acolhimento carinhoso e colo cheio de afeto todos os dias',
    aspect: 'w-[320px] sm:w-[400px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm2',
    src: MEDIA.suiteLilac,
    caption: 'Suítes confortáveis, teladas e tranquilas para descansar sem pressa',
    aspect: 'w-[340px] sm:w-[440px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm3',
    src: MEDIA.nichosSuspensos,
    caption: 'Exploração e curiosidade nas alturas nos nichos suspensos',
    aspect: 'w-[320px] sm:w-[390px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm4',
    src: MEDIA.playgroundRoom,
    caption: 'Brincadeiras seguras e estímulos no playground felino',
    aspect: 'w-[320px] sm:w-[410px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm5',
    src: MEDIA.nichoRosaTricolor,
    caption: 'Sonecas tranquilas no alto dos nichos com patinhas',
    aspect: 'w-[320px] sm:w-[390px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm6',
    src: MEDIA.casinhaSoneca,
    caption: 'Tocas macias e quentinhas para momentos de relaxamento',
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm7',
    src: MEDIA.suiteSiames,
    caption: 'Ambientes gatificados pensados para cada gatinho explorar',
    aspect: 'w-[320px] sm:w-[400px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm8',
    src: MEDIA.nichoRosaEspiando,
    caption: 'Cantinhos aconchegantes para observar tudo lá do alto',
    aspect: 'w-[320px] sm:w-[390px] h-[360px] sm:h-[420px]',
  },
];

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/hE5cJct7scJaWSYb6';

export const GOOGLE_PLACE_INFO = {
  name: 'Cy Cat Hotel',
  rating: '5,0',
  category: 'Hotel para gatos',
  address: 'R. Ana Tomásia de Jesus, 100 · Bosque da Saúde, São Paulo - SP',
  mapsUrl: GOOGLE_MAPS_URL,
} as const;

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'gisele-soares-lima',
    author: 'Gisele Soares Lima',
    meta: 'Local Guide · 15 avaliações · 8 fotos',
    timeAgo: '6 dias atrás',
    isNew: true,
    rating: 5,
    text: 'Merry já ficou hospedada duas vezes com a Cy, e recomendo de olhos fechados. Além do lugar ser lindo e todo preparado para o conforto dos gatinhos, a Cy é perfeita e muito amorosa com eles. Merry nem queria ir embora!',
    avatarSrc: MEDIA.giseleAvatar,
    avatarInitial: 'G',
    avatarBg: '#1A73E8',
    isLocalGuide: true,
  },
  {
    id: 'aretha-z',
    author: 'Aretha Z',
    meta: 'Local Guide · 10 avaliações · 4 fotos',
    timeAgo: '5 anos atrás',
    rating: 5,
    text: 'Minha gatinha não poderia ter tido uma experiência melhor! Precisei viajar, então fui em busca de hotel para gatos. Fiz uma pesquisa bem grande e encontrei o CY. Além de ter uma localização ótima, o espaço é muito bacana. Super limpinho,',
    isTruncated: true,
    avatarInitial: 'A',
    avatarBg: '#E8710A',
    isLocalGuide: true,
  },
];

export const CAT_PROFILES: string[] = [
  '1 gatinho',
  '2 gatinhos (mesma família)',
  '3+ gatinhos',
  'Filhote',
  'Gato idoso / Cuidados especiais',
];

export const SERVICE_OPTIONS: string[] = [
  'Hospedagem para Gatos',
  'Gatificação & Recreação',
  'Cuidados Especiais & Acompanhamento',
  'Conhecer o Cy Cat Hotel',
  'Agendar Visita ao Cy Cat Hotel',
  'Enviar Depoimento',
];
