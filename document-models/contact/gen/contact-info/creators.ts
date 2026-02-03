import { createAction } from "document-model/core";
import { UpdateContactInputSchema } from "../schema/zod.js";
import type { UpdateContactInput } from "../types.js";
import type { UpdateContactAction } from "./actions.js";

export const updateContact = (input: UpdateContactInput) =>
  createAction<UpdateContactAction>(
    "UPDATE_CONTACT",
    { ...input },
    undefined,
    UpdateContactInputSchema,
    "global",
  );
