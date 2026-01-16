const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Simple Hardcoded "Admin" Check
  if (email === 'admin@studentkhabri.com' && password === 'admin123') {
    res.json({
      _id: '1',
      name: 'Admin User',
      email: 'admin@studentkhabri.com',
      token: 'mock-jwt-token-12345'
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

module.exports = router;