import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  author: {
    name: "Sales Team",
    website: "",
  },
  description:
    "A contact document model for storing individual contact information",
  extension: "contact",
  id: "contact",
  name: "Contact",
  specifications: [
    {
      changeLog: [],
      modules: [
        {
          description: "Manage contact information",
          id: "contact-info",
          name: "ContactInfo",
          operations: [
            {
              description: "Update contact information",
              errors: [],
              examples: [],
              id: "update-contact",
              name: "UPDATE_CONTACT",
              reducer:
                "if (action.input.name) state.name = action.input.name;\nif (action.input.email) state.email = action.input.email;\nif (action.input.phone) state.phone = action.input.phone;\nif (action.input.company) state.company = action.input.company;\nif (action.input.notes) state.notes = action.input.notes;",
              schema:
                "input UpdateContactInput {\n    name: String\n    email: String\n    phone: String\n    company: String\n    notes: String\n}",
              scope: "global",
              template: "Update contact information",
            },
          ],
        },
      ],
      state: {
        global: {
          examples: [],
          initialValue:
            '{\n    "name": null,\n    "email": null,\n    "phone": null,\n    "company": null,\n    "notes": null\n}',
          schema:
            "type ContactState {\n    name: String\n    email: String\n    phone: String\n    company: String\n    notes: String\n}",
        },
        local: {
          examples: [],
          initialValue: "",
          schema: "",
        },
      },
      version: 1,
    },
  ],
};
