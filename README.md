# 💝 Vatsalya AI - Maternal & Infant Care Platform

![Vatsalya AI](https://img.shields.io/badge/Vatsalya-AI-FFB5D8?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Vatsalya AI** is a comprehensive, multilingual health dashboard designed for **maternal health monitoring**, **NICU (Neonatal Intensive Care Unit) insights**, and **infant daily care tracking**.

Features a **beautiful maternity-themed UI** with soft pastels, nurturing design, and a complete **backend API** with **MongoDB database**.

> **Vatsalya** (Sanskrit: वात्सल्य) means "parental love" or "affection towards children"

---

## ✨ Features

### 🌸 Beautiful Maternity-Themed UI
- Soft pastel color palette (pinks, lavenders, mint greens)
- Smooth animations and gentle transitions
- Nurturing, calming design optimized for maternal care
- Responsive design for mobile, tablet, and desktop

### 🤰 **Maternal Health Portal**
- Risk analysis based on maternal age, gestational week, diabetes status, and medical history
- Real-time risk score and recommendations
- Report generation with printable summaries
- Personalized health tracking

### 🏥 **NICU Dashboard**
- Real-time simulated monitoring of neonatal vitals (heart rate, BP, respiration, SpO₂)
- Visual alerts for abnormal conditions
- Automatic status assessment (Stable/Alert/Critical)
- Multi-baby monitoring support

### 👶 **Infant Care Portal**
- Daily log input for feeding type, stool color/consistency, and symptoms
- Personalized care plan recommendations
- Integrated AI Baby Care Assistant for basic guidance (simulation)
- Weight, height, and temperature tracking
- Immunization records

### 👨‍⚕️ **Doctor Connect**
- Generate comprehensive maternal and infant reports
- Secure messaging simulation for healthcare communication
- Priority-based message handling
- Report printing functionality

### 🌍 **Multilingual Support**
- 🇬🇧 English (EN)
- 🇮🇳 हिंदी (Hindi)
- 🇮🇳 मराठी (Marathi)
- 🇮🇳 ಕನ್ನಡ (Kannada)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16.0.0 or higher)
- MongoDB (v5.0 or higher)
- npm or yarn

### Installation

1. **Install MongoDB** (if not already installed)
   - Windows: Download from [MongoDB website](https://www.mongodb.com/try/download/community)
   - macOS: `brew install mongodb-community`
   - Linux: Follow [MongoDB installation guide](https://docs.mongodb.com/manual/installation/)

2. **Clone the repository**
   ```bash
   cd Vatsalya-AI-main
   ```

3. **Setup Backend**
   ```bash
   cd backend
   npm install
   copy .env.example .env
   npm run seed
   npm run dev
   ```

4. **Run Frontend**
   ```bash
   # In a new terminal, from the root directory
   npx http-server -p 3000
   # Or use Live Server extension in VS Code
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health: http://localhost:5000/api/health

📖 **For detailed setup instructions, see [SETUP.md](SETUP.md)**

---

## 📂 Project Structure

```
Vatsalya-AI-main/
├── index.html              # Main entry point
├── style.css               # Beautiful maternity-themed styles
├── script.js               # Frontend application logic
├── backend/
│   ├── server.js           # Express server
│   ├── models/             # MongoDB schemas
│   │   ├── Maternal.js
│   │   ├── Infant.js
│   │   ├── NICU.js
│   │   └── Message.js
│   ├── routes/             # API routes
│   │   ├── maternal.js
│   │   ├── infant.js
│   │   ├── nicu.js
│   │   └── doctor.js
│   ├── seed.js             # Database seeder
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── SETUP.md                # Detailed setup guide
└── README.md               # This file
```

---

## 🎨 UI Color Palette

The beautiful maternity theme features:

- **Primary Pink**: `#FFB5D8` - Soft, nurturing rose
- **Lavender**: `#D9A8FF` - Calming purple
- **Mint Green**: `#B8E6D5` - Fresh, safe feeling
- **Peach**: `#FFD4B8` - Warm, comforting
- **Rose Pink**: `#FF9EC6` - Gentle, caring

All with smooth gradients and gentle animations for a soothing experience.

---

## 📡 API Endpoints

### Maternal Health
- `POST /api/maternal` - Create record
- `GET /api/maternal` - Get all records
- `GET /api/maternal/:id` - Get single record
- `PUT /api/maternal/:id` - Update record
- `DELETE /api/maternal/:id` - Delete record

### Infant Care
- `POST /api/infant` - Create record
- `GET /api/infant` - Get all records
- `GET /api/infant/:id` - Get single record
- `PUT /api/infant/:id` - Update record
- `DELETE /api/infant/:id` - Delete record

### NICU
- `POST /api/nicu` - Create record
- `GET /api/nicu` - Get all records
- `GET /api/nicu/:id` - Get single record
- `PUT /api/nicu/:id/vitals` - Update vitals
- `PUT /api/nicu/:id` - Update record
- `DELETE /api/nicu/:id` - Delete record

### Doctor/Messages
- `POST /api/doctor/message` - Send message
- `GET /api/doctor/messages` - Get messages
- `GET /api/doctor/report/maternal/:id` - Maternal report
- `GET /api/doctor/report/infant/:id` - Infant report
- `PUT /api/doctor/message/:id/read` - Mark as read

---

## 🗄️ Database Schema

### Collections
1. **Maternal** - Maternal health records with risk assessment
2. **Infant** - Infant care records with feeding and stool tracking
3. **NICU** - NICU monitoring with real-time vitals
4. **Message** - Doctor-patient communication

See individual model files in `backend/models/` for detailed schemas.

---

## 🧪 Testing

Test the API using curl, Postman, or your favorite API client.

**Example: Create a maternal record**
```bash
curl -X POST http://localhost:5000/api/maternal \
  -H "Content-Type: application/json" \
  -d '{
    "motherName": "Test Mother",
    "maternalAge": 30,
    "gestationalWeek": 38,
    "gbsStatus": "Negative"
  }'
```

---

## 🚀 Deployment

### Backend (Heroku)
```bash
cd backend
heroku create vatsalya-ai-api
git push heroku main
```

### Frontend (Vercel/Netlify)
- Deploy the root directory containing index.html
- Update API URLs in script.js to point to your deployed backend

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

Feel free to check [issues page](https://github.com/yourusername/vatsalya-ai/issues).

---

## 📄 License

This project is [MIT](LICENSE) licensed.

---

## 🙏 Acknowledgments

- Built with ❤️ for maternal and infant healthcare
- Designed to support mothers and babies worldwide
- Inspired by the need for accessible healthcare technology

---

## 📞 Contact & Support

For questions or support:
- Create an issue in the repository
- Email: support@vatsalya-ai.com (placeholder)

---

**🌸 Made with love for mothers and babies everywhere 💝**

---

Prototype vercel link - https://vatsalya-ai.vercel.app/
