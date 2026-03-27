const express = require('express');
const router = express.Router();
const { getLawyers, getLawyerById, upsertLawyerProfile } = require('../controllers/lawyerController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getLawyers);
router.get('/:id', getLawyerById);
router.post('/profile', protect, upsertLawyerProfile);

module.exports = router;
