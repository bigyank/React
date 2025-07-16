import React, { useState, useEffect } from "react";

// Component with props, useState, useEffect, and form handling
function GreetingApp({ defaultName = "", theme = "light" }) {
  // Multiple state variables
  const [name, setName] = useState(defaultName);
  const [greeting, setGreeting] = useState("");
  const [greetCount, setGreetCount] = useState(0);

  // Form state
  const [formData, setFormData] = useState({
    name: defaultName,
    title: "Mr./Ms."
  });

  // useEffect Hook - runs after render
  useEffect(() => {
    // This runs once when component mounts
    document.title = "Greeting App";
    
    // Cleanup function - runs when component unmounts
    return () => {
      document.title = "React App";
    };
  }, []); // Empty dependency array means run once on mount

  // useEffect with dependencies - runs when dependencies change
  useEffect(() => {
    if (greetCount > 0) {
      console.log(`Greeting updated! Count: ${greetCount}`);
    }
  }, [greetCount]); // Only re-run when greetCount changes

  // Event handlers
  const handleGreet = () => {
    setGreeting(`Hello, ${formData.title} ${formData.name}!`);
    setGreetCount(prevCount => prevCount + 1);
  };

  // Form input handler - handles multiple inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Spread operator to keep existing values
      [name]: value // Update only the changed field
    });
  };

  // Dynamic styles based on props
  const containerStyle = {
    backgroundColor: theme === 'dark' ? '#333' : '#fff',
    color: theme === 'dark' ? '#fff' : '#333',
    padding: '20px',
    borderRadius: '5px'
  };

  return (
    <div style={containerStyle}>
      <h1>Greeting App</h1>
      
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="title">Title: </label>
          <select 
            name="title" 
            value={formData.title}
            onChange={handleInputChange}
          >
            <option value="Mr.">Mr.</option>
            <option value="Ms.">Ms.</option>
            <option value="Dr.">Dr.</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </div>
        
        <button type="button" onClick={handleGreet}>
          Greet
        </button>
      </form>
      
      {greeting && <p>{greeting}</p>}
      {greetCount > 0 && <p>You've been greeted {greetCount} times!</p>}
    </div>
  );
}

export default GreetingApp;
