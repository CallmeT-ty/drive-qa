import { type SignalDispatch } from "document-model";
import type { UpdateContactAction } from "./actions.js";
import type { ContactState } from "../types.js";

export interface ContactContactInfoOperations {
  updateContactOperation: (
    state: ContactState,
    action: UpdateContactAction,
    dispatch?: SignalDispatch,
  ) => void;
}
