// import { ES_MONTH_MAPPING } from '@shared/date';
// import { normalizeText } from '@shared/string';
// import moment, { type Moment } from 'moment';
import 'moment-timezone';
// import { getTimezoneByLocation } from '../../geonames/time-zone';
// import type { Surface, TournamentType } from './raw.types';
import type { Tournament, TournamentState } from './types';

// const mapSurface = (surface: Surface) =>
//   (
//     ({
//       Arcilla: 'CL',
//       Dura: 'IH',
//       Hierba: 'GR',
//       '': 'UNK',
//     }) satisfies Record<Surface, string>
//   )[surface];

// const mapTournamentType = (type: TournamentType) =>
//   (
//     ({
//       '250': 'ATP250',
//       '500': 'ATP500',
//       '1000': 'ATP1000',
//       GS: 'Grand Slam',
//       OS: 'Olimpiadas',
//       UC: 'United Cup',
//       DCR: 'Copa Davis',
//       WC: 'ATP Finals',
//       XXI: 'XXI',
//       LVR: 'Laver Cup',
//     }) satisfies Record<TournamentType, string>
//   )[type];

// const mapLocation = (location: string): [string, string[]] => {
//   const [cities, country] = location.split(', ');
//   return [country, cities.split('-')];
// };

// const parseDateRange = async (
//   dateRange: string,
//   city: string,
//   country: string,
// ): Promise<[Moment, Moment, TournamentState]> => {
//   // 7 - 12 Enero, 2024 | 28 Enero - 2 Febrero, 2024 | 28 Diciembre, 2023 - 7 Enero, 2024
//   const normalizedRange = normalizeText(dateRange);
//   const match = normalizedRange.match(/(\d+)\s*(\w+)?,?\s*(\d+)?\s*-\s*(\d+)\s*(\w+),\s*(\d+)/);

//   if (!match) {
//     throw new Error('Invalid date range format');
//   }

//   const [, startDay, startMonth, startYear, endDay, endMonth, endYear] = match;
//   const effectiveStartMonth = startMonth || endMonth;
//   const effectiveStartYear = startYear || endYear;

//   const { timezoneId } = await getTimezoneByLocation(city, country);
//   const start = moment
//     .tz(`${effectiveStartYear}-${ES_MONTH_MAPPING[effectiveStartMonth]}-${startDay}T00:00:00Z`, timezoneId)
//     .utc();
//   const end = moment.tz(`${endYear}-${ES_MONTH_MAPPING[endMonth]}-${endDay}T23:59:59Z`, timezoneId).utc();

//   // const now = moment.utc();

//   // let state: TournamentState;
//   // if (start.diff(now, 'days') > 7) {
//   //   state = 'next';
//   // } else if (start.diff(now, 'days') <= 7 && now.isBefore(start)) {
//   //   state = 'voting';
//   // } else if (now.isBetween(start, end, null, '[]')) {
//   //   state = 'live';
//   // } else {
//   //   state = 'old';
//   // }

//   return [start, end, 'live'];
// };

export const getTournamentsCalendar = async (): Promise<Record<TournamentState, Tournament[]>> => {
  const tournaments: Record<TournamentState, Tournament[]> = {
    old: [],
    voting: [],
    live: [],
    next: [],
  };

  return tournaments;

  // const { TournamentDates: months } = await get<GetCalendarResponse>(
  //   'https://www.atptour.com/es/-/tournaments/calendar/tour',
  // );

  // for (let i = 0; i < months.length; i++) {
  //   for (let j = 0; j < months[i].Tournaments.length; j++) {
  //     const tournament = months[i].Tournaments[j];
  //     const [country, cities] = mapLocation(tournament.Location);
  //     const [start, end, state] = await parseDateRange(tournament.FormattedDate, cities[0], country);
  //     tournaments[state].push({
  //       name: tournament.Name,
  //       location: tournament.Location,
  //       surface: mapSurface(tournament.Surface),
  //       type: mapTournamentType(tournament.Type),
  //       start,
  //       end,
  //       state,
  //       country,
  //       cities,
  //     });
  //   }
  // }

  // return tournaments;
};
