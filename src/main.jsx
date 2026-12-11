import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageDashboard from "./latihan/pages/PageDashboard.jsx";
import MainLayout from './components/Layouts/MainLayout.jsx';
import Parent from "./latihan/Parent.jsx";
import { CounterContextProvider } from "./context/counterContext.jsx";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CounterContextProvider>
      <Parent />
    </CounterContextProvider>
  </React.StrictMode>
)
