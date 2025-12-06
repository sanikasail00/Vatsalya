# 🚀 Quick Start Guide - Vatsalya AI

## ⚡ Get Up and Running in 5 Minutes!

### Step 1: Install MongoDB (if not already installed)

**Windows:**
```powershell
# Download and install from: https://www.mongodb.com/try/download/community
# The installer will start MongoDB service automatically
```

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

Verify MongoDB is running:
```powershell
mongod --version
```

---

### Step 2: Setup Backend

Open PowerShell/Terminal in the project directory:

```powershell
# Navigate to backend
cd Vatsalya-AI-main\backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Vatsalya AI Server running on port 5000
📍 API Health Check: http://localhost:5000/api/health
```

**✅ Backend is ready!** Keep this terminal window open.

---

### Step 3: Run Frontend

Open a **NEW** PowerShell/Terminal window in the project root:

```powershell
# Navigate to root directory (where index.html is located)
cd Vatsalya-AI-main

# Start a simple HTTP server
npx http-server -p 3000
```

**OR** if you have Python installed:
```powershell
python -m http.server 3000
```

**OR** use Live Server in VS Code:
1. Install "Live Server" extension
2. Right-click `index.html`
3. Click "Open with Live Server"

---

### Step 4: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

**🎉 That's it! Vatsalya AI is now running!**

---

## 🎨 What You'll See

### Beautiful Maternity-Themed Interface
- Soft pastel colors (pinks, lavenders, mint greens)
- Smooth animations
- Three main sections:
  1. **Maternal Health** - Risk assessment
  2. **NICU Dashboard** - Real-time monitoring
  3. **Infant Care** - Daily tracking

### Try These Features:

1. **Maternal Health Tab:**
   - Enter maternal age (e.g., 32)
   - Enter gestational week (e.g., 38)
   - Select GBS status
   - Click "Analyze Risk"
   - See personalized risk assessment!

2. **NICU Dashboard Tab:**
   - View real-time vital signs
   - Watch vitals update every 3 seconds
   - See alert status for abnormal conditions

3. **Infant Care Tab:**
   - Enter baby's age in weeks
   - Select feeding type
   - Choose stool color and consistency
   - Get personalized care recommendations
   - Open AI chat assistant (green button)

---

## 🔍 Verify Everything Works

### Check Backend API:
Visit: http://localhost:5000/api/health

Should show:
```json
{
  "status": "healthy",
  "message": "Vatsalya AI API is running"
}
```

### Check Database:
```powershell
# In a new terminal
mongosh

# List databases
show dbs

# Use Vatsalya AI database
use vatsalya-ai

# See collections
show collections

# View sample data
db.maternals.find().pretty()
db.infants.find().pretty()
db.nicus.find().pretty()
```

---

## 🎯 Quick API Tests

### Create a Maternal Record:
```powershell
curl -X POST http://localhost:5000/api/maternal -H "Content-Type: application/json" -d "{\"motherName\":\"Test Mother\",\"maternalAge\":30,\"gestationalWeek\":38,\"gbsStatus\":\"Negative\",\"hasGestationalDiabetes\":false,\"previousCSection\":false}"
```

### Get All Records:
```powershell
curl http://localhost:5000/api/maternal
```

---

## 🛠️ Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB service is running
- Check if port 27017 is available
- Try restarting MongoDB service

### "Port 5000 already in use"
- Change PORT in backend/.env to 5001
- Update API_BASE_URL in api.js to match

### "Cannot GET /"
- Make sure you're accessing the frontend on port 3000, not 5000
- Port 5000 is for the API backend only

### Frontend not loading
- Make sure you're running an HTTP server
- Don't open index.html directly (file://)
- Use http://localhost:3000 or Live Server

---

## 📖 Next Steps

1. ✅ Explore all three tabs (Maternal, NICU, Infant)
2. ✅ Try the language selector (English, Hindi, Marathi, Kannada)
3. ✅ Generate and print reports
4. ✅ Send a message via Doctor Connect
5. ✅ Check the API documentation in SETUP.md
6. ✅ Customize colors in style.css

---

## 🎉 You're All Set!

Enjoy using Vatsalya AI! 💝

For detailed documentation, see:
- [SETUP.md](SETUP.md) - Complete setup guide
- [README.md](README.md) - Project overview

**Happy coding! 🚀👶💖**
