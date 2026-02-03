import { baseActions } from "document-model";
import { contactInfoActions } from "./gen/creators.js";

/** Actions for the Contact document model */

export const actions = { ...baseActions, ...contactInfoActions };
