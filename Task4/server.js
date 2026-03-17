const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Sample data for users (in-memory database)
let users = [{
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9876543210',
    age: 28,
    gender: 'male',
    country: 'India',
    bio: 'Software developer with 5 years experience',
    registeredAt: '2024-01-15T10:30:00Z'
}];

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Task 4 - Complex Form Validation',
        users: users
    });
});

// API Routes for client-side routing
app.get('/api/users', (req, res) => {
    res.json(users);
});

app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

app.post('/api/users', (req, res) => {
    const { name, email, phone, age, gender, country, bio } = req.body;

    // Server-side validation
    const errors = [];

    if (!name || name.length < 2) errors.push('Name must be at least 2 characters');
    if (!email || !isValidEmail(email)) errors.push('Invalid email format');
    if (!phone || !isValidPhone(phone)) errors.push('Phone must be 10 digits');
    if (!age || age < 18 || age > 100) errors.push('Age must be between 18 and 100');
    if (!gender) errors.push('Gender is required');
    if (!country) errors.push('Country is required');

    if (errors.length > 0) {
        return res.status(400).json({ success: false, errors });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        phone,
        age: parseInt(age),
        gender,
        country,
        bio: bio || '',
        registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    res.status(201).json({ success: true, user: newUser });
});

app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);
    res.json({ success: true, message: 'User deleted' });
});

// Helper functions
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^\d{10}$/;
    return re.test(phone);
}

app.listen(PORT, () => {
    console.log(`✅ Task 4 server running on http://localhost:${PORT}`);
});