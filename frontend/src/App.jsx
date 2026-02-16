import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/')
      .then(response => response.json())
      .then(data => {
        setApiData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 AdInsight Pro</h1>
        <p>Plateforme de reporting intelligent pour agences marketing</p>
        
        {loading ? (
          <p>Connexion au backend...</p>
        ) : apiData ? (
          <div>
            <p>✅ Backend connecté !</p>
            <p>Message: {apiData.message}</p>
            <p>Version: {apiData.version}</p>
          </div>
        ) : (
          <p>❌ Erreur de connexion au backend</p>
        )}

        <div style={{ marginTop: '2rem' }}>
          <h2>🐳 Docker fonctionne !</h2>
          <p>Frontend React + Backend FastAPI + PostgreSQL + Redis</p>
        </div>
      </header>
    </div>
  );
}

export default App;