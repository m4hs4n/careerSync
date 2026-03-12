const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    name: { type: String, required: true },
    requiredSkills: [String],
    status: { type: String, default: 'Interested' }
});

module.exports = mongoose.model('Company', companySchema);