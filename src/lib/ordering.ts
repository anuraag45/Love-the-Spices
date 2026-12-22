// Read on the server at request time, including when running a prebuilt app.
export function orderingEnabled() {
  return process.env.ORDERING_ENABLED === "true";
}
