const mongoose = require('mongoose');

const maternalSchema = new mongoose.Schema({
    // Patient Information
    motherName: {
        type: String,
        required: true,
        trim: true
    },
    
    // Health Data
    maternalAge: {
        type: Number,
        required: true,
        min: 15,
        max: 55
    },
    
    gestationalWeek: {
        type: Number,
        required: true,
        min: 1,
        max: 42
    },
    
    gbsStatus: {
        type: String,
        enum: ['Positive', 'Negative', 'Unknown'],
        default: 'Unknown'
    },
    
    hasGestationalDiabetes: {
        type: Boolean,
        default: false
    },
    
    previousCSection: {
        type: Boolean,
        default: false
    },
    
    maternalNotes: {
        type: String,
        trim: true,
        maxlength: 1000
    },
    
    // Risk Assessment
    riskAssessment: {
        points: {
            type: Number,
            default: 0
        },
        riskScore: {
            type: String,
            enum: ['Low Risk', 'Moderate Risk', 'High Risk', 'Very High Risk'],
            default: 'Low Risk'
        },
        factors: [{
            type: String
        }],
        recommendation: {
            type: String
        },
        assessedAt: {
            type: Date,
            default: Date.now
        }
    },
    
    // Medical History
    bloodPressure: {
        systolic: Number,
        diastolic: Number
    },
    
    bloodType: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    
    // Metadata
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

// Index for faster queries
maternalSchema.index({ motherName: 1, createdAt: -1 });
maternalSchema.index({ 'riskAssessment.riskScore': 1 });

module.exports = mongoose.model('Maternal', maternalSchema);
