# Community Time Banking System

A modern, full-stack web application for managing time-based community exchanges where **time is treated as currency**.

## 🎯 Project Overview

This application implements a **Community Time Banking System** - a socio-economic exchange platform where:

- **1 hour of service = 1 time credit** (currency)
- Members can exchange services without monetary transactions
- All services are valued equally, promoting social equality
- Users build community relationships and social capital

### Key Concepts

**Time Credits**: Virtual currency where each credit represents one hour of service

- New members start with 10 credits
- Earn credits by providing services
- Spend credits to receive services from others

**Service Exchange**: Members list services they can provide and request services they need

**Social Capital**: Building trust, reciprocity, and community connections

---

## 🚀 Features

### Core Features

- ✅ **User Registration & Authentication** - Secure registration with JWT tokens
- ✅ **Profile Management** - Create and update comprehensive user profiles
- ✅ **Service Listings** - Add, edit, delete services with categories
- ✅ **Service Discovery** - Search and filter services by category or keyword
- ✅ **Service Requests** - Request services from other community members
- ✅ **Transactions** - Complete exchanges with automatic time credit transfers
- ✅ **Time Credit System** - Manage balances and track credit history
- ✅ **Dashboard** - View personal stats, transactions, and pending requests
- ✅ **System Statistics** - Track community metrics and leaderboards
- ✅ **User Search** - Find community members by skills or location

### Advanced Features

- Rating and review system
- Trust scores based on transactions
- Transaction history and audit trail
- Leaderboards (contributors, trust scores)
- Service categories and filtering
- Availability management

---

## 📁 Project Structure

```
Community Time Banking System/
├── backend/                          # Express.js backend
│   ├── db/
│   │   └── database.js              # SQLite database initialization
│   ├── middleware/
│   │   └── auth.js                  # JWT authentication middleware
│   ├── controllers/
│   │   ├── authController.js        # Register & login logic
│   │   ├── userController.js        # User profile operations
│   │   ├── serviceController.js     # Service management
│   │   ├── transactionController.js # Transaction processing
│   │   └── dashboardController.js   # Dashboard statistics
│   ├── routes/
│   │   ├── auth.js                  # Auth endpoints
│   │   ├── users.js                 # User endpoints
│   │   ├── services.js              # Service endpoints
│   │   ├── transactions.js          # Transaction endpoints
│   │   └── dashboard.js             # Dashboard endpoints
│   ├── server.js                    # Express server setup
│   ├── package.json                 # Dependencies
│   └── .env.example                 # Environment variables template
│
├── frontend/                         # Frontend SPA
│   ├── index.html                   # Main HTML structure
│   ├── styles.css                   # Styling and responsive design
│   ├── app.js                       # JavaScript logic and API calls
│   └── README.md                    # Frontend documentation
│
├── docs/                            # Documentation
│   ├── API.md                       # API documentation
│   ├── DATABASE.md                  # Database schema
│   ├── SETUP.md                     # Setup instructions
│   └── PRESENTATION.md              # Presentation guide
│
└── README.md                        # This file
```

---

## 🛠️ Installation & Setup

### Prerequisites

- **Node.js** (v14+)
- **npm** or **yarn**
- Modern web browser

### Backend Setup

1. **Navigate to backend directory**:

```bash
cd "Community Time Banking System/backend"
```

2. **Install dependencies**:

```bash
npm install
```

3. **Create .env file** (copy from .env.example):

```bash
cp .env.example .env
```

4. **Configure environment variables** in `.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production
DATABASE_PATH=./db/timebanking.db
```

5. **Start the backend server**:

```bash
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**:

```bash
cd "Community Time Banking System/frontend"
```

2. **Serve the frontend**:
   - Using Python 3:

   ```bash
   python -m http.server 8000
   ```

   - Or use any static server (VS Code Live Server, http-server, etc.)

3. **Open in browser**:

```
http://localhost:8000
```

---

## 📊 Database Schema

### Core Tables

**Users**

- Stores user information and time credit balances
- Fields: id, username, email, timeCredits, hoursContributed, trustScore

**Services**

- Lists services offered by members
- Fields: id, userId, title, category, timeCreditsPerHour

**Transactions**

- Records all service exchanges
- Fields: id, serviceId, providerId, recipientId, hoursWorked, status

**TimeCredit History**

- Audit log of all credit movements
- Fields: userId, transactionId, creditsDelta, timestamp

**Service Requests**

- Pending or completed requests
- Fields: id, serviceId, requestorId, providerId, status

---

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users

- `GET /api/users/profile` - Get user profile (authenticated)
- `PUT /api/users/profile` - Update profile (authenticated)
- `GET /api/users/search` - Search users by skills/location
- `GET /api/users/stats` - Get user statistics

### Services

- `GET /api/services` - Get all services
- `POST /api/services` - Create new service (authenticated)
- `GET /api/services/:serviceId` - Get service details
- `PUT /api/services/:serviceId` - Update service (authenticated)
- `DELETE /api/services/:serviceId` - Delete service (authenticated)

### Transactions

- `POST /api/transactions/request` - Request a service
- `POST /api/transactions/complete` - Complete transaction
- `GET /api/transactions/history` - Get transaction history
- `GET /api/transactions/credit-history` - Get credit movements

### Dashboard

- `GET /api/dashboard/my-stats` - Get personal dashboard stats
- `GET /api/dashboard/system-stats` - Get system-wide stats
- `GET /api/dashboard/leaderboard` - Get leaderboards

---

## 💡 How to Use

### For Members:

1. **Register** with your details and skills
2. **List Services** - Add services you can provide
3. **Explore** - Browse available services in your community
4. **Request** - Ask for services you need
5. **Exchange** - Provide and receive services
6. **Track** - Monitor your credits and reputation

### Example Workflow:

```
User A: Needs piano lessons (costs 5 credits per hour)
User B: Offers piano lessons (earns 5 credits per hour)

Transaction:
1. User A requests 1 hour of piano lessons from User B
2. User B accepts the request
3. After completion, 5 credits transfer from A to B
4. Both users rate each other to build trust
```

---

## 🎓 Benefits Demonstrated

✅ **Social Capital Building**

- Trust and reciprocity increase
- Stronger community bonds
- Reduced isolation

✅ **Economic Inclusion**

- No monetary barriers
- Values hidden talents equally
- Supports vulnerable populations

✅ **Community Resilience**

- Local support networks

✅ **Well-being Improvement**

- Enhanced life satisfaction
- Increased self-worth
- Social connectedness

---

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API endpoints
- CORS enabled
- Input validation

---

## 🚀 Future Enhancements

- [ ] Email verification
- [ ] Advanced search filters
- [ ] Notification system
- [ ] Mobile app (React Native)
- [ ] Payment gateway integration (for optional donations)
- [ ] Analytics dashboard
- [ ] Integration with welfare systems
- [ ] Multi-language support
- [ ] Recommendation engine
- [ ] Video/image support for services

---

## 📝 Development Notes

### Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Auth**: JWT (JSON Web Tokens)
- **Deployment Ready**: Can be deployed to Heroku, AWS, or any Node.js hosting

### Testing

```bash
cd backend
npm test
```

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👥 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

## 📞 Support

For issues or questions:

1. Check the documentation in `/docs`
2. Review the API documentation
3. Check existing issues on GitHub

---

## 🎯 Presentation Key Points

### Introduction

"Community Time Banking is a social innovation where people exchange services using time as currency, strengthening trust and inclusion in society."

### Advantages

- ✅ Builds social capital and trust
- ✅ Promotes inclusivity and equality
- ✅ Provides services without money
- ✅ Reduces isolation and improves well-being
- ✅ Creates community resilience

### Challenges

- Unequal participation levels
- Digital literacy barriers
- Governance and scalability issues
- Need for facilitation

### Conclusion

Time banking is more than service exchange—it's a **social innovation** that strengthens communities when implemented with proper governance and digital + community-based support.

---

**🌱 Building stronger, more inclusive communities through time exchange.**
