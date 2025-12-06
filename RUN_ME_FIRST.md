# 🚀 RUN VATSALYA AI - COMPLETE GUIDE

## ⚠️ IMPORTANT: You need to complete these steps first!

---

## Step 1: Fix PowerShell Execution Policy (One-time setup)

Open PowerShell **as Administrator** and run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Type **Y** and press Enter when prompted.

This allows you to run npm and other scripts.

---

## Step 2: Install MongoDB

### Option A: Quick Install (Recommended)

1. Download MongoDB from: **https://www.mongodb.com/try/download/community**
2. Choose:
   - **Version**: 7.0.x (Current)
   - **Platform**: Windows
   - **Package**: msi
3. Run the installer:
   - Select **"Complete"** installation
   - ✅ Check **"Install MongoDB as a Service"**
   - ✅ Check **"Install MongoDB Compass"** (optional GUI)
4. Click Install and wait

### Option B: Use MongoDB Atlas (Cloud - Free)

If you don't want to install locally:
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free account and cluster (5 minutes)
3. Get connection string
4. Update `backend\.env` file:
   ```
   MONGODB_URI=your_connection_string_here
   ```

---

## Step 3: Verify MongoDB is Running

Open a **new PowerShell** window and run:

```powershell
mongod --version
```

You should see MongoDB version info. If not, MongoDB is not installed correctly.

To check if MongoDB service is running:

```powershell
Get-Service MongoDB
```

Status should be **"Running"**. If not, start it:

```powershell
net start MongoDB
```

---

## Step 4: Install Backend Dependencies

Open PowerShell in the project folder:

```powershell
cd Vatsalya-AI-main\backend
npm install
```

This will install Express, MongoDB driver, etc. (takes 1-2 minutes)

---

## Step 5: Seed the Database

Still in the backend folder:

```powershell
npm run seed
```

You should see:
```
✅ MongoDB connected successfully
✅ Database seeded successfully!
   - 3 maternal records
   - 3 infant records
   - 3 NICU records
   - 2 messages
```

---

## Step 6: Start the Backend Server

```powershell
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Vatsalya AI Server running on port 5000
📍 API Health Check: http://localhost:5000/api/health
```

**✅ Keep this window open!** The backend must keep running.

---

## Step 7: Start the Frontend (New Window)

Open a **NEW PowerShell** window in the project root:

```powershell
cd Vatsalya-AI-main
npx http-server -p 3000
```

The first time, it will ask to install `http-server`. Type **Y** and press Enter.

You should see:
```
Starting up http-server
Available on:
  http://127.0.0.1:3000
  http://localhost:3000
```

---

## Step 8: Open in Browser

Open your browser and go to:

```
http://localhost:3000
```

**🎉 Vatsalya AI is now running!**

---

## 🎯 Quick Commands Summary

### Terminal 1 (Backend):
```powershell
cd Vatsalya-AI-main\backend
npm install          # First time only
npm run seed         # First time only
npm run dev          # Keep running
```

### Terminal 2 (Frontend):
```powershell
cd Vatsalya-AI-main
npx http-server -p 3000    # Keep running
```

### Browser:
```
http://localhost:3000
```

---

## 🔧 Troubleshooting

### "MongoDB connection error"
- Make sure MongoDB is installed and running
- Check: `Get-Service MongoDB` shows "Running"
- Try: `net start MongoDB` (as Administrator)

### "npm: command not found" or "cannot be loaded"
- Install Node.js from: https://nodejs.org/
- Fix execution policy (Step 1)
- Restart PowerShell

### "Port 5000 already in use"
- Find what's using it: `netstat -ano | findstr :5000`
- Kill it: `taskkill /PID <PID> /F`
- Or change port in `backend\.env`

### "Cannot connect to localhost:3000"
- Make sure http-server is running
- Don't open `index.html` directly (must use http-server)
- Try: `npx http-server -p 3001` if 3000 is busy

### "API calls failing"
- Make sure **both** backend (port 5000) and frontend (port 3000) are running
- Check backend health: http://localhost:5000/api/health

---

## 📊 What to Expect

Once running, you'll see:

1. **Beautiful Maternity UI** with soft pink, lavender, and mint colors
2. **Three Main Tabs**:
   - 💝 Maternal Health - Risk assessment
   - 🏥 NICU Dashboard - Real-time monitoring
   - 👶 Infant Care - Daily tracking
3. **Working Features**:
   - Enter maternal data → Get risk assessment
   - View NICU babies with live vitals
   - Log infant care → Get recommendations
   - Generate reports
   - Send messages to doctors

---

## 🎨 Test the Features

### Test Maternal Health:
1. Click "Maternal Health" tab
2. Enter:
   - Age: 32
   - Gestational Week: 38
   - GBS Status: Negative
3. Click "Analyze Risk"
4. See risk assessment appear!

### Test NICU Dashboard:
1. Click "NICU Dashboard" tab
2. Watch vital signs update every 3 seconds
3. See "Alert" status for babies with issues

### Test Infant Care:
1. Click "Infant Care" tab
2. Enter:
   - Age: 8 weeks
   - Feeding: Breastfed
   - Stool Color: Yellow
   - Consistency: Seedy
3. Click "Submit & Get Recommendation"
4. See personalized care plan!

---

## ✅ Final Checklist

- [ ] MongoDB installed and running
- [ ] Backend dependencies installed (`npm install`)
- [ ] Database seeded (`npm run seed`)
- [ ] Backend running (port 5000)
- [ ] Frontend running (port 3000)
- [ ] Browser open to http://localhost:3000
- [ ] You see the beautiful pink/lavender UI!

---

## 🆘 Still Having Issues?

Check these files for more help:
- `INSTALL_MONGODB.md` - Detailed MongoDB installation
- `QUICKSTART.md` - Alternative setup guide
- `SETUP.md` - Complete technical documentation

---

**🎉 Enjoy your beautiful Vatsalya AI platform! 💝👶**
