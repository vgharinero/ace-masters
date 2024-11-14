export const stringWhen = (value: string, condition?: boolean) => (condition ? value : '');

export const getHost = () => {
  if (!window) {
    throw new Error('[Shared:String:GetHost] Window is not defined');
  }
  return `${window.location.origin}/`;
};

export const path = (...segments: string[]) => segments.join('/');

export const getStringOrUnknown = (str: OptionalNullable<string>) => str ?? 'unknown';

export const normalizeText = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
