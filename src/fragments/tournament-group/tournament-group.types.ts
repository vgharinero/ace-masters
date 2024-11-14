import type { Tournament } from '@atp-tour/tournaments';
import type { ChipProps } from '@components/chip';

export type TournamentGroupProps = {
  chipProps: ChipProps;
  tournaments: Tournament[];
};
