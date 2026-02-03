export type ErrorCode =
  | "InvalidStageError"
  | "ContactAlreadyExistsError"
  | "ContactNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvalidStageError extends Error implements ReducerError {
  errorCode = "InvalidStageError" as ErrorCode;
  constructor(message = "InvalidStageError") {
    super(message);
  }
}

export class ContactAlreadyExistsError extends Error implements ReducerError {
  errorCode = "ContactAlreadyExistsError" as ErrorCode;
  constructor(message = "ContactAlreadyExistsError") {
    super(message);
  }
}

export class ContactNotFoundError extends Error implements ReducerError {
  errorCode = "ContactNotFoundError" as ErrorCode;
  constructor(message = "ContactNotFoundError") {
    super(message);
  }
}

export const errors = {
  AddContact: { InvalidStageError, ContactAlreadyExistsError },
  MoveContact: { InvalidStageError, ContactNotFoundError },
  RemoveContact: { ContactNotFoundError },
};
