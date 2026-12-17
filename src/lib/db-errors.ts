const CLIENT_ERRORS: Record<string, string> = {
  "23503": "No customer was found",
  "23514": "Invalid value", //status or total
  "23502": "Empty value", //in name or total
  "22P02": "Incorrect value format",
  "22003": "Number out of range",
};

export function getDbError(errorCode: string) {
  if (CLIENT_ERRORS[errorCode]) {
    return { message: CLIENT_ERRORS[errorCode], statusCode: 400 };
  }
  return { message: "Problem in database or network", statusCode: 500 };
}
