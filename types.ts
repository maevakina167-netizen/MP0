
export type Page = 'home' | 'services' | 'booking' | 'gallery' | 'about' | 'contact';

export interface Service {
  id: number;
  category: string;
  name: string;
  price: string;
  desc: string;
}
