import type { Product, User } from '../types';

export const dummyUsers: User[] = [
  { username: 'admin', password: 'admin123' },
  { username: 'user', password: 'user123' },
  { username: 'test', password: 'test123' },
];

export const dummyProducts: Product[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Book ${i + 1}`,
  year: 2000 + (i % 24),
  price: Math.floor(Math.random() * 50) + 10,
  image: `https://picsum.photos/seed/book${i + 1}/300/400`,
  description: `This is a detailed description of Book ${i + 1}. It's an amazing story that will captivate you from the first page. The narrative is compelling and the characters are well-developed.`,
  author: `Author ${Math.floor(i / 10) + 1}`,
  genre: ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 'Fantasy'][i % 6],
  pages: 200 + (i % 500),
  language: ['English', 'Spanish', 'French', 'German'][i % 4],
}));

