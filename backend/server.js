const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require('./auth');
const supplierRoutes = require('./suppliers');
const procurementRoutes = require('./procurements');
const knowledgeRoutes = require('./knowledge');

// IMPROVED CONNECTION LOGIC
const dbURI = process.env.MONGODB_URI;

// Check if the variable is loaded
if (!dbURI) {
  console.error("❌ CRITICAL: MONGODB_URI is not set in environment variables!");
} else {
  console.log("✅ MONGODB_URI found, attempting connection...");
}

// Connect to MongoDB
mongoose.connect(dbURI || 'mongodb://127.0.0.1:27017/srm_database')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1); // Exit if database connection fails
  });

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/procurements', procurementRoutes);
app.use('/api/knowledge', knowledgeRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'SRM System API is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});