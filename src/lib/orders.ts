export interface OrderAddress {
  fullName: string;
  mobile: string;
  province: string;
  city: string;
  postalCode: string;
  line: string;
}

export interface OrderRecord {
  code: string;
  createdAt: string;
  items: { name: string; quantity: number; price: number }[];
  totals: { subtotal: number; discount: number; shipping: number; total: number };
  shippingMethod: string;
  address: OrderAddress;
  status: "awaiting_supply_confirmation";
}

const ORDERS_KEY = "ym-orders-v1";

export function saveOrder(order: OrderRecord): void {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const orders: OrderRecord[] = raw ? JSON.parse(raw) : [];
    orders.push(order);
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order]));
  }
}

export function getOrder(code: string): OrderRecord | undefined {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const orders: OrderRecord[] = raw ? JSON.parse(raw) : [];
    return orders.find((order) => order.code === code);
  } catch {
    return undefined;
  }
}

export function listOrders(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const orders: OrderRecord[] = raw ? JSON.parse(raw) : [];
    return orders.slice().reverse();
  } catch {
    return [];
  }
}

export function generateOrderCode(): string {
  const random = Math.random().toString(36).slice(2, 5).toUpperCase();
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  return `YM-${time}${random}`;
}
