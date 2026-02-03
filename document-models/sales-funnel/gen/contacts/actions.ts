import type { Action } from "document-model";
import type {
  AddContactInput,
  MoveContactInput,
  RemoveContactInput,
} from "../types.js";

export type AddContactAction = Action & {
  type: "ADD_CONTACT";
  input: AddContactInput;
};
export type MoveContactAction = Action & {
  type: "MOVE_CONTACT";
  input: MoveContactInput;
};
export type RemoveContactAction = Action & {
  type: "REMOVE_CONTACT";
  input: RemoveContactInput;
};

export type SalesFunnelContactsAction =
  | AddContactAction
  | MoveContactAction
  | RemoveContactAction;
