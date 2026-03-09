const db = require('../db/database');

const getDashboardStats = (req, res) => {
  const userId = req.user.id;

  db.serialize(() => {
    // Get user's current credits and stats
    db.get(
      `SELECT timeCredits, hoursContributed, 
              (SELECT COUNT(*) FROM transactions WHERE providerId = ? AND status = 'completed') as transactionsCompleted,
              (SELECT COUNT(*) FROM services WHERE userId = ?) as servicesListed
       FROM users WHERE id = ?`,
      [userId, userId, userId],
      (err, userData) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to fetch stats' });
        }

        // Get recent transactions
        db.all(
          `SELECT t.*, s.title, u.fullName 
           FROM transactions t
           JOIN services s ON t.serviceId = s.id
           JOIN users u ON (CASE WHEN t.providerId = ? THEN t.recipientId ELSE t.providerId END) = u.id
           WHERE t.providerId = ? OR t.recipientId = ?
           ORDER BY t.createdAt DESC LIMIT 5`,
          [userId, userId, userId],
          (err, recentTransactions) => {
            if (err) {
              return res.status(500).json({ error: 'Failed to fetch transactions' });
            }

            // Get pending requests
            db.all(
              `SELECT sr.*, s.title, u.fullName, u.username 
               FROM service_requests sr
               JOIN services s ON sr.serviceId = s.id
               JOIN users u ON sr.requestorId = u.id
               WHERE sr.providerId = ? AND sr.status = 'pending'
               ORDER BY sr.createdAt DESC LIMIT 5`,
              [userId],
              (err, pendingRequests) => {
                if (err) {
                  return res.status(500).json({ error: 'Failed to fetch requests' });
                }

                res.json({
                  ...userData,
                  recentTransactions: recentTransactions || [],
                  pendingRequests: pendingRequests || []
                });
              }
            );
          }
        );
      }
    );
  });
};

const getSystemStats = (req, res) => {
  db.serialize(() => {
    db.get(
      `SELECT 
        (SELECT COUNT(*) FROM users) as totalUsers,
        (SELECT COUNT(*) FROM services) as totalServices,
        (SELECT COUNT(*) FROM transactions WHERE status = 'completed') as completedTransactions,
        (SELECT SUM(hoursWorked) FROM transactions WHERE status = 'completed') as totalHoursExchanged,
        (SELECT AVG(trustScore) FROM users) as averageTrustScore
       FROM users LIMIT 1`,
      (err, stats) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to fetch system stats' });
        }

        res.json(stats);
      }
    );
  });
};

const getLeaderboard = (req, res) => {
  const { type = 'contributors', limit = 10 } = req.query;

  let sql = '';
  
  if (type === 'contributors') {
    sql = `SELECT id, username, fullName, hoursContributed, trustScore, city 
           FROM users WHERE hoursContributed > 0 
           ORDER BY hoursContributed DESC LIMIT ?`;
  } else if (type === 'trust') {
    sql = `SELECT id, username, fullName, trustScore, hoursContributed, city 
           FROM users WHERE trustScore > 0 
           ORDER BY trustScore DESC LIMIT ?`;
  } else {
    sql = `SELECT id, username, fullName, timeCredits, hoursContributed, city 
           FROM users ORDER BY timeCredits DESC LIMIT ?`;
  }

  db.all(sql, [parseInt(limit)], (err, users) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }

    res.json(users);
  });
};

module.exports = { getDashboardStats, getSystemStats, getLeaderboard };
