import React, { useState } from "react";

// Props demonstration - component accepts initial count and step size
function ButtonCounter({ initialCount = 0, step = 1, title = "Button Counter" }) {
  // useState Hook - for maintaining component state
  const [count, setCount] = useState(initialCount);
  
  // Event handler function
  const handleIncrement = () => {
    // Updating state based on previous state (best practice)
    setCount(prevCount => prevCount + step);
  };
  
  // Conditional rendering example
  const countMessage = count > 10 ? "You've clicked a lot!" : "Keep clicking!";

  return (
    <div className="counter-container">
      <h1>{title}</h1>
      <p>You clicked {count} times</p>
      <p>{countMessage}</p>
      <button onClick={handleIncrement}>
        Click Me (Step: {step})
      </button>
    </div>
  );
}

export default ButtonCounter;
