import React from 'react';
import ReactDOM from 'react-dom/client'; // Ensure you're using React 18
import './index.css'; // Make sure this file exists and is correctly styled
import { BrowserRouter } from 'react-router-dom'; // Import BrowserRouter
import App from './App'; // Ensure your App component is correctly exported from './App'
import reportWebVitals from './reportWebVitals';

// Create a root element for React to attach
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component inside StrictMode and BrowserRouter
root.render(
  <React.StrictMode>
    <BrowserRouter>  {/* Wrap App in BrowserRouter for routing */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to measure performance in your app, you can pass a function to reportWebVitals
// For example: reportWebVitals(console.log)
reportWebVitals();
