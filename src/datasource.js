import { nanoid } from "nanoid";

export const store = {
  partners: [
    { id: "BP1", name: "ACME GmbH", country: "DE", email: "contact@acme.de" },
    { id: "BP2", name: "Initech LLC", country: "US", email: "hello@initech.us" }
  ],
  products: [
    { id: "P1", name: "Widget", price: 25.0, currency: "EUR" },
    { id: "P2", name: "Gadget", price: 15.5, currency: "EUR" },
    { id: "P3", name: "Doohickey", price: 99.0, currency: "USD" }
  ],
  orders: [
    { id: "SO1", number: "50000001", status: "NEW", customerId: "BP1", items: [ { productId: "P1", quantity: 2 } ], currency: "EUR" }
  ]
};

export function calcOrderAmounts(order) {
  const items = order.items.map(it => {
    const p = store.products.find(pp => pp.id === it.productId);
    const price = p.price;
    const amount = price * it.quantity;
    return { product: p, quantity: it.quantity, price, amount };
  });
  const netAmount = items.reduce((s, i) => s + i.amount, 0);
  return { items, netAmount, currency: order.currency };
}

export function createOrder({ customerId, items }) {
  const id = nanoid();
  const number = String(50000000 + Math.floor(Math.random()*100000));
  const currency = "EUR";
  const order = { id, number, status: "NEW", customerId, items: items.map(i => ({ productId: i.productId, quantity: i.quantity })), currency };
  store.orders.push(order);
  return order;
}
