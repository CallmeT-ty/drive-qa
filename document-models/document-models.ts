import type { DocumentModelModule } from "document-model";
import { Contact } from "./contact/module.js";
import { SalesFunnel } from "./sales-funnel/module.js";

export const documentModels: DocumentModelModule<any>[] = [
  Contact,
  SalesFunnel,
];
