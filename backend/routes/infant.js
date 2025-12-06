const express = require('express');
const router = express.Router();
const Infant = require('../models/Infant');

// @route   POST /api/infant
// @desc    Create new infant care record
// @access  Public
router.post('/', async (req, res) => {
    try {
        const {
            infantName,
            infantAgeWeeks,
            dateOfBirth,
            feedingType,
            feedingFrequency,
            stoolColor,
            stoolConsistency,
            babyNotes,
            weight,
            height,
            temperature,
            parentContact
        } = req.body;

        // Generate care plan based on inputs
        let summary = `Infant: ${infantName}, Age: ${infantAgeWeeks} weeks, Feeding: ${feedingType}, Stool: ${stoolColor}/${stoolConsistency}`;
        let recommendation = 'Follow standard infant care guidelines. Continue monitoring.';
        let alerts = [];

        // Feeding recommendations
        if (feedingType === 'Breastfed') {
            recommendation = 'Breastfeeding is optimal. Feed on demand every 2-3 hours. Ensure proper latch.';
        } else if (feedingType === 'Formula') {
            recommendation = 'Ensure formula is prepared hygienically. Watch for constipation or diarrhea. Feed every 3-4 hours.';
        } else if (feedingType === 'Mixed') {
            recommendation = 'Mixed feeding is acceptable. Maintain consistent feeding schedule. Monitor for digestive issues.';
        }

        // Stool color alerts
        if (stoolColor === 'White/Gray' || stoolColor === 'Red' || stoolColor === 'Black') {
            alerts.push(`⚠️ URGENT: Abnormal stool color (${stoolColor}) detected. Contact pediatrician immediately.`);
            recommendation = `⚠️ URGENT: Abnormal stool color detected. Seek immediate medical attention.`;
        }

        // Stool consistency alerts
        if (stoolConsistency === 'Watery') {
            alerts.push('⚠️ Possible diarrhea detected. Monitor hydration.');
            recommendation += ' Keep baby well-hydrated. Consult doctor if diarrhea persists.';
        } else if (stoolConsistency === 'Hard') {
            alerts.push('Possible constipation detected.');
            recommendation += ' Consider dietary adjustments. Consult pediatrician if constipation continues.';
        }

        // Age-specific guidance
        if (infantAgeWeeks < 6) {
            recommendation += ' Newborns require frequent feeding and close monitoring. Watch for jaundice and proper weight gain.';
        } else if (infantAgeWeeks > 24) {
            recommendation += ' At 6+ months, complementary foods may be introduced with pediatrician guidance.';
        }

        const infantRecord = new Infant({
            infantName,
            infantAgeWeeks,
            dateOfBirth,
            feedingType,
            feedingFrequency,
            stoolColor,
            stoolConsistency,
            babyNotes,
            weight,
            height,
            temperature,
            parentContact,
            carePlan: {
                summary,
                recommendation,
                alerts,
                generatedAt: new Date()
            }
        });

        const savedRecord = await infantRecord.save();

        res.status(201).json({
            success: true,
            message: 'Infant care record created successfully',
            data: savedRecord
        });
    } catch (error) {
        console.error('Error creating infant record:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating infant care record',
            error: error.message
        });
    }
});

// @route   GET /api/infant
// @desc    Get all infant care records
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, feedingType } = req.query;
        
        let query = {};
        if (feedingType) {
            query.feedingType = feedingType;
        }

        const records = await Infant.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        const total = await Infant.countDocuments(query);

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
        console.error('Error fetching infant records:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching infant care records',
            error: error.message
        });
    }
});

// @route   GET /api/infant/:id
// @desc    Get single infant care record
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const record = await Infant.findById(req.params.id);
        
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Infant care record not found'
            });
        }

        res.json({
            success: true,
            data: record
        });
    } catch (error) {
        console.error('Error fetching infant record:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching infant care record',
            error: error.message
        });
    }
});

// @route   PUT /api/infant/:id
// @desc    Update infant care record
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const updatedRecord = await Infant.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({
                success: false,
                message: 'Infant care record not found'
            });
        }

        res.json({
            success: true,
            message: 'Infant care record updated successfully',
            data: updatedRecord
        });
    } catch (error) {
        console.error('Error updating infant record:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating infant care record',
            error: error.message
        });
    }
});

// @route   DELETE /api/infant/:id
// @desc    Delete infant care record
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const deletedRecord = await Infant.findByIdAndDelete(req.params.id);

        if (!deletedRecord) {
            return res.status(404).json({
                success: false,
                message: 'Infant care record not found'
            });
        }

        res.json({
            success: true,
            message: 'Infant care record deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting infant record:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting infant care record',
            error: error.message
        });
    }
});

module.exports = router;
