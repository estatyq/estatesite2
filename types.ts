
export interface Property {
  id: number;
  title: string;
  type: string;
  price: string;
  area: string;
  rooms: number;
  imageUrl: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type TransactionType = 'sale' | 'rent' | 'daily';
export type PropertyType = 'apartment' | 'house' | 'commercial' | 'land' | 'garage';
export type LocationType = 'city' | 'region';
