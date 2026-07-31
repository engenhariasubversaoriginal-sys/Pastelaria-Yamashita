import { BusinessInfo, GalleryItem, Review } from '../types';
import heroImg from '../assets/images/hero_pastel_yamachita_1785456192413.jpg';
import fillingImg from '../assets/images/special_pastel_filling_1785456204384.jpg';
import ambienteImg from '../assets/images/pastelaria_ambiente_1785456216308.jpg';
import portionImg from '../assets/images/portion_fries_mandioca_1785456227568.jpg';

export const INITIAL_BUSINESS_INFO: BusinessInfo = {
  name: 'Pastelaria Yamachita',
  whatsappNumber: '5514996548205', // Customer editable
  phoneDisplay: '(14) 99654-8205',
  address: 'Rua Ignácio Anselmo, 120',
  neighborhood: 'Centro',
  city: 'Lençóis Paulista',
  state: 'SP',
  zipCode: '18680-000',
  hours: {
    weekdays: 'Terça a Sexta: 17:00 às 23:00',
    weekend: 'Sábado e Domingo: 16:30 às 23:30',
  },
  googleMapsUrl: 'https://maps.google.com/?q=Pastelaria+Yamachita+Lencois+Paulista+SP',
  wazeUrl: 'https://waze.com/ul?q=Pastelaria+Yamachita+Lencois+Paulista',
  instagram: 'https://instagram.com/pastelariayamachita',
  facebook: 'https://facebook.com/pastelariayamachita',
  rating: 4.9,
  totalReviews: 384,
};

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Maria Silva',
    rating: 5,
    text: 'Pastel muito crocante e recheado. A massa artesanal faz toda a diferença! O de frango com catupiry é o melhor que já comi.',
    date: 'Há 2 dias',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    tag: 'Cliente Frequente',
  },
  {
    id: 'rev-2',
    author: 'João Pedro',
    rating: 5,
    text: 'Melhor pastel da cidade! Atendimento mega atencioso e o delivery pelo WhatsApp chega sempre quentinho e crocante.',
    date: 'Há 1 semana',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    tag: 'Avaliação Verificada',
  },
  {
    id: 'rev-3',
    author: 'Ana Paula',
    rating: 5,
    text: 'Atendimento excelente e preço justo. A porção de mandioca frita com molho de alho é divina. Nota 10 para a família Yamachita!',
    date: 'Há 2 semanas',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    tag: 'Moradora de Lençóis SP',
  },
  {
    id: 'rev-4',
    author: 'Carlos Eduardo',
    rating: 5,
    text: 'Qualidade impecável, recomendo de olhos fechados. O pastel de carne com queijo é ultra recheado e sequinho.',
    date: 'Há 3 semanas',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    tag: 'Guia Local Google',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pastéis Recém-Fritos e Crocantes',
    category: 'pasteis',
    imageUrl: heroImg,
    caption: 'Massa artesanal frita na hora em temperatura perfeita para garantia de crocância incomparável.',
  },
  {
    id: 'gal-2',
    title: 'Recheios Generosos e Cremosos',
    category: 'recheios',
    imageUrl: fillingImg,
    caption: 'Muito sabor em cada mordida com ingrediente fresco selecionado diariamente.',
  },
  {
    id: 'gal-3',
    title: 'Ambiente Familiar Acolhedor',
    category: 'ambiente',
    imageUrl: ambienteImg,
    caption: 'Espaço confortável e agradável para reunir a família e amigos em Lençóis Paulista.',
  },
  {
    id: 'gal-4',
    title: 'Porções Especiais Crocantes',
    category: 'pasteis',
    imageUrl: portionImg,
    caption: 'Mandioca frita e batata palito bem sequinhas com molhos artesanais da casa.',
  },
  {
    id: 'gal-5',
    title: 'Massa Fresca Preparada Diariamente',
    category: 'recheios',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    caption: 'Segredo tradicional de geração em geração que garante leveza e zero oleosidade.',
  },
  {
    id: 'gal-6',
    title: 'EquipeYamachita Pronta para Servir',
    category: 'equipe',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    caption: 'Atendimento ágil, simpático e dedicado a proporcionar a melhor experiência.',
  },
];

export const DIFFERENTIALS_DATA = [
  {
    id: 'massa',
    title: 'Massa Artesanal',
    description: 'Preparada com receita tradicional mantida com sigilo e paixão, resultando em casca fina e leve.',
    iconName: 'ChefHat',
    badge: 'Tradição',
  },
  {
    id: 'recheios',
    title: 'Recheios Generosos',
    description: 'Muito sabor em cada mordida! Não economizamos na quantidade e na qualidade dos recheios.',
    iconName: 'UtensilsCrossed',
    badge: 'Super Recheio',
  },
  {
    id: 'ingredientes',
    title: 'Ingredientes Selecionados',
    description: 'Queijos nobres, carnes inspecionadas e legumes frescos comprados diariamente de produtores locais.',
    iconName: 'ShieldCheck',
    badge: '100% Fresco',
  },
  {
    id: 'atendimento',
    title: 'Atendimento Rápido',
    description: 'Seu pastel pronto e quentinho com agilidade recorde no balcão e no delivery.',
    iconName: 'Zap',
    badge: 'Agilidade',
  },
  {
    id: 'ambiente',
    title: 'Ambiente Familiar',
    description: 'Um lugar agradável, limpo e acolhedor em Lençóis Paulista para momentos inesquecíveis.',
    iconName: 'Users',
    badge: 'Acolhedor',
  },
  {
    id: 'confianca',
    title: 'Tradição e Confiança',
    description: 'Qualidade reconhecida e aprovada por famílias de Lençóis Paulista há anos.',
    iconName: 'HeartHandshake',
    badge: 'Nota 4.9 ★',
  },
];
