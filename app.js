const express = require('express');
const mongoose = require('mongoose');
const Company = require('./models/company');

const app = express();
const port = 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Database Connection (Local MongoDB)
mongoose.connect('mongodb://localhost:27017/careerSync')
    .then(() => console.log('Connected to MongoDB successfully!'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// My Skills (From your CV)
const mySkills = ['Python', 'JavaScript', 'SQL', 'MongoDB', 'C', 'Git'];

// Route: Homepage
app.get('/', async (req, res) => {
    // 1. Define Target Companies (Mock Data for the event)
    const targetCompanies = [
        { name: 'Odoo', required: ['Python', 'JavaScript', 'SQL'] },
        { name: 'Deloitte', required: ['SQL', 'Python', 'Cloud'] },
        { name: 'Lottomatica', required: ['JavaScript', 'MongoDB', 'Java'] },
        { name: 'Sielte', required: ['C', 'Java', 'Linux'] }
    ];

    // 2. Matching Logic: Calculate Match Percentage
    const processedCompanies = targetCompanies.map(company => {
        const matches = company.required.filter(skill => mySkills.includes(skill));
        const percentage = Math.round((matches.length / company.required.length) * 100);
        return { ...company, matchPercentage: percentage };
    });

    res.render('index', { 
        user: { name: 'Mahsan', university: 'Politecnico di Torino', skills: mySkills },
        companies: processedCompanies 
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});