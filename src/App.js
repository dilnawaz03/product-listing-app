// src/App.js
import React from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    image: "http://www.bhphotovideo.com/images/images2500x2500/beats_by_dr_dre_900_00109_01_studio_wireless_headphones_red_1016369.jpg",
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/81XN15CDupL.jpg",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/716Jq5LJKsL._AC_SL1500_.jpg",
  },
  {
    id: 4,
    name: "Power Bank",
    price: 999,
    image: "https://wonderfulengineering.com/wp-content/uploads/2020/11/10-best-power-banks-2.jpg",
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: 2499,
    image: "http://www.bhphotovideo.com/images/images2500x2500/beats_by_dr_dre_900_00109_01_studio_wireless_headphones_red_1016369.jpg",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/81XN15CDupL.jpg",
  },
  {
    id: 7,
    name: "Smart Watch",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/716Jq5LJKsL._AC_SL1500_.jpg",
  },
  {
    id: 8,
    name: "Power Bank",
    price: 999,
    image: "https://wonderfulengineering.com/wp-content/uploads/2020/11/10-best-power-banks-2.jpg",
  },
  {
    id: 9,
    name: "Smart Watch",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/716Jq5LJKsL._AC_SL1500_.jpg",
  },
  {
    id: 10,
    name: "Power Bank",
    price: 999,
    image: "https://wonderfulengineering.com/wp-content/uploads/2020/11/10-best-power-banks-2.jpg",
  },
];

function App() {
  return (
    <div className="container">
      <h1>🛒 Product List</h1>
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
