import React, { useState } from "react";

// Simple child component without memo
const Message = ({ text, importance }) => {
  // Style based on props
  const style = {
    color: importance === 'high' ? 'red' : 'black',
    fontWeight: importance === 'high' ? 'bold' : 'normal'
  };
  
  return <p style={style}>{text}</p>;
};

// Main component with props
function HelloReact({ 
  name = "React",
  buttonText = "Click Me", 
  backgroundColor = "#f0f0f0"
}) {
  // Multiple state variables
  const [clicked, setClicked] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  
  // Simple event handler without useCallback
  const handleClick = () => {
    setClicked(true);
    setClickCount(prevCount => prevCount + 1);
  };
  
  // Derived state (calculated from existing state)
  const messageImportance = clickCount > 5 ? 'high' : 'normal';
  
  return (
    <div style={{ backgroundColor, padding: '20px', borderRadius: '8px' }}>
      <h1>Hello {name}!</h1>
      <p>This is a simple React app demonstrating:</p>
      <ul>
        <li>Props</li>
        <li>useState Hook</li>
        <li>Event Handlers</li>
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
