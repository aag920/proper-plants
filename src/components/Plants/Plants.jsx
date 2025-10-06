import React from "react";
import "./Plants.css";
import Plant from "./Plant";

function Plants({ plants, addToCart, removeFromCart }) {
  return (
    <section className="plants">
      <h2>Plants</h2>
      <ul>
        {plants.map((plant) => (
          <Plant
            key={plant.id}
            plant={plant}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}
      </ul>
    </section>
  );
}

export default Plants;
