import type { Action } from "document-model";
import type { UpdateContactInput } from "../types.js";

export type UpdateContactAction = Action & {
  type: "UPDATE_CONTACT";
  input: UpdateContactInput;
};

export type ContactContactInfoAction = UpdateContactAction;
