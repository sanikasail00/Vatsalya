const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vatsalya-ai', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB connected successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
};

connectDB();

// Import Routes
const maternalRoutes = require('./routes/maternal');
const infantRoutes = require('./routes/infant');
const nicuRoutes = require('./routes/nicu');
const doctorRoutes = require('./routes/doctor');

// API Routes
app.use('/api/maternal', maternalRoutes);
app.use('/api/infant', infantRoutes);
app.use('/api/nicu', nicuRoutes);
app.use('/api/doctor', doctorRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        message: 'Vatsalya AI API is running',
        timestamp: new Date().toISOString()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Something went wrong!', 
        error: process.env.NODE_ENV === 'development' ? err.message : undefined 
    });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Vatsalya AI Server running on port ${PORT}`);
    console.log(`📍 API Health Check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
