const nodemailer = require('nodemailer');
const config = require('./config');

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: config.emailUser,
    pass: config.emailPass
  }
});

exports.sendEmail = async (req, res) => {
  try {
    const { email, type, inputData, resultData } = req.body;
    
    const subjects = {
      mortgage: 'Результаты ипотечного калькулятора',
      auto: 'Результаты автокредита',
      consumer: 'Результаты потребительского кредита',
      pension: 'Результаты пенсионных накоплений'
    };

    await transporter.sendMail({
      from: config.emailUser,
      to: email,
      subject: subjects[type] || 'Результаты расчета',
      text: `Тип: ${type.toUpperCase()}\n\nВходные данные:\n${JSON.stringify(inputData, null, 2)}\n\nРезультат:\n${JSON.stringify(resultData, null, 2)}`
    });

    res.json({ message: 'Письмо отправлено!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка отправки email' });
  }
};