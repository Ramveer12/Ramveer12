import axios from 'axios';

const baseURL = process.env.CASHFREE_ENV === 'production'
  ? 'https://api.cashfree.com/pg'
  : 'https://sandbox.cashfree.com/pg';

export const createCashfreeOrder = async ({ orderId, amount, customer }) => {
  const { data } = await axios.post(
    `${baseURL}/orders`,
    {
      order_id: orderId,
      order_amount: amount,
      order_currency: 'INR',
      customer_details: {
        customer_id: customer.id,
        customer_email: customer.email || 'na@example.com',
        customer_phone: customer.phone || '9999999999'
      }
    },
    {
      headers: {
        'x-client-id': process.env.CASHFREE_APP_ID,
        'x-client-secret': process.env.CASHFREE_SECRET_KEY,
        'x-api-version': '2023-08-01',
        'Content-Type': 'application/json'
      }
    }
  );
  return data;
};

export const fetchPaymentStatus = async (orderId) => {
  const { data } = await axios.get(`${baseURL}/orders/${orderId}/payments`, {
    headers: {
      'x-client-id': process.env.CASHFREE_APP_ID,
      'x-client-secret': process.env.CASHFREE_SECRET_KEY,
      'x-api-version': '2023-08-01'
    }
  });
  return data;
};
