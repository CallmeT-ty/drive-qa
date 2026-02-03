import type { DocumentModelModule } from "document-model";
import { createState } from "document-model";
import { defaultBaseState } from "document-model/core";
import type { SalesFunnelPHState } from "last-qa/document-models/sales-funnel";
import {
  actions,
  documentModel,
  reducer,
  utils,
} from "last-qa/document-models/sales-funnel";

/** Document model module for the Todo List document type */
export const SalesFunnel: DocumentModelModule<SalesFunnelPHState> = {
  version: 1,
  reducer,
  actions,
  utils,
  documentModel: createState(defaultBaseState(), documentModel),
};
