import React, { useEffect, useState } from "react";

function OrderSummary({ orderId, onBack }) {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (orderId) {
      fetch(`http://127.0.0.1:8000/api/orders/${orderId}/`)
        .then((res) => res.json())
        .then((data) => setOrder(data));
    }
  }, [orderId]);

  if (!order) return <p>Loading order summary...</p>;

  return (
    <div className="order-card">
      <h2>Order Items</h2>

      <table className="order-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Rate</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.rate}</td>
              <td>{item.quantity}</td>
              <td>${item.total.toFixed(2)}</td>
            </tr>
          ))}
          <tr className="grand-total-row">
            <td>Grand Total</td>
            <td></td>
            <td></td>
            <td>${order.grand_total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      <button className="btn-save" onClick={onBack}>
        New Order
      </button>
    </div>
  );
}

export default OrderSummary;
