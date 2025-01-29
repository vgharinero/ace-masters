export const keys = <O extends object>(obj: O) => Object.keys(obj) as Tuple<keyof O>;
export const values = <O extends object>(obj: O) => Object.values(obj) as Tuple<O[keyof O]>;
export const entries = <O extends object>(obj: O) => Object.entries(obj) as Tuple<[keyof O, O[keyof O]]>;
export const fromEntries = <K extends PropertyKey, V>(entries: [K, V][]) => Object.fromEntries(entries) as Record<K, V>;

export const objectHasKey = <O extends object>(obj: O, key: PropertyKey): key is keyof O => key in obj;
