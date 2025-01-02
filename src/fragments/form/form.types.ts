

import type { HookSafeActionFn } from 'next-safe-action/hooks';
import type { ZodType, Schema } from 'zod';

export type FormProps<ServerError, S extends Schema | undefined, BAS extends readonly Schema[], CVE, CBAVE, Data> = {
  action: HookSafeActionFn<ServerError, S, BAS, CVE, CBAVE, Data>;
  schema: ZodType<S>;
  children: JSX.Element[];
};

// SafeActionFn<string, z.ZodObject<{
//     groupName: z.ZodString;
// }, "strip", z.ZodTypeAny, {
//     groupName: string;
// }, {
//     groupName: string;
// }>, readonly [], {
//     _errors?: string[] | undefined;
//     groupName?: {
//         _errors?: string[] | undefined;
//     } | undefined;
// }, readonly [], void>
