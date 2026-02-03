import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model/core";
import type { ContactGlobalState, ContactLocalState } from "./types.js";
import type { ContactPHState } from "./types.js";
import { reducer } from "./reducer.js";
import { contactDocumentType } from "./document-type.js";
import {
  isContactDocument,
  assertIsContactDocument,
  isContactState,
  assertIsContactState,
} from "./document-schema.js";

export const initialGlobalState: ContactGlobalState = {
  name: null,
  email: null,
  phone: null,
  company: null,
  notes: null,
};
export const initialLocalState: ContactLocalState = {};

export const utils: DocumentModelUtils<ContactPHState> = {
  fileExtension: "contact",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = contactDocumentType;

    // for backwards compatibility, but this is NOT a valid signed document id
    document.header.id = generateId();

    return document;
  },
  saveToFileHandle(document, input) {
    return baseSaveToFileHandle(document, input);
  },
  loadFromInput(input) {
    return baseLoadFromInput(input, reducer);
  },
  isStateOfType(state) {
    return isContactState(state);
  },
  assertIsStateOfType(state) {
    return assertIsContactState(state);
  },
  isDocumentOfType(document) {
    return isContactDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsContactDocument(document);
  },
};

export const createDocument = utils.createDocument;
export const createState = utils.createState;
export const saveToFileHandle = utils.saveToFileHandle;
export const loadFromInput = utils.loadFromInput;
export const isStateOfType = utils.isStateOfType;
export const assertIsStateOfType = utils.assertIsStateOfType;
export const isDocumentOfType = utils.isDocumentOfType;
export const assertIsDocumentOfType = utils.assertIsDocumentOfType;
