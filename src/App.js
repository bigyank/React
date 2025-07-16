import React, { useState } from 'react';
import './App.css';
import ButtonCounter from './Button';
import GreetingApp from './Greetings';
import HelloReact from './Hello';
import QuoteApp from './Quote';

function App() {
  // State to control which component is visible
  const [activeComponent, setActiveComponent] = useState('all');
  
  // Function to handle component selection
  const handleComponentChange = (component) => {
    setActiveComponent(component);
  };
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Concepts for Beginners</h1>
        <p>Learn React by exploring these components</p>
        
        {/* Navigation menu */}
        <nav className="component-nav">
          <button onClick={() => handleComponentChange('all')}>All Components</button>
          <button onClick={() => handleComponentChange('button')}>Button Counter</button>
          <button onClick={() => handleComponentChange('greeting')}>Greeting App</button>
          <button onClick={() => handleComponentChange('hello')}>Hello React</button>
          <button onClick={() => handleComponentChange('quote')}>Quote App</button>
        </nav>
      </header>
      
      <main className="component-container">
        {/* Conditionally render components based on selection */}
        {(activeComponent === 'all' || activeComponent === 'button') && (
          <section className="component-section">
            <h2>Button Counter Component</h2>
            <p>Demonstrates: Props, useState, Event Handlers, Conditional Rendering</p>
            <ButtonCounter 
              initialCount={5} 
              step={2} 
              title="Interactive Counter" 
            />
          </section>
        )}
        
        {(activeComponent === 'all' || activeComponent === 'greeting') && (
          <section className="component-section">
            <h2>Greeting App Component</h2>
            <p>Demonstrates: Forms, Multiple State Variables, useEffect, Cleanup</p>
            <GreetingApp 
              defaultName="React Learner" 
              theme="light" 
            />
          </section>
        )}
        
        {(activeComponent === 'all' || activeComponent === 'hello') && (
          <section className="component-section">
            <h2>Hello React Component</h2>
            <p>Demonstrates: Props, useCallback, React.memo, Component Composition</p>
            <HelloReact 
              name="Beginner" 
              buttonText="Click to Learn React" 
              backgroundColor="#e6f7ff" 
            />
          </section>
        )}
        
        {(activeComponent === 'all' || activeComponent === 'quote') && (
          <section className="component-section">
            <h2>Quote App Component</h2>
            <p>Demonstrates: useReducer, Context API, Custom Hooks, Complex State Management</p>
            <QuoteApp initialTheme="light" />
          </section>
        )}
      </main>
      
      <footer className="App-footer">
        <p>React Concepts Tutorial - Learn by Example</p>
      </footer>
    </div>
  );
}

export default App;
