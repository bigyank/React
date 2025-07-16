import React, { useState, useReducer, useEffect, createContext, useContext } from "react";

// Create a context for theme
const ThemeContext = createContext('light');

// Custom hook for quotes
function useQuotes(initialQuotes) {
  // State for quotes
  const [quotes, setQuotes] = useState(initialQuotes);
  const [currentQuote, setCurrentQuote] = useState("");
  
  // Function to get random quote
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  };
  
  // Function to add a new quote
  const addQuote = (newQuote) => {
    setQuotes(prevQuotes => [...prevQuotes, newQuote]);
  };
  
  // Function to show a random quote
  const showRandomQuote = () => {
    setCurrentQuote(getRandomQuote());
  };
  
  return { quotes, currentQuote, showRandomQuote, addQuote };
}

// Reducer for favorites functionality
const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return [...state, action.payload];
    case 'REMOVE_FAVORITE':
      return state.filter(quote => quote !== action.payload);
    case 'CLEAR_FAVORITES':
      return [];
    default:
      return state;
  }
};

// Main component
function QuoteApp({ initialTheme = 'light' }) {
  // Default quotes
  const defaultQuotes = [
    "Stay hungry, stay foolish.",
    "Code is like humor. When you have to explain it, it's bad.",
    "Talk is cheap. Show me the code.",
    "Programs must be written for people to read.",
    "First, solve the problem. Then, write the code."
  ];
  
  // Using custom hook
  const { quotes, currentQuote, showRandomQuote, addQuote } = useQuotes(defaultQuotes);
  
  // Using useReducer for complex state logic
  const [favorites, dispatch] = useReducer(favoritesReducer, []);
  
  // State for new quote input
  const [newQuote, setNewQuote] = useState("");
  
  // State for theme
  const [theme, setTheme] = useState(initialTheme);
  
  // useEffect to demonstrate lifecycle
  useEffect(() => {
    console.log("QuoteApp mounted");
    
    // Cleanup function
    return () => {
      console.log("QuoteApp unmounted");
    };
  }, []);
  
  // Check if current quote is in favorites
  const isCurrentQuoteFavorite = currentQuote && favorites.includes(currentQuote);
  
  // Toggle favorite status
  const toggleFavorite = () => {
    if (!currentQuote) return;
    
    if (isCurrentQuoteFavorite) {
      dispatch({ type: 'REMOVE_FAVORITE', payload: currentQuote });
    } else {
      dispatch({ type: 'ADD_FAVORITE', payload: currentQuote });
    }
  };
  
  // Handle adding new quote
  const handleAddQuote = (e) => {
    e.preventDefault();
    if (newQuote.trim()) {
      addQuote(newQuote);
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
    <ThemeContext.Provider value={theme}>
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
              onClick={() => dispatch({ type: 'CLEAR_FAVORITES' })}
            >
              Clear Favorites
            </button>
          </div>
        )}
        
        {/* Using Context Consumer as an alternative way to access context */}
        <ThemeConsumer />
      </div>
    </ThemeContext.Provider>
  );
}

// Component demonstrating Context consumption
function ThemeConsumer() {
  // Using useContext hook to access context
  const theme = useContext(ThemeContext);
  
  return (
    <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc' }}>
      <p>Current theme (from context): {theme}</p>
      <p><small>This component demonstrates useContext hook</small></p>
    </div>
  );
}

export default QuoteApp;
