
import type { EditorModule } from "document-model";
import { lazy } from "react";

/** Document editor module for the "["contact"]" document type */
export const ContactEditor: EditorModule = {
    Component: lazy(() => import("./editor.js")),
    documentTypes: ["contact"],
    config: {
        id: "contact-editor",
        name: "ContactEditor",
    },
};
