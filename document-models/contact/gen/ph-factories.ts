/**
 * Factory methods for creating ContactDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model/core";
import type {
  ContactDocument,
  ContactLocalState,
  ContactGlobalState,
  ContactPHState,
} from "./types.js";
import { createDocument } from "./utils.js";

export function defaultGlobalState(): ContactGlobalState {
  return {
    name: null,
    email: null,
    phone: null,
    company: null,
    notes: null,
  };
}

export function defaultLocalState(): ContactLocalState {
  return {};
}

export function defaultPHState(): ContactPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<ContactGlobalState>,
): ContactGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as ContactGlobalState;
}

export function createLocalState(
  state?: Partial<ContactLocalState>,
): ContactLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as ContactLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<ContactGlobalState>,
  localState?: Partial<ContactLocalState>,
): ContactPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a ContactDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createContactDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<ContactGlobalState>;
    local?: Partial<ContactLocalState>;
  }>,
): ContactDocument {
  const document = createDocument(
    state
      ? createState(
          createBaseState(state.auth, state.document),
          state.global,
          state.local,
        )
      : undefined,
  );

  return document;
}
