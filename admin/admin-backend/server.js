const express = require('express');
const cors = require('cors');
require('dotenv').config();

const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/admin', adminRoutes);

app.get('/admin/health', (req, res) => {
  res.json({ status: 'ok', message: 'SwachhSetu Admin API is running' });
});

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log(`Admin Server is running on port ${PORT}`);
});
