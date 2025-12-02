const Calculation = require('./Calculation');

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

exports.calculateMortgage = async (req, res) => {
  try {
    const { price, downPayment, years } = req.body;
    const sum = price - downPayment;
    const result = calculateAnnuity(sum, 9.6, years);
    
    await Calculation.create({
      type: 'mortgage',
      inputData: req.body,
      resultData: result
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.calculateAuto = async (req, res) => {
  try {
    const { price, downPayment, years } = req.body;
    const sum = price - downPayment;
    const result = calculateAnnuity(sum, 3.5, years);
    
    await Calculation.create({
      type: 'auto',
      inputData: req.body,
      resultData: result
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.calculateConsumer = async (req, res) => {
  try {
    const { amount, years } = req.body;
    const result = calculateAnnuity(amount, 14.5, years);
    
    await Calculation.create({
      type: 'consumer',
      inputData: req.body,
      resultData: result
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.calculatePension = async (req, res) => {
  try {
    const { currentAge, retireAge, monthlyContribution, annualReturn } = req.body;
    const years = retireAge - currentAge;
    const months = years * 12;
    const monthlyRate = annualReturn / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, months);
    const futureValue = monthlyContribution * (factor - 1) / monthlyRate;
    
    const result = {
      years,
      months,
      futureValue: Math.round(futureValue * 100) / 100
    };
    
    await Calculation.create({
      type: 'pension',
      inputData: req.body,
      resultData: result
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};