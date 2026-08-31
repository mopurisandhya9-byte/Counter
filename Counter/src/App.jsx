import { useState } from "react";
import "./App.css";

function App() {
  const [quantity, setQuantity] = useState(0);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const reset = () => {
    setQuantity(0);
  };

  return (
    <div className="container">
      <h1>🛒 Shopping Cart</h1>

      <h2>🎒 Backpack</h2>

      <div className="counter">
        <button onClick={decrease}>−</button>

        <span>{quantity}</span>

        <button onClick={increase}>+</button>
      </div>

      <h3>Quantity: {quantity}</h3>

      <button className="reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default App;