import { useState } from "react";

// Part 1: each Counter owns its own state.
const Counter = () => {
  // TODO: create a `count` state with useState, starting at 0
  const [count, setCount] = useState(0);

  // TODO: return the count plus "-" and "+" buttons that update it
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button className="btn" onClick={handleDecrement}>
        -
      </button>
      <button className="btn btn-primary" onClick={handleIncrement}>
        +
      </button>
    </div>
  );
};

export default Counter;
