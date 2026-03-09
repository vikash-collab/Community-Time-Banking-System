const db = require('../db/database');

const createService = (req, res) => {
  const userId = req.user.id;
  const { title, description, category, timeCreditsPerHour, availability, maxHoursPerWeek } = req.body;

  if (!title || !description || !category) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.run(
    `INSERT INTO services (userId, title, description, category, timeCreditsPerHour, availability, maxHoursPerWeek)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, title, description, category, timeCreditsPerHour || 1, availability, maxHoursPerWeek],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create service' });
      }

      res.status(201).json({
        message: 'Service created successfully',
        serviceId: this.lastID
      });
    }
  );
};

const getMyServices = (req, res) => {
  const userId = req.user.id;

  db.all(
    `SELECT * FROM services WHERE userId = ? ORDER BY createdAt DESC`,
    [userId],
    (err, services) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch services' });
      }

      res.json(services);
    }
  );
};

const getAllServices = (req, res) => {
  const { category, search, limit = 20 } = req.query;
  
  let sql = `SELECT s.*, u.fullName, u.username 
             FROM services s 
             JOIN users u ON s.userId = u.id 
             WHERE s.isActive = 1`;
  let params = [];

  if (category) {
    sql += ` AND s.category = ?`;
    params.push(category);
  }

  if (search) {
    sql += ` AND (s.title LIKE ? OR s.description LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ` ORDER BY s.createdAt DESC LIMIT ?`;
  params.push(parseInt(limit));

  db.all(sql, params, (err, services) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch services' });
    }

    res.json(services);
  });
};

const getServiceDetails = (req, res) => {
  const { serviceId } = req.params;

  db.get(
    `SELECT s.*, u.fullName, u.username, u.city, u.trustScore 
     FROM services s 
     JOIN users u ON s.userId = u.id 
     WHERE s.id = ?`,
    [serviceId],
    (err, service) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch service' });
      }

      if (!service) {
        return res.status(404).json({ error: 'Service not found' });
      }

      res.json(service);
    }
  );
};

const updateService = (req, res) => {
  const { serviceId } = req.params;
  const userId = req.user.id;
  const { title, description, category, timeCreditsPerHour, availability, maxHoursPerWeek, isActive } = req.body;

  db.run(
    `UPDATE services SET title = ?, description = ?, category = ?, 
     timeCreditsPerHour = ?, availability = ?, maxHoursPerWeek = ?, isActive = ?, updatedAt = CURRENT_TIMESTAMP
     WHERE id = ? AND userId = ?`,
    [title, description, category, timeCreditsPerHour, availability, maxHoursPerWeek, isActive, serviceId, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update service' });
      }

      if (this.changes === 0) {
        return res.status(403).json({ error: 'Unauthorized or service not found' });
      }

      res.json({ message: 'Service updated successfully' });
    }
  );
};

const deleteService = (req, res) => {
  const { serviceId } = req.params;
  const userId = req.user.id;

  db.run(
    `DELETE FROM services WHERE id = ? AND userId = ?`,
    [serviceId, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete service' });
      }

      if (this.changes === 0) {
        return res.status(403).json({ error: 'Unauthorized or service not found' });
      }

      res.json({ message: 'Service deleted successfully' });
    }
  );
};

module.exports = {
  createService,
  getMyServices,
  getAllServices,
  getServiceDetails,
  updateService,
  deleteService
};
