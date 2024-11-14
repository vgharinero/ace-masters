import { get } from '@shared/fetch';
import { type Coordinates } from '../geo-address';
import type { TimezoneResponse } from './raw.types';
import type { Timezone } from './types';

export const getTimezoneByLocation = async (city: string, country: string): Promise<Timezone> => {
  return (
    {
      España: {
        Malaga: 'Europe/Madrid',
      },
    }[country][city] ?? { timezoneId: 'Europe/Madrid' }
  );
  // const coordinates = await searchCoordinates(city, country);
  // const timezone = await getTimezoneByCoordinates(coordinates);
  // return timezone;
};

export const getTimezoneByCoordinates = async (coordinates: Coordinates): Promise<Timezone> => {
  const { countryCode, timezoneId, gmtOffset, dstOffset, rawOffset } = await get<TimezoneResponse>(
    `http://api.geonames.org/timezoneJSON?lat=${coordinates.latitude}&lng=${coordinates.longitude}&username=acemasters`,
  );

  const timezone = {
    countryCode: countryCode,
    timezoneId: timezoneId,
    offsets: {
      gmt: gmtOffset,
      dst: dstOffset,
      raw: rawOffset,
    },
  };

  return timezone;
};
