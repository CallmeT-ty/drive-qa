import { generateMock } from "@powerhousedao/codegen";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isContactDocument,
  updateContact,
  UpdateContactInputSchema,
} from "last-qa/document-models/contact";

describe("ContactInfoOperations", () => {
  it("should handle updateContact operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UpdateContactInputSchema());

    const updatedDocument = reducer(document, updateContact(input));

    expect(isContactDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "UPDATE_CONTACT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
