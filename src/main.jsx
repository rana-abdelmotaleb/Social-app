import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './../node_modules/@fortawesome/fontawesome-free/css/all.min.css'

import './index.css'
import App from './App.jsx'
import { HeroUIProvider } from '@heroui/react'
import {ToastProvider} from "@heroui/toast";
import AuthContextProvider from './Context/AuthContextProvider.jsx'
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeroUIProvider>
       <ToastProvider />
       <AuthContextProvider>
      <App />
       </AuthContextProvider>
    </HeroUIProvider>
  </StrictMode>
);
