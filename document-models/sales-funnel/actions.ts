import { baseActions } from "document-model";
import { contactsActions } from "./gen/creators.js";

/** Actions for the SalesFunnel document model */

export const actions = { ...baseActions, ...contactsActions };
