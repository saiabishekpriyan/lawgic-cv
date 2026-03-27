const LawyerProfile = require('../models/LawyerProfile');

// @desc    Get all lawyers (with optional filtering)
// @route   GET /api/lawyers
// @access  Public
const getLawyers = async (req, res) => {
    try {
        const { category, location } = req.query;
        let query = {};
        if (category) {
            query.specialization = { $in: [category] };
        }
        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }
        const lawyers = await LawyerProfile.find(query).populate('userId', 'name email').populate('cases');
        res.json(lawyers);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get lawyer by ID
// @route   GET /api/lawyers/:id
// @access  Public
const getLawyerById = async (req, res) => {
    try {
        const lawyer = await LawyerProfile.findById(req.params.id)
            .populate('userId', 'name email')
            .populate('cases');
        if (lawyer) {
            res.json(lawyer);
        } else {
            res.status(404).json({ message: 'Lawyer not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create or update lawyer profile
// @route   POST /api/lawyers/profile
// @access  Private (Lawyer only)
const upsertLawyerProfile = async (req, res) => {
    const { specialization, experience, location, bio } = req.body;
    if (req.user.role !== 'lawyer') {
        return res.status(403).json({ message: 'Not authorized as a lawyer' });
    }

    try {
        let profile = await LawyerProfile.findOne({ userId: req.user._id });

        if (profile) {
            profile.specialization = specialization || profile.specialization;
            profile.experience = experience || profile.experience;
            profile.location = location || profile.location;
            profile.bio = bio || profile.bio;
            const updatedProfile = await profile.save();
            return res.json(updatedProfile);
        } else {
            const newProfile = await LawyerProfile.create({
                userId: req.user._id,
                specialization,
                experience,
                location,
                bio
            });
            return res.status(201).json(newProfile);
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getLawyers, getLawyerById, upsertLawyerProfile };
