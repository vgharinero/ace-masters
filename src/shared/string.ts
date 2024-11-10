export const stringWhen = (value: string, condition?: boolean) => (condition ? value : '');

export const getHost = () => {
  if (!window) {
    throw new Error('[Shared:String:GetHost] Window is not defined');
  }
  return `${window.location.origin}/`;
};

export const path = (...segments: string[]) => segments.join('/');
