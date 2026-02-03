// TODO: remove eslint-disable rules once refactor is done
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model/core";
import type { SalesFunnelPHState } from "last-qa/document-models/sales-funnel";

import { salesFunnelContactsOperations } from "../src/reducers/contacts.js";

import {
  AddContactInputSchema,
  MoveContactInputSchema,
  RemoveContactInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<SalesFunnelPHState> = (
  state,
  action,
  dispatch,
) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "ADD_CONTACT": {
      AddContactInputSchema().parse(action.input);

      salesFunnelContactsOperations.addContactOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "MOVE_CONTACT": {
      MoveContactInputSchema().parse(action.input);

      salesFunnelContactsOperations.moveContactOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "REMOVE_CONTACT": {
      RemoveContactInputSchema().parse(action.input);

      salesFunnelContactsOperations.removeContactOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    default:
      return state;
  }
};

export const reducer = createReducer<SalesFunnelPHState>(stateReducer);
