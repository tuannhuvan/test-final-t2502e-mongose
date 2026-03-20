// src/app.js
require('dotenv').config();
const express = require('express');
const path = require('path'); // Thêm thư viện path
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình để truy cập các file trong thư mục public
app.use(express.static(path.join(__dirname, '../public')));

app.use('/orders', orderRoutes);
app.get('/', (req, res) => res.redirect('/orders'));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});