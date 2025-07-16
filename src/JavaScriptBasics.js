import React, { useState } from 'react';

function JavaScriptBasics() {
  const [activeSection, setActiveSection] = useState('variables');
  
  // Function to render code examples with syntax highlighting
  const CodeExample = ({ code, explanation }) => (
    <div className="code-example">
      <pre className="code-block">{code}</pre>
      <p className="code-explanation">{explanation}</p>
    </div>
  );

  // Content for each section
  const sections = {
    variables: {
      title: "Variables and Constants",
      content: (
        <>
          <p>Modern JavaScript uses <code>let</code> and <code>const</code> instead of <code>var</code>.</p>
          
          <CodeExample 
            code={`// let - can be reassigned
let count = 0;
count = count + 1;

// const - cannot be reassigned
const PI = 3.14159;
const user = { name: 'John', age: 30 };

// You can modify properties of const objects
user.age = 31; // This is allowed
// user = {}; // This is NOT allowed`}
            explanation="In React, you'll use const for most variables, especially for component definitions and imports. Use let only when you need to reassign variables (which is rare in React)."
          />
        </>
      )
    },
    
    arrowFunctions: {
      title: "Arrow Functions",
      content: (
        <>
          <p>Arrow functions provide a concise syntax for writing functions and handle 'this' differently.</p>
          
          <CodeExample 
            code={`// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Arrow function with multiple lines
const greet = (name) => {
  const message = \`Hello, \${name}!\`;
  return message;
};

// Arrow function with single parameter (parentheses optional)
const double = num => num * 2;`}
            explanation="Arrow functions are used extensively in React, especially for event handlers, callbacks, and array methods like map, filter, and reduce."
          />
        </>
      )
    },
    
    destructuring: {
      title: "Destructuring",
      content: (
        <>
          <p>Destructuring allows you to extract values from objects and arrays easily.</p>
          
          <CodeExample 
            code={`// Object destructuring
const person = { firstName: 'John', lastName: 'Doe', age: 30 };
const { firstName, lastName } = person;
console.log(firstName); // 'John'

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [firstColor, secondColor] = colors;
console.log(firstColor); // 'red'

// Function parameter destructuring
function displayPerson({ firstName, lastName }) {
  console.log(\`\${firstName} \${lastName}\`);
}
displayPerson(person); // 'John Doe'

// Destructuring with default values
const { age, occupation = 'Unknown' } = person;
console.log(occupation); // 'Unknown'`}
            explanation="Destructuring is used heavily in React for props, useState hook, and working with data. It makes your code cleaner and more readable."
          />
        </>
      )
    },
    
    spreadOperator: {
      title: "Spread and Rest Operators",
      content: (
        <>
          <p>The spread (...) operator allows you to expand arrays and objects.</p>
          
          <CodeExample 
            code={`// Spread with arrays
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5];
console.log(moreNumbers); // [1, 2, 3, 4, 5]

// Spread with objects
const baseConfig = { theme: 'dark', language: 'en' };
const userConfig = { ...baseConfig, fontSize: 'large' };
console.log(userConfig); // { theme: 'dark', language: 'en', fontSize: 'large' }

// Rest parameter in functions
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4)); // 10`}
            explanation="The spread operator is crucial in React for immutably updating state objects and arrays. It's used when updating state in useState and useReducer hooks."
          />
        </>
      )
    },
    
    templateLiterals: {
      title: "Template Literals",
      content: (
        <>
          <p>Template literals allow for easier string interpolation and multiline strings.</p>
          
          <CodeExample 
            code={`// String interpolation
const name = 'React';
const greeting = \`Hello, \${name}!\`;
console.log(greeting); // 'Hello, React!'

// Multiline strings
const multiline = \`
  This is a multiline string.
  It can span multiple lines
  without special characters.
\`;

// Expression evaluation in template literals
const price = 19.99;
const tax = 1.20;
const total = \`Total: $\${(price * tax).toFixed(2)}\`;
console.log(total); // 'Total: $23.99'`}
            explanation="Template literals make it easier to work with dynamic content in React, especially when rendering JSX with interpolated values."
          />
        </>
      )
    },
    
    arrayMethods: {
      title: "Array Methods",
      content: (
        <>
          <p>Modern JavaScript array methods are essential for working with data in React.</p>
          
          <CodeExample 
            code={`const users = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 35 },
  { id: 4, name: 'Dave', age: 40 }
];

// map - transform each item
const userNames = users.map(user => user.name);
console.log(userNames); // ['Alice', 'Bob', 'Charlie', 'Dave']

// filter - select items that match a condition
const over30 = users.filter(user => user.age > 30);
console.log(over30); // [{ id: 3, name: 'Charlie', age: 35 }, { id: 4, name: 'Dave', age: 40 }]

// find - get first matching item
const bob = users.find(user => user.name === 'Bob');
console.log(bob); // { id: 2, name: 'Bob', age: 30 }

// reduce - accumulate values
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
console.log(totalAge); // 130

// some - check if at least one item matches
const hasYoungUser = users.some(user => user.age < 30);
console.log(hasYoungUser); // true

// every - check if all items match
const allAdults = users.every(user => user.age >= 18);
console.log(allAdults); // true`}
            explanation="These array methods are used extensively in React for rendering lists, filtering data, and transforming data for display. map() is particularly important for rendering lists in JSX."
          />
        </>
      )
    },
    
    promises: {
      title: "Promises and Async/Await",
      content: (
        <>
          <p>Asynchronous JavaScript is essential for handling API calls and side effects in React.</p>
          
          <CodeExample 
            code={`// Promise syntax
function fetchUserData(userId) {
  return fetch(\`https://api.example.com/users/\${userId}\`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      console.log(data);
      return data;
    })
    .catch(error => {
      console.error('Error fetching user data:', error);
    });
}

// Async/await syntax (cleaner way to work with promises)
async function fetchUserData(userId) {
  try {
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error fetching user data:', error);
  }
}`}
            explanation="Promises and async/await are used in React for data fetching, especially in useEffect hooks and event handlers. They help manage asynchronous operations cleanly."
          />
        </>
      )
    },
    
    modules: {
      title: "ES Modules",
      content: (
        <>
          <p>ES Modules allow you to organize code into separate files and import/export functionality.</p>
          
          <CodeExample 
            code={`// Exporting (in utils.js)
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// Default export
export default function multiply(a, b) {
  return a * b;
}

// Named exports in a single statement
const min = (a, b) => (a < b ? a : b);
const max = (a, b) => (a > b ? a : b);
export { min, max };

// Importing (in another file)
import multiply, { add, subtract, min, max } from './utils.js';

// Importing with aliases
import { add as addition } from './utils.js';

// Importing all exports as an object
import * as mathUtils from './utils.js';
console.log(mathUtils.add(2, 3)); // 5`}
            explanation="React applications are built using modules. You'll use imports to access React, hooks, components from libraries, and your own custom components."
          />
        </>
      )
    },
    
    optionalChaining: {
      title: "Optional Chaining and Nullish Coalescing",
      content: (
        <>
          <p>Modern JavaScript features for safer property access and default values.</p>
          
          <CodeExample 
            code={`// Optional Chaining (?.)
const user = {
  name: 'John',
  address: {
    city: 'New York'
  }
};

// Without optional chaining (prone to errors)
const city1 = user.address && user.address.city;

// With optional chaining (safer)
const city2 = user?.address?.city;

// Works with function calls too
const getLength = user?.getName?.();

// Nullish Coalescing (??)
// Returns right side only if left side is null or undefined
// (not for falsy values like 0, '', false)

const count = data?.count ?? 0; // Default to 0 if null/undefined
const username = user?.name ?? 'Guest'; // Default to 'Guest'`}
            explanation="These operators are very useful in React when dealing with props, API responses, or any data that might be undefined or null. They help prevent common runtime errors."
          />
        </>
      )
    },
    
    shortCircuiting: {
      title: "Logical Operators and Short-Circuiting",
      content: (
        <>
          <p>Using logical operators for conditional rendering and default values.</p>
          
          <CodeExample 
            code={`// AND operator for conditional rendering
const showMessage = isLoggedIn && <p>Welcome back!</p>;

// OR operator for default values
const username = user.name || 'Guest';

// Combining operators
const displayName = user && user.name || 'Guest';

// Ternary operator for conditional expressions
const status = isOnline ? 'Online' : 'Offline';

// Nested ternary (use sparingly for readability)
const userType = isAdmin 
  ? 'Administrator' 
  : isPremium 
    ? 'Premium User' 
    : 'Regular User';`}
            explanation="These patterns are used extensively in React for conditional rendering. The && operator is particularly common for conditionally showing elements."
          />
        </>
      )
    }
  };

  return (
    <div className="js-basics">
      <div className="js-nav">
        {Object.keys(sections).map(key => (
          <button 
            key={key}
            className={activeSection === key ? 'active' : ''}
            onClick={() => setActiveSection(key)}
          >
            {sections[key].title}
          </button>
        ))}
      </div>
      
      <div className="js-content">
        <h3>{sections[activeSection].title}</h3>
        {sections[activeSection].content}
      </div>
      
      <div className="js-resources">
        <h3>Additional Resources</h3>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer">MDN JavaScript Documentation</a></li>
          <li><a href="https://javascript.info/" target="_blank" rel="noopener noreferrer">JavaScript.info - Modern JavaScript Tutorial</a></li>
          <li><a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer">React Documentation</a></li>
        </ul>
      </div>
      
      <style jsx="true">{`
        .js-basics {
          text-align: left;
          padding: 10px;
        }
        
        .js-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-bottom: 20px;
        }
        
        .js-nav button {
          background-color: #f0f0f0;
          border: 1px solid #ddd;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .js-nav button.active {
          background-color: #61dafb;
          color: #282c34;
          font-weight: bold;
        }
        
        .js-content {
          margin-bottom: 20px;
        }
        
        .code-example {
          margin: 15px 0;
        }
        
        .code-block {
          background-color: #282c34;
          color: #abb2bf;
          padding: 15px;
          border-radius: 5px;
          overflow-x: auto;
          font-family: 'Consolas', 'Monaco', monospace;
          font-size: 14px;
          line-height: 1.5;
        }
        
        .code-explanation {
          background-color: #f8f8f8;
          border-left: 4px solid #61dafb;
          padding: 10px 15px;
          margin-top: 5px;
          font-style: italic;
        }
        
        code {
          background-color: #f0f0f0;
          padding: 2px 4px;
          border-radius: 3px;
          font-family: 'Consolas', 'Monaco', monospace;
        }
      `}</style>
    </div>
  );
}

export default JavaScriptBasics; 