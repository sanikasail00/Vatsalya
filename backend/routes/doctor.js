const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const Maternal = require('../models/Maternal');
const Infant = require('../models/Infant');

// @route   POST /api/doctor/message
// @desc    Send a message to doctor
// @access  Public
router.post('/message', async (req, res) => {
    try {
        const {
            senderType,
            senderName,
            senderEmail,
            subject,
            message,
            category,
            priority
        } = req.body;

        const newMessage = new Message({
            senderType: senderType || 'Patient',
            senderName,
            senderEmail,
            subject,
            message,
            category: category || 'General',
            priority: priority || 'Medium',
            status: 'Sent'
        });

        const savedMessage = await newMessage.save();

        res.status(201).json({
            success: true,
            message: 'Message sent successfully',
            data: savedMessage
        });
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({
            success: false,
            message: 'Error sending message',
            error: error.message
        });
    }
});

// @route   GET /api/doctor/messages
// @desc    Get all messages
// @access  Public
router.get('/messages', async (req, res) => {
    try {
        const { limit = 20, page = 1, status, category } = req.query;
        
        let query = {};
        if (status) query.status = status;
        if (category) query.category = category;

        const messages = await Message.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        const total = await Message.countDocuments(query);

        res.json({
            success: true,
            data: messages,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            }
        });
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching messages',
            error: error.message
        });
    }
});

// @route   GET /api/doctor/report/maternal/:id
// @desc    Generate maternal health report
// @access  Public
router.get('/report/maternal/:id', async (req, res) => {
    try {
        const record = await Maternal.findById(req.params.id);
        
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Maternal health record not found'
            });
        }

        const report = {
            reportType: 'Maternal Health Report',
            generatedAt: new Date(),
            patientInfo: {
                name: record.motherName,
                age: record.maternalAge,
                gestationalWeek: record.gestationalWeek
            },
            healthData: {
                gbsStatus: record.gbsStatus,
                hasGestationalDiabetes: record.hasGestationalDiabetes,
                previousCSection: record.previousCSection,
                bloodPressure: record.bloodPressure,
                bloodType: record.bloodType
            },
            riskAssessment: record.riskAssessment,
            notes: record.maternalNotes,
            recommendations: [
                record.riskAssessment.recommendation,
                'Continue regular prenatal checkups',
                'Maintain healthy diet and lifestyle',
                'Monitor for any unusual symptoms'
            ]
        };

        res.json({
            success: true,
            data: report
        });
    } catch (error) {
        console.error('Error generating maternal report:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating maternal report',
            error: error.message
        });
    }
});

// @route   GET /api/doctor/report/infant/:id
// @desc    Generate infant care report
// @access  Public
router.get('/report/infant/:id', async (req, res) => {
    try {
        const record = await Infant.findById(req.params.id);
        
        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Infant care record not found'
            });
        }

        const report = {
            reportType: 'Infant Care Report',
            generatedAt: new Date(),
            infantInfo: {
                name: record.infantName,
                ageWeeks: record.infantAgeWeeks,
                dateOfBirth: record.dateOfBirth
            },
            feedingInfo: {
                type: record.feedingType,
                frequency: record.feedingFrequency
            },
            healthIndicators: {
                stoolColor: record.stoolColor,
                stoolConsistency: record.stoolConsistency,
                weight: record.weight,
                height: record.height,
                temperature: record.temperature
            },
            carePlan: record.carePlan,
            immunizations: record.immunizations,
            notes: record.babyNotes,
            parentContact: record.parentContact
        };

        res.json({
            success: true,
            data: report
        });
    } catch (error) {
        console.error('Error generating infant report:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating infant report',
            error: error.message
        });
    }
});

// @route   PUT /api/doctor/message/:id/read
// @desc    Mark message as read
// @access  Public
router.put('/message/:id/read', async (req, res) => {
    try {
        const updatedMessage = await Message.findByIdAndUpdate(
            req.params.id,
            { 
                $set: { 
                    status: 'Read',
                    readAt: new Date()
                }
            },
            { new: true }
        );

        if (!updatedMessage) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message marked as read',
            data: updatedMessage
        });
    } catch (error) {
        console.error('Error updating message status:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating message status',
            error: error.message
        });
    }
});

module.exports = router;
