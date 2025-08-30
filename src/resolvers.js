import { store, calcOrderAmounts, createOrder } from "./datasource.js";

export const resolvers = {
  Query: {
    businessPartners: (_, { limit, country, search }) => {
      let list = store.partners.slice();
      if (country) list = list.filter(p => p.country === country);
      if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      return list.slice(0, limit);
    },
    businessPartner: (_, { id }) => store.partners.find(p => p.id === id),
    products: (_, { limit, search }) => {
      let list = store.products.slice();
      if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      return list.slice(0, limit);
    },
    product: (_, { id }) => store.products.find(p => p.id === id),
    salesOrders: (_, { limit, status }) => {
      let list = store.orders.slice();
      if (status) list = list.filter(o => o.status === status);
      return list.slice(0, limit);
    },
    salesOrder: (_, { id }) => store.orders.find(o => o.id === id)
  },
  Mutation: {
    createSalesOrder: (_, { input }) => createOrder(input),
    updateSalesOrderStatus: (_, { id, status }) => {
      const o = store.orders.find(x => x.id === id);
      if (!o) throw new Error("Order not found");
      o.status = status;
      return o;
    }
  },
  BusinessPartner: {
    orders: (bp, { limit }) => store.orders.filter(o => o.customerId === bp.id).slice(0, limit)
  },
  SalesOrder: {
    customer: (o) => store.partners.find(p => p.id === o.customerId),
    items: (o) => calcOrderAmounts(o).items,
    netAmount: (o) => calcOrderAmounts(o).netAmount,
    currency: (o) => o.currency
  },
  SalesOrderItem: {
    product: (it) => it.product
  }
};
