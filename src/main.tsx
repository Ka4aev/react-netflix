import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AppProviders } from "@/providers/AppProviders";
import { MainRoutes } from "./MainRoutes";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <MainRoutes/>
    </AppProviders>
  </StrictMode>
)
