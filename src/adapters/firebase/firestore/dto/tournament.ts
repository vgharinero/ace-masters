import { z } from 'zod';

/**
 * ╭──────────╮
 * | SCHEMAS 🔨
 * ╰────────-─╯
 */
/** */
export const TournamentSurfaceSchema = z.enum(['Clay', 'Hard', 'Grass']);
export const TournamentTypeSchema = z.enum(['250', '500', '1000', 'GS', 'OS', 'WC']);
export const TournamentStateSchema = z.enum(['old', 'live', 'soon', 'next']);

export const TournamentPlayerSchema = z.object({
  draw_name: z.string(),
  flag: z.string(),
});

export const TournamentSchema = z.object({
  id: z.string(),
  name: z.string(),
  country: z.string(),
  flag: z.string(),
  cities: z.array(z.string()),
  surface: TournamentSurfaceSchema,
  type: TournamentTypeSchema,
  outdoor: z.boolean(),
  start: z.number().positive(),
  end: z.number().positive(),
  season: z.number().positive(),
  players: z.array(TournamentPlayerSchema).optional(),
  results: z
    .object({
      winner: z.string(),
      finalist: z.string(),
      semifinalists: z.tuple([z.string(), z.string()]),
      // Optional extras: the tournament is scored without them when the source does not provide them
      most_aces: z.string().optional(),
      most_double_faults: z.string().optional(),
      first_round_losers: z.array(z.string()).optional(),
    })
    .optional(),
});

/**
 * ╭────────╮
 * | TYPES 📃
 * ╰────────╯
 */
/** */
export type TournamentSurface = z.infer<typeof TournamentSurfaceSchema>;
export type TournamentType = z.infer<typeof TournamentTypeSchema>;
export type TournamentState = z.infer<typeof TournamentStateSchema>;
export type TournamentPlayer = z.infer<typeof TournamentPlayerSchema>;
export type Tournament = z.infer<typeof TournamentSchema>;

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

export const getTournamentState = ({ end, start, players }: Pick<Tournament, 'end' | 'start' | 'players'>): TournamentState => {
  const date = new Date();
  const now = Math.floor(date.getTime() / 1000);

  if (end < now) return 'old';
  else if (start < now) return 'live';
  else if (players !== undefined) return 'soon';
  return 'next';
};
