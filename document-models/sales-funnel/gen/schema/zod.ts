import * as z from "zod";
import type {
  AddContactInput,
  MoveContactInput,
  RemoveContactInput,
  SalesFunnelState,
} from "./types.js";

type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
  v !== undefined && v !== null;

export const definedNonNullAnySchema = z
  .any()
  .refine((v) => isDefinedNonNullAny(v));

export function AddContactInputSchema(): z.ZodObject<
  Properties<AddContactInput>
> {
  return z.object({
    contactId: z.string(),
    stage: z.string(),
  });
}

export function MoveContactInputSchema(): z.ZodObject<
  Properties<MoveContactInput>
> {
  return z.object({
    contactId: z.string(),
    fromStage: z.string(),
    toStage: z.string(),
  });
}

export function RemoveContactInputSchema(): z.ZodObject<
  Properties<RemoveContactInput>
> {
  return z.object({
    contactId: z.string(),
  });
}

export function SalesFunnelStateSchema(): z.ZodObject<
  Properties<SalesFunnelState>
> {
  return z.object({
    __typename: z.literal("SalesFunnelState").optional(),
    dealClosed: z.array(z.string()),
    discovered: z.array(z.string()),
    inContact: z.array(z.string()),
  });
}
