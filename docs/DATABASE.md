# Database Schema - Community Time Banking System

Complete documentation of the SQLite database structure and relationships.

---

## Overview

The database is stored in `backend/db/timebanking.db` and is automatically initialized when the backend starts.

**Database Type**: SQLite3
**Auto-creation**: Yes - tables created automatically on first run
**Foreign Keys**: Enabled (PRAGMA foreign_keys = ON)

---

## Tables

### 1. USERS

Stores all user information and time credit balances.

```sql
CREATE TABLE users (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  username         TEXT UNIQUE NOT NULL,
  email            TEXT UNIQUE NOT NULL,
  password         TEXT NOT NULL,
  fullName         TEXT NOT NULL,
  phone            TEXT,
  address          TEXT,
  city             TEXT,
  skillsOffered    TEXT,
  skillsNeeded     TEXT,
  bio              TEXT,
  avatar           TEXT,
  timeCredits      REAL DEFAULT 10,
  hoursContributed REAL DEFAULT 0,
  hoursReceived    REAL DEFAULT 0,
  trustScore       INTEGER DEFAULT 0,
  isVerified       BOOLEAN DEFAULT 0,
  createdAt        DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt        DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**Fields Explanation:**

| Field            | Type     | Description                            |
| ---------------- | -------- | -------------------------------------- |
| id               | INTEGER  | Unique user identifier                 |
| username         | TEXT     | Unique username for login              |
| email            | TEXT     | Email address (unique)                 |
| password         | TEXT     | Hashed password (bcrypt)               |
| fullName         | TEXT     | User's full name                       |
| phone            | TEXT     | Contact phone number                   |
| address          | TEXT     | Street address                         |
| city             | TEXT     | City of residence                      |
| skillsOffered    | TEXT     | Comma-separated list of offered skills |
| skillsNeeded     | TEXT     | Comma-separated list of needed skills  |
| bio              | TEXT     | User biography                         |
| avatar           | TEXT     | URL to profile picture                 |
| timeCredits      | REAL     | Current time credit balance            |
| hoursContributed | REAL     | Total hours provided to community      |
| hoursReceived    | REAL     | Total hours received from community    |
| trustScore       | INTEGER  | Reputation score (0-100)               |
| isVerified       | BOOLEAN  | Email verification status              |
| createdAt        | DATETIME | Account creation timestamp             |
| updatedAt        | DATETIME | Last profile update                    |

**Sample Data:**

```
id: 1
username: john_doe
email: john@example.com
password: $2a$10$... (hashed)
fullName: John Doe
timeCredits: 15.5
hoursContributed: 5.5
trustScore: 75
```

---

### 2. SERVICES

Lists all services offered by users.

```sql
CREATE TABLE services (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  userId              INTEGER NOT NULL,
  title               TEXT NOT NULL,
  description         TEXT NOT NULL,
  category            TEXT NOT NULL,
  timeCreditsPerHour  REAL DEFAULT 1,
  availability        TEXT,
  maxHoursPerWeek     REAL,
  isActive            BOOLEAN DEFAULT 1,
  createdAt           DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt           DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

**Fields Explanation:**

| Field              | Type     | Description                                        |
| ------------------ | -------- | -------------------------------------------------- |
| id                 | INTEGER  | Unique service identifier                          |
| userId             | INTEGER  | User who offers this service                       |
| title              | TEXT     | Service name                                       |
| description        | TEXT     | Detailed service description                       |
| category           | TEXT     | Service category (education, health, repair, etc.) |
| timeCreditsPerHour | REAL     | Credits charged per hour (default: 1)              |
| availability       | TEXT     | When service is available (e.g., "Weekends")       |
| maxHoursPerWeek    | REAL     | Maximum hours per week available                   |
| isActive           | BOOLEAN  | Whether service is currently available             |
| createdAt          | DATETIME | Service creation timestamp                         |
| updatedAt          | DATETIME | Last update timestamp                              |

**Categories:**

- education
- health
- repair
- cooking
- gardening
- technology
- other

**Sample Data:**

```
id: 1
userId: 1
title: Programming Lessons
category: education
timeCreditsPerHour: 1
isActive: 1
```

---

### 3. TRANSACTIONS

Records all completed service exchanges.

```sql
CREATE TABLE transactions (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  serviceId             INTEGER NOT NULL,
  providerId            INTEGER NOT NULL,
  recipientId           INTEGER NOT NULL,
  hoursWorked           REAL NOT NULL,
  timeCreditsTransferred REAL NOT NULL,
  status                TEXT DEFAULT 'pending',
  description           TEXT,
  serviceDate           DATETIME,
  createdAt             DATETIME DEFAULT CURRENT_TIMESTAMP,
  completedAt           DATETIME,
  FOREIGN KEY (serviceId) REFERENCES services(id),
  FOREIGN KEY (providerId) REFERENCES users(id),
  FOREIGN KEY (recipientId) REFERENCES users(id)
);
```

**Fields Explanation:**

| Field                  | Type     | Description                    |
| ---------------------- | -------- | ------------------------------ |
| id                     | INTEGER  | Unique transaction ID          |
| serviceId              | INTEGER  | Service that was exchanged     |
| providerId             | INTEGER  | User who provided the service  |
| recipientId            | INTEGER  | User who received the service  |
| hoursWorked            | REAL     | Number of hours worked         |
| timeCreditsTransferred | REAL     | Credits transferred            |
| status                 | TEXT     | 'pending' or 'completed'       |
| description            | TEXT     | Notes about the exchange       |
| serviceDate            | DATETIME | When service was provided      |
| createdAt              | DATETIME | When transaction was created   |
| completedAt            | DATETIME | When transaction was completed |

**Status Values:**

- pending
- completed
- cancelled

**Sample Data:**

```
id: 5
serviceId: 1
providerId: 1
recipientId: 2
hoursWorked: 2.5
timeCreditsTransferred: 2.5
status: completed
```

---

### 4. TIMECREDIT_HISTORY

Audit log of all time credit movements.

```sql
CREATE TABLE timecredit_history (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  userId          INTEGER NOT NULL,
  transactionId   INTEGER,
  creditsDelta    REAL NOT NULL,
  creditType      TEXT,
  description     TEXT,
  balanceBefore   REAL,
  balanceAfter    REAL,
  createdAt       DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (transactionId) REFERENCES transactions(id)
);
```

**Fields Explanation:**

| Field         | Type     | Description                           |
| ------------- | -------- | ------------------------------------- |
| id            | INTEGER  | Unique log entry ID                   |
| userId        | INTEGER  | User whose credits changed            |
| transactionId | INTEGER  | Related transaction (if any)          |
| creditsDelta  | REAL     | Amount of credits added/removed       |
| creditType    | TEXT     | 'earned', 'spent', 'bonus', 'penalty' |
| description   | TEXT     | Reason for the change                 |
| balanceBefore | REAL     | Balance before transaction            |
| balanceAfter  | REAL     | Balance after transaction             |
| createdAt     | DATETIME | Timestamp of change                   |

**CreditType Values:**

- earned (from providing service)
- spent (for receiving service)
- bonus (administrative bonus)
- penalty (administrative penalty)

**Sample Data:**

```
userId: 1
creditsDelta: 2.5
creditType: earned
description: Service provided: Programming lesson
balanceBefore: 13
balanceAfter: 15.5
```

---

### 5. SERVICE_REQUESTS

Pending and completed service requests.

```sql
CREATE TABLE service_requests (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  serviceId     INTEGER NOT NULL,
  requestorId   INTEGER NOT NULL,
  providerId    INTEGER NOT NULL,
  hoursRequested REAL NOT NULL,
  status        TEXT DEFAULT 'pending',
  description   TEXT,
  preferredDate DATETIME,
  createdAt     DATETIME DEFAULT CURRENT_TIMESTAMP,
  respondedAt   DATETIME,
  FOREIGN KEY (serviceId) REFERENCES services(id),
  FOREIGN KEY (requestorId) REFERENCES users(id),
  FOREIGN KEY (providerId) REFERENCES users(id)
);
```

**Fields Explanation:**

| Field          | Type     | Description                |
| -------------- | -------- | -------------------------- |
| id             | INTEGER  | Unique request ID          |
| serviceId      | INTEGER  | Service being requested    |
| requestorId    | INTEGER  | User making the request    |
| providerId     | INTEGER  | User providing the service |
| hoursRequested | REAL     | Hours requested            |
| status         | TEXT     | Request status             |
| description    | TEXT     | Additional notes           |
| preferredDate  | DATETIME | Preferred service date     |
| createdAt      | DATETIME | Request creation timestamp |
| respondedAt    | DATETIME | When provider responded    |

**Status Values:**

- pending
- accepted
- declined
- completed

---

### 6. REVIEWS

User ratings and reviews for transactions.

```sql
CREATE TABLE reviews (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  transactionId INTEGER NOT NULL,
  reviewerId    INTEGER NOT NULL,
  revieweeId    INTEGER NOT NULL,
  rating        INTEGER NOT NULL,
  comment       TEXT,
  createdAt     DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (transactionId) REFERENCES transactions(id),
  FOREIGN KEY (reviewerId) REFERENCES users(id),
  FOREIGN KEY (revieweeId) REFERENCES users(id)
);
```

**Fields Explanation:**

| Field         | Type     | Description               |
| ------------- | -------- | ------------------------- |
| id            | INTEGER  | Unique review ID          |
| transactionId | INTEGER  | Related transaction       |
| reviewerId    | INTEGER  | User writing the review   |
| revieweeId    | INTEGER  | User being reviewed       |
| rating        | INTEGER  | Rating (1-5 stars)        |
| comment       | TEXT     | Review text               |
| createdAt     | DATETIME | Review creation timestamp |

**Rating Scale:**

- 1: Poor
- 2: Fair
- 3: Good
- 4: Very Good
- 5: Excellent

---

## Entity Relationship Diagram

```
USERS (id, username, email, timeCredits, trustScore, ...)
  ├── 1:N ──→ SERVICES (id, userId, title, category, ...)
  │             ├── 1:N ──→ TRANSACTIONS (id, serviceId, providerId, recipientId, ...)
  │             │             └── 1:N ──→ TIMECREDIT_HISTORY
  │             │             └── 1:N ──→ REVIEWS
  │             └── 1:N ──→ SERVICE_REQUESTS
  └── N:M ──→ REVIEWS
```

---

## Relationships

### One-to-Many (1:N)

- One USER has many SERVICES
- One USER has many TRANSACTIONS (as provider)
- One USER has many TRANSACTIONS (as recipient)
- One SERVICE has many TRANSACTIONS
- One SERVICE has many SERVICE_REQUESTS
- One TRANSACTION has many TIMECREDIT_HISTORY entries
- One TRANSACTION has many REVIEWS

### Many-to-Many (N:M)

- USERS ↔ REVIEWS (through reviewerId/revieweeId)

---

## Indexes (Recommended for Performance)

```sql
-- For faster searches
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_city ON users(city);

CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_userId ON services(userId);
CREATE INDEX idx_services_isActive ON services(isActive);

CREATE INDEX idx_transactions_providerId ON transactions(providerId);
CREATE INDEX idx_transactions_recipientId ON transactions(recipientId);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_createdAt ON transactions(createdAt);

CREATE INDEX idx_timecredit_userId ON timecredit_history(userId);
CREATE INDEX idx_timecredit_createdAt ON timecredit_history(createdAt);

CREATE INDEX idx_service_requests_status ON service_requests(status);
CREATE INDEX idx_service_requests_providerId ON service_requests(providerId);

CREATE INDEX idx_reviews_revieweeId ON reviews(revieweeId);
CREATE INDEX idx_reviews_createdAt ON reviews(createdAt);
```

---

## Query Examples

### Find All Services by Category

```sql
SELECT * FROM services
WHERE category = 'education'
AND isActive = 1;
```

### Get User's Transaction History

```sql
SELECT t.*, s.title,
  u1.fullName as providerName,
  u2.fullName as recipientName
FROM transactions t
JOIN services s ON t.serviceId = s.id
JOIN users u1 ON t.providerId = u1.id
JOIN users u2 ON t.recipientId = u2.id
WHERE t.providerId = ? OR t.recipientId = ?
ORDER BY t.createdAt DESC;
```

### Get User's Time Credit History

```sql
SELECT * FROM timecredit_history
WHERE userId = ?
ORDER BY createdAt DESC;
```

### Get Top Contributors

```sql
SELECT id, username, fullName, hoursContributed, trustScore
FROM users
ORDER BY hoursContributed DESC
LIMIT 10;
```

### System Statistics

```sql
SELECT
  (SELECT COUNT(*) FROM users) as totalUsers,
  (SELECT COUNT(*) FROM services) as totalServices,
  (SELECT COUNT(*) FROM transactions WHERE status = 'completed') as completedTransactions,
  (SELECT SUM(hoursWorked) FROM transactions WHERE status = 'completed') as totalHoursExchanged,
  (SELECT AVG(trustScore) FROM users) as averageTrustScore;
```

---

## Data Integrity

### Constraints

- Primary Keys: Unique identification
- Foreign Keys: Referential integrity
- Unique Constraints: email, username
- Boolean Fields: 0 or 1

### Cascades

Currently: ON DELETE RESTRICT
(Prevents deletion of referenced records)

For soft delete in production, consider adding `deletedAt` field instead.

---

## Backup & Recovery

### Manual Backup

```bash
cp backend/db/timebanking.db backend/db/timebanking.db.backup
```

### Export to CSV

```bash
sqlite3 backend/db/timebanking.db

.mode csv
.output backup.csv
SELECT * FROM users;
SELECT * FROM transactions;
.quit
```

### Restore from Backup

```bash
cp backend/db/timebanking.db.backup backend/db/timebanking.db
```

---

## Performance Considerations

1. **Indexes**: Add indexes on frequently queried columns
2. **Pagination**: Use LIMIT and OFFSET for large result sets
3. **Transactions**: Use database transactions for consistency
4. **Archiving**: Archive old transactions regularly
5. **Cache**: Consider caching leaderboards and stats

---

## Production Considerations

For production deployment:

1. Migrate to PostgreSQL or MySQL
2. Set up automated backups
3. Implement connection pooling
4. Add query logging
5. Set up database monitoring
6. Consider read replicas for analytics

---

**Database documentation complete!**
