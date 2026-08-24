import React, { useState } from "react";
import "./counter.css";

function CounterFunction() {
  const [count, setCount] = useState(0);

  const updateCounter = (type) => {
    if (type === "add") {
      setCount((prevCount) => prevCount + 1);
    } else {
      setCount((prevCount) => prevCount - 1);
    }
  };

  return (
    <div className="counterLayout">
      <h2>Counter Function Component</h2>

      <p>
        Counter Value: {count}
      </p>

      <div className="buttonLayout">
        <button
          className="green"
          onClick={() => updateCounter("add")}
        >
          Add
        </button>

        <button
          className="red"
          onClick={() => updateCounter("minus")}
        >
          Minus
        </button>
      </div>
    </div>
  );
}

export default CounterFunction;