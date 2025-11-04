const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "bakery_db",
});

db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database.");
  }
});

app.post("/orders", (req, res) => {
  const { customer_name, product_ordered, quantity, order_date, order_status } = req.body;

  if (!customer_name || !product_ordered || !quantity || !order_date || !order_status) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO orders (customer_name, product_ordered, quantity, order_date, order_status) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [customer_name, product_ordered, quantity, order_date, order_status], (err, result) => {
    if (err) {
      console.log("❌ Error inserting data:", err);
      return res.status(500).json({ message: "Failed to add order", error: err });
    }
    res.json({ message: "✅ Product added successfully!", id: result.insertId });
  });
});

app.get("/orders", (req, res) => {
  const sql = "SELECT * FROM orders ORDER BY id DESC";
  db.query(sql, (err, data) => {
    if (err) {
      console.log("❌ Error fetching orders:", err);
      return res.status(500).json({ message: "Failed to fetch orders", error: err });
    }
    res.json(data); 
  });
});

app.put("/orders/:id", (req, res) => {
  const { id } = req.params;
  const { order_status } = req.body;

  if (!order_status) return res.status(400).json({ message: "Order status is required" });

  const sql = "UPDATE orders SET order_status = ? WHERE id = ?";
  db.query(sql, [order_status, id], (err, result) => {
    if (err) {
      console.log("❌ Error updating order:", err);
      return res.status(500).json({ message: "Failed to update order", error: err });
    }
    res.json({ message: "✅ Order updated successfully!" });
  });
});

app.delete("/orders/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM orders WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log("❌ Error deleting order:", err);
      return res.status(500).json({ message: "Failed to delete order", error: err });
    }
    res.json({ message: "✅ Order deleted successfully!" });
  });
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
