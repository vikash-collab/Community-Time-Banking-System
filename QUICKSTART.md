# QUICK START GUIDE

## 🚀 Get Running in 5 Minutes

### Prerequisites

- ✅ Node.js installed ([Download](https://nodejs.org/))
- ✅ Python installed (for simple server)

---

## Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start server
npm start
```

✅ You should see: "Server running on port 5000"

---

## Step 2: Frontend Setup (1 minute)

Open a **new terminal/command prompt**:

```bash
# Navigate to frontend folder
cd frontend

# Start local server
python -m http.server 8000
```

✅ You should see: "Serving HTTP on 0.0.0.0 port 8000"

---

## Step 3: Open Application (1 minute)

**Open in your browser:**

```
http://localhost:8000
```

---

## Step 4: Test It Out (1 minute)

1. Click **"Register"**
2. Fill in details:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `test123`
   - Full Name: `Test User`
3. Click **"Register"**
4. Explore! Browse services, create a service, check dashboard

---

## Key URLs

| Component        | URL                              |
| ---------------- | -------------------------------- |
| Frontend         | http://localhost:8000            |
| Backend API      | http://localhost:5000/api        |
| API Health Check | http://localhost:5000/api/health |

---

## Common Commands

```bash
# Start backend
cd backend && npm start

# Start frontend (new terminal)
cd frontend && python -m http.server 8000

# Install backend dependencies (first time)
cd backend && npm install

# View backend logs
# (Already printing in your terminal)

# Open database (sqlite)
cd backend/db && sqlite3 timebanking.db
```

---

## Troubleshooting

❌ **"Port 5000 already in use"**

- Change port in `backend/.env` to 5001

❌ **"Can't access localhost:8000"**

- Make sure frontend server is running
- Check port 8000 is not blocked

❌ **"npm: command not found"**

- Install Node.js from https://nodejs.org/

❌ **"python: command not found"**

- Use `python3 -m http.server 8000`
- Or install Node http-server: `npm install -g http-server`

---

## Next Steps

1. ✅ Both servers running
2. ✅ Created account
3. 📖 Read `README.md` for full documentation
4. 📚 Read `docs/API.md` for API reference
5. 🎓 Read `docs/PRESENTATION.md` for presentation guide
6. 💾 Read `docs/DATABASE.md` for database info

---

## Project Structure

```
Community Time Banking System/
├── backend/              # Express API server
├── frontend/             # Web interface
├── docs/                 # Documentation
│   ├── API.md           # API reference
│   ├── DATABASE.md      # Database schema
│   ├── PRESENTATION.md  # Presentation guide
│   └── SETUP.md         # Detailed setup
└── README.md            # Project overview
```

---

## Features Checklist

- ✅ Register/Login
- ✅ Create user profile
- ✅ List services
- ✅ Browse services
- ✅ Request services
- ✅ View dashboard
- ✅ Track time credits
- ✅ Transaction history
- ✅ User search

---

## Tips

💡 **For testing:**

- Create 2 accounts in different browser windows
- Have them exchange services
- Watch credits transfer in real-time

💡 **For demo:**

- Screenshot the dashboard
- Show services being created
- Demonstrate transaction flow

💡 **For presentation:**

- Use `docs/PRESENTATION.md` as your script
- Show live demo if possible
- Have backup screenshots ready

---

**That's it! You're ready to go! 🎉**

Questions? Check the docs folder for detailed information.
