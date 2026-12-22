export async function submitOrder(
  send: () => Promise<Response>,
  onConfirmed: (orderNumber: string) => void,
  onError: (message: string) => void,
  expectedTotal: number,
) {
  let number: unknown;
  try {
    const response = await send();
    if (response.ok) {
      const order = (await response.json())?.order;
      if (order?.status === "DEMO" && order.totalAmount === expectedTotal) {
        number = order.orderNumber;
      }
    }
  } catch {
    // An interrupted request or unreadable body leaves the order unconfirmed.
  }
  if (typeof number !== "string" || !/^DEMO-[a-z0-9-]+$/.test(number.trim())) {
    onError("We could not confirm the demo. Your cart has been kept.");
    return;
  }
  onConfirmed(number.trim());
}
