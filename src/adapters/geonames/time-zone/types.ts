export type Timezone = {
  countryCode: string;
  timezoneId: string;
  offsets: {
    gmt: number;
    raw: number;
    dst: number;
  };
};
