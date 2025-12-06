const mongoose = require('mongoose');

const infantSchema = new mongoose.Schema({
    // Infant Information
    infantName: {
        type: String,
        required: true,
        trim: true
    },
    
    infantAgeWeeks: {
        type: Number,
        required: true,
        min: 0,
        max: 52
    },
    
    dateOfBirth: {
        type: Date
    },
    
    // Feeding Information
    feedingType: {
        type: String,
        enum: ['Breastfed', 'Formula', 'Mixed'],
        required: true
    },
    
    feedingFrequency: {
        type: Number, // times per day
        min: 0,
        max: 20
    },
    
    // Stool Information
    stoolColor: {
        type: String,
        enum: ['Yellow', 'Green', 'Brown', 'White/Gray', 'Red', 'Black'],
        required: true
    },
    
    stoolConsistency: {
        type: String,
        enum: ['Seedy', 'Pasty', 'Watery', 'Hard'],
        required: true
    },
    
    // Health Notes
    babyNotes: {
        type: String,
        trim: true,
        maxlength: 1000
    },
    
    // Care Plan
    carePlan: {
        summary: {
            type: String
        },
        recommendation: {
            type: String
        },
        alerts: [{
            type: String
        }],
        generatedAt: {
            type: Date,
            default: Date.now
        }
    },
    
    // Vital Signs
    weight: {
        value: Number, // in kg
        recordedAt: Date
    },
    
    height: {
        value: Number, // in cm
        recordedAt: Date
    },
    
    temperature: {
        value: Number, // in Celsius
        recordedAt: Date
    },
    
    // Immunization Records
    immunizations: [{
        vaccine: String,
        dateAdministered: Date,
        nextDue: Date
    }],
    
    // Parent/Guardian Information
    parentContact: {
        name: String,
        phone: String,
        email: String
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

// Indexes for faster queries
infantSchema.index({ infantName: 1, createdAt: -1 });
infantSchema.index({ infantAgeWeeks: 1 });
infantSchema.index({ feedingType: 1 });

module.exports = mongoose.model('Infant', infantSchema);
