import type { DocumentModelModule } from "document-model";
import { createState } from "document-model";
import { defaultBaseState } from "document-model/core";
import type { ContactPHState } from "last-qa/document-models/contact";
import {
  actions,
  documentModel,
  reducer,
  utils,
} from "last-qa/document-models/contact";

/** Document model module for the Todo List document type */
export const Contact: DocumentModelModule<ContactPHState> = {
  version: 1,
  reducer,
  actions,
  utils,
  documentModel: createState(defaultBaseState(), documentModel),
};
