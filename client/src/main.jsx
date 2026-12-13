// main.jsx - the real entry point: wraps App with Router + Redux store
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { store } from './store/store.js';
import './styles/global.css';
import './styles/navbar.css';
import './styles/product.css';
import './styles/pages.css';
import './styles/zen.css';
import './styles/tokens.css';
import './styles/theme.css';
import './styles/navigation.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
