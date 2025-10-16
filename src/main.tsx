import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "@aptos-labs/wallet-adapter-ant-design/dist/index.css";

import {AptosWalletAdapterProvider } from "@aptos-labs/wallet-adapter-react"

createRoot(document.getElementById('root')!).render(
  <AptosWalletAdapterProvider autoConnect 
     onError={(error) => {
      console.error("error", error);
    }}
  >
    <App />
  </AptosWalletAdapterProvider>
)
