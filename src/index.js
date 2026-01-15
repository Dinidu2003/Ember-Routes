import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { initPerformanceMonitoring } from './utils/performanceMonitoring';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Initialize performance monitoring in development
if (process.env.NODE_ENV === 'development') {
  initPerformanceMonitoring();
}

// Track and log web vitals
reportWebVitals((metric) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(metric);
  }
  // You can also send to analytics endpoint here
});
