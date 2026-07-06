const express = require('express');
const session = require('express-session');
const path = require('path');

const pageRoutes = require('./routes/pages');

const app = express();
const PORT = process.env.PORT || 3000;

// ตั้งค่าให้โปรเจกต์ใช้ EJS ในการเรนเดอร์หน้าเว็บ
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ตั้งค่าให้ระบบอ่านข้อมูลจากฟอร์มกรอกข้อมูลและ JSON ได้
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ตั้งค่า Session สำหรับระบบล็อกอิน
app.use(session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: true
}));

app.use('/', pageRoutes);

// เปิดเซิร์ฟเวอร์
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});