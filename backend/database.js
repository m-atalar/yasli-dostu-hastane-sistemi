const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'hospital.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tc_no TEXT UNIQUE,
            password TEXT,
            full_name TEXT,
            birth_year INTEGER
        )`);

        // Appointments Table
        db.run(`CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            doctor_name TEXT,
            department TEXT,
            date TEXT,
            time TEXT,
            status TEXT DEFAULT 'Scheduled',
            FOREIGN KEY(user_id) REFERENCES users(id)
        )`);

        // Prescriptions Table
        db.run(`CREATE TABLE IF NOT EXISTS prescriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            doctor_name TEXT,
            date TEXT,
            medications TEXT,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )`);

        // Seed Data (only if empty)
        db.get("SELECT count(*) as count FROM users", (err, row) => {
            if (row.count === 0) {
                console.log("Seeding database...");
                const stmt = db.prepare("INSERT INTO users (tc_no, password, full_name, birth_year) VALUES (?, ?, ?, ?)");
                stmt.run("12345678901", "1234", "Ahmet Yılmaz", 1950);
                stmt.finalize();

                const apptStmt = db.prepare("INSERT INTO appointments (user_id, doctor_name, department, date, time) VALUES (?, ?, ?, ?, ?)");
                apptStmt.run(1, "Dr. Ayşe Kaya", "Dahiliye", "2023-12-01", "10:00");
                apptStmt.finalize();

                const prescStmt = db.prepare("INSERT INTO prescriptions (user_id, doctor_name, date, medications) VALUES (?, ?, ?, ?)");
                prescStmt.run(1, "Dr. Mehmet Demir", "2023-11-15", "Aspirin, Tansiyon İlacı");
                prescStmt.finalize();
            }
        });
    });
}

module.exports = db;
