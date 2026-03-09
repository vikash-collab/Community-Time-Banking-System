const db = require('../db/database');

const getUserProfile = (req, res) => {
  const userId = req.user.id;

  db.get(
    `SELECT id, username, email, fullName, phone, address, city, skillsOffered, 
            skillsNeeded, bio, timeCredits, hoursContributed, hoursReceived, trustScore, isVerified, createdAt
     FROM users WHERE id = ?`,
    [userId],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch user profile' });
      }

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    }
  );
};

const updateUserProfile = (req, res) => {
  const userId = req.user.id;
  const { fullName, phone, address, city, skillsOffered, skillsNeeded, bio } = req.body;

  db.run(
    `UPDATE users SET fullName = ?, phone = ?, address = ?, city = ?, skillsOffered = ?, 
     skillsNeeded = ?, bio = ?, updatedAt = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [fullName, phone, address, city, skillsOffered, skillsNeeded, bio, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update profile' });
      }

      res.json({ message: 'Profile updated successfully' });
    }
  );
};

const getUserStats = (req, res) => {
  const userId = req.user.id;

  db.get(
    `SELECT 
      (SELECT COUNT(*) FROM transactions WHERE providerId = ? AND status = 'completed') as servicesProvided,
      (SELECT COUNT(*) FROM transactions WHERE recipientId = ? AND status = 'completed') as servicesReceived,
      (SELECT SUM(hoursWorked) FROM transactions WHERE providerId = ? AND status = 'completed') as totalHoursProvided,
      (SELECT SUM(hoursWorked) FROM transactions WHERE recipientId = ? AND status = 'completed') as totalHoursReceived,
      (SELECT timeCredits FROM users WHERE id = ?) as currentTimeCredits
     FROM users WHERE id = ? LIMIT 1`,
    [userId, userId, userId, userId, userId, userId],
    (err, stats) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch stats' });
      }

      res.json(stats);
    }
  );
};

const searchUsers = (req, res) => {
  const { query, city, skillsOffered } = req.query;
  
  let sql = `SELECT id, username, fullName, city, skillsOffered, bio, timeCredits, trustScore 
             FROM users WHERE isVerified = 1`;
  let params = [];

  if (query) {
    sql += ` AND (username LIKE ? OR fullName LIKE ? OR bio LIKE ?)`;
    params.push(`%${query}%`, `%${query}%`, `%${query}%`);
  }

  if (city) {
    sql += ` AND city LIKE ?`;
    params.push(`%${city}%`);
  }

  if (skillsOffered) {
    sql += ` AND skillsOffered LIKE ?`;
    params.push(`%${skillsOffered}%`);
  }

  sql += ` LIMIT 20`;

  db.all(sql, params, (err, users) => {
    if (err) {
      return res.status(500).json({ error: 'Search failed' });
    }

    res.json(users);
  });
};

module.exports = { getUserProfile, updateUserProfile, getUserStats, searchUsers };
