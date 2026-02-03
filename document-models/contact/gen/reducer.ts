// TODO: remove eslint-disable rules once refactor is done
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model/core";
import type { ContactPHState } from "last-qa/document-models/contact";

import { contactContactInfoOperations } from "../src/reducers/contact-info.js";

import { UpdateContactInputSchema } from "./schema/zod.js";

const stateReducer: StateReducer<ContactPHState> = (
  state,
  action,
  dispatch,
) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "UPDATE_CONTACT": {
      UpdateContactInputSchema().parse(action.input);

      contactContactInfoOperations.updateContactOperation(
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

export const reducer = createReducer<ContactPHState>(stateReducer);
