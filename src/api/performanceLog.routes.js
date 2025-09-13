const express = require('express');
const router = express.Router();
const { checkAuth } = require('../middleware/auth.middleware.js');
const { updateLog, deleteLog } = require('../controllers/performanceLog.controller.js');

// These routes will be at /api/logs/:id
router.put('/:id', checkAuth, updateLog);
router.delete('/:id', checkAuth, deleteLog);

module.exports = router;