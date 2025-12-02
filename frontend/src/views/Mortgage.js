import React, { useState } from 'react';
import './Calculator.css';

function Mortgage({ setActiveTab }) {
  const [price, setPrice] = useState(2000000);
  const [downPayment, setDownPayment] = useState(500000);
  const [years, setYears] = useState(20);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/calculate/mortgage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price, downPayment, years })
      });
      
      if (!response.ok) throw new Error('Ошибка сервера');
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: 'Ошибка при расчете. Проверьте backend сервер.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="calculator-container">
      <div className="calc-header">
        <button className="back-button" onClick={() => setActiveTab('main')}>
          ← На главную
        </button>
        <h2>Ипотечный калькулятор</h2>
        <div className="rate-badge mortgage">9.6% годовых</div>
      </div>

      <form onSubmit={handleCalculate} className="calc-form">
        <label>
          Стоимость объекта (₽)
          <input type="number" value={price} onChange={e => setPrice(+e.target.value)} min="100000" required />
        </label>
        <label>
          Первоначальный взнос (₽)
          <input type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} min="0" max={price} required />
        </label>
        <label>
          Срок кредита (лет)
          <input type="number" value={years} onChange={e => setYears(+e.target.value)} min="1" max="30" required />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Расчет...' : 'Рассчитать ипотеку'}
        </button>
      </form>

      {result && !result.error && (
        <div className="result success">
          <h3>Результат расчета</h3>
          <div className="result-grid">
            <div className="result-card">
              <div className="value">{result.monthlyPayment.toLocaleString()} ₽</div>
              <div className="label">Ежемесячный платеж</div>
            </div>
            <div className="result-card">
              <div className="value">{result.total.toLocaleString()} ₽</div>
              <div className="label">Общая сумма выплат</div>
            </div>
            <div className="result-card">
              <div className="value">{result.overpay.toLocaleString()} ₽</div>
              <div className="label">Переплата по процентам</div>
            </div>
            <div className="result-card">
              <div className="value">{result.income.toLocaleString()} ₽</div>
              <div className="label">Необходимый доход</div>
            </div>
          </div>
        </div>
      )}

      {result?.error && (
        <div className="result error">
          <h3> Ошибка</h3>
          <p>{result.error}</p>
          <button className="retry-button" onClick={() => setResult(null)}>
            Попробовать снова
          </button>
        </div>
      )}
    </div>
  );
}

export default Mortgage;