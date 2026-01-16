const express = require('express');
const router = express.Router();
const { getLeads, getLeadById, getAnalytics } = require('../controllers/leadController');

router.get('/', getLeads);
router.get('/analytics', getAnalytics);
router.get('/:id', getLeadById);

module.exports = router;