type LogLevel = 'info' | 'warn' | 'error';

const logger = (path: string, condition: boolean, content: string, level: LogLevel) => {
  const text = `[${path}] ${content}`;
  if (condition) {
    switch (level) {
      case 'info':
        console.log(text);
        break;
      case 'warn':
        console.warn(text);
        break;
      case 'error':
        console.error(text);
        break;
    }
  }
};

export const buildServerLogger =
  (path: string) =>
  (content: string, level: LogLevel = 'info') =>
    logger(path, process.env.SERVER_DEBUG === 'true', content, level);

export const buildClientLogger =
  (path: string) =>
  (content: string, level: LogLevel = 'info') =>
    logger(path, process.env.NEXT_PUBLIC_CLIENT_DEBUG === 'true', content, level);
