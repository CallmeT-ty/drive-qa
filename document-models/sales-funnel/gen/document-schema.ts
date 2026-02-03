import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { salesFunnelDocumentType } from "./document-type.js";
import { SalesFunnelStateSchema } from "./schema/zod.js";
import type { SalesFunnelDocument, SalesFunnelPHState } from "./types.js";

/** Schema for validating the header object of a SalesFunnel document */
export const SalesFunnelDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(salesFunnelDocumentType),
});

/** Schema for validating the state object of a SalesFunnel document */
export const SalesFunnelPHStateSchema = BaseDocumentStateSchema.extend({
  global: SalesFunnelStateSchema(),
});

export const SalesFunnelDocumentSchema = z.object({
  header: SalesFunnelDocumentHeaderSchema,
  state: SalesFunnelPHStateSchema,
  initialState: SalesFunnelPHStateSchema,
});

/** Simple helper function to check if a state object is a SalesFunnel document state object */
export function isSalesFunnelState(
  state: unknown,
): state is SalesFunnelPHState {
  return SalesFunnelPHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a SalesFunnel document state object */
export function assertIsSalesFunnelState(
  state: unknown,
): asserts state is SalesFunnelPHState {
  SalesFunnelPHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a SalesFunnel document */
export function isSalesFunnelDocument(
  document: unknown,
): document is SalesFunnelDocument {
  return SalesFunnelDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a SalesFunnel document */
export function assertIsSalesFunnelDocument(
  document: unknown,
): asserts document is SalesFunnelDocument {
  SalesFunnelDocumentSchema.parse(document);
}
