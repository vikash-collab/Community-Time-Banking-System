# Frontend - Community Time Banking System

Responsive single-page application (SPA) for the Community Time Banking System.

## 🎯 Overview

The frontend is a vanilla JavaScript SPA that communicates with the Express.js backend through REST API calls.

**Technologies:**

- HTML5
- CSS3 (responsive design)
- Vanilla JavaScript (ES6+)
- Local Storage (for session management)

**No frameworks needed** - Pure JavaScript for maximum compatibility and minimal dependencies.

---

## 📁 Files

### index.html

Main HTML structure containing:

- Navigation bar
- All page sections (home, login, register, services, dashboard, profile)
- Modal windows
- Footer

**Pages:**

- Home - Landing page with system stats
- Login - User authentication
- Register - New user signup
- Services - Browse and search services
- Dashboard - Personal statistics and activity
- Profile - User profile management

### styles.css

Responsive styling with:

- Modern color scheme (primary: indigo, secondary: pink)
- Mobile-first responsive design
- No CSS frameworks (pure CSS)
- Grid and Flexbox layouts
- Smooth transitions and animations
- Accessibility-friendly colors

**Key Features:**

- Dark mode ready
- Accessible color contrast
- Mobile responsive (320px+)
- Print-friendly styles

### app.js

Core application logic:

- API communication
- State management
- Event handling
- Authentication
- Page navigation

**Key Functions:**

- `navigateTo()` - Page routing
- `handleLogin()` - User authentication
- `handleRegister()` - Account creation
- `loadServices()` - Fetch and display services
- `loadDashboard()` - Load user statistics
- `loadProfile()` - User profile management

---

## 🚀 Running the Frontend

### Option 1: Python (Recommended)

```bash
cd frontend
python -m http.server 8000
# or Python 2: python -m SimpleHTTPServer 8000
```

### Option 2: Node.js

```bash
cd frontend
npx http-server -p 8000
# or
npm install -g http-server
http-server -p 8000
```

### Option 3: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

Then open: `http://localhost:8000`

---

## 🔌 API Integration

### Backend Connection

The frontend connects to the backend at:

```
http://localhost:5000/api
```

Configure in `app.js`:

```javascript
const API_BASE_URL = "http://localhost:5000/api";
```

### Authentication

- Tokens stored in `localStorage` under key `timeBankState`
- Token sent in Authorization header: `Bearer <token>`
- Tokens valid for 7 days

### CORS

Currently allows all origins. For production:

1. Configure CORS on backend
2. Update `API_BASE_URL` to your domain

---

## 📋 Application Flow

### User Journey

```
1. HOME PAGE
   ├─ View system stats
   ├─ Learn about benefits
   └─ See how it works

2. REGISTER
   ├─ Create account
   ├─ Set initial profile
   └─ Receive 10 starter credits

3. SERVICES
   ├─ Browse available services
   ├─ Search by keyword/category
   └─ View service details

4. PROFILE
   ├─ Create/edit profile
   ├─ Add multiple services
   └─ Manage skills

5. REQUEST SERVICE
   ├─ Select service
   ├─ Specify hours needed
   └─ Send request

6. DASHBOARD
   ├─ View credits balance
   ├─ See transaction history
   ├─ Check pending requests
   └─ Monitor reputation

7. EXCHANGE
   ├─ Accept/complete request
   └─ Credits transfer automatically
```

---

## 🔐 State Management

### Local Storage

The app uses `localStorage` to persist user state:

```javascript
state = {
  user: {
    id: number,
    username: string,
    timeCredits: number,
  },
  token: string,
  currentPage: string,
};
```

Functions:

- `saveState()` - Persist state to localStorage
- `loadState()` - Load state from localStorage on startup

---

## 🎨 Styling

### Colors

```css
--primary-color: #6366f1 /* Indigo */ --secondary-color: #ec4899 /* Pink */
  --success-color: #10b981 /* Green */ --warning-color: #f59e0b /* Amber */
  --danger-color: #ef4444 /* Red */ --light-bg: #f9fafb /* Light Gray */;
```

### Responsive Breakpoints

```css
/* Mobile-first */
Default (320px+)
Tablet (768px+)
Desktop (1024px+)
```

### Components

- `.btn` - Buttons (primary, secondary)
- `.card` - Container cards
- `.modal` - Modal dialogs
- `.form-group` - Form inputs
- `.navbar` - Top navigation
- `.footer` - Bottom footer
- `.page` - Page sections

---

## 🔧 Key Functions

### Navigation

```javascript
navigateTo(page); // Show page, hide others
```

### Authentication

```javascript
handleLogin(e); // Process login form
handleRegister(e); // Process registration
logout(); // Clear session
```

### Services

```javascript
loadServices(); // Fetch all services
filterServices(); // Search/filter services
handleCreateService(e); // Add new service
```

### Dashboard

```javascript
loadDashboard(); // Load personal stats
loadSystemStats(); // Load global stats
```

### Profile

```javascript
loadProfile(); // Load user profile
editProfile(); // Switch to edit mode
handleUpdateProfile(e); // Save profile changes
```

### Utilities

```javascript
showMessage(msg, type); // Show toast message
saveState(); // Persist to localStorage
loadState(); // Load from localStorage
```

---

## 📱 Responsive Design

### Mobile (320px - 767px)

- Single column layouts
- Full-width forms
- Touch-friendly buttons (44px min)
- Collapsed navigation

### Tablet (768px - 1023px)

- Two column layouts
- Optimized spacing
- Grid layouts

### Desktop (1024px+)

- Three+ column layouts
- Full features visible
- Sidebar navigation

---

## 🐛 Debugging

### Browser Console

```javascript
// Check current state
console.log(state);

// Test API call
fetch("http://localhost:5000/api/dashboard/system-stats")
  .then((r) => r.json())
  .then((d) => console.log(d));

// Check localStorage
console.log(localStorage.getItem("timeBankState"));
```

### Common Issues

**CORS Error:**

- Backend must be running on port 5000
- Check CORS is enabled on backend

**Blank Page:**

- Open browser DevTools (F12)
- Check Console for errors
- Verify backend is running

**Login Fails:**

- Check email/password are correct
- Ensure backend is running
- Clear localStorage: `localStorage.clear()`

---

## 🚀 Building for Production

### Optimization Steps

1. **Minify CSS/JS**

   ```bash
   npm install -g terser
   terser app.js -o app.min.js -c -m
   ```

2. **Create production HTML**
   - Reference minified files
   - Remove dev comments

3. **Update API_BASE_URL**

   ```javascript
   const API_BASE_URL = "https://api.yourdomain.com/api";
   ```

4. **Set up proper CORS**
   - Update backend to allow only your domain

5. **Deploy to Static Hosting**
   - GitHub Pages
   - Netlify
   - Vercel
   - AWS S3 + CloudFront

---

## 📊 Performance

### Current Performance

- Page load: <1 second
- API response: <200ms
- Memory usage: <5MB

### Optimization Opportunities

- [ ] Implement pagination for services
- [ ] Add service image lazy loading
- [ ] Cache API responses
- [ ] Implement service worker
- [ ] Add compression

---

## 🔒 Security Considerations

### Current Implementation

- ✅ HTTPS-ready (use in production)
- ✅ JWT token authentication
- ✅ Password hashing (backend)
- ✅ CORS enabled

### Production Recommendations

- [ ] Set Secure flag on cookies
- [ ] Implement token refresh
- [ ] Add rate limiting
- [ ] Validate all inputs
- [ ] Use Content Security Policy
- [ ] Add HTTPS only

---

## 🧪 Testing

### Manual Testing Checklist

```
Authentication:
□ Register new user
□ Login with credentials
□ Logout clears session
□ Auth token stored correctly

Services:
□ List all services
□ Search services
□ Filter by category
□ Create new service
□ Edit service
□ Delete service

Transactions:
□ Request service
□ Complete transaction
□ Credits transfer correctly
□ History displays correctly

Profile:
□ View profile
□ Edit profile
□ Update avatar
□ Save changes

Dashboard:
□ Display correct stats
□ Show recent transactions
□ Show pending requests
□ Calculate totals correctly

Responsive:
□ Mobile view (320px)
□ Tablet view (768px)
□ Desktop view (1024px)
□ Touch friendly buttons
□ Navigation responsive
```

---

## 📚 API Endpoints Used

### Auth

- `POST /auth/register` - Register
- `POST /auth/login` - Login

### Users

- `GET /users/profile` - Get profile
- `PUT /users/profile` - Update profile
- `GET /users/stats` - Get stats
- `GET /users/search` - Search users

### Services

- `GET /services` - List services
- `POST /services` - Create service
- `GET /services/:id` - Get details
- `PUT /services/:id` - Update
- `DELETE /services/:id` - Delete

### Transactions

- `POST /transactions/request` - Request service
- `POST /transactions/complete` - Complete
- `GET /transactions/history` - History
- `GET /transactions/credit-history` - Credits

### Dashboard

- `GET /dashboard/my-stats` - Personal stats
- `GET /dashboard/system-stats` - System stats
- `GET /dashboard/leaderboard` - Rankings

---

## 💡 Tips

- Use browser F12 DevTools for debugging
- Check Network tab to monitor API calls
- Use Redux DevTools for state debugging (optional)
- Test on multiple browsers and devices
- Keep app.js organized with clear comments

---

## 📖 Further Reading

- `README.md` - Project overview
- `docs/API.md` - Backend API documentation
- `docs/PRESENTATION.md` - Presentation guide
- `docs/SETUP.md` - Installation guide

---

**Happy coding! 🚀**
