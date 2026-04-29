const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const driveRoutes = require('./routes/driveRoutes');
const userRoutes = require('./routes/userRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/drives', driveRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api', userRoutes); // For /api/user, /api/ngo, /api/registrations

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SwachhSetu API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
