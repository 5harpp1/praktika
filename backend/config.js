module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/bank_calculators',
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS
};