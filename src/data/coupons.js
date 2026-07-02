export const coupons = [
  {
    id: 'c001',
    code: 'LUXE10',
    type: 'percent',
    value: 10,
    minOrder: 999,
    active: true,
    description: '10% off orders above ₹999',
  },
  {
    id: 'c002',
    code: 'FREESHIP',
    type: 'fixed',
    value: 99,
    minOrder: 499,
    active: true,
    description: 'Save ₹99 on shipping for orders above ₹499',
  },
];
