const express = require('express');
const app = express();
require('dotenv').config();

// ✅ Middleware FIRST
app.use(express.json());

// 🔥 Import DB
const db = require('./config/db');

// ✅ Routes
const authRoutes = require('./routes/authRoutes');
const itemRoutes = require('./routes/itemRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes); // ✅ FIXED

// 🔐 Protected test route
const authMiddleware = require('./middleware/authMiddleware');
app.get('/dashboard', authMiddleware, (req, res) => {
  res.send('Welcome to Dashboard 🔐');
});

// ✅ Basic route
app.get('/', (req, res) => {
  res.send('Server Running 🚀');
});

// 🔥 TEST DATABASE CONNECTION
app.get('/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1');
    console.log("Query Result:", rows);
    res.send('Database Connected Successfully ✅');
  } catch (err) {
    console.error("ERROR DETAILS:", err);
    res.status(500).send('Database Connection Failed ❌');
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const errorHandler = require('./middleware/errorHandler');

// ✅ use after all routes
app.use(errorHandler);


const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);