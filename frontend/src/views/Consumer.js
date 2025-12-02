import React, { useState } from 'react';
import './Calculator.css';

function Consumer({ setActiveTab }) {
  const [amount, setAmount] = useState(300000);
  const [years, setYears] = useState(3);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/calculate/consumer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, years })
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
        <h2>Потребительский кредит</h2>
        <div className="rate-badge consumer">14.5% годовых</div>
      </div>

      <form onSubmit={handleCalculate} className="calc-form">
        <label>
          Сумма кредита (₽)
          <input type="number" value={amount} onChange={e => setAmount(+e.target.value)} min="10000" required />
        </label>
        <label>
          Срок кредита (лет)
          <input type="number" value={years} onChange={e => setYears(+e.target.value)} min="1" max="10" required />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Расчет...' : 'Рассчитать кредит'}
        </button>
      </form>

      {result && !result.error && (
        <div className="result success">
          <h3> Результат расчета</h3>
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

export default Consumer;