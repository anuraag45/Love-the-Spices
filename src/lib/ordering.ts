// Only the server reads CHECKOUT_MODE. Any other value fails closed.
export function checkoutMode(value: string | undefined): "off" | "demo" {
  return value === "demo" ? "demo" : "off";
}
