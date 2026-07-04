import type { Genre, Profile } from '@/types';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Series', to: '/browse/series' },
  { label: 'Movies', to: '/browse/movies' },
  { label: 'New & Popular', to: '/browse/new' },
  { label: 'My List', to: '/my-list' },
] as const;

export const GENRES: Genre[] = [
  'Drama',
  'Sci-Fi',
  'Thriller',
  'Documentary',
  'Comedy',
  'Horror',
  'Romance',
  'Animation',
  'Action',
];

export const DEFAULT_PROFILES: Profile[] = [
  { id: 'p1', name: 'Alex', avatarColor: '#E7B24B', isKids: false },
  { id: 'p2', name: 'Priya', avatarColor: '#C1443B', isKids: false },
  { id: 'p3', name: 'Sam', avatarColor: '#3E7CB1', isKids: false },
  { id: 'p4', name: 'Kids', avatarColor: '#4E9F5B', isKids: true },
];

export const BRAND_NAME = 'astutebuilds';
