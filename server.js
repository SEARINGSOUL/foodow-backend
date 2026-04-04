// =========================================
// FOODOW — server.js (Node.js + MongoDB)
// Run: node server.js
// =========================================

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET || 'foodow_super_secret_key_2025';

// ===== MIDDLEWARE =====
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static('.'));

// ===== DB CONNECTION =====
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('   Make sure MongoDB is running and MONGO_URI is correct in .env');
    process.exit(1); // Exit — auth cannot work without a real database
  });

// ===== SCHEMAS =====
const UserSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const OrderSchema = new mongoose.Schema({
  orderId:        { type: String, required: true },
  userId:         { type: String },
  items:          [{ name: String, price: Number, qty: Number, img: String, cat: String }],
  address:        { name: String, phone: String, street: String, city: String, pin: String, note: String },
  deliveryType:   { type: String, enum: ['normal','fast'], default: 'normal' },
  deliveryCharge: { type: Number, default: 0 },
  discount:       { type: Number, default: 0 },
  total:          { type: Number, required: true },
  paymentMethod:  { type: String },
  status:         { type: String, default: 'confirmed' },
  createdAt:      { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Order = mongoose.model('Order', OrderSchema);

// ===== AUTH MIDDLEWARE =====
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return next(); // Allow requests without token
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
  } catch {}
  next();
}

// ===== AUTH ROUTES =====

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required.' });
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: 'Email is already registered.' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();

    const token = jwt.sign({ userId: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ message: 'Account created!', token, user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required.' });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    // Generic error — never reveal whether email or password is the culprit
    if (!user) {
      return res.status(401).json({ message: 'Email or password is incorrect. Please try again.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: 'Email or password is incorrect. Please try again.' });
    }

    const token = jwt.sign({ userId: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ message: 'Login successful!', token, user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// ===== MENU ROUTES =====
const menuData = [
  { id:1,  name:'Smash Burger Deluxe',    category:'burger',   price:349, rating:4.9, tag:'🔥 Hot',       img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', chefId:3 },
  { id:2,  name:'BBQ Chicken Burger',     category:'burger',   price:299, rating:4.7, tag:'🤤 Bestseller', img:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', chefId:3 },
  { id:3,  name:'Veggie Delight Burger',  category:'burger',   price:249, rating:4.5, tag:'🌱 Vegan',      img:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80', chefId:2 },
  { id:4,  name:'Double Decker Monster',  category:'burger',   price:449, rating:4.8, tag:'👑 King',       img:'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80', chefId:3 },
  { id:5,  name:'Margherita Supreme',     category:'pizza',    price:299, rating:4.8, tag:'⭐ Classic',    img:'https://images.unsplash.com/photo-1604382354936-07c5d9983ef9?w=400&q=80', chefId:1 },
  { id:6,  name:'Chicken Tikka Pizza',    category:'pizza',    price:359, rating:4.7, tag:'🇮🇳 Fusion',   img:'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80', chefId:2 },
  { id:9,  name:'Salmon Dragon Roll',     category:'sushi',    price:449, rating:4.7, tag:'✨ New',        img:'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80', chefId:2 },
  { id:13, name:'Truffle Ramen Bowl',     category:'noodles',  price:399, rating:5.0, tag:'👑 Top',        img:'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80', chefId:2 },
  { id:17, name:'Garden Buddha Bowl',     category:'salads',   price:269, rating:4.6, tag:'🌱 Vegan',      img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', chefId:1 },
  { id:21, name:'Matcha Lava Cake',       category:'desserts', price:199, rating:4.8, tag:'✨ New',        img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80', chefId:1 },
  { id:25, name:'Birria Tacos (3pc)',      category:'tacos',    price:329, rating:4.9, tag:'🔥 Trending',  img:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80', chefId:3 },
  { id:28, name:'Mango Lassi',            category:'drinks',   price:99,  rating:4.8, tag:'🥭 Classic',    img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80', chefId:2 },
];

// Get all menu or filter by category
app.get('/api/menu', (req, res) => {
  const { category } = req.query;
  const data = category ? menuData.filter(m => m.category === category) : menuData;
  res.json({ count: data.length, items: data });
});

// ===== CHEF ROUTES =====
const chefsData = [
  { id:1, name:'Marco Rossi',  specialty:'Italian Cuisine Expert',  rating:4.9, dishes:47, experience:'15 Years', orders:'12K+', img:'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80' },
  { id:2, name:'Priya Sharma', specialty:'Asian Fusion Specialist', rating:5.0, dishes:62, experience:'12 Years', orders:'18K+', img:'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80' },
  { id:3, name:'James Walker', specialty:'Grill & BBQ Master',      rating:4.8, dishes:38, experience:'10 Years', orders:'9K+',  img:'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=400&q=80' },
];

// Get all chefs
app.get('/api/chefs', (req, res) => {
  res.json({ chefs: chefsData });
});

// Get chef by ID + their dishes
app.get('/api/chefs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const chef = chefsData.find(c => c.id === id);
  if (!chef) return res.status(404).json({ message: 'Chef not found.' });
  const dishes = menuData.filter(m => m.chefId === id);
  res.json({ chef, dishes });
});

// ===== ORDERS ROUTES =====

// Save order
app.post('/api/orders', authMiddleware, async (req, res) => {
  try {
    const { orderId, userId, items, address, deliveryType, deliveryCharge, discount, total, paymentMethod } = req.body;
    if (!orderId || !items || !total)
      return res.status(400).json({ message: 'Missing required order fields.' });

    const order = new Order({ orderId, userId: userId || req.user?.email, items, address, deliveryType, deliveryCharge, discount, total, paymentMethod });
    await order.save();
    res.status(201).json({ message: 'Order saved successfully!', orderId });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save order.', error: err.message });
  }
});

// Get all orders (admin / user)
app.get('/api/orders', authMiddleware, async (req, res) => {
  try {
    const orders = req.user ? await Order.find({ userId: req.user.email }).sort({ createdAt: -1 }) : [];
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders.' });
  }
});

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '🍔 Foodow server is running!', timestamp: new Date() });
});

// ===== START =====
app.listen(PORT, () => {
  console.log(`\n🍔 Foodow server running at:\n   http://localhost:${PORT}\n`);
  console.log('📋 API Endpoints:');
  console.log('   POST /api/auth/register');
  console.log('   POST /api/auth/login');
  console.log('   GET  /api/menu?category=burger');
  console.log('   GET  /api/chefs');
  console.log('   GET  /api/chefs/:id');
  console.log('   POST /api/orders');
  console.log('   GET  /api/health\n');
});
