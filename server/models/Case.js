const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
    lawyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'LawyerProfile', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    outcome: { type: String, enum: ['won', 'lost', 'settled', 'ongoing'], required: true },
    dateResolved: { type: Date }
}, { timestamps: true });

const Case = mongoose.model('Case', caseSchema);
module.exports = Case;
