export type Category = 'Notícias' | 'Estudos' | 'Devocional' | 'Bíblia' | 'Infantil' | 'Recursos' | 'Pedidos de Oração' | 'Sobre';

export interface SocialMediaKit {
  cardText: string;
  visualDescription: string;
  caption: string;
  hashtags: string[];
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  imageUrl: string;
  author: string;
  date: string;
  content?: string;
  socialKit?: SocialMediaKit;
}

export interface Devotional {
  title: string;
  verse: string;
  content: string;
}

export interface PrayerRequest {
  name: string;
  email: string;
  request: string;
  isPrivate: boolean;
}