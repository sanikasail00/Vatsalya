const express = require('express');
const router = express.Router();
const NICU = require('../models/NICU');

// Helper function to assess baby status
const assessBabyStatus = (vitalSigns) => {
    const alerts = [];
    let status = 'Stable';
    let alertReason = '';

    const { heartRate, respiratoryRate, oxygenSaturation, bloodPressure } = vitalSigns;

    // Heart rate assessment (Normal: 100-180 bpm for newborns)
    if (heartRate.value < 100) {
        alerts.push({
            type: 'Bradycardia',
            message: `Low heart rate: ${heartRate.value} bpm`,
            severity: heartRate.value < 80 ? 'Critical' : 'High'
        });
        status = 'Alert';
        alertReason += 'Bradycardia (Low Heart Rate); ';
    } else if (heartRate.value > 180) {
        alerts.push({
            type: 'Tachycardia',
            message: `High heart rate: ${heartRate.value} bpm`,
            severity: heartRate.value > 200 ? 'Critical' : 'High'
        });
        status = 'Alert';
        alertReason += 'Tachycardia (High Heart Rate); ';
    }

    // Respiratory rate assessment (Normal: 30-60 breaths/min)
    if (respiratoryRate.value < 30) {
        alerts.push({
            type: 'Bradypnea',
            message: `Low respiratory rate: ${respiratoryRate.value}/min`,
            severity: 'High'
        });
        status = 'Alert';
        alertReason += 'Bradypnea (Low Respiratory Rate); ';
    } else if (respiratoryRate.value > 60) {
        alerts.push({
            type: 'Tachypnea',
            message: `High respiratory rate: ${respiratoryRate.value}/min`,
            severity: 'High'
        });
        status = 'Alert';
        alertReason += 'Tachypnea (High Respiratory Rate); ';
    }

    // Oxygen saturation assessment (Normal: >95%)
    if (oxygenSaturation.value < 90) {
        alerts.push({
            type: 'Hypoxia',
            message: `Low oxygen saturation: ${oxygenSaturation.value}%`,
            severity: oxygenSaturation.value < 85 ? 'Critical' : 'High'
        });
        status = 'Alert';
        alertReason += 'Hypoxia (Low Oxygen); ';
    }

    // Blood pressure assessment (Normal systolic: 60-90 mmHg)
    if (bloodPressure.systolic < 50) {
        alerts.push({
            type: 'Hypotension',
            message: `Low blood pressure: ${bloodPressure.systolic}/${bloodPressure.diastolic}`,
            severity: 'High'
        });
        status = 'Alert';
        alertReason += 'Hypotension; ';
    } else if (bloodPressure.systolic > 100) {
        alerts.push({
            type: 'Hypertension',
            message: `High blood pressure: ${bloodPressure.systolic}/${bloodPressure.diastolic}`,
            severity: 'Medium'
        });
        status = 'Alert';
        alertReason += 'Hypertension; ';
    }

    return { status, alertReason: alertReason.trim(), alerts };
};

// @route   POST /api/nicu
// @desc    Create new NICU baby record
// @access  Public
router.post('/', async (req, res) => {
    try {
        const babyData = req.body;
        
        // Assess status based on vital signs
        const assessment = assessBabyStatus(babyData.vitalSigns);
        
        const nicuRecord = new NICU({
            ...babyData,
            status: assessment.status,
            alertReason: assessment.alertReason,
            alerts: assessment.alerts
        });

        const savedRecord = await nicuRecord.save();

        res.status(201).json({
            success: true,
            message: 'NICU record created successfully',
            data: savedRecord
        });
    } catch (error) {
        console.error('Error creating NICU record:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating NICU record',
            error: error.message
        });
    }
});

// @route   GET /api/nicu
// @desc    Get all NICU records
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, status } = req.query;
        
        let query = {};
        if (status) {
            query.status = status;
        }

        const records = await NICU.find(query)
            .sort({ admissionDate: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        const total = await NICU.countDocuments(query);

        res.json({
            success: true,
            data: records,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            }
        });
    } catch (error) {
        console.error('Error fetching NICU records:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching NICU records',
            error: error.message
        });
    }
});

// @route   GET /api/nicu/:id
// @desc    Get single NICU record
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const record = await NICU.findById(req.params.id);
        
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'NICU record not found'
            });
        }

        res.json({
            success: true,
            data: record
        });
    } catch (error) {
        console.error('Error fetching NICU record:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching NICU record',
            error: error.message
        });
    }
});

// @route   PUT /api/nicu/:id/vitals
// @desc    Update vital signs for NICU baby
// @access  Public
router.put('/:id/vitals', async (req, res) => {
    try {
        const { vitalSigns } = req.body;
        
        // Assess new status based on updated vital signs
        const assessment = assessBabyStatus(vitalSigns);
        
        const updatedRecord = await NICU.findByIdAndUpdate(
            req.params.id,
            { 
                $set: { 
                    vitalSigns,
                    status: assessment.status,
                    alertReason: assessment.alertReason
                },
                $push: { alerts: { $each: assessment.alerts } }
            },
            { new: true, runValidators: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({
                success: false,
                message: 'NICU record not found'
            });
        }

        res.json({
            success: true,
            message: 'Vital signs updated successfully',
            data: updatedRecord
        });
    } catch (error) {
        console.error('Error updating vital signs:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating vital signs',
            error: error.message
        });
    }
});

// @route   PUT /api/nicu/:id
// @desc    Update NICU record
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const updatedRecord = await NICU.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({
                success: false,
                message: 'NICU record not found'
            });
        }

        res.json({
            success: true,
            message: 'NICU record updated successfully',
            data: updatedRecord
        });
    } catch (error) {
        console.error('Error updating NICU record:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating NICU record',
            error: error.message
        });
    }
});

// @route   DELETE /api/nicu/:id
// @desc    Delete NICU record
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const deletedRecord = await NICU.findByIdAndDelete(req.params.id);

        if (!deletedRecord) {
            return res.status(404).json({
                success: false,
                message: 'NICU record not found'
            });
        }

        res.json({
            success: true,
            message: 'NICU record deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting NICU record:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting NICU record',
            error: error.message
        });
    }
});

module.exports = router;
