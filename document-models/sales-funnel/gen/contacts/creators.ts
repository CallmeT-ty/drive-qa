import { createAction } from "document-model/core";
import {
  AddContactInputSchema,
  MoveContactInputSchema,
  RemoveContactInputSchema,
} from "../schema/zod.js";
import type {
  AddContactInput,
  MoveContactInput,
  RemoveContactInput,
} from "../types.js";
import type {
  AddContactAction,
  MoveContactAction,
  RemoveContactAction,
} from "./actions.js";

export const addContact = (input: AddContactInput) =>
  createAction<AddContactAction>(
    "ADD_CONTACT",
    { ...input },
    undefined,
    AddContactInputSchema,
    "global",
  );

export const moveContact = (input: MoveContactInput) =>
  createAction<MoveContactAction>(
    "MOVE_CONTACT",
    { ...input },
    undefined,
    MoveContactInputSchema,
    "global",
  );

export const removeContact = (input: RemoveContactInput) =>
  createAction<RemoveContactAction>(
    "REMOVE_CONTACT",
    { ...input },
    undefined,
    RemoveContactInputSchema,
    "global",
  );
