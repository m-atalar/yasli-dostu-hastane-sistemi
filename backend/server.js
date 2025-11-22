const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Hospital API is running' });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { tc_no, password } = req.body;
    db.get("SELECT * FROM users WHERE tc_no = ? AND password = ?", [tc_no, password], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json({ success: true, user: row });
        } else {
            res.status(401).json({ success: false, message: 'Hatalı TC No veya Şifre' });
        }
    });
});

// Get Appointments
app.get('/api/appointments', (req, res) => {
    const userId = req.query.userId;
    db.all("SELECT * FROM appointments WHERE user_id = ?", [userId], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Create Appointment
app.post('/api/appointments', (req, res) => {
    const { userId, doctorName, department, date, time } = req.body;
    const stmt = db.prepare("INSERT INTO appointments (user_id, doctor_name, department, date, time) VALUES (?, ?, ?, ?, ?)");
    stmt.run(userId, doctorName, department, date, time, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, id: this.lastID });
    });
    stmt.finalize();
});

// Get Prescriptions
app.get('/api/prescriptions', (req, res) => {
    const userId = req.query.userId;
    db.all("SELECT * FROM prescriptions WHERE user_id = ?", [userId], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get Results (Mock)
app.get('/api/results', (req, res) => {
    // Mock data for results
    res.json([
        { id: 1, testName: 'Kan Tahlili', date: '2023-11-10', result: 'Normal' },
        { id: 2, testName: 'İdrar Tahlili', date: '2023-11-10', result: 'Normal' }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
