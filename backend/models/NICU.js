const mongoose = require('mongoose');

const nicuSchema = new mongoose.Schema({
    // Baby Information
    babyName: {
        type: String,
        required: true,
        trim: true
    },
    
    babyId: {
        type: String,
        required: true,
        unique: true
    },
    
    // Vital Signs (Real-time monitoring)
    vitalSigns: {
        heartRate: {
            value: {
                type: Number,
                required: true,
                min: 40,
                max: 200
            },
            unit: {
                type: String,
                default: 'bpm'
            },
            timestamp: {
                type: Date,
                default: Date.now
            }
        },
        
        bloodPressure: {
            systolic: {
                type: Number,
                min: 20,
                max: 150
            },
            diastolic: {
                type: Number,
                min: 10,
                max: 100
            },
            unit: {
                type: String,
                default: 'mmHg'
            },
            timestamp: {
                type: Date,
                default: Date.now
            }
        },
        
        respiratoryRate: {
            value: {
                type: Number,
                required: true,
                min: 10,
                max: 100
            },
            unit: {
                type: String,
                default: 'breaths/min'
            },
            timestamp: {
                type: Date,
                default: Date.now
            }
        },
        
        oxygenSaturation: {
            value: {
                type: Number,
                required: true,
                min: 70,
                max: 100
            },
            unit: {
                type: String,
                default: '%'
            },
            timestamp: {
                type: Date,
                default: Date.now
            }
        },
        
        temperature: {
            value: {
                type: Number,
                min: 32,
                max: 42
            },
            unit: {
                type: String,
                default: '°C'
            },
            timestamp: {
                type: Date,
                default: Date.now
            }
        }
    },
    
    // Status and Alerts
    status: {
        type: String,
        enum: ['Stable', 'Alert', 'Critical'],
        default: 'Stable'
    },
    
    alertReason: {
        type: String,
        trim: true
    },
    
    alerts: [{
        type: {
            type: String,
            enum: ['Bradycardia', 'Tachycardia', 'Tachypnea', 'Bradypnea', 'Hypoxia', 'Hypertension', 'Hypotension', 'Other']
        },
        message: String,
        severity: {
            type: String,
            enum: ['Low', 'Medium', 'High', 'Critical'],
            default: 'Medium'
        },
        timestamp: {
            type: Date,
            default: Date.now
        },
        resolved: {
            type: Boolean,
            default: false
        }
    }],
    
    // Medical Information
    gestationalAge: {
        type: Number, // in weeks
        min: 22,
        max: 42
    },
    
    birthWeight: {
        type: Number, // in grams
        min: 300,
        max: 6000
    },
    
    diagnosis: [{
        condition: String,
        diagnosedAt: Date,
        notes: String
    }],
    
    medications: [{
        name: String,
        dosage: String,
        frequency: String,
        startDate: Date,
        endDate: Date
    }],
    
    // Care Team
    assignedDoctor: {
        type: String
    },
    
    assignedNurse: {
        type: String
    },
    
    // Admission Details
    admissionDate: {
        type: Date,
        default: Date.now
    },
    
    expectedDischargeDate: {
        type: Date
    },
    
    dischargeDate: {
        type: Date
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
nicuSchema.index({ babyId: 1 });
nicuSchema.index({ status: 1, admissionDate: -1 });
nicuSchema.index({ 'vitalSigns.heartRate.timestamp': -1 });

module.exports = mongoose.model('NICU', nicuSchema);
