const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const authRoutes = require('./routes/auth');

const app = express();

// ============ MIDDLEWARE ============
app.use(cors());
app.use(express.json());

// ============ MONGODB CONNECTION ============
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('\n🚀 ========================================');
    console.log('✅ Connected to MongoDB successfully!');
    console.log(`📡 Database: ${mongoose.connection.name}`);
    console.log('========================================\n');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

// ============ ROUTES ============
app.use('/api/auth', authRoutes);

// ============ HEALTH CHECK ============
app.get('/api/health', async (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
  res.json({
    status: 'OK',
    message: 'VIT-AP Auth Server is running',
    database: dbStatus,
    timestamp: new Date().toISOString()
  });
});

// ============ START SERVER ============
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`\n🚀 ========================================`);
  console.log(`✅ VIT-AP Auth Server is running!`);
  console.log(`📡 Server URL: http://localhost:${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
  console.log(`========================================\n`);
});