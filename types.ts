
export enum Category {
  Tiles = 'Tiles',
  Sanitary = 'Sanitary',
  Granite = 'Granite',
  Adhesives = 'Adhesives'
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  size?: string;
  finish?: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  mapUrl: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  role: string;
}
