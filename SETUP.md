# 💝 Vatsalya AI - Complete Setup Guide

## 🌸 Beautiful Maternity-Themed Platform

Vatsalya AI is a comprehensive maternal and infant care platform featuring:
- **Beautiful maternity-themed UI** with soft pastels and nurturing design
- **Complete backend API** with Express.js and MongoDB
- **Real-time NICU monitoring**
- **Multilingual support** (English, Hindi, Marathi, Kannada)

---

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v16.0.0 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

---

## 🚀 Installation & Setup

### Step 1: Install MongoDB

#### Windows:
1. Download MongoDB from the official website
2. Run the installer and follow the setup wizard
3. MongoDB service will start automatically

To verify installation:
```powershell
mongod --version
```

#### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

### Step 2: Backend Setup

Navigate to the backend directory:
```powershell
cd backend
```

Install dependencies:
```powershell
npm install
```

Create environment file:
```powershell
copy .env.example .env
```

Edit the `.env` file if needed (default settings should work for local development).

---

### Step 3: Initialize Database

Seed the database with sample data:
```powershell
npm run seed
```

You should see:
```
✅ Database seeded successfully!
   - 3 maternal records
   - 3 infant records
   - 3 NICU records
   - 2 messages
```

---

### Step 4: Start the Backend Server

Start the backend server in development mode:
```powershell
npm run dev
```

Or in production mode:
```powershell
npm start
```

The server will start on **http://localhost:5000**

Verify it's running by visiting: http://localhost:5000/api/health

---

### Step 5: Run the Frontend

Open a new terminal window and navigate to the root directory:
```powershell
cd ..
```

Serve the frontend using a simple HTTP server:

#### Option 1: Using Python (if installed):
```powershell
python -m http.server 3000
```

#### Option 2: Using Node.js http-server:
```powershell
npx http-server -p 3000
```

#### Option 3: Using Live Server (VS Code extension):
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

The frontend will be available at **http://localhost:3000**

---

## 🎨 Features Overview

### 1. **Maternal Health Portal**
- Risk assessment based on maternal age, gestational week, diabetes, etc.
- Real-time risk scoring
- Personalized recommendations
- Report generation

### 2. **NICU Dashboard**
- Real-time vital signs monitoring
- Automatic alert system for abnormal conditions
- Visual status indicators
- Heart rate, blood pressure, respiratory rate, SpO2 tracking

### 3. **Infant Care Portal**
- Daily care logging
- Feeding type tracking
- Stool color and consistency analysis
- AI-powered care recommendations
- Interactive chat assistant

### 4. **Doctor Connect**
- Generate comprehensive health reports
- Secure messaging system
- Patient-doctor communication

---

## 📡 API Endpoints

### Maternal Health
- `POST /api/maternal` - Create maternal record
- `GET /api/maternal` - Get all records
- `GET /api/maternal/:id` - Get single record
- `PUT /api/maternal/:id` - Update record
- `DELETE /api/maternal/:id` - Delete record

### Infant Care
- `POST /api/infant` - Create infant record
- `GET /api/infant` - Get all records
- `GET /api/infant/:id` - Get single record
- `PUT /api/infant/:id` - Update record
- `DELETE /api/infant/:id` - Delete record

### NICU
- `POST /api/nicu` - Create NICU record
- `GET /api/nicu` - Get all records
- `GET /api/nicu/:id` - Get single record
- `PUT /api/nicu/:id/vitals` - Update vital signs
- `PUT /api/nicu/:id` - Update record
- `DELETE /api/nicu/:id` - Delete record

### Doctor/Messages
- `POST /api/doctor/message` - Send message
- `GET /api/doctor/messages` - Get all messages
- `GET /api/doctor/report/maternal/:id` - Generate maternal report
- `GET /api/doctor/report/infant/:id` - Generate infant report
- `PUT /api/doctor/message/:id/read` - Mark message as read

---

## 🎨 UI Theme Colors

The beautiful maternity theme uses:
- **Soft Pink**: #FFB5D8
- **Lavender**: #D9A8FF
- **Mint Green**: #B8E6D5
- **Peach**: #FFD4B8
- **Rose**: #FF9EC6

All with smooth gradients and gentle animations for a nurturing, calming experience.

---

## 🗄️ Database Schema

### Maternal Collection
- Patient information
- Health data (age, gestational week, GBS status)
- Risk assessment with scoring
- Medical history

### Infant Collection
- Infant information
- Feeding details
- Stool analysis
- Care plan
- Vital signs
- Immunization records

### NICU Collection
- Baby identification
- Real-time vital signs
- Alert system
- Medical information
- Care team assignments

### Message Collection
- Sender information
- Message details
- Priority and status
- Reply threading

---

## 🔧 Troubleshooting

### MongoDB Connection Issues
If you see "MongoDB connection error":
1. Verify MongoDB is running: `mongod --version`
2. Check if MongoDB service is active
3. Verify connection string in `.env` file

### Port Already in Use
If port 5000 is already in use:
1. Change PORT in `.env` file
2. Or kill the process using the port:
   ```powershell
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

### CORS Issues
If you see CORS errors:
1. Ensure backend is running
2. Check CORS_ORIGIN in `.env`
3. Make sure frontend is making requests to correct backend URL

---

## 📱 Testing the Application

### Test API with curl or Postman:

#### Create a maternal record:
```powershell
curl -X POST http://localhost:5000/api/maternal -H "Content-Type: application/json" -d "{\"motherName\":\"Test Mother\",\"maternalAge\":30,\"gestationalWeek\":38,\"gbsStatus\":\"Negative\",\"hasGestationalDiabetes\":false,\"previousCSection\":false}"
```

#### Get all maternal records:
```powershell
curl http://localhost:5000/api/maternal
```

---

## 🌟 Next Steps

1. **Customize the UI**: Edit `style.css` for your preferred color scheme
2. **Add Authentication**: Implement user login/registration
3. **Deploy**: Deploy to Heroku, Vercel, or your preferred hosting
4. **Extend Features**: Add more health tracking features
5. **Mobile App**: Create React Native or Flutter app using the same API

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 💖 Acknowledgments

Built with love for maternal and infant healthcare.

**Vatsalya** (Sanskrit: वात्सल्य) means "parental love" or "affection towards children"

---

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Enjoy using Vatsalya AI! 💝👶🏥**
