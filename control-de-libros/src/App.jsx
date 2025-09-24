// src/App.jsx
import React from 'react';
import LoginModal from './components/LoginModal';
import MainApp from './components/MainApp';
import useAuth from './firebase/useAuth'; // <-- Corregir esta línea
import './App.css';

function App() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-white">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  // La lógica condicional ahora renderiza MainApp
  return currentUser ? <MainApp /> : <LoginModal />;
}

export default App;