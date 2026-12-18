import type { UserStats } from '@firebase/firestore/dto';

export type Achievement = {
  id: string;
  title: string;
  description: string;
  value: (stats: UserStats) => number;
};

/** Each achievement belongs, inside a group, to the member with the highest value. Stats come from the scoring script. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'ace-master', title: 'Ace Master', description: 'Más veces acertando la de los aces', value: (stats) => stats.aces_hits },
  { id: 'italiani-burrata', title: 'Italiani Burrata', description: 'Más italianos votados', value: (stats) => stats.picks.ita ?? 0 },
  { id: 'payasito', title: 'Payasito', description: 'Más veces cayendo en 1R', value: (stats) => stats.first_round_exits },
  { id: 'cojones-de-toro', title: 'Cojones de toro', description: 'Más españoles votados', value: (stats) => stats.picks.esp ?? 0 },
  { id: 'cruasan-masmuaselle', title: 'Cruasan masmuaselle', description: 'Más franceses votados', value: (stats) => stats.picks.fra ?? 0 },
];

const EMPTY_STATS: UserStats = { picks: {}, first_round_exits: 0, aces_hits: 0, double_faults_hits: 0 };

/** Members holding an achievement (ties share it) and their value. Nobody holds it at 0. */
export const getHolders = (achievement: Achievement, stats: Record<string, Optional<UserStats>>) => {
  const values = Object.entries(stats).map(([uid, userStats]) => [uid, achievement.value(userStats ?? EMPTY_STATS)] as const);
  const best = Math.max(0, ...values.map(([, value]) => value));
  return { value: best, uids: best > 0 ? values.filter(([, value]) => value === best).map(([uid]) => uid) : [] };
};

export const getValue = (achievement: Achievement, stats: Optional<UserStats>) => achievement.value(stats ?? EMPTY_STATS);

export const formatTimes = (value: number) => `${value} ${value === 1 ? 'vez' : 'veces'}`;
