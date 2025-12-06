const express = require('express');
const router = express.Router();
const Maternal = require('../models/Maternal');

// @route   POST /api/maternal
// @desc    Create new maternal health record
// @access  Public
router.post('/', async (req, res) => {
    try {
        const {
            motherName,
            maternalAge,
            gestationalWeek,
            gbsStatus,
            hasGestationalDiabetes,
            previousCSection,
            maternalNotes,
            bloodPressure,
            bloodType
        } = req.body;

        // Calculate risk assessment
        let points = 0;
        let factors = [];
        
        if (maternalAge >= 35) {
            points += 1;
            factors.push('Advanced maternal age');
        }
        if (maternalAge >= 40) {
            points += 1;
            factors.push('Very advanced maternal age');
        }
        if (gestationalWeek < 37) {
            points += 3;
            factors.push('Preterm pregnancy');
        }
        if (hasGestationalDiabetes) {
            points += 2;
            factors.push('Gestational diabetes');
        }
        if (previousCSection) {
            points += 1;
            factors.push('Previous C-section');
        }
        if (gbsStatus === 'Positive') {
            points += 1;
            factors.push('GBS positive');
        }

        let riskScore = 'Low Risk';
        let recommendation = 'Standard prenatal care recommended. Continue regular checkups.';

        if (points >= 1 && points <= 3) {
            riskScore = 'Moderate Risk';
            recommendation = 'Increased monitoring recommended. Consider more frequent checkups and specialist consultation.';
        } else if (points > 3) {
            riskScore = 'High Risk';
            recommendation = 'Immediate specialist consultation advised. Close monitoring and specialized care plan required.';
        }

        const maternalRecord = new Maternal({
            motherName,
            maternalAge,
            gestationalWeek,
            gbsStatus,
            hasGestationalDiabetes,
            previousCSection,
            maternalNotes,
            bloodPressure,
            bloodType,
            riskAssessment: {
                points,
                riskScore,
                factors,
                recommendation,
                assessedAt: new Date()
            }
        });

        const savedRecord = await maternalRecord.save();

        res.status(201).json({
            success: true,
            message: 'Maternal health record created successfully',
            data: savedRecord
        });
    } catch (error) {
        console.error('Error creating maternal record:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating maternal health record',
            error: error.message
        });
    }
});

// @route   GET /api/maternal
// @desc    Get all maternal health records
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, riskScore } = req.query;
        
        let query = {};
        if (riskScore) {
            query['riskAssessment.riskScore'] = riskScore;
        }

        const records = await Maternal.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        const total = await Maternal.countDocuments(query);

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
        console.error('Error fetching maternal records:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching maternal health records',
            error: error.message
        });
    }
});

// @route   GET /api/maternal/:id
// @desc    Get single maternal health record
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const record = await Maternal.findById(req.params.id);
        
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Maternal health record not found'
            });
        }

        res.json({
            success: true,
            data: record
        });
    } catch (error) {
        console.error('Error fetching maternal record:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching maternal health record',
            error: error.message
        });
    }
});

// @route   PUT /api/maternal/:id
// @desc    Update maternal health record
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const updatedRecord = await Maternal.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({
                success: false,
                message: 'Maternal health record not found'
            });
        }

        res.json({
            success: true,
            message: 'Maternal health record updated successfully',
            data: updatedRecord
        });
    } catch (error) {
        console.error('Error updating maternal record:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating maternal health record',
            error: error.message
        });
    }
});

// @route   DELETE /api/maternal/:id
// @desc    Delete maternal health record
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const deletedRecord = await Maternal.findByIdAndDelete(req.params.id);

        if (!deletedRecord) {
            return res.status(404).json({
                success: false,
                message: 'Maternal health record not found'
            });
        }

        res.json({
            success: true,
            message: 'Maternal health record deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting maternal record:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting maternal health record',
            error: error.message
        });
    }
});

module.exports = router;
