// =
// index.js - THE FRONT DOOR OF OUR APP
// =
// Think of this as the main entrance.
// It imports React, imports our main App component,
// and "mounts" it into the HTML page at the div with id="root"

// Import ReactDOM - the tool that puts our React app on the actual webpage
import ReactDOM from 'react-dom/client';

// Import our main App component (the big container for everything)
import App from './App';

import React from 'react';

// Import our CSS styles
import './index.css';

// =
// CREATE THE ROOT - This is where React "attaches" to the HTML
// =
// We tell React: "Hey, find the HTML element with id='root' and 
// render our app inside it."
const root = ReactDOM.createRoot(document.getElementById('root'));

// =
// RENDER THE APP
// =
// React.StrictMode is like a helper that warns us about potential problems
// during development. It doesn't show in the final website.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
