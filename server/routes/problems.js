const express = require('express');
const router = express.Router();
const { createProblem, getProblems, getMyProblems } = require('../controllers/problemController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createProblem);
router.get('/', protect, getProblems);
router.get('/my', protect, getMyProblems);

module.exports = router;
