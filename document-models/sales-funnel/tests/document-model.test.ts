/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */
/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */

import { describe, it, expect } from "vitest";
import {
  utils,
  initialGlobalState,
  initialLocalState,
  salesFunnelDocumentType,
  isSalesFunnelDocument,
  assertIsSalesFunnelDocument,
  isSalesFunnelState,
  assertIsSalesFunnelState,
} from "last-qa/document-models/sales-funnel";
import { ZodError } from "zod";

describe("SalesFunnel Document Model", () => {
  it("should create a new SalesFunnel document", () => {
    const document = utils.createDocument();

    expect(document).toBeDefined();
    expect(document.header.documentType).toBe(salesFunnelDocumentType);
  });

  it("should create a new SalesFunnel document with a valid initial state", () => {
    const document = utils.createDocument();
    expect(document.state.global).toStrictEqual(initialGlobalState);
    expect(document.state.local).toStrictEqual(initialLocalState);
    expect(isSalesFunnelDocument(document)).toBe(true);
    expect(isSalesFunnelState(document.state)).toBe(true);
  });
  it("should reject a document that is not a SalesFunnel document", () => {
    const wrongDocumentType = utils.createDocument();
    wrongDocumentType.header.documentType = "the-wrong-thing-1234";
    try {
      expect(assertIsSalesFunnelDocument(wrongDocumentType)).toThrow();
      expect(isSalesFunnelDocument(wrongDocumentType)).toBe(false);
    } catch (error) {
      expect(error).toBeInstanceOf(ZodError);
    }
  });
  const wrongState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongState.state.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isSalesFunnelState(wrongState.state)).toBe(false);
    expect(assertIsSalesFunnelState(wrongState.state)).toThrow();
    expect(isSalesFunnelDocument(wrongState)).toBe(false);
    expect(assertIsSalesFunnelDocument(wrongState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const wrongInitialState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongInitialState.initialState.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isSalesFunnelState(wrongInitialState.state)).toBe(false);
    expect(assertIsSalesFunnelState(wrongInitialState.state)).toThrow();
    expect(isSalesFunnelDocument(wrongInitialState)).toBe(false);
    expect(assertIsSalesFunnelDocument(wrongInitialState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingIdInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingIdInHeader.header.id;
  try {
    expect(isSalesFunnelDocument(missingIdInHeader)).toBe(false);
    expect(assertIsSalesFunnelDocument(missingIdInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingNameInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingNameInHeader.header.name;
  try {
    expect(isSalesFunnelDocument(missingNameInHeader)).toBe(false);
    expect(assertIsSalesFunnelDocument(missingNameInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingCreatedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingCreatedAtUtcIsoInHeader.header.createdAtUtcIso;
  try {
    expect(isSalesFunnelDocument(missingCreatedAtUtcIsoInHeader)).toBe(false);
    expect(
      assertIsSalesFunnelDocument(missingCreatedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingLastModifiedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingLastModifiedAtUtcIsoInHeader.header.lastModifiedAtUtcIso;
  try {
    expect(isSalesFunnelDocument(missingLastModifiedAtUtcIsoInHeader)).toBe(
      false,
    );
    expect(
      assertIsSalesFunnelDocument(missingLastModifiedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }
});
