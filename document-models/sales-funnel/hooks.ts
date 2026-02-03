import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentById,
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type {
  SalesFunnelAction,
  SalesFunnelDocument,
} from "last-qa/document-models/sales-funnel";
import {
  assertIsSalesFunnelDocument,
  isSalesFunnelDocument,
} from "./gen/document-schema.js";

/** Hook to get a SalesFunnel document by its id */
export function useSalesFunnelDocumentById(
  documentId: string | null | undefined,
):
  | [SalesFunnelDocument, DocumentDispatch<SalesFunnelAction>]
  | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isSalesFunnelDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected SalesFunnel document */
export function useSelectedSalesFunnelDocument(): [
  SalesFunnelDocument,
  DocumentDispatch<SalesFunnelAction>,
] {
  const [document, dispatch] = useSelectedDocument();

  assertIsSalesFunnelDocument(document);
  return [document, dispatch] as const;
}

/** Hook to get all SalesFunnel documents in the selected drive */
export function useSalesFunnelDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isSalesFunnelDocument);
}

/** Hook to get all SalesFunnel documents in the selected folder */
export function useSalesFunnelDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isSalesFunnelDocument);
}
