import React, { useState } from "react";

function ProductList() {
  // Product data
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "School Bag", price: 500, category: "Bags" },
    { name: "Laptop", price: 45000, category: "Electronics" },
    { name: "Charger", price: 1200, category: "Electronics" },
    { name: "Hand Bag", price: 800, category: "Bags" },
  ];

  // State for selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Categories
  const categories = ["All", "Stationery", "Bags", "Electronics"];

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Filter by Category</h2>

      {/* Dropdown */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ padding: "8px", fontSize: "16px", marginBottom: "20px" }}
      >
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Product cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "200px",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.2)",
            }}
          >
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
