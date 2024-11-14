import { get } from '@shared/fetch';
import type { GeoCodeAddressResponse } from './raw.types';
import type { Coordinates } from './types';

export const searchCoordinates = async (city: string, country: string): Promise<Coordinates> => {
  const geoAddress = await get<GeoCodeAddressResponse>(
    `http://api.geonames.org/geoCodeAddressJSON?q=${city},${country}&username=acemasters`,
  );

  return {
    latitude: Number(geoAddress.address.lat),
    longitude: Number(geoAddress.address.lng),
  };
};
