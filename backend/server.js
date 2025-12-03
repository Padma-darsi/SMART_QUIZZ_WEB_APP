require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const quizRoutes = require('./routes/quizRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', quizRoutes);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(()=> { console.log('DB Connected'); app.listen(PORT, ()=> console.log(`Server running ${PORT}`)); })
  .catch(err => { console.error('DB connection error', err); process.exit(1); });
