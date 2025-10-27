import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
let pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "/pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "/pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "/pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "/pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

const App = () => (
  <div className="container">
    <Header />

    <Menu />
    <Footer />
  </div>
);

const Header = () => (
  <header className="header">
    <h1>Fast react pizza co</h1>
  </header>
);

const Menu = () => {
  // pizzaData = [];
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      {pizzaData.length > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from out stove oven, all organic, all delicious
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name}></Pizza>
            ))}
          </ul>
        </>
      ) : (
        <h2>Well... this is awkward</h2>
      )}
    </main>
  );
};

const Pizza = ({ pizzaObj }) => {
  console.log(pizzaObj);

  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
      <img src={pizzaObj.photoName} alt={pizzaObj.name} />
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price}</span>
      </div>
    </li>
  );
};

const Footer = () => {
  const hour = new Date().getHours();
  const openingHours = 9;
  const closingHours = 21;
  let isOpened = hour >= openingHours && hour <= closingHours;
  return (
    <footer className="footer">
      {isOpened ? (
        <Order closingHours={closingHours} openingHours={openingHours} />
      ) : (
        <p>
          We'd be happy to see you during working hours. Come back at
          {openingHours}:00
        </p>
      )}
    </footer>
  );
};

const Order = ({ openingHours, closingHours }) => (
  <div className="order">
    <p>
      {new Date().toLocaleTimeString()} We're open from {openingHours}
      :00 till {closingHours}:00
    </p>{" "}
    <button className="btn">Order Now!</button>
  </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
