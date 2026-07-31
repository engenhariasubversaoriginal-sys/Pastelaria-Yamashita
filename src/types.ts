export type MenuCategory = 'tradicional' | 'especial' | 'doce' | 'porcoes' | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  tags?: string[];
  image: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  customNotes?: string;
}

export type PaymentMethod = 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro';
export type OrderType = 'delivery' | 'retirada';

export interface OrderDetails {
  customerName: string;
  phone: string;
  orderType: OrderType;
  address: string;
  neighborhood: string;
  complement?: string;
  paymentMethod: PaymentMethod;
  changeFor?: string;
  generalNotes?: string;
}

export interface BusinessInfo {
  name: string;
  whatsappNumber: string; // formatted e.g. "5514998765432"
  phoneDisplay: string;  // e.g. "(14) 99876-5432"
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  hours: {
    weekdays: string;
    weekend: string;
  };
  googleMapsUrl: string;
  wazeUrl: string;
  instagram: string;
  facebook: string;
  rating: number;
  totalReviews: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  tag?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'pasteis' | 'recheios' | 'ambiente' | 'equipe';
  imageUrl: string;
  caption: string;
}
