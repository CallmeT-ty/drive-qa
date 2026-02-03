import * as z from "zod";
import type { ContactState, UpdateContactInput } from "./types.js";

type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
  v !== undefined && v !== null;

export const definedNonNullAnySchema = z
  .any()
  .refine((v) => isDefinedNonNullAny(v));

export function ContactStateSchema(): z.ZodObject<Properties<ContactState>> {
  return z.object({
    __typename: z.literal("ContactState").optional(),
    company: z.string().nullish(),
    email: z.string().nullish(),
    name: z.string().nullish(),
    notes: z.string().nullish(),
    phone: z.string().nullish(),
  });
}

export function UpdateContactInputSchema(): z.ZodObject<
  Properties<UpdateContactInput>
> {
  return z.object({
    company: z.string().nullish(),
    email: z.string().nullish(),
    name: z.string().nullish(),
    notes: z.string().nullish(),
    phone: z.string().nullish(),
  });
}
