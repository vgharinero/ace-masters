export const keys = <O extends object>(obj: O) => Object.keys(obj) as Array<keyof O>;
export const values = <O extends object>(obj: O) => Object.values(obj) as Array<O[keyof O]>;
export const entries = <O extends object>(obj: O) => Object.entries(obj) as Array<[keyof O, O[keyof O]]>;

export const objectHasKey = <O extends object>(obj: O, key: PropertyKey): key is keyof O => key in obj;
