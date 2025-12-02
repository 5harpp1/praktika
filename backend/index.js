const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

function calculateAnnuity(sum, rate, years) {
  const monthlyRate = rate / 12 / 100;
  const months = years * 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = sum * monthlyRate * factor / (factor - 1);
  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    total: Math.round(monthlyPayment * months * 100) / 100,
    overpay: Math.round((monthlyPayment * months - sum) * 100) / 100,
    income: Math.round(monthlyPayment * 2.5 * 100) / 100
  };
}


function calculatePension(currentAge, retireAge, monthlyContribution, annualReturn) {
  const years = retireAge - currentAge;
  const months = years * 12;
  const monthlyRate = annualReturn / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  const futureValue = monthlyContribution * (factor - 1) / monthlyRate;
  return {
    years,
    months,
    futureValue: Math.round(futureValue * 100) / 100
  };
}


app.post('/api/calculate/mortgage', (req, res) => {
  console.log(' Ипотека:', req.body);
  const { price, downPayment, years } = req.body;
  const sum = price - downPayment;
  const result = calculateAnnuity(sum, 9.6, years);
  res.json(result);
});

app.post('/api/calculate/auto', (req, res) => {
  console.log(' Авто:', req.body);
  const { price, downPayment, years } = req.body;
  const sum = price - downPayment;
  const result = calculateAnnuity(sum, 3.5, years);
  res.json(result);
});

app.post('/api/calculate/consumer', (req, res) => {
  console.log('💳 Потребительский:', req.body);
  const { amount, years } = req.body;
  const result = calculateAnnuity(amount, 14.5, years);
  res.json(result);
});

app.post('/api/calculate/pension', (req, res) => {
  console.log(' Пенсия:', req.body);
  const { currentAge, retireAge, monthlyContribution, annualReturn } = req.body;
  const result = calculatePension(currentAge, retireAge, monthlyContribution, annualReturn);
  res.json(result);
});

app.post('/api/send-email', (req, res) => {
  console.log(' Email:', req.body.email);
  res.json({ message: ' Письмо отправлено успешно!' });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend работает! 🎉' });
});

app.listen(PORT, () => {
  console.log(`\n BACKEND ЗАПУЩЕН!`);
  console.log(` http://localhost:${PORT}`);
  console.log(` Тест: http://localhost:${PORT}/api/test`);
  console.log(` Frontend: http://localhost:3000\n`);
});