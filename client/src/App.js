
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [orderStatus, setOrderStatus] = useState("Pending");

  
  const fetchOrders = () => {
    fetch("http://localhost:5000/orders")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
        else {
          setOrders([]);
          console.error("Backend did not return an array:", data);
        }
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const addOrder = (e) => {
    e.preventDefault();

    if (!customerName || !product || !quantity || !orderDate) {
      alert("Please fill all fields!");
      return;
    }

    fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: customerName,
        product_ordered: product,
        quantity: quantity,
        order_date: orderDate,
        order_status: orderStatus,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchOrders();
        setCustomerName("");
        setProduct("");
        setQuantity("");
        setOrderDate("");
        setOrderStatus("Pending");
      })
      .catch((err) => console.error(err));
  };

  const deleteOrder = (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    fetch(`http://localhost:5000/orders/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchOrders();
      })
      .catch((err) => console.error(err));
  };

  const updateStatus = (id) => {
    fetch(`http://localhost:5000/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_status: "Completed" }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchOrders();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h1>Sweet Crust Bakery Orders</h1>

      {/* Form */}
      <form className="order-form" onSubmit={addOrder}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Product Ordered"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input
          type="date"
          value={orderDate}
          onChange={(e) => setOrderDate(e.target.value)}
        />
        <select
          value={orderStatus}
          onChange={(e) => setOrderStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        <button type="submit">Add Order</button>
      </form>

      {/* Orders Table */}
      <h2>Orders List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Order Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="7">No orders found</td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer_name}</td>
                <td>{order.product_ordered}</td>
                <td>{order.quantity}</td>
                <td>{order.order_date}</td>
                <td>{order.order_status}</td>
                <td>
                  {order.order_status === "Pending" && (
                    <button onClick={() => updateStatus(order.id)}>
                      Complete
                    </button>
                  )}
                  <button onClick={() => deleteOrder(order.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
