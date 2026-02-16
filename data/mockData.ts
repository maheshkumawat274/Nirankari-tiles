
import { Category, Product, StoreLocation, Testimonial } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Statuario Marble Tile',
    category: Category.Tiles,
    price: 85,
    oldPrice: 110,
    image: 'https://images.unsplash.com/photo-1616486332112-4eabe3b4fe2d?auto=format&fit=crop&q=80&w=800',
    description: 'Premium Statuario finish vitrified tiles with high gloss and deep veins. Perfect for luxurious living rooms and hotel lobbies.',
    size: '1200x600mm',
    finish: 'High Gloss',
    featured: true
  },
  {
    id: '2',
    name: 'Black Galaxy Granite',
    category: Category.Granite,
    price: 180,
    image: 'https://images.unsplash.com/photo-1596243831776-58079059e612?auto=format&fit=crop&q=80&w=800',
    description: 'Exquisite Black Galaxy Granite with golden specks. Highly durable and heat resistant for kitchen countertops.',
    size: 'Slabs',
    finish: 'Polished',
    featured: true
  },
  {
    id: '3',
    name: 'Artistic Ceramic Basin',
    category: Category.Sanitary,
    price: 4500,
    oldPrice: 5500,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    description: 'Designer tabletop wash basin with matte gold finish. Made from high-grade anti-bacterial ceramic.',
    size: 'Standard',
    finish: 'Matte Gold',
    featured: true
  },
  {
    id: '4',
    name: 'Teak Wood Finish Tile',
    category: Category.Tiles,
    price: 65,
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=800',
    description: 'Natural wood texture tiles providing a warm look with the durability of ceramic.',
    size: '600x600mm',
    finish: 'Wooden Matte',
    featured: false
  },
  {
    id: '5',
    name: 'Desert Gold Sandstone',
    category: Category.Granite,
    price: 120,
    image: 'https://images.unsplash.com/photo-1596243831201-38374d81643c?auto=format&fit=crop&q=80&w=800',
    description: 'Rajasthan special Desert Gold stone for elevation and cladding.',
    size: 'Slabs',
    finish: 'Natural',
    featured: false
  },
  {
    id: '6',
    name: 'Smart One-Piece Closet',
    category: Category.Sanitary,
    price: 12500,
    image: 'https://images.unsplash.com/photo-1600566752355-3979ff139cb9?auto=format&fit=crop&q=80&w=800',
    description: 'Dual flush siphonic one-piece toilet with soft close seat.',
    size: 'Compact',
    finish: 'Ceramic White',
    featured: false
  }
];

export const locations: StoreLocation[] = [
  {
    id: 'loc1',
    name: 'Nirankari Tiles - Machwa',
    address: 'Machwa, Bus Stand, Kalwar Rd, Jaipur, Rajasthan 303706',
    phone: '8890774859',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.784654924619!2d75.6425103!3d26.9421251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4d7e9e63e795%3A0xc6e4b29c91350a24!2sNirankari%20Tiles!5e0!3m2!1sen!2sin!4v1715421234567!5m2!1sen!2sin',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loc2',
    name: 'Nirankari Tiles - Govindpura',
    address: 'Govindpura, Jaipur, Rajasthan 302044',
    phone: '8890774859',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.0!2d75.6!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4d0000000000%3A0x0000000000000000!2sGovindpura%2C%20Jaipur!5e0!3m2!1sen!2sin!4v1715421234568!5m2!1sen!2sin',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loc3',
    name: 'Nirankari Tiles - Renwal',
    address: 'RJ SH 19, Ward Number 4, Renwal, Rajasthan 303603',
    phone: '8890774859',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.0!2d75.3!3d27.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c000000000000%3A0x0000000000000000!2sRenwal%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1715421234569!5m2!1sen!2sin',
    image: 'https://images.unsplash.com/photo-1600566752355-3979ff139cb9?auto=format&fit=crop&q=80&w=800'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amit Sharma',
    role: 'Interior Designer',
    rating: 5,
    text: 'Nirankari Tiles has the best collection of large format tiles in Jaipur. Their service is impeccable.'
  },
  {
    id: 't2',
    name: 'Priya Singh',
    role: 'Home Owner',
    rating: 5,
    text: 'Found exactly what I needed for my new kitchen. The granite quality is top-notch!'
  },
  {
    id: 't3',
    name: 'Rajesh Mehta',
    role: 'Builder',
    rating: 4,
    text: 'Competitive pricing and reliable delivery. My go-to place for all my construction projects.'
  }
];
