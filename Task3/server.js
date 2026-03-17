const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Premium Data - More realistic and detailed
const siteData = {
    companyName: 'Nexus Creative',
    tagline: 'Where Innovation Meets Design',
    description: 'We craft digital experiences that inspire and engage.',
    stats: [
        { value: '150+', label: 'Projects Completed' },
        { value: '50+', label: 'Happy Clients' },
        { value: '10+', label: 'Team Members' },
        { value: '5+', label: 'Years Experience' }
    ],
    services: [{
            id: 1,
            icon: 'fas fa-cubes',
            title: 'Product Strategy',
            description: 'Data-driven product strategy and roadmap planning for digital success.',
            features: ['Market Research', 'Competitive Analysis', 'User Stories']
        },
        {
            id: 2,
            icon: 'fas fa-paint-brush',
            title: 'Creative Design',
            description: 'Stunning visual designs that capture your brand essence and engage users.',
            features: ['UI/UX Design', 'Brand Identity', 'Prototyping']
        },
        {
            id: 3,
            icon: 'fas fa-code',
            title: 'Development',
            description: 'Robust and scalable web applications built with latest technologies.',
            features: ['Frontend', 'Backend', 'API Integration']
        },
        {
            id: 4,
            icon: 'fas fa-chart-line',
            title: 'Digital Marketing',
            description: 'Comprehensive marketing strategies to grow your online presence.',
            features: ['SEO', 'Social Media', 'Analytics']
        },
        {
            id: 5,
            icon: 'fas fa-mobile-alt',
            title: 'Mobile Apps',
            description: 'Native and cross-platform mobile applications for iOS and Android.',
            features: ['iOS', 'Android', 'React Native']
        },
        {
            id: 6,
            icon: 'fas fa-cloud',
            title: 'Cloud Solutions',
            description: 'Scalable cloud infrastructure and deployment services.',
            features: ['AWS', 'Azure', 'DevOps']
        }
    ],
    portfolio: [{
            id: 1,
            title: 'FinTech Dashboard',
            category: 'Web App',
            client: 'Capital Bank',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
            description: 'Real-time financial analytics platform'
        },
        {
            id: 2,
            title: 'EcoLife App',
            category: 'Mobile',
            client: 'Green Initiative',
            image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600',
            description: 'Sustainable lifestyle tracking app'
        },
        {
            id: 3,
            title: 'MediCare Portal',
            category: 'Healthcare',
            client: 'HealthPlus',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
            description: 'Patient management system'
        },
        {
            id: 4,
            title: 'ShopSwift',
            category: 'E-commerce',
            client: 'Retail Corp',
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600',
            description: 'AI-powered shopping platform'
        },
        {
            id: 5,
            title: 'TravelBuddy',
            category: 'Mobile',
            client: 'Global Travel',
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600',
            description: 'Personalized travel planner'
        },
        {
            id: 6,
            title: 'EduTech Pro',
            category: 'Education',
            client: 'Learniverse',
            image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600',
            description: 'Online learning platform'
        }
    ],
    team: [{
            id: 1,
            name: 'Dr. Sarah Chen',
            role: 'Creative Director',
            education: 'PhD in Design, Stanford',
            image: 'https://images.unsplash.com/photo-1494790108777-2fd5893b8bb7?w=400',
            bio: 'Award-winning designer with 12+ years of experience in creative direction.',
            social: { twitter: '#', linkedin: '#', github: '#', dribbble: '#' }
        },
        {
            id: 2,
            name: 'Marcus Rodriguez',
            role: 'Lead Developer',
            education: 'MSc Computer Science, MIT',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
            bio: 'Full-stack architect specializing in scalable cloud solutions.',
            social: { twitter: '#', linkedin: '#', github: '#', dribbble: '#' }
        },
        {
            id: 3,
            name: 'Priya Patel',
            role: 'Product Manager',
            education: 'MBA, Harvard Business School',
            image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
            bio: 'Strategic product leader with track record of successful launches.',
            social: { twitter: '#', linkedin: '#', github: '#', dribbble: '#' }
        },
        {
            id: 4,
            name: 'James Wilson',
            role: 'UX Researcher',
            education: 'MA Psychology, Oxford',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            bio: 'User behavior expert focused on creating intuitive experiences.',
            social: { twitter: '#', linkedin: '#', github: '#', dribbble: '#' }
        }
    ],
    testimonials: [{
            id: 1,
            name: 'Robert Johnson',
            position: 'CEO, TechStart',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
            quote: 'Nexus Creative transformed our digital presence completely. Their innovative approach and attention to detail exceeded our expectations.',
            rating: 5
        },
        {
            id: 2,
            name: 'Emily Zhang',
            position: 'Marketing Director, GrowthHub',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200',
            quote: 'Working with this team was a game-changer for our business. They delivered a product that our users love.',
            rating: 5
        },
        {
            id: 3,
            name: 'David Kim',
            position: 'Founder, DesignStudio',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200',
            quote: 'The level of creativity and technical expertise is outstanding. Highly recommended for any digital project.',
            rating: 5
        }
    ],
    pricing: [{
            id: 1,
            name: 'Starter',
            price: '$2,999',
            period: 'per project',
            features: ['UI/UX Design', 'Responsive Website', 'Basic SEO', '3 Months Support'],
            buttonText: 'Get Started',
            popular: false
        },
        {
            id: 2,
            name: 'Professional',
            price: '$4,999',
            period: 'per project',
            features: ['Everything in Starter', 'E-commerce Integration', 'Advanced Analytics', '6 Months Support', 'API Development'],
            buttonText: 'Most Popular',
            popular: true
        },
        {
            id: 3,
            name: 'Enterprise',
            price: 'Custom',
            period: 'tailored solution',
            features: ['Everything in Professional', 'Custom Features', 'Dedicated Team', '24/7 Support', 'Cloud Infrastructure'],
            buttonText: 'Contact Us',
            popular: false
        }
    ],
    blogPosts: [{
            id: 1,
            title: 'The Future of Web Design: 2024 Trends',
            excerpt: 'Explore the latest trends shaping the digital landscape this year.',
            image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400',
            date: 'Mar 15, 2024',
            author: 'Sarah Chen',
            category: 'Design'
        },
        {
            id: 2,
            title: 'Building Scalable Applications with Microservices',
            excerpt: 'Learn how microservices architecture can transform your development process.',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
            date: 'Mar 10, 2024',
            author: 'Marcus Rodriguez',
            category: 'Development'
        },
        {
            id: 3,
            title: 'UX Research Methods That Actually Work',
            excerpt: 'Discover proven techniques for understanding your users better.',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            date: 'Mar 5, 2024',
            author: 'James Wilson',
            category: 'UX'
        }
    ]
};

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Nexus Creative - Premium Digital Agency',
        data: siteData
    });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, company, message } = req.body;

    // Simulate API response
    setTimeout(() => {
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please fill in all required fields'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Thank you for reaching out! We\'ll get back to you within 24 hours.'
        });
    }, 1000);
});

// Newsletter subscription
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;

    setTimeout(() => {
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Successfully subscribed to newsletter!'
        });
    }, 800);
});

app.listen(PORT, () => {
    console.log(`✨ Premium server running on http://localhost:${PORT}`);
    console.log(`📱 Modern Design with Glassmorphism & Dark/Light Mode`);
});