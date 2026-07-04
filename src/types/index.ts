export type TitleKind = 'movie' | 'series';

export type Genre =
  | 'Drama'
  | 'Sci-Fi'
  | 'Thriller'
  | 'Documentary'
  | 'Comedy'
  | 'Horror'
  | 'Romance'
  | 'Animation'
  | 'Action';

export interface Title {
  id: string;
  name: string;
  kind: TitleKind;
  year: number;
  runtimeMinutes: number;
  seasons?: number;
  maturityRating: 'U' | 'PG' | '12A' | '15' | '18';
  genres: Genre[];
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  match: number; // 0-100 "recommended for you" score
  isNew: boolean;
  trending: boolean;
  rank?: number; // for Top 10 rail
}

export interface ContinueWatchingEntry {
  titleId: string;
  progressPercent: number;
}

export interface Row {
  id: string;
  heading: string;
  titles: Title[];
}

export interface Profile {
  id: string;
  name: string;
  avatarColor: string;
  isKids: boolean;
}
