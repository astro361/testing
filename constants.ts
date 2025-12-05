import { AppItem } from './types';

export const MOCK_APPS: AppItem[] = [
  {
    id: '1',
    name: 'Candy Crush Saga',
    developer: 'King',
    category: 'Games',
    rating: 4.6,
    downloads: '1B+',
    icon: 'https://picsum.photos/seed/candy/200',
    description: 'Switch and match Candies in this tasty puzzle adventure to progress to the next level for that sweet winning feeling!',
    screenshots: ['https://picsum.photos/seed/s1/400/800', 'https://picsum.photos/seed/s2/400/800', 'https://picsum.photos/seed/s3/400/800']
  },
  {
    id: '2',
    name: 'WhatsApp Messenger',
    developer: 'WhatsApp LLC',
    category: 'Social',
    rating: 4.3,
    downloads: '5B+',
    icon: 'https://picsum.photos/seed/whatsapp/200',
    description: 'WhatsApp from Meta is a FREE messaging and video calling app. It’s used by over 2B people in more than 180 countries.',
    screenshots: ['https://picsum.photos/seed/s4/400/800', 'https://picsum.photos/seed/s5/400/800']
  },
  {
    id: '3',
    name: 'Spotify: Music and Podcasts',
    developer: 'Spotify AB',
    category: 'Music',
    rating: 4.4,
    downloads: '1B+',
    icon: 'https://picsum.photos/seed/spotify/200',
    description: 'With Spotify, you can listen to music and play millions of songs and podcasts for free. Stream music and podcasts you love and find music - or your next favorite song - from all over the world.',
    screenshots: ['https://picsum.photos/seed/s6/400/800', 'https://picsum.photos/seed/s7/400/800']
  },
  {
    id: '4',
    name: 'Duolingo: Language Lessons',
    developer: 'Duolingo',
    category: 'Education',
    rating: 4.7,
    downloads: '500M+',
    icon: 'https://picsum.photos/seed/duo/200',
    description: 'Learn a new language with the world’s most-downloaded education app! Duolingo is the fun, free app for learning 40+ languages through quick, bite-sized lessons.',
    screenshots: ['https://picsum.photos/seed/s8/400/800', 'https://picsum.photos/seed/s9/400/800']
  },
  {
    id: '5',
    name: 'Subway Surfers',
    developer: 'SYBO Games',
    category: 'Games',
    rating: 4.5,
    downloads: '1B+',
    icon: 'https://picsum.photos/seed/subway/200',
    description: 'DASH as fast as you can! DODGE the oncoming trains! Help Jake, Tricky & Fresh escape from the grumpy Inspector and his dog.',
    screenshots: ['https://picsum.photos/seed/s10/400/800', 'https://picsum.photos/seed/s11/400/800']
  }
];

export const CATEGORIES = ['All', 'Games', 'Social', 'Music', 'Education', 'Productivity', 'Finance', 'Entertainment'];
