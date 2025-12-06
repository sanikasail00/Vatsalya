const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const Maternal = require('./models/Maternal');
const Infant = require('./models/Infant');
const NICU = require('./models/NICU');
const Message = require('./models/Message');

// Connect to MongoDB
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

// Seed data
const maternalData = [
    {
        motherName: 'Priya Sharma',
        maternalAge: 28,
        gestationalWeek: 38,
        gbsStatus: 'Negative',
        hasGestationalDiabetes: false,
        previousCSection: false,
        maternalNotes: 'Regular checkups, no complications',
        bloodPressure: { systolic: 120, diastolic: 80 },
        bloodType: 'O+',
        riskAssessment: {
            points: 0,
            riskScore: 'Low Risk',
            factors: [],
            recommendation: 'Standard prenatal care recommended. Continue regular checkups.',
            assessedAt: new Date()
        }
    },
    {
        motherName: 'Anjali Desai',
        maternalAge: 36,
        gestationalWeek: 35,
        gbsStatus: 'Positive',
        hasGestationalDiabetes: true,
        previousCSection: false,
        maternalNotes: 'Gestational diabetes, monitoring blood sugar levels',
        bloodPressure: { systolic: 135, diastolic: 85 },
        bloodType: 'A+',
        riskAssessment: {
            points: 5,
            riskScore: 'High Risk',
            factors: ['Advanced maternal age', 'Preterm pregnancy', 'Gestational diabetes', 'GBS positive'],
            recommendation: 'Immediate specialist consultation advised. Close monitoring and specialized care plan required.',
            assessedAt: new Date()
        }
    },
    {
        motherName: 'Lakshmi Patel',
        maternalAge: 31,
        gestationalWeek: 39,
        gbsStatus: 'Negative',
        hasGestationalDiabetes: false,
        previousCSection: true,
        maternalNotes: 'Previous C-section, planning VBAC',
        bloodPressure: { systolic: 118, diastolic: 78 },
        bloodType: 'B+',
        riskAssessment: {
            points: 1,
            riskScore: 'Moderate Risk',
            factors: ['Previous C-section'],
            recommendation: 'Increased monitoring recommended. Consider more frequent checkups and specialist consultation.',
            assessedAt: new Date()
        }
    }
];

const infantData = [
    {
        infantName: 'Baby Arjun',
        infantAgeWeeks: 8,
        dateOfBirth: new Date(Date.now() - 8 * 7 * 24 * 60 * 60 * 1000),
        feedingType: 'Breastfed',
        feedingFrequency: 8,
        stoolColor: 'Yellow',
        stoolConsistency: 'Seedy',
        babyNotes: 'Healthy, gaining weight well',
        weight: { value: 4.2, recordedAt: new Date() },
        height: { value: 52, recordedAt: new Date() },
        temperature: { value: 36.8, recordedAt: new Date() },
        parentContact: {
            name: 'Rohit Kumar',
            phone: '+91-9876543210',
            email: 'rohit.kumar@example.com'
        },
        carePlan: {
            summary: 'Infant: Baby Arjun, Age: 8 weeks, Feeding: Breastfed, Stool: Yellow/Seedy',
            recommendation: 'Breastfeeding is optimal. Feed on demand every 2-3 hours. Ensure proper latch.',
            alerts: [],
            generatedAt: new Date()
        }
    },
    {
        infantName: 'Baby Aisha',
        infantAgeWeeks: 12,
        dateOfBirth: new Date(Date.now() - 12 * 7 * 24 * 60 * 60 * 1000),
        feedingType: 'Formula',
        feedingFrequency: 6,
        stoolColor: 'Brown',
        stoolConsistency: 'Pasty',
        babyNotes: 'Switched to formula, slight constipation',
        weight: { value: 5.1, recordedAt: new Date() },
        height: { value: 56, recordedAt: new Date() },
        temperature: { value: 36.9, recordedAt: new Date() },
        parentContact: {
            name: 'Fatima Khan',
            phone: '+91-9123456789',
            email: 'fatima.khan@example.com'
        },
        carePlan: {
            summary: 'Infant: Baby Aisha, Age: 12 weeks, Feeding: Formula, Stool: Brown/Pasty',
            recommendation: 'Ensure formula is prepared hygienically. Watch for constipation or diarrhea. Feed every 3-4 hours.',
            alerts: [],
            generatedAt: new Date()
        }
    },
    {
        infantName: 'Baby Riya',
        infantAgeWeeks: 4,
        dateOfBirth: new Date(Date.now() - 4 * 7 * 24 * 60 * 60 * 1000),
        feedingType: 'Mixed',
        feedingFrequency: 10,
        stoolColor: 'Green',
        stoolConsistency: 'Seedy',
        babyNotes: 'Mix of breastmilk and formula, doing well',
        weight: { value: 3.8, recordedAt: new Date() },
        height: { value: 50, recordedAt: new Date() },
        temperature: { value: 36.7, recordedAt: new Date() },
        parentContact: {
            name: 'Sunita Reddy',
            phone: '+91-9988776655',
            email: 'sunita.reddy@example.com'
        },
        carePlan: {
            summary: 'Infant: Baby Riya, Age: 4 weeks, Feeding: Mixed, Stool: Green/Seedy',
            recommendation: 'Mixed feeding is acceptable. Maintain consistent feeding schedule. Monitor for digestive issues. Newborns require frequent feeding and close monitoring. Watch for jaundice and proper weight gain.',
            alerts: [],
            generatedAt: new Date()
        }
    }
];

const nicuData = [
    {
        babyName: 'Baby Sharma',
        babyId: 'NICU-001',
        vitalSigns: {
            heartRate: { value: 135, unit: 'bpm', timestamp: new Date() },
            bloodPressure: { systolic: 75, diastolic: 50, unit: 'mmHg', timestamp: new Date() },
            respiratoryRate: { value: 45, unit: 'breaths/min', timestamp: new Date() },
            oxygenSaturation: { value: 98, unit: '%', timestamp: new Date() },
            temperature: { value: 36.5, unit: '°C', timestamp: new Date() }
        },
        status: 'Stable',
        alertReason: '',
        alerts: [],
        gestationalAge: 36,
        birthWeight: 2800,
        admissionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        assignedDoctor: 'Dr. Mehta',
        assignedNurse: 'Nurse Patel'
    },
    {
        babyName: 'Baby Khan',
        babyId: 'NICU-002',
        vitalSigns: {
            heartRate: { value: 95, unit: 'bpm', timestamp: new Date() },
            bloodPressure: { systolic: 80, diastolic: 55, unit: 'mmHg', timestamp: new Date() },
            respiratoryRate: { value: 65, unit: 'breaths/min', timestamp: new Date() },
            oxygenSaturation: { value: 99, unit: '%', timestamp: new Date() },
            temperature: { value: 36.8, unit: '°C', timestamp: new Date() }
        },
        status: 'Alert',
        alertReason: 'Bradycardia (Low Heart Rate); Tachypnea (High Respiratory Rate)',
        alerts: [
            {
                type: 'Bradycardia',
                message: 'Low heart rate: 95 bpm',
                severity: 'High',
                timestamp: new Date(),
                resolved: false
            },
            {
                type: 'Tachypnea',
                message: 'High respiratory rate: 65/min',
                severity: 'High',
                timestamp: new Date(),
                resolved: false
            }
        ],
        gestationalAge: 34,
        birthWeight: 2200,
        admissionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        assignedDoctor: 'Dr. Singh',
        assignedNurse: 'Nurse Sharma'
    },
    {
        babyName: 'Baby Lee',
        babyId: 'NICU-003',
        vitalSigns: {
            heartRate: { value: 140, unit: 'bpm', timestamp: new Date() },
            bloodPressure: { systolic: 70, diastolic: 45, unit: 'mmHg', timestamp: new Date() },
            respiratoryRate: { value: 50, unit: 'breaths/min', timestamp: new Date() },
            oxygenSaturation: { value: 97, unit: '%', timestamp: new Date() },
            temperature: { value: 36.6, unit: '°C', timestamp: new Date() }
        },
        status: 'Stable',
        alertReason: '',
        alerts: [],
        gestationalAge: 38,
        birthWeight: 3100,
        admissionDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        assignedDoctor: 'Dr. Mehta',
        assignedNurse: 'Nurse Kumar'
    }
];

const messageData = [
    {
        senderType: 'Patient',
        senderName: 'Priya Sharma',
        senderEmail: 'priya.sharma@example.com',
        subject: 'Question about prenatal vitamins',
        message: 'Hello Doctor, I wanted to ask if I should continue taking prenatal vitamins after delivery while breastfeeding?',
        category: 'Maternal',
        priority: 'Medium',
        status: 'Sent'
    },
    {
        senderType: 'Patient',
        senderName: 'Rohit Kumar',
        senderEmail: 'rohit.kumar@example.com',
        subject: 'Baby feeding schedule',
        message: 'Our baby seems to be feeding very frequently, about every 2 hours. Is this normal for an 8-week-old?',
        category: 'Infant',
        priority: 'Medium',
        status: 'Read',
        readAt: new Date()
    }
];

// Seed function
const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Maternal.deleteMany({});
        await Infant.deleteMany({});
        await NICU.deleteMany({});
        await Message.deleteMany({});

        // Insert new data
        console.log('📝 Seeding maternal health records...');
        await Maternal.insertMany(maternalData);

        console.log('👶 Seeding infant care records...');
        await Infant.insertMany(infantData);

        console.log('🏥 Seeding NICU records...');
        await NICU.insertMany(nicuData);

        console.log('💌 Seeding messages...');
        await Message.insertMany(messageData);

        console.log('✅ Database seeded successfully!');
        console.log(`   - ${maternalData.length} maternal records`);
        console.log(`   - ${infantData.length} infant records`);
        console.log(`   - ${nicuData.length} NICU records`);
        console.log(`   - ${messageData.length} messages`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder
seedDatabase();
