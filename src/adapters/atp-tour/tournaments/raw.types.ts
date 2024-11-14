export type GetCalendarResponse = {
  TournamentDates: TournamentDate[];
};

type TournamentDate = {
  DisplayDate: string;
  IsExpanded: boolean;
  NoEvents: number;
  Tournaments: Tournament[];
};

type Tournament = {
  Id: string;
  Name: string;
  Location: string;
  FormattedDate: string;
  IsLive: boolean;
  IsPastEvent: boolean;
  ScoresUrl: string;
  DrawsUrl: string;
  TournamentSiteUrl: string;
  ScheduleUrl: string;
  Type: TournamentType;
  SinglesDrawPrintUrl: string;
  DoublesDrawPrintUrl: string;
  QualySinglesDrawPrintUrl: string;
  SchedulePrintUrl: string;
  CountryFlagUrl: string;
  BadgeUrl: string;
  TournamentOverviewUrl: string;
  TicketsUrl: string;
  PhoneNumber: string;
  Email: Nullable<string>;
  EventTypeDetail: number;
  TotalFinancialCommitment: Nullable<string>;
  Surface: Surface;
  IndoorOutdoor: IndoorOutdoor;
  SglDrawSize: number;
  DblDrawSize: number;
};

export type TournamentType = '250' | '500' | '1000' | 'GS' | 'OS' | 'UC' | 'DCR' | 'WC' | 'XXI' | 'LVR';
export type IndoorOutdoor = 'Cubierta' | 'Exterior';
export type Surface = 'Arcilla' | 'Dura' | 'Hierba' | '';
