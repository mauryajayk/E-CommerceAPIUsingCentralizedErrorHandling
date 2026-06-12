const express = require('express');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

// 404 Handler
app.use((req, res, next) => {
    const error = new Error('Route Not Found');
    error.statusCode = 404;
    next(error);
});

// Centralized Error Handler
app.use(errorHandler);

module.exports = app;