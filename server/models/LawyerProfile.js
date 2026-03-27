const mongoose = require('mongoose');

const lawyerProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: [String], required: true },
    experience: { type: Number, required: true }, // in years
    location: { type: String, required: true },
    cases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Case' }],
    bio: { type: String }
}, { timestamps: true });

const LawyerProfile = mongoose.model('LawyerProfile', lawyerProfileSchema);
module.exports = LawyerProfile;
