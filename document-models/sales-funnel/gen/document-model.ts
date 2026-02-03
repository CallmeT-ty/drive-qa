import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  author: {
    name: "Sales Team",
    website: "",
  },
  description:
    "A sales funnel document model with three stages: Discovered, In Contact, and Deal Closed",
  extension: "sf",
  id: "sales-funnel",
  name: "SalesFunnel",
  specifications: [
    {
      changeLog: [],
      modules: [
        {
          description: "Manage contacts in the sales funnel",
          id: "contacts",
          name: "Contacts",
          operations: [
            {
              description: "Add a contact to a specific stage",
              errors: [
                {
                  code: "INVALID_STAGE",
                  description: "The specified stage is not valid",
                  id: "invalid-stage-error",
                  name: "InvalidStageError",
                  template: "",
                },
                {
                  code: "CONTACT_ALREADY_EXISTS",
                  description: "Contact already exists in the funnel",
                  id: "contact-already-exists-error",
                  name: "ContactAlreadyExistsError",
                  template: "",
                },
              ],
              examples: [],
              id: "add-contact",
              name: "ADD_CONTACT",
              reducer:
                "if (!['discovered', 'inContact', 'dealClosed'].includes(action.input.stage)) {\n    throw new InvalidStageError('Stage must be discovered, inContact, or dealClosed');\n}\n\nif (state.discovered.includes(action.input.contactId) || \n    state.inContact.includes(action.input.contactId) || \n    state.dealClosed.includes(action.input.contactId)) {\n    throw new ContactAlreadyExistsError('Contact already exists in funnel');\n}\n\nstate[action.input.stage].push(action.input.contactId);",
              schema:
                "input AddContactInput {\n    contactId: String!\n    stage: String!\n}",
              scope: "global",
              template: "Add a contact to a specific stage",
            },
            {
              description: "Move a contact between stages",
              errors: [
                {
                  code: "INVALID_STAGE",
                  description: "The specified stage is not valid",
                  id: "move-invalid-stage-error",
                  name: "InvalidStageError",
                  template: "",
                },
                {
                  code: "CONTACT_NOT_FOUND",
                  description: "Contact not found in the specified stage",
                  id: "move-contact-not-found-error",
                  name: "ContactNotFoundError",
                  template: "",
                },
              ],
              examples: [],
              id: "move-contact",
              name: "MOVE_CONTACT",
              reducer:
                "if (!['discovered', 'inContact', 'dealClosed'].includes(action.input.fromStage) || \n    !['discovered', 'inContact', 'dealClosed'].includes(action.input.toStage)) {\n    throw new InvalidStageError('Stage must be discovered, inContact, or dealClosed');\n}\n\nconst fromIndex = state[action.input.fromStage].indexOf(action.input.contactId);\nif (fromIndex === -1) {\n    throw new ContactNotFoundError('Contact not found in specified stage');\n}\n\nstate[action.input.fromStage].splice(fromIndex, 1);\nstate[action.input.toStage].push(action.input.contactId);",
              schema:
                "input MoveContactInput {\n    contactId: String!\n    fromStage: String!\n    toStage: String!\n}",
              scope: "global",
              template: "Move a contact between stages",
            },
            {
              description: "Remove a contact from the funnel",
              errors: [
                {
                  code: "CONTACT_NOT_FOUND",
                  description: "Contact not found in any stage",
                  id: "remove-contact-not-found-error",
                  name: "ContactNotFoundError",
                  template: "",
                },
              ],
              examples: [],
              id: "remove-contact",
              name: "REMOVE_CONTACT",
              reducer:
                "let removed = false;\n\nfor (const stage of ['discovered', 'inContact', 'dealClosed']) {\n    const index = state[stage].indexOf(action.input.contactId);\n    if (index !== -1) {\n        state[stage].splice(index, 1);\n        removed = true;\n        break;\n    }\n}\n\nif (!removed) {\n    throw new ContactNotFoundError('Contact not found in any stage');\n}",
              schema: "input RemoveContactInput {\n    contactId: String!\n}",
              scope: "global",
              template: "Remove a contact from the funnel",
            },
          ],
        },
      ],
      state: {
        global: {
          examples: [],
          initialValue:
            '{\n    "discovered": [],\n    "inContact": [],\n    "dealClosed": []\n}',
          schema:
            "type SalesFunnelState {\n    discovered: [String!]!\n    inContact: [String!]!\n    dealClosed: [String!]!\n}",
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
