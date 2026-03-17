const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ========== DATABASE (In-Memory) ==========
let products = [{
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        category: "Electronics",
        description: "High-quality wireless headphones with noise cancellation",
        stock: 50,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        category: "Electronics",
        description: "Fitness tracker with heart rate monitor",
        stock: 30,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        price: 49.99,
        category: "Accessories",
        description: "Waterproof laptop backpack with USB charging port",
        stock: 100,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        price: 29.99,
        category: "Electronics",
        description: "Ergonomic wireless mouse with long battery life",
        stock: 75,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200"
    }
];

let users = [{
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "admin"
}];

let orders = [{
    id: 1,
    userId: 1,
    products: [1, 2],
    total: 299.98,
    status: "delivered",
    date: "2024-01-15"
}];

// ========== HELPER FUNCTIONS ==========
const generateId = (array) => {
    return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
};

// ========== RESTful API ENDPOINTS ==========

// ----- PRODUCTS API (CRUD) -----

// GET /api/products - Get all products
app.get('/api/products', (req, res) => {
    const { category, minPrice, maxPrice, inStock } = req.query;
    let filteredProducts = [...products];

    // Filter by category
    if (category) {
        filteredProducts = filteredProducts.filter(p =>
            p.category.toLowerCase() === category.toLowerCase()
        );
    }

    // Filter by price range
    if (minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
    }

    // Filter by stock
    if (inStock === 'true') {
        filteredProducts = filteredProducts.filter(p => p.stock > 0);
    }

    res.json({
        success: true,
        count: filteredProducts.length,
        data: filteredProducts
    });
});

// GET /api/products/:id - Get single product
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.json({
        success: true,
        data: product
    });
});

// POST /api/products - Create new product
app.post('/api/products', (req, res) => {
    const { name, price, category, description, stock, rating, image } = req.body;

    // Validation
    const errors = [];

    if (!name || name.trim().length < 3) {
        errors.push('Name must be at least 3 characters');
    }

    if (!price || isNaN(price) || price <= 0) {
        errors.push('Price must be a positive number');
    }

    if (!category || category.trim().length < 2) {
        errors.push('Category is required');
    }

    if (stock !== undefined && (isNaN(stock) || stock < 0)) {
        errors.push('Stock must be a non-negative number');
    }

    if (rating !== undefined && (isNaN(rating) || rating < 0 || rating > 5)) {
        errors.push('Rating must be between 0 and 5');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    const newProduct = {
        id: generateId(products),
        name: name.trim(),
        price: parseFloat(price),
        category: category.trim(),
        description: description || '',
        stock: stock ? parseInt(stock) : 0,
        rating: rating ? parseFloat(rating) : 0,
        image: image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'
    };

    products.push(newProduct);

    res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
    });
});

// PUT /api/products/:id - Update product
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    const { name, price, category, description, stock, rating, image } = req.body;

    // Update only provided fields
    if (name) products[productIndex].name = name.trim();
    if (price) products[productIndex].price = parseFloat(price);
    if (category) products[productIndex].category = category.trim();
    if (description !== undefined) products[productIndex].description = description;
    if (stock !== undefined) products[productIndex].stock = parseInt(stock);
    if (rating !== undefined) products[productIndex].rating = parseFloat(rating);
    if (image) products[productIndex].image = image;

    res.json({
        success: true,
        message: 'Product updated successfully',
        data: products[productIndex]
    });
});

// PATCH /api/products/:id - Partially update product
app.patch('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    // Update only the fields sent in request
    Object.keys(req.body).forEach(key => {
        if (key === 'price') {
            products[productIndex][key] = parseFloat(req.body[key]);
        } else if (key === 'stock') {
            products[productIndex][key] = parseInt(req.body[key]);
        } else if (key === 'rating') {
            products[productIndex][key] = parseFloat(req.body[key]);
        } else {
            products[productIndex][key] = req.body[key];
        }
    });

    res.json({
        success: true,
        message: 'Product updated successfully',
        data: products[productIndex]
    });
});

// DELETE /api/products/:id - Delete product
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    const deletedProduct = products[productIndex];
    products = products.filter(p => p.id !== id);

    res.json({
        success: true,
        message: 'Product deleted successfully',
        data: deletedProduct
    });
});

// ----- USERS API -----

// GET /api/users - Get all users
app.get('/api/users', (req, res) => {
    res.json({
        success: true,
        count: users.length,
        data: users
    });
});

// POST /api/users - Create new user
app.post('/api/users', (req, res) => {
    const { name, email, role } = req.body;

    const errors = [];

    if (!name || name.trim().length < 2) {
        errors.push('Name must be at least 2 characters');
    }

    if (!email || !email.includes('@')) {
        errors.push('Valid email is required');
    }

    if (errors.length > 0) {
        return res.status(400).json({ success: false, errors });
    }

    const newUser = {
        id: generateId(users),
        name: name.trim(),
        email: email.trim(),
        role: role || 'user'
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
    });
});

// DELETE /api/users/:id - Delete user
app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);

    res.json({
        success: true,
        message: 'User deleted successfully'
    });
});

// ----- ORDERS API -----

// GET /api/orders - Get all orders
app.get('/api/orders', (req, res) => {
    res.json({
        success: true,
        count: orders.length,
        data: orders
    });
});

// POST /api/orders - Create new order
app.post('/api/orders', (req, res) => {
    const { userId, productIds, total } = req.body;

    const newOrder = {
        id: generateId(orders),
        userId,
        products: productIds,
        total,
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
    };

    orders.push(newOrder);

    // Update product stock
    productIds.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            product.stock -= 1;
        }
    });

    res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: newOrder
    });
});

// ========== STATS API ==========
app.get('/api/stats', (req, res) => {
    const stats = {
        totalProducts: products.length,
        totalUsers: users.length,
        totalOrders: orders.length,
        totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
        averageRating: (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1),
        outOfStock: products.filter(p => p.stock === 0).length,
        categories: [...new Set(products.map(p => p.category))]
    };

    res.json({
        success: true,
        data: stats
    });
});

// ========== MAIN PAGE ==========
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Task 5 - API Integration',
        products: products
    });
});

// ========== ERROR HANDLING ==========
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api/products`);
    console.log(`
Available API Endpoints:
  GET    /api/products     - Get all products
  GET    /api/products/:id - Get single product
  POST   /api/products     - Create new product
  PUT    /api/products/:id - Update product
  PATCH  /api/products/:id - Partial update
  DELETE /api/products/:id - Delete product
  GET    /api/users        - Get all users
  POST   /api/users        - Create user
  GET    /api/orders       - Get all orders
  POST   /api/orders       - Create order
  GET    /api/stats        - Get statistics
    `);
});