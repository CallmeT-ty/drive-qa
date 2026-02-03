import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model/core";
import type { SalesFunnelGlobalState, SalesFunnelLocalState } from "./types.js";
import type { SalesFunnelPHState } from "./types.js";
import { reducer } from "./reducer.js";
import { salesFunnelDocumentType } from "./document-type.js";
import {
  isSalesFunnelDocument,
  assertIsSalesFunnelDocument,
  isSalesFunnelState,
  assertIsSalesFunnelState,
} from "./document-schema.js";

export const initialGlobalState: SalesFunnelGlobalState = {
  discovered: [],
  inContact: [],
  dealClosed: [],
};
export const initialLocalState: SalesFunnelLocalState = {};

export const utils: DocumentModelUtils<SalesFunnelPHState> = {
  fileExtension: "sf",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = salesFunnelDocumentType;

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
    return isSalesFunnelState(state);
  },
  assertIsStateOfType(state) {
    return assertIsSalesFunnelState(state);
  },
  isDocumentOfType(document) {
    return isSalesFunnelDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsSalesFunnelDocument(document);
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
