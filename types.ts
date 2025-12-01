export interface Game {
  id: number;
  title: string;
  genre: string;
  price: number; // Weekly rental price
  rating: number;
  description: string;
  imageUrl: string;
  releaseYear: number;
  features: string[];
}

export interface CartItem extends Game {
  cartId: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum View {
  HOME = 'HOME',
  CHECKOUT = 'CHECKOUT',
}
