import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Toaster } from 'react-hot-toast';
import { setupInterceptors } from './utill/interceptor/interceptor.ts';

// 🟢 Redux imports
import { Provider } from 'react-redux';
import { store } from './store/store.ts';

setupInterceptors(); // Initialize Axios interceptors once

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={store}> {/* 🟢 Add Redux Provider here */}
            <>
                <Toaster position="top-right" reverseOrder={false} />
                <App />
            </>
        </Provider>
    </StrictMode>
);
