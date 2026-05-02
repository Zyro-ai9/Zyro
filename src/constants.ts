import { Clip, BlogPost, User } from './types';

export const MOCK_USER: User = {
  id: 'user1',
  username: 'RadiantSlayer#999',
  rank: 'Ascendant',
  mainRole: 'Duelist',
  email: 'zyro.prototype@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=128&h=128&fit=crop&crop=faces&q=80',
};

export const MOCK_CLIPS: Clip[] = [
  {
    id: 'c1',
    userId: 'u2',
    username: 'JettMain#1337',
    userRank: 'Diamond',
    title: 'Clean Ascent Entry',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    agent: 'Jett',
    map: 'Ascent',
    role: 'Duelist',
    mistakesCount: 2,
    views: 1240,
    reactions: { clutch: 45, misplay: 2, clean: 38 },
    createdAt: new Date().toISOString(),
    isPublic: true,
  },
  {
    id: 'c2',
    userId: 'u3',
    username: 'OmenGod#000',
    userRank: 'Platinum',
    title: 'Sneaky Omen Ult',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=800&q=80',
    agent: 'Omen',
    map: 'Haven',
    role: 'Controller',
    mistakesCount: 1,
    views: 890,
    reactions: { clutch: 12, misplay: 5, clean: 22 },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    isPublic: true,
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    authorId: 'u2',
    authorName: 'TacticalGenius',
    authorRank: 'Immortal',
    title: 'Mastering Ascent Mid Control',
    excerpt: 'Why winning mid is your ticket to a free Radiant rank up.',
    content: 'Full article content here...',
    coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80',
    tags: ['Meta', 'Ascent', 'Strategy'],
    readTime: '5 min',
    likes: 342,
    createdAt: new Date().toISOString(),
  }
];
