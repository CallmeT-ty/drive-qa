import { type SignalDispatch } from "document-model";
import type {
  AddContactAction,
  MoveContactAction,
  RemoveContactAction,
} from "./actions.js";
import type { SalesFunnelState } from "../types.js";

export interface SalesFunnelContactsOperations {
  addContactOperation: (
    state: SalesFunnelState,
    action: AddContactAction,
    dispatch?: SignalDispatch,
  ) => void;
  moveContactOperation: (
    state: SalesFunnelState,
    action: MoveContactAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeContactOperation: (
    state: SalesFunnelState,
    action: RemoveContactAction,
    dispatch?: SignalDispatch,
  ) => void;
}
