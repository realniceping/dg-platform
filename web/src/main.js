import { jsx as _jsx } from "react/jsx-runtime";
// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import App from './App';
import { store } from './store';
createRoot(document.getElementById('root')).render(
// <StrictMode>
_jsx(Provider, { store: store, children: _jsx(App, {}) })
// </StrictMode>,
);
