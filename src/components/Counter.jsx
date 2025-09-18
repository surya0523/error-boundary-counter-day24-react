import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Count reached 5! Crashing intentionally.");
  }

  return (
    <div className="counter-container">
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default Counter;
