import OrderSummary from "./OrderSummary";

import React, { useEffect, useState } from "react";
import {
  getCategories,
  getProductsByCategory,
  createOrder,
} from "../api/api";

function OrderTaking() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [grandTotal, setGrandTotal] = useState(0);
  const [orderId, setOrderId] = useState(null);


  /* Load categories */
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => console.error(err));
  }, []);

  /* Load products when category changes */
  useEffect(() => {
    if (selectedCategory) {
      getProductsByCategory(selectedCategory)
        .then(setProducts)
        .catch((err) => console.error(err));
      setQuantities({});
    }
  }, [selectedCategory]);

  /* Calculate grand total */
  useEffect(() => {
    let total = 0;
    products.forEach((p) => {
      const qty = quantities[p.id] || 0;
      total += qty * parseFloat(p.price);
    });
    setGrandTotal(total.toFixed(2));
  }, [quantities, products]);

  const handleQtyChange = (productId, value) => {
    setQuantities({
      ...quantities,
      [productId]: Number(value),
    });
  };

  const handleSave = async () => {
    const items = products
      .filter((p) => quantities[p.id] > 0)
      .map((p) => ({
        product_id: p.id,
        quantity: quantities[p.id],
      }));

    if (items.length === 0) {
      alert("Please add at least one product");
      return;
    }

    try {
      const response = await createOrder(items);
      //alert(`Order created successfully. Grand Total: $${response.grand_total}`);
      setOrderId(response.order_id);
      setSelectedCategory("");
      setProducts([]);
      setQuantities({});
      setGrandTotal(0);
    } catch (error) {
      alert("Failed to create order");
    }
  };

  if (orderId) {
  return (
    <OrderSummary
      orderId={orderId}
      onBack={() => setOrderId(null)}
    />
  );
}
  return (
    <div className="order-card">
      <h2>Order Taking</h2>

      <label className="label">Product Category</label>
      <select
        className="dropdown"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">Select</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {products.length > 0 && (
        <table className="order-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Rate</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const qty = quantities[p.id] || 0;
              return (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={qty}
                      onChange={(e) =>
                        handleQtyChange(p.id, e.target.value)
                      }
                    />
                  </td>
                  <td>${(qty * p.price).toFixed(2)}</td>
                </tr>
              );
            })}
            <tr className="grand-total-row">
              <td>Grand Total</td>
              <td></td>
              <td></td>
              <td>${grandTotal}</td>
            </tr>
          </tbody>
        </table>
      )}

      <div className="btn-group">
        <button className="btn-save" onClick={handleSave}>
          Save
        </button>
        <button
          className="btn-cancel"
          onClick={() => window.location.reload()}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default OrderTaking;








