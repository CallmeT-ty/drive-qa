import { generateMock } from "@powerhousedao/codegen";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isSalesFunnelDocument,
  addContact,
  moveContact,
  removeContact,
  AddContactInputSchema,
  MoveContactInputSchema,
  RemoveContactInputSchema,
} from "last-qa/document-models/sales-funnel";

describe("ContactsOperations", () => {
  it("should handle addContact operation", () => {
    const document = utils.createDocument();
    const input = generateMock(AddContactInputSchema());

    const updatedDocument = reducer(document, addContact(input));

    expect(isSalesFunnelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "ADD_CONTACT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle moveContact operation", () => {
    const document = utils.createDocument();
    const input = generateMock(MoveContactInputSchema());

    const updatedDocument = reducer(document, moveContact(input));

    expect(isSalesFunnelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "MOVE_CONTACT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle removeContact operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RemoveContactInputSchema());

    const updatedDocument = reducer(document, removeContact(input));

    expect(isSalesFunnelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REMOVE_CONTACT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
