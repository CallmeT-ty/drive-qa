import type { PHDocument, PHBaseState } from "document-model";
import type { SalesFunnelAction } from "./actions.js";
import type { SalesFunnelState as SalesFunnelGlobalState } from "./schema/types.js";

type SalesFunnelLocalState = Record<PropertyKey, never>;

type SalesFunnelPHState = PHBaseState & {
  global: SalesFunnelGlobalState;
  local: SalesFunnelLocalState;
};
type SalesFunnelDocument = PHDocument<SalesFunnelPHState>;

export * from "./schema/types.js";

export type {
  SalesFunnelGlobalState,
  SalesFunnelLocalState,
  SalesFunnelPHState,
  SalesFunnelAction,
  SalesFunnelDocument,
};
