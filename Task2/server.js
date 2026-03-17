const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

let users = [];

// Validation functions
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    const re = /^\d{10}$/;
    return re.test(phone);
};

const validateAge = (age) => {
    return age >= 18 && age <= 100;
};

// GET route - Home page
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Task 2 - Advanced Form Validation', // ✅ Title added
        users: users
    });
});

// POST route - Form submission
app.post('/register', (req, res) => {
    const { fullname, email, phone, age, password, confirmPassword, gender, country } = req.body;
    let errors = [];

    // Server-side validation
    if (!fullname || fullname.length < 2) {
        errors.push('Name must be at least 2 characters long');
    }

    if (!email || !validateEmail(email)) {
        errors.push('Please enter a valid email address');
    }

    if (!phone || !validatePhone(phone)) {
        errors.push('Phone number must be 10 digits');
    }

    if (!age || !validateAge(parseInt(age))) {
        errors.push('Age must be between 18 and 100');
    }

    if (!password || password.length < 6) {
        errors.push('Password must be at least 6 characters long');
    }

    if (password !== confirmPassword) {
        errors.push('Passwords do not match');
    }

    if (!gender) {
        errors.push('Please select a gender');
    }

    if (!country) {
        errors.push('Please select a country');
    }

    if (errors.length > 0) {
        return res.render('index', {
            title: 'Task 2 - Advanced Form Validation', // ✅ Title added
            errors: errors,
            formData: req.body,
            users: users
        });
    }

    // Store user data
    const newUser = {
        id: Date.now(),
        fullname,
        email,
        phone,
        age,
        gender,
        country,
        registeredAt: new Date().toLocaleString()
    };

    users.push(newUser);

    res.render('index', {
        title: 'Task 2 - Advanced Form Validation', // ✅ Title added
        success: 'Registration successful!',
        users: users
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});