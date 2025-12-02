import React, { useState } from 'react';
import Main from './views/Main';
import Mortgage from './views/Mortgage';
import Auto from './views/Auto';
import Consumer from './views/Consumer';
import Pension from './views/Pension';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('main');

  const renderContent = () => {
    switch (activeTab) {
      case 'mortgage': return <Mortgage setActiveTab={setActiveTab} />;
      case 'auto': return <Auto setActiveTab={setActiveTab} />;
      case 'consumer': return <Consumer setActiveTab={setActiveTab} />;
      case 'pension': return <Pension setActiveTab={setActiveTab} />;
      default: return <Main setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="App">
      <nav className="navbar">
        <button className="nav-home" onClick={() => setActiveTab('main')}>
          🏠 Главная
        </button>
      </nav>
      {renderContent()}
    </div>
  );
}

export default App;