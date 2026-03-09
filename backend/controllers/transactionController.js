const db = require('../db/database');

const requestService = (req, res) => {
  const { serviceId, hoursRequested, description, preferredDate } = req.body;
  const requestorId = req.user.id;

  if (!serviceId || !hoursRequested) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Get service details and provider info
  db.get(
    `SELECT userId, timeCreditsPerHour FROM services WHERE id = ?`,
    [serviceId],
    (err, service) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to request service' });
      }

      if (!service) {
        return res.status(404).json({ error: 'Service not found' });
      }

      const providerId = service.userId;

      // Prevent requesting own service
      if (requestorId === providerId) {
        return res.status(400).json({ error: 'Cannot request your own service' });
      }

      db.run(
        `INSERT INTO service_requests (serviceId, requestorId, providerId, hoursRequested, description, preferredDate)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [serviceId, requestorId, providerId, hoursRequested, description, preferredDate],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Failed to request service' });
          }

          res.status(201).json({
            message: 'Service request created',
            requestId: this.lastID
          });
        }
      );
    }
  );
};

const completeTransaction = (req, res) => {
  const { serviceId, recipientId, hoursWorked, description } = req.body;
  const providerId = req.user.id;

  if (!serviceId || !recipientId || !hoursWorked) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Get service details
  db.get(
    `SELECT timeCreditsPerHour FROM services WHERE id = ? AND userId = ?`,
    [serviceId, providerId],
    (err, service) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to complete transaction' });
      }

      if (!service) {
        return res.status(403).json({ error: 'Service not found or unauthorized' });
      }

      const timeCreditsTransferred = hoursWorked * service.timeCreditsPerHour;

      // Begin transaction
      db.serialize(() => {
        // Insert transaction record
        db.run(
          `INSERT INTO transactions (serviceId, providerId, recipientId, hoursWorked, timeCreditsTransferred, status, description, serviceDate, completedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
          [serviceId, providerId, recipientId, hoursWorked, timeCreditsTransferred, 'completed', description],
          function(err) {
            if (err) {
              return res.status(500).json({ error: 'Failed to complete transaction' });
            }

            const transactionId = this.lastID;

            // Update provider credits
            db.run(
              `UPDATE users SET timeCredits = timeCredits + ?, hoursContributed = hoursContributed + ? WHERE id = ?`,
              [timeCreditsTransferred, hoursWorked, providerId],
              (err) => {
                if (err) return;

                // Update recipient credits
                db.run(
                  `UPDATE users SET timeCredits = timeCredits - ?, hoursReceived = hoursReceived + ? WHERE id = ?`,
                  [timeCreditsTransferred, hoursWorked, recipientId],
                  (err) => {
                    if (err) return;

                    // Log to history for provider
                    db.run(
                      `INSERT INTO timecredit_history (userId, transactionId, creditsDelta, creditType, description)
                       VALUES (?, ?, ?, ?, ?)`,
                      [providerId, transactionId, timeCreditsTransferred, 'earned', `Service provided: ${description}`],
                      () => {
                        // Log to history for recipient
                        db.run(
                          `INSERT INTO timecredit_history (userId, transactionId, creditsDelta, creditType, description)
                           VALUES (?, ?, ?, ?, ?)`,
                          [recipientId, transactionId, -timeCreditsTransferred, 'spent', `Service received: ${description}`],
                          (err) => {
                            res.status(201).json({
                              message: 'Transaction completed successfully',
                              transactionId,
                              timeCreditsTransferred
                            });
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      });
    }
  );
};

const getTransactionHistory = (req, res) => {
  const userId = req.user.id;
  const { limit = 20, offset = 0 } = req.query;

  db.all(
    `SELECT t.*, s.title as serviceTitle, 
            p.username as providerName, r.username as recipientName
     FROM transactions t
     JOIN services s ON t.serviceId = s.id
     JOIN users p ON t.providerId = p.id
     JOIN users r ON t.recipientId = r.id
     WHERE t.providerId = ? OR t.recipientId = ?
     ORDER BY t.createdAt DESC
     LIMIT ? OFFSET ?`,
    [userId, userId, parseInt(limit), parseInt(offset)],
    (err, transactions) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch history' });
      }

      res.json(transactions);
    }
  );
};

const getCreditHistory = (req, res) => {
  const userId = req.user.id;
  const { limit = 20, offset = 0 } = req.query;

  db.all(
    `SELECT * FROM timecredit_history 
     WHERE userId = ? 
     ORDER BY createdAt DESC 
     LIMIT ? OFFSET ?`,
    [userId, parseInt(limit), parseInt(offset)],
    (err, history) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch credit history' });
      }

      res.json(history);
    }
  );
};

const getTransactionDetails = (req, res) => {
  const { transactionId } = req.params;
  const userId = req.user.id;

  db.get(
    `SELECT t.*, s.title as serviceTitle, 
            p.username as providerName, p.fullName as providerFullName, r.username as recipientName, r.fullName as recipientFullName
     FROM transactions t
     JOIN services s ON t.serviceId = s.id
     JOIN users p ON t.providerId = p.id
     JOIN users r ON t.recipientId = r.id
     WHERE t.id = ? AND (t.providerId = ? OR t.recipientId = ?)`,
    [transactionId, userId, userId],
    (err, transaction) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch transaction' });
      }

      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      res.json(transaction);
    }
  );
};

module.exports = {
  requestService,
  completeTransaction,
  getTransactionHistory,
  getCreditHistory,
  getTransactionDetails
};
