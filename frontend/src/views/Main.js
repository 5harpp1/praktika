import React from 'react';
import './Main.css';

function Main({ setActiveTab }) {
  return (
    <div className="main-container">
      <div className="hero">
        <div className="hero-content">
          <h1>Онлайн-калькуляторы</h1>
          <p className="hero-subtitle">
            Рассчитайте ипотеку, автокредит, потребительский кредит и пенсионные накопления за 30 секунд
          </p>
          <div className="calculator-buttons">
            <button className="calc-button mortgage" onClick={() => setActiveTab('mortgage')}>
              <span className="button-icon">🏠</span>
              <span className="button-text">Ипотека 9.6%</span>
            </button>
            <button className="calc-button auto" onClick={() => setActiveTab('auto')}>
              <span className="button-icon">🚗</span>
              <span className="button-text">Автокредит 3.5%</span>
            </button>
            <button className="calc-button consumer" onClick={() => setActiveTab('consumer')}>
              <span className="button-icon">💳</span>
              <span className="button-text">Потребительский 14.5%</span>
            </button>
            <button className="calc-button pension" onClick={() => setActiveTab('pension')}>
              <span className="button-icon">👴</span>
              <span className="button-text">Пенсионные накопления</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;