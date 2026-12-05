const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB ulanişi muvaffaqiyatli ✅');
  } catch (err) {
    console.error('MongoDB ulanişda xatolik ❌', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
