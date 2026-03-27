const Problem = require('../models/Problem');

// @desc    Create a new problem
// @route   POST /api/problems
// @access  Private (User only)
const createProblem = async (req, res) => {
    const { title, description, category, location } = req.body;
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: 'Only users can post problems' });
    }

    try {
        const problem = await Problem.create({
            userId: req.user._id,
            title,
            description,
            category,
            location,
        });
        res.status(201).json(problem);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get all problems (for lawyers to browse)
// @route   GET /api/problems
// @access  Private (Lawyer only)
const getProblems = async (req, res) => {
    if (req.user.role !== 'lawyer') {
        return res.status(403).json({ message: 'Only lawyers can browse problems' });
    }

    try {
        const { category, location } = req.query;
        let query = { status: 'open' };
        if (category) query.category = category;
        if (location) query.location = { $regex: location, $options: 'i' };

        const problems = await Problem.find(query).populate('userId', 'name').sort({ createdAt: -1 });
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's own problems
// @route   GET /api/problems/my
// @access  Private (User only)
const getMyProblems = async (req, res) => {
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: 'Not authorized' });
    }

    try {
        const problems = await Problem.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { createProblem, getProblems, getMyProblems };
