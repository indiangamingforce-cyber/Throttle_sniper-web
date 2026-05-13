import React from 'react';
   import ReactDOM from 'react-dom/client';
   import App from './app'; // Pulls in your Throttle Sniper logic
   import './index.css';  // Pulls in your Tailwind and Fonts

   ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
     <React.StrictMode>
       <App/>
     </React.StrictMode>
   );
