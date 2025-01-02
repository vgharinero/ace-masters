import moment from 'moment';
import { z } from 'zod';

/**
 * ╭──────────╮
 * | SCHEMAS 🔨
 * ╰────────-─╯
 */
/** */
export const TournamentSurfaceSchema = z.enum(['Clay', 'Hard', 'Grass', ''])
export const TournamentTypeSchema = z.enum(['250', '500', '1000', 'GS', 'OS', 'UC', 'DCR', 'WC', 'XXI', 'LVR'])
export const TournamentStateSchema = z.enum(['old', 'live', 'soon', 'next']);
export const TournamentSchema = z.object({
  id: z.string(),
  name: z.string(),
  country: z.string(),
  flag: z.string(),
  cities: z.array(z.string()),
  surface: z.string(),
  type: z.string(),
  outdoor: z.boolean(),
  start: z.number().positive(),
  end: z.number().positive(),
});

/**
 * ╭────────╮
 * | TYPES 📃
 * ╰────────╯
 */
/** */
export type TournamentSurface = z.infer<typeof TournamentSurfaceSchema>
export type TournamentType = z.infer<typeof TournamentTypeSchema>
export type TournamentState = z.infer<typeof TournamentStateSchema>;
export type Tournament = z.infer<typeof TournamentSchema>;

/**
 * ╭────────╮
 * | VALUES 🔠
 * ╰────────╯
 */
/** */
export const SOON_THRESHOLD = 7 * 24 * 3600;

/**
 * ╭────────╮
 * | ENTITY 🪼
 * ╰────────╯
 */
/** */
export const mapTournamentSurface = (surface: TournamentSurface) =>
  ({
    Clay: 'CL',
    Hard: 'IH',
    Grass: 'GR',
    '': 'UNK',
  })[surface];

export const mapTournamentType = (type: TournamentType) =>
  ({
    '250': 'ATP250',
    '500': 'ATP500',
    '1000': 'ATP1000',
    GS: 'Grand Slam',
    OS: 'Olimpiadas',
    UC: 'United Cup',
    DCR: 'Copa Davis',
    WC: 'ATP Finals',
    XXI: 'XXI',
    LVR: 'Laver Cup',
  })[type];

export const orderTournamentsByStart = (a: Tournament, b: Tournament) => a.start - b.start;

export const getTournamentState = (tournament: Tournament): TournamentState => {
  const date = new Date();

  // TODO: remove - simulate fake now to test different tournament states
  date.setFullYear(2025, 3, 4);

  const now = Math.floor(date.getTime() / 1000);

  if (tournament.end < now) return 'old';
  else if (tournament.start < now) return 'live';
  else if (tournament.start - now < SOON_THRESHOLD) return 'soon';
  return 'next';
};

export const getTournamentEndYear = (tournament: Tournament) => moment.utc(tournament.end * 1000).year();
