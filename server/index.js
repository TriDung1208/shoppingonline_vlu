const express = require('express');
const path = require('path');
const cors = require('cors');
require('./utils/MongooseUtil');

const app = express();

// --- 1. MIDDLEWARE ---
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Static images
app.use('/images', express.static(path.join(__dirname, '../client-customer/public/images')));

// --- 2. API ROUTES ---
app.use('/api/customer', require('./api/customer.js'));
app.use('/api/admin', require('./api/admin.js'));

// --- 3. FRONTEND ---

// Admin
app.use('/admin', express.static(path.resolve(__dirname, '../client-admin/build')));
app.get(/^\/admin\/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-admin/build', 'index.html'));
});

// Customer
app.use('/', express.static(path.resolve(__dirname, '../client-customer/build')));
app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-customer/build', 'index.html'));
});

// --- 4. START SERVER ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});