/**
 * Factory methods for creating SalesFunnelDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model/core";
import type {
  SalesFunnelDocument,
  SalesFunnelLocalState,
  SalesFunnelGlobalState,
  SalesFunnelPHState,
} from "./types.js";
import { createDocument } from "./utils.js";

export function defaultGlobalState(): SalesFunnelGlobalState {
  return {
    discovered: [],
    inContact: [],
    dealClosed: [],
  };
}

export function defaultLocalState(): SalesFunnelLocalState {
  return {};
}

export function defaultPHState(): SalesFunnelPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<SalesFunnelGlobalState>,
): SalesFunnelGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as SalesFunnelGlobalState;
}

export function createLocalState(
  state?: Partial<SalesFunnelLocalState>,
): SalesFunnelLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as SalesFunnelLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<SalesFunnelGlobalState>,
  localState?: Partial<SalesFunnelLocalState>,
): SalesFunnelPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a SalesFunnelDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createSalesFunnelDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<SalesFunnelGlobalState>;
    local?: Partial<SalesFunnelLocalState>;
  }>,
): SalesFunnelDocument {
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
