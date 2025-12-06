const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    // Sender Information
    senderType: {
        type: String,
        enum: ['Patient', 'Doctor', 'System'],
        required: true
    },
    
    senderName: {
        type: String,
        required: true,
        trim: true
    },
    
    senderEmail: {
        type: String,
        trim: true,
        lowercase: true
    },
    
    // Message Details
    subject: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    
    message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 2000
    },
    
    // Category
    category: {
        type: String,
        enum: ['Maternal', 'Infant', 'NICU', 'General'],
        default: 'General'
    },
    
    // Priority
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Urgent'],
        default: 'Medium'
    },
    
    // Status
    status: {
        type: String,
        enum: ['Sent', 'Read', 'Replied', 'Archived'],
        default: 'Sent'
    },
    
    // Reply Thread
    replyTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
    },
    
    replies: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
    }],
    
    // Timestamps
    readAt: {
        type: Date
    },
    
    repliedAt: {
        type: Date
    },
    
    createdAt: {
        type: Date,
        default: Date.now
    },
    
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Indexes for faster queries
messageSchema.index({ senderEmail: 1, createdAt: -1 });
messageSchema.index({ status: 1, priority: -1 });
messageSchema.index({ category: 1 });

module.exports = mongoose.model('Message', messageSchema);
