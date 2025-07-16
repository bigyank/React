import React, { useState, useCallback, memo } from "react";

// Child component using memo for performance optimization
const Message = memo(({ text, importance }) => {
  console.log("Message rendering");
  
  // Style based on props
  const style = {
    color: importance === 'high' ? 'red' : 'black',
    fontWeight: importance === 'high' ? 'bold' : 'normal'
  };
  
  return <p style={style}>{text}</p>;
});

// Main component with props
function HelloReact({ 
  name = "React",
  buttonText = "Click Me", 
  backgroundColor = "#f0f0f0"
}) {
  // Multiple state variables
  const [clicked, setClicked] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  
  // useCallback to prevent function recreation on every render
  // This is important when passing callbacks to optimized child components
  const handleClick = useCallback(() => {
    setClicked(true);
    setClickCount(prevCount => prevCount + 1);
  }, []); // Empty dependency array means this function is created once
  
  // Derived state (calculated from existing state)
  const messageImportance = clickCount > 5 ? 'high' : 'normal';
  
  return (
    <div style={{ backgroundColor, padding: '20px', borderRadius: '8px' }}>
      <h1>Hello {name}!</h1>
      <p>This is a simple React app demonstrating:</p>
      <ul>
        <li>Props</li>
        <li>useState Hook</li>
        <li>useCallback Hook</li>
        <li>React.memo</li>
        <li>Conditional Rendering</li>
      </ul>
      
      <button onClick={handleClick}>
        {buttonText}
      </button>
      
      {/* Conditional rendering */}
      {clicked ? (
        <Message 
          text={`Button was clicked ${clickCount} times!`} 
          importance={messageImportance} 
        />
      ) : (
        <Message 
          text="Button was not clicked!" 
          importance="normal" 
        />
      )}
    </div>
  );
}

export default HelloReact;
