import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import '@shopify/polaris/build/esm/styles.css';
import {AppProvider} from '@shopify/polaris';
import en from '@shopify/polaris/locales/en.json';
import './polaris.css';
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AppProvider i18n={en}>
            <App />
        </AppProvider>
    </React.StrictMode>,
);
