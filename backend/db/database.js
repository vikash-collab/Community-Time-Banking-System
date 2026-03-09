const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'timebanking.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  // Create Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      fullName TEXT NOT NULL,
      phone TEXT,
      address TEXT,
      city TEXT,
      skillsOffered TEXT,
      skillsNeeded TEXT,
      bio TEXT,
      avatar TEXT,
      timeCredits REAL DEFAULT 10,
      hoursContributed REAL DEFAULT 0,
      hoursReceived REAL DEFAULT 0,
      trustScore INTEGER DEFAULT 0,
      isVerified BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Services table
  db.run(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      timeCreditsPerHour REAL DEFAULT 1,
      availability TEXT,
      maxHoursPerWeek REAL,
      isActive BOOLEAN DEFAULT 1,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    )
  `);

  // Create Transactions table
  db.run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serviceId INTEGER NOT NULL,
      providerId INTEGER NOT NULL,
      recipientId INTEGER NOT NULL,
      hoursWorked REAL NOT NULL,
      timeCreditsTransferred REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      description TEXT,
      serviceDate DATETIME,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      completedAt DATETIME,
      FOREIGN KEY (serviceId) REFERENCES services(id),
      FOREIGN KEY (providerId) REFERENCES users(id),
      FOREIGN KEY (recipientId) REFERENCES users(id)
    )
  `);

  // Create Time Credits History table
  db.run(`
    CREATE TABLE IF NOT EXISTS timecredit_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      transactionId INTEGER,
      creditsDelta REAL NOT NULL,
      creditType TEXT,
      description TEXT,
      balanceBefore REAL,
      balanceAfter REAL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id),
      FOREIGN KEY (transactionId) REFERENCES transactions(id)
    )
  `);

  // Create Service Requests table
  db.run(`
    CREATE TABLE IF NOT EXISTS service_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serviceId INTEGER NOT NULL,
      requestorId INTEGER NOT NULL,
      providerId INTEGER NOT NULL,
      hoursRequested REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      description TEXT,
      preferredDate DATETIME,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      respondedAt DATETIME,
      FOREIGN KEY (serviceId) REFERENCES services(id),
      FOREIGN KEY (requestorId) REFERENCES users(id),
      FOREIGN KEY (providerId) REFERENCES users(id)
    )
  `);

  // Create Reviews table
  db.run(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transactionId INTEGER NOT NULL,
      reviewerId INTEGER NOT NULL,
      revieweeId INTEGER NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (transactionId) REFERENCES transactions(id),
      FOREIGN KEY (reviewerId) REFERENCES users(id),
      FOREIGN KEY (revieweeId) REFERENCES users(id)
    )
  `);

  console.log('Database tables initialized');
}

module.exports = db;
