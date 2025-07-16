import React, { useState, useEffect } from "react";

function QuoteApp({ initialTheme = 'light' }) {
  // Default quotes
  const quotes = [
    "Stay hungry, stay foolish.",
    "Code is like humor. When you have to explain it, it's bad.",
    "Talk is cheap. Show me the code.",
    "Programs must be written for people to read.",
    "First, solve the problem. Then, write the code."
  ];
  
  // State variables
  const [currentQuote, setCurrentQuote] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [newQuote, setNewQuote] = useState("");
  const [theme, setTheme] = useState(initialTheme);
  
  // useEffect to demonstrate lifecycle
  useEffect(() => {
    console.log("QuoteApp mounted");
    
    // Cleanup function
    return () => {
      console.log("QuoteApp unmounted");
    };
  }, []);
  
  // Function to show a random quote
  const showRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };
  
  // Check if current quote is in favorites
  const isCurrentQuoteFavorite = currentQuote && favorites.includes(currentQuote);
  
  // Toggle favorite status
  const toggleFavorite = () => {
    if (!currentQuote) return;
    
    if (isCurrentQuoteFavorite) {
      setFavorites(favorites.filter(quote => quote !== currentQuote));
    } else {
      setFavorites([...favorites, currentQuote]);
    }
  };
  
  // Handle adding new quote
  const handleAddQuote = (e) => {
    e.preventDefault();
    if (newQuote.trim()) {
      quotes.push(newQuote);
      setNewQuote("");
    }
  };
  
  // Toggle theme
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  // Theme styles
  const themeStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#333' : '#f8f8f8',
      color: theme === 'dark' ? '#fff' : '#333',
      padding: '20px',
      borderRadius: '8px',
      transition: 'all 0.3s ease'
    },
    button: {
      backgroundColor: theme === 'dark' ? '#555' : '#ddd',
      color: theme === 'dark' ? '#fff' : '#333',
      border: 'none',
      padding: '8px 16px',
      margin: '5px',
      borderRadius: '4px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={themeStyles.container}>
      <h1>Quote of the Session</h1>
      
      {/* Theme toggle button */}
      <button 
        style={themeStyles.button} 
        onClick={toggleTheme}
      >
        Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      
      {/* Get quote button */}
      <button 
        style={themeStyles.button} 
        onClick={showRandomQuote}
      >
        Get Quote
      </button>
      
      {/* Display current quote */}
      {currentQuote && (
        <div>
          <p>"{currentQuote}"</p>
          <button 
            style={themeStyles.button} 
            onClick={toggleFavorite}
          >
            {isCurrentQuoteFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      )}
      
      {/* Add new quote form */}
      <form onSubmit={handleAddQuote}>
        <h3>Add New Quote</h3>
        <input
          type="text"
          value={newQuote}
          onChange={(e) => setNewQuote(e.target.value)}
          placeholder="Enter a new quote"
        />
        <button 
          type="submit" 
          style={themeStyles.button}
        >
          Add Quote
        </button>
      </form>
      
      {/* Favorites section */}
      {favorites.length > 0 && (
        <div>
          <h3>Favorites ({favorites.length})</h3>
          <ul>
            {favorites.map((quote, index) => (
              <li key={index}>"{quote}"</li>
            ))}
          </ul>
          <button 
            style={themeStyles.button}
            onClick={() => setFavorites([])}
          >
            Clear Favorites
          </button>
        </div>
      )}
    </div>
  );
}

export default QuoteApp;
