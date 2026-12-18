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
  poster?: string;
  mediaType?: 'image' | 'video';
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
  tourQuartoVideo: '/assets/tour-quarto-amarelo-ios.mp4',
  tourQuartoPoster: '/assets/tour-quarto-amarelo-poster.jpg',
  quartoTealInteiro:
    '/assets/aistudio/SaveClip.App_652869912_18175204669379148_3490876045901674036_n_ca9c2549.jpg',
  quartoTealBrinquedos:
    '/assets/aistudio/SaveClip.App_656569997_18416706640127289_9115060046264329908_n_99fda8ca.jpg',
  paredePonteElevada:
    '/assets/aistudio/SaveClip.App_656255810_18386015029081678_2582268096766246348_n_38584b22.jpg',
  coberturaTelada:
    '/assets/aistudio/SaveClip.App_649228691_18088492562274947_7508785422891560915_n_1357da36.jpg',
  caminhasParede:
    '/assets/aistudio/SaveClip.App_650414867_18109174186787533_1702833472296253449_n_2b06cf2f.jpg',
  quartoGatoTunel:
    '/assets/aistudio/SaveClip.App_656837955_18310205305275107_8956592537846628401_n_7536a8d6.jpg',
  gatoFrajola:
    '/assets/aistudio/SaveClip.App_649246169_18075517100123942_3850104369948276484_n_7ee6f63c.jpg',
  quartoMarieCompleto:
    '/assets/aistudio/SaveClip.App_627234417_18341828332210564_7256798278545179630_n_50083ee1.jpg',
  waEscadinhaLaranja:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.39__2__d445df37.jpeg',
  waQuartoAmareloBranca:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.39__1__2cc93950.jpeg',
  waTorreJanelaTelada:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.39_b06cde51.jpeg',
  waRedeVarandaTelada:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.38__1__360a13d9.jpeg',
  waSalaRosaOncinha:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.38__2__97d1bdb9.jpeg',
  waCyCarinhoGatinho:
    '/assets/aistudio/WhatsApp_Image_2026-12-18_at_15.25.38_3da6f29d.jpeg',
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
    id: 'quarto-marie-completo',
    category: 'Quarto inteiro',
    title: 'Quarto Completo com Ponte & Nichos',
    description:
      'Visão geral do quarto com ponte suspensa, escadas, tocas, torre de arranhar e caminhas.',
    src: MEDIA.quartoMarieCompleto,
    spanClass: 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-[500px]',
  },
  {
    id: 'tour-quarto-amarelo',
    category: 'Vídeo do ambiente',
    title: 'Tour pelo Quarto Amarelo',
    description:
      'Nichos coloridos em diferentes alturas com passagens e escadinha para explorar em segurança.',
    src: MEDIA.tourQuartoVideo,
    poster: MEDIA.tourQuartoPoster,
    mediaType: 'video',
    spanClass: 'lg:col-span-5 aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[500px]',
  },
  {
    id: 'cantinho-sol-brinquedos',
    category: 'Lazer e solzinho',
    title: 'Cantinho do Sol & Brinquedos',
    description:
      'Túnel colorido, arranhadores com bolinhas, tapete fofinho e prateleira na janela telada.',
    src: MEDIA.quartoTealBrinquedos,
    spanClass: 'lg:col-span-6 aspect-[4/3]',
  },
  {
    id: 'nichos-escada-teal',
    category: 'Gatificação nas alturas',
    title: 'Nichos & Escadinha Suspensa',
    description:
      'Circuitos elevados com tocas coloridas, escada firme e espaço livre para explorar.',
    src: MEDIA.quartoTealInteiro,
    spanClass: 'lg:col-span-6 aspect-[4/3]',
  },
  {
    id: 'escadinha-laranja',
    category: 'Exploração vertical',
    title: 'Subida dos Nichos Coloridos',
    description:
      'Escada firme ligando nichos elevados em um quarto alegre e decorado especialmente para felinos.',
    src: MEDIA.waEscadinhaLaranja,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'quarto-amarelo-branca',
    category: 'Quarto amarelo',
    title: 'Casinha & Cantinho de Brincar',
    description:
      'Nicho nuvem, casinha com escada, arranhadores coloridos e brinquedos interativos pelo chão.',
    src: MEDIA.waQuartoAmareloBranca,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'torre-janela-telada',
    category: 'Torre de escalada',
    title: 'Torre Alta & Janela Telada',
    description:
      'Arranhador vertical completo com toca, mantinha macia e rede de proteção na janela.',
    src: MEDIA.waTorreJanelaTelada,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'sala-rosa-tunel-oncinha',
    category: 'Sala de recreação',
    title: 'Sala Rosa com Túnel & Tocas',
    description:
      'Espaço amplo com túnel estampado, toca branca, cubo colorido e tapetes macios para relaxar.',
    src: MEDIA.waSalaRosaOncinha,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'rede-varanda-telada',
    category: 'Descanso seguro',
    title: 'Rede de Janela Telada',
    description:
      'Caminha elevada acolchoada junto à tela de proteção para tomar sol e observar a rua em segurança.',
    src: MEDIA.waRedeVarandaTelada,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'cy-carinho-natal',
    category: 'Carinho de verdade',
    title: 'Acolhimento & Afeto Diário',
    description:
      'Atenção próxima, clima festivo e muito amor em cada etapa da hospedagem do seu gatinho.',
    src: MEDIA.waCyCarinhoGatinho,
    spanClass: 'lg:col-span-4 aspect-square',
  },
  {
    id: 'espaco-livre-explorar',
    category: 'Ambiente amplo',
    title: 'Espaço Livre para Explorar',
    description:
      'Chão amplo e limpo com túnel divertido e cantinhos de adaptação para cada hóspede.',
    src: MEDIA.quartoGatoTunel,
    spanClass: 'lg:col-span-6 aspect-[4/3]',
  },
  {
    id: 'conforto-de-perto',
    category: 'Acolhimento diário',
    title: 'Conforto & Carinho de Perto',
    description:
      'Ambiente calmo, higienizado e pensado para deixar seu gatinho curioso e à vontade desde a chegada.',
    src: MEDIA.gatoFrajola,
    spanClass: 'lg:col-span-6 aspect-[4/3]',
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
