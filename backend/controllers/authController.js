const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db/database');

const registerUser = (req, res) => {
  const { username, email, password, fullName, city, skillsOffered } = req.body;

  if (!username || !email || !password || !fullName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const initialTimeCredits = 10; // Starting credit for new members

  db.run(
    `INSERT INTO users (username, email, password, fullName, city, skillsOffered, timeCredits)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [username, email, hashedPassword, fullName, city, skillsOffered, initialTimeCredits],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Username or email already exists' });
        }
        return res.status(500).json({ error: 'Registration failed' });
      }

      const token = jwt.sign(
        { id: this.lastID, username, email },
        process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production',
        { expiresIn: '7d' }
      );

      res.status(201).json({
        message: 'User registered successfully',
        userId: this.lastID,
        token,
        timeCredits: initialTimeCredits
      });
    }
  );
};

const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Login failed' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      userId: user.id,
      username: user.username,
      token,
      timeCredits: user.timeCredits
    });
  });
};

module.exports = { registerUser, loginUser };
