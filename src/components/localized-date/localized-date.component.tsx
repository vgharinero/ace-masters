'use client';

import moment from 'moment-timezone';
import 'moment/min/locales';
import { useEffect, useState } from 'react';
import type { LocalizedCountDownProps, LocalizedDateProps, LocalizedDateRangeProps } from './localized-date.types';

const preferredLanguages = navigator?.languages || [navigator?.language] || ['en'];
const language = preferredLanguages[0].split('-')[0];
moment.locale(language);

const localized = (seconds: number, format: string): string => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const localDateString = moment
    .utc(seconds * 1000)
    .tz(timeZone)
    .format(format);

  return localDateString;
};

export const LocalizedDate = ({ timestamp, format }: LocalizedDateProps) => {
  const [localizedDate, setLocalizedDate] = useState('');

  useEffect(() => {
    const dateObject = localized(timestamp, format);
    setLocalizedDate(dateObject);
  }, [timestamp, format]);

  return <>{localizedDate}</>;
};

const localizedTimeLeft = (timestamp: number) => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const date = new Date();
  date.setFullYear(2025, 3, 4); // fake

  const padWithZero = (num: number) => (num < 10 ? `0${num}` : num);

  const endTime = moment
    .utc(timestamp * 1000)
    .tz(timeZone)
    .valueOf();
  const startTime = date.getTime();
  const duration = moment.duration(Math.max(endTime - startTime, 0), 'milliseconds');

  const totalHours = Math.floor(duration.asHours());
  const minutes = duration.minutes();
  const secs = duration.seconds();

  return `${padWithZero(totalHours)}:${padWithZero(minutes)}:${padWithZero(secs)}`;
};

export const LocalizedCountDown = ({ timestamp }: LocalizedCountDownProps) => {
  const [localizedDate, setLocalizedDate] = useState(() => localizedTimeLeft(timestamp));

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalizedDate(localizedTimeLeft(timestamp));
    }, 1000);

    return () => clearInterval(interval);
  }, [timestamp]);

  return <>{localizedDate}</>;
};

const localizedRange = (start: number, end: number) => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const startMoment = moment.utc(start * 1000).tz(timeZone);
  const endMoment = moment.utc(end * 1000).tz(timeZone);

  // Determine the components of the date range to include
  const startDay = startMoment.format('DD');
  const startMonth = startMoment.format('MMM');
  const startYear = startMoment.format('YYYY');

  const endDay = endMoment.format('DD');
  const endMonth = endMoment.format('MMM');
  const endYear = endMoment.format('YYYY');

  if (startYear === endYear) {
    if (startMonth === endMonth) {
      if (startDay === endDay) {
        // Same day, month, year
        return `${startDay} ${startMonth}`;
      }
      // Different days, same month, year
      return `${startDay} - ${endDay} ${startMonth}`;
    }
    // Different months, same year
    return `${startDay} ${startMonth} - ${endDay} ${endMonth}`;
  }
  // Different years
  return `${startDay} ${startMonth} ${startYear} - ${endDay} ${endMonth} ${endYear}`;
};

export const LocalizedDateRange = ({ start, end }: LocalizedDateRangeProps) => {
  const [localizedDate, setLocalizedDate] = useState('');

  useEffect(() => {
    const dateObject = localizedRange(start, end);
    setLocalizedDate(dateObject);
  }, [start, end]);

  return <>{localizedDate}</>;
};
