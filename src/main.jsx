import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageDashboard from "./latihan/pages/PageDashboard.jsx";
import MainLayout from './components/Layouts/MainLayout.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <PageDashboard />
  </React.StrictMode>
)
