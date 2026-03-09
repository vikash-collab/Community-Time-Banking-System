# Setup Instructions - Community Time Banking System

Complete step-by-step guide to set up and run the application.

## Prerequisites

- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)

---

## Windows Setup

### Step 1: Extract/Clone the Project

```bash
# Navigate to where you want to save the project
cd "Community Time Banking System"
```

### Step 2: Backend Setup

#### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

This installs:

- express (web framework)
- sqlite3 (database)
- bcryptjs (password encryption)
- jsonwebtoken (authentication)
- cors (cross-origin requests)
- And other utilities

#### 2.2 Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env (open with any text editor)
# Change any values if needed. Default settings are:
# PORT=5000
# JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

#### 2.3 Start Backend Server

```bash
# Option 1: Start server
npm start

# Option 2: Start with auto-reload (development)
npm run dev
```

You should see:

```
Connected to SQLite database
Database tables initialized
Community Time Banking System Server running on port 5000
```

✅ **Backend is now running at:** `http://localhost:5000`

---

### Step 3: Frontend Setup

Open a **new terminal** window:

#### 3.1 Navigate to Frontend

```bash
cd frontend
```

#### 3.2 Start a Local Server

**Option A: Using Python 3**

```bash
# Python 3+
python -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000
```

**Option B: Using Node.js**

```bash
# Install http-server globally (one time only)
npm install -g http-server

# Start server
http-server -p 8000
```

**Option C: Using VS Code Live Server**

1. Install "Live Server" extension from VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

#### 3.3 Open in Browser

```
http://localhost:8000
```

✅ **Frontend is now running!**

---

## macOS/Linux Setup

### Step 1-2: Same as Windows

Follow steps 1-2 above (works exactly the same)

### Step 3: Frontend Setup

```bash
cd frontend

# Using Python 3
python3 -m http.server 8000

# Or using npm http-server
npx http-server -p 8000
```

Then open `http://localhost:8000` in browser.

---

## Testing the Application

### 1. Create an Account

1. Go to `http://localhost:8000`
2. Click "Register"
3. Fill in the form with:
   - Username: `testuser1`
   - Email: `test@example.com`
   - Password: `password123`
   - Full Name: `Test User`
   - City: `New York` (optional)
   - Skills: `Teaching, Programming` (optional)
4. Click "Register"

### 2. List a Service

1. Click "Profile" in navigation
2. Click "+ Add New Service"
3. Fill in service details:
   - Title: `Programming Lessons`
   - Description: `Learn Python and JavaScript`
   - Category: `Education`
   - Time Credits Per Hour: `1`
4. Click "Create Service"

### 3. View Services

1. Click "Services" in navigation
2. See all community services
3. Search or filter by category

### 4. Check Dashboard

1. Click "Dashboard" in navigation
2. See your stats:
   - Current time credits
   - Hours contributed
   - Recent transactions

### 5. Create Another Account (Optional)

1. Open an incognito/private browser window
2. Register a second account: `testuser2`
3. List a different service
4. Request the first user's service

---

## Database

### Location

- **File**: `backend/db/timebanking.db`
- **Type**: SQLite3

### Tables Created Automatically

- `users` - Member profiles
- `services` - Service listings
- `transactions` - Exchange records
- `timecredit_history` - Audit trail
- `service_requests` - Pending requests
- `reviews` - Ratings and reviews

### View Database (Optional)

```bash
# Install DB Browser for SQLite
# https://sqlitebrowser.org/

# Or use command line:
cd backend/db
sqlite3 timebanking.db

# Then type SQL commands:
# SELECT * FROM users;
# SELECT * FROM services;
# .exit (to quit)
```

---

## Troubleshooting

### Issue: Backend won't start

```
Error: Port 5000 already in use
```

**Solution:**

- Change `PORT` in `.env` to a different number (e.g., 5001)
- Or kill the process using that port

### Issue: Can't access frontend

```
Connection refused on localhost:8000
```

**Solution:**

- Make sure you started the frontend server
- Check that port 8000 is not in use
- Try a different port: `python -m http.server 9000`

### Issue: CORS errors

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

- Make sure backend is running on port 5000
- Check that frontend is loaded correctly
- Frontend should call `http://localhost:5000/api`

### Issue: Database errors

```
Error opening database
```

**Solution:**

- Delete `backend/db/timebanking.db`
- Restart backend (it will create a new database)

### Issue: Login/Register fails

```
"Email already exists" error
```

**Solution:**

- Use a different email address
- Or delete the database and restart

---

## Development Mode

### Auto-Reload Backend

```bash
cd backend
npm run dev
```

Changes to code automatically restart the server.

### Code Structure

- Controllers: `backend/controllers/` - Business logic
- Routes: `backend/routes/` - API endpoints
- Middleware: `backend/middleware/` - Authentication, etc.
- Database: `backend/db/` - Data layer

---

## Production Deployment

### Before Deploying

1. Change `JWT_SECRET` in `.env` to a strong random string
2. Set `NODE_ENV=production`
3. Build frontend (optional bundling)
4. Configure database for production (PostgreSQL recommended)

### Heroku Deployment

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### AWS/DigitalOcean

1. Create a Linux VM
2. Install Node.js
3. Clone repository
4. Install dependencies
5. Use PM2 for process management
6. Set up reverse proxy (nginx)

---

## Next Steps

1. ✅ Both frontend and backend running
2. ✅ Register a user account
3. ✅ Create and list a service
4. ✅ Test the dashboard
5. 📚 Read `API.md` for endpoint documentation
6. 🎓 Read `PRESENTATION.md` for project overview

---

## Support

If you encounter issues:

1. Check that both servers are running
2. Verify ports 5000 and 8000 are available
3. Check browser console (F12) for errors
4. Check backend terminal for error messages
5. Review API documentation in `API.md`

---

## Environment Files

### .env.example

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production
DATABASE_PATH=./db/timebanking.db
```

### .env (Create by copying from .env.example)

- This file is for LOCAL configuration only
- Never commit to version control
- Change `JWT_SECRET` for production

---

## Finally

You're all set! Start with the home page and explore the features. Join the community time banking movement! 🌱
