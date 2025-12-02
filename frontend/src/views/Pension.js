import React, { useState } from 'react';
import './Calculator.css';

function Pension({ setActiveTab }) {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [monthlyContribution, setMonthlyContribution] = useState(10000);
  const [annualReturn, setAnnualReturn] = useState(6);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/calculate/pension', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentAge, retireAge, monthlyContribution, annualReturn })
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
        <h2>Пенсионные накопления</h2>
        <div className="rate-badge pension">Доходность 6%</div>
      </div>

      <form onSubmit={handleCalculate} className="calc-form">
        <label>
          Текущий возраст (лет)
          <input type="number" value={currentAge} onChange={e => setCurrentAge(+e.target.value)} min="18" max="70" required />
        </label>
        <label>
          Возраст выхода на пенсию
          <input type="number" value={retireAge} onChange={e => setRetireAge(+e.target.value)} min={currentAge + 1} max="100" required />
        </label>
        <label>
          Ежемесячный взнос (₽)
          <input type="number" value={monthlyContribution} onChange={e => setMonthlyContribution(+e.target.value)} min="0" required />
        </label>
        <label>
          Ожидаемая доходность (% годовых)
          <input type="number" step="0.1" value={annualReturn} onChange={e => setAnnualReturn(+e.target.value)} min="0" max="20" required />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Расчет...' : 'Рассчитать накопления'}
        </button>
      </form>

      {result && !result.error && (
        <div className="result success">
          <h3> Результат расчета</h3>
          <div className="result-grid">
            <div className="result-card">
              <div className="value">{result.years} лет</div>
              <div className="label">Период накоплений</div>
            </div>
            <div className="result-card">
              <div className="value">{result.months} мес</div>
              <div className="label">Всего месяцев</div>
            </div>
            <div className="result-card">
              <div className="value">{result.futureValue.toLocaleString()} ₽</div>
              <div className="label">Итоговая сумма</div>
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

export default Pension;
