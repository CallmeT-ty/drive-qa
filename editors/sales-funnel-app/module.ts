
import type { EditorModule } from "document-model";
import { lazy } from "react";

/** Document editor module for the "["sales-funnel"]" document type */
export const SalesFunnelApp: EditorModule = {
    Component: lazy(() => import("./editor.js")),
    documentTypes: ["sales-funnel"],
    config: {
        id: "sales-funnel-app",
        name: "SalesFunnelApp",
    },
};
