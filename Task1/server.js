const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Temporary storage for submissions
let submissions = [];

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Task 1 - Basic Form Submission',
        submissions: submissions
    });
});

// Handle form submission - ✅ FIXED VERSION
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.render('index', {
            title: 'Task 1 - Basic Form Submission', // ✅ Title added
            error: 'All fields are required!',
            submissions: submissions
        });
    }

    // Store submission
    const newSubmission = {
        id: Date.now(),
        name,
        email,
        message,
        timestamp: new Date().toLocaleString()
    };

    submissions.push(newSubmission);

    res.render('index', {
        title: 'Task 1 - Basic Form Submission', // ✅ Title added
        success: 'Form submitted successfully!',
        submissions: submissions
    });
});

// API endpoint to get submissions
app.get('/api/submissions', (req, res) => {
    res.json(submissions);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});