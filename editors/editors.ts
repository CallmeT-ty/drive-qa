import type { EditorModule } from "document-model";
import { ContactEditor } from "./contact-editor/module.js";
import { SalesFunnelApp } from "./sales-funnel-app/module.js";

export const editors: EditorModule[] = [
  ContactEditor,
  SalesFunnelApp,
];
