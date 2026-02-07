const express = require('express');
const session = require('express-session');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Admin passkey
const ADMIN_PASSKEY = 'anusha@#$321';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'decor-my-event-secret-key-2025',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Multer configuration for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadType = req.path.includes('profile') ? 'profiles' : 'gallery';
        const dir = path.join(__dirname, 'uploads', 'vendors', uploadType);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'vendor-' + uniqueSuffix + ext);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Serve static files
app.use(express.static(path.join(__dirname)));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Data directory
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Helper functions for data files
function readData(filename) {
    const filepath = path.join(dataDir, filename);
    if (!fs.existsSync(filepath)) {
        return null;
    }
    try {
        return JSON.parse(fs.readFileSync(filepath, 'utf8'));
    } catch (e) {
        return null;
    }
}

function writeData(filename, data) {
    const filepath = path.join(dataDir, filename);
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

// Initialize data files if they don't exist
function initDataFiles() {
    // Initialize vendors
    if (!readData('vendors.json')) {
        writeData('vendors.json', {
            vendors: [
                {
                    id: 'vendor1',
                    name: 'Manku Events',
                    address: 'Plot 42, Civil Lines, Satna, MP',
                    specialty: 'Luxury Specialists',
                    rating: 4.8,
                    profileImg: 'vendor1_profile.jpeg',
                    gallery: ['decor1_1.jpeg', 'decor1_2.jpeg', 'decor1_3.jpeg', 'decor1_4.jpeg'],
                    isActive: true
                },
                {
                    id: 'vendor2',
                    name: 'Akhilesh Flowers Decoration',
                    address: 'Main Rewa Road, Near City Mall, Satna',
                    specialty: 'Wedding Craft',
                    rating: 4.8,
                    profileImg: 'vendor2_profile.jpeg',
                    gallery: ['decor2_1.jpeg', 'decor2_2.jpeg', 'decor2_3.jpeg'],
                    isActive: true
                },
                {
                    id: 'vendor3',
                    name: 'Shree Ram Events',
                    address: 'Ganesh Chowk, Market Area, Satna, MP',
                    specialty: 'Floral Art',
                    rating: 4.8,
                    profileImg: 'vendor3_profile.jpeg',
                    gallery: ['decor3_1.jpeg', 'decor3_2.jpeg', 'decor3_3.jpeg'],
                    isActive: true
                },
                {
                    id: 'vendor4',
                    name: 'Sparkle Events',
                    address: 'Panna Road, Opposite Reliance Mall, Satna',
                    specialty: 'Party Planning',
                    rating: 4.8,
                    profileImg: 'vendor4_profile.jpeg',
                    gallery: ['decor4_1.jpeg', 'decor4_2.jpeg', 'decor4_3.jpeg', 'decor4_4.jpeg'],
                    isActive: true
                },
                {
                    id: 'vendor5',
                    name: 'Sunil Decorators',
                    address: 'Sector 4, Sherganj, Satna, MP',
                    specialty: 'Royal Themes',
                    rating: 4.8,
                    profileImg: 'vendor5_profile.jpeg',
                    gallery: ['decor5_1.jpeg', 'decor5_2.jpeg', 'decor5_3.jpeg'],
                    isActive: true
                }
            ]
        });
    }

    // Initialize inquiries
    if (!readData('inquiries.json')) {
        writeData('inquiries.json', { inquiries: [] });
    }

    // Initialize activities
    if (!readData('activities.json')) {
        writeData('activities.json', { activities: [] });
    }

    // Initialize chats
    if (!readData('chats.json')) {
        writeData('chats.json', { chats: [] });
    }
}

initDataFiles();

// Log activity helper
function logActivity(type, description, details = {}) {
    const data = readData('activities.json') || { activities: [] };
    data.activities.unshift({
        id: Date.now().toString(),
        type,
        description,
        details,
        timestamp: new Date().toISOString()
    });
    // Keep only last 500 activities
    if (data.activities.length > 500) {
        data.activities = data.activities.slice(0, 500);
    }
    writeData('activities.json', data);
}

// ============ API ROUTES ============

// Admin Authentication
app.post('/api/admin/login', (req, res) => {
    const { passkey } = req.body;
    if (passkey === ADMIN_PASSKEY) {
        req.session.isAdmin = true;
        logActivity('admin_login', 'Admin logged in', { ip: req.ip });
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid passkey' });
    }
});

app.post('/api/admin/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true, message: 'Logged out' });
});

app.get('/api/admin/check', (req, res) => {
    res.json({ isAdmin: req.session.isAdmin === true });
});

// Admin middleware
function requireAdmin(req, res, next) {
    if (req.session.isAdmin) {
        next();
    } else {
        res.status(401).json({ success: false, message: 'Unauthorized' });
    }
}

// Vendors API
app.get('/api/vendors', (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    // For public API, only return active vendors
    const activeVendors = data.vendors.filter(v => v.isActive !== false);
    res.json({ vendors: activeVendors });
});

app.get('/api/vendors/all', requireAdmin, (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    res.json(data);
});

app.get('/api/vendors/:id', (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    const vendor = data.vendors.find(v => v.id === req.params.id);
    if (vendor) {
        res.json(vendor);
    } else {
        res.status(404).json({ message: 'Vendor not found' });
    }
});

app.post('/api/vendors', requireAdmin, (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    const newVendor = {
        id: 'vendor' + Date.now(),
        ...req.body,
        isActive: true
    };
    data.vendors.push(newVendor);
    writeData('vendors.json', data);
    logActivity('vendor_added', `New vendor added: ${newVendor.name}`, { vendorId: newVendor.id });
    res.json({ success: true, vendor: newVendor });
});

app.put('/api/vendors/:id', requireAdmin, (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    const index = data.vendors.findIndex(v => v.id === req.params.id);
    if (index !== -1) {
        data.vendors[index] = { ...data.vendors[index], ...req.body };
        writeData('vendors.json', data);
        logActivity('vendor_updated', `Vendor updated: ${data.vendors[index].name}`, { vendorId: req.params.id });
        res.json({ success: true, vendor: data.vendors[index] });
    } else {
        res.status(404).json({ message: 'Vendor not found' });
    }
});

app.delete('/api/vendors/:id', requireAdmin, (req, res) => {
    const data = readData('vendors.json') || { vendors: [] };
    const index = data.vendors.findIndex(v => v.id === req.params.id);
    if (index !== -1) {
        const removed = data.vendors.splice(index, 1)[0];
        writeData('vendors.json', data);
        logActivity('vendor_deleted', `Vendor deleted: ${removed.name}`, { vendorId: req.params.id });
        res.json({ success: true });
    } else {
        res.status(404).json({ message: 'Vendor not found' });
    }
});

// Image Upload APIs
app.post('/api/upload/profile', requireAdmin, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    logActivity('image_upload', 'Profile image uploaded', { filename: req.file.filename });
    res.json({
        success: true,
        filename: `uploads/vendors/profiles/${req.file.filename}`,
        message: 'Image uploaded successfully'
    });
});

app.post('/api/upload/gallery', requireAdmin, upload.array('images', 10), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ success: false, message: 'No files uploaded' });
    }
    const filenames = req.files.map(file => `uploads/vendors/gallery/${file.filename}`);
    logActivity('image_upload', `${req.files.length} gallery images uploaded`, { count: req.files.length });
    res.json({
        success: true,
        filenames: filenames,
        message: `${req.files.length} images uploaded successfully`
    });
});

// Inquiries API
app.post('/api/inquiries', (req, res) => {
    const data = readData('inquiries.json') || { inquiries: [] };
    const inquiry = {
        id: Date.now().toString(),
        ...req.body,
        status: 'new',
        createdAt: new Date().toISOString()
    };
    data.inquiries.unshift(inquiry);
    writeData('inquiries.json', data);
    logActivity('inquiry_received', `New inquiry from ${req.body.name}`, {
        name: req.body.name,
        phone: req.body.phone,
        type: req.body.type
    });
    res.json({ success: true, message: 'Inquiry submitted successfully!' });
});

app.get('/api/inquiries', requireAdmin, (req, res) => {
    const data = readData('inquiries.json') || { inquiries: [] };
    res.json(data);
});

app.put('/api/inquiries/:id', requireAdmin, (req, res) => {
    const data = readData('inquiries.json') || { inquiries: [] };
    const index = data.inquiries.findIndex(i => i.id === req.params.id);
    if (index !== -1) {
        data.inquiries[index] = { ...data.inquiries[index], ...req.body };
        writeData('inquiries.json', data);
        res.json({ success: true, inquiry: data.inquiries[index] });
    } else {
        res.status(404).json({ message: 'Inquiry not found' });
    }
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
    const data = readData('inquiries.json') || { inquiries: [] };
    const index = data.inquiries.findIndex(i => i.id === req.params.id);
    if (index !== -1) {
        data.inquiries.splice(index, 1);
        writeData('inquiries.json', data);
        res.json({ success: true });
    } else {
        res.status(404).json({ message: 'Inquiry not found' });
    }
});

// Activities API
app.get('/api/activities', requireAdmin, (req, res) => {
    const data = readData('activities.json') || { activities: [] };
    res.json(data);
});

app.post('/api/activities', (req, res) => {
    const { type, description, details } = req.body;
    logActivity(type, description, details);
    res.json({ success: true });
});

// Dashboard Stats API
app.get('/api/stats', requireAdmin, (req, res) => {
    const vendors = readData('vendors.json') || { vendors: [] };
    const inquiries = readData('inquiries.json') || { inquiries: [] };
    const activities = readData('activities.json') || { activities: [] };

    const today = new Date().toISOString().split('T')[0];
    const todayActivities = activities.activities.filter(a =>
        a.timestamp.startsWith(today)
    );
    const newInquiries = inquiries.inquiries.filter(i => i.status === 'new');

    res.json({
        totalVendors: vendors.vendors.length,
        activeVendors: vendors.vendors.filter(v => v.isActive !== false).length,
        totalInquiries: inquiries.inquiries.length,
        newInquiries: newInquiries.length,
        todayActivities: todayActivities.length,
        recentActivities: activities.activities.slice(0, 20)
    });
});

// Chat APIs
app.post('/api/chats', (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const newChat = {
        id: 'chat_' + Date.now(),
        vendorId: req.body.vendorId,
        vendorName: req.body.vendorName,
        customerName: req.body.customerName,
        customerPhone: req.body.customerPhone,
        messages: [
            {
                id: 'msg_' + Date.now(),
                sender: 'customer',
                text: req.body.initialMessage || 'Hi! I\'m interested in your services.',
                timestamp: new Date().toISOString()
            }
        ],
        status: 'active',
        createdAt: new Date().toISOString(),
        lastMessageAt: new Date().toISOString()
    };
    data.chats.unshift(newChat);
    writeData('chats.json', data);
    logActivity('chat_started', `New chat started with ${req.body.vendorName}`, {
        chatId: newChat.id,
        customer: req.body.customerName
    });
    res.json({ success: true, chat: newChat });
});

app.get('/api/chats/vendor/:vendorId', (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const vendorChats = data.chats.filter(c => c.vendorId === req.params.vendorId);
    res.json({ chats: vendorChats });
});

app.get('/api/chats/all', requireAdmin, (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    res.json(data);
});

app.get('/api/chats/:id', (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const chat = data.chats.find(c => c.id === req.params.id);
    if (chat) {
        res.json({ success: true, chat });
    } else {
        res.status(404).json({ success: false, message: 'Chat not found' });
    }
});

app.post('/api/chats/:id/message', (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const chatIndex = data.chats.findIndex(c => c.id === req.params.id);

    if (chatIndex === -1) {
        return res.status(404).json({ success: false, message: 'Chat not found' });
    }

    const newMessage = {
        id: 'msg_' + Date.now(),
        sender: req.body.sender || 'customer',
        text: req.body.text,
        timestamp: new Date().toISOString()
    };

    data.chats[chatIndex].messages.push(newMessage);
    data.chats[chatIndex].lastMessageAt = new Date().toISOString();
    writeData('chats.json', data);

    res.json({ success: true, message: newMessage });
});

app.put('/api/chats/:id/status', requireAdmin, (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const chatIndex = data.chats.findIndex(c => c.id === req.params.id);

    if (chatIndex !== -1) {
        data.chats[chatIndex].status = req.body.status;
        writeData('chats.json', data);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Chat not found' });
    }
});

app.delete('/api/chats/:id', requireAdmin, (req, res) => {
    const data = readData('chats.json') || { chats: [] };
    const index = data.chats.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
        data.chats.splice(index, 1);
        writeData('chats.json', data);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Chat not found' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🎉 Decor My Event Server Running!`);
    console.log(`📍 Local: http://localhost:${PORT}`);
    console.log(`🔐 Admin Panel: http://localhost:${PORT}/admin.html`);
    console.log(`\n📋 API Endpoints:`);
    console.log(`   GET  /api/vendors      - Get all active vendors`);
    console.log(`   POST /api/inquiries    - Submit inquiry`);
    console.log(`   POST /api/admin/login  - Admin login`);
    console.log(`\n`);
});
