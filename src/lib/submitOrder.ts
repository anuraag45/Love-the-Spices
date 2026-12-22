export async function submitOrder(
  send: () => Promise<Response>,
  onConfirmed: (orderNumber: string) => void,
  onError: (message: string) => void,
) {
  let number: unknown;
  try {
    const response = await send();
    if (response.ok) number = (await response.json())?.order?.orderNumber;
  } catch {
    // An interrupted request or unreadable body leaves the order unconfirmed.
  }
  if (typeof number !== "string" || !number.trim()) {
    onError("We could not confirm your order. Your cart has been kept.");
    return;
  }
  onConfirmed(number.trim());
}
