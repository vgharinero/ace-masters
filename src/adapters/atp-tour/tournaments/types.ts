import type { Moment } from 'moment';

export type Tournament = {
  name: string;
  location: string;
  surface: string;
  type: string;
  start: Moment;
  end: Moment;
  state: TournamentState;
  cities: string[];
  country: string;
};

export type TournamentState = 'old' | 'voting' | 'live' | 'next';
