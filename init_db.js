const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./users.db');

db.serialize(() => {
    // 1. Create the table FIRST
    db.run(`CREATE TABLE IF NOT EXISTS users (
        user_id TEXT PRIMARY KEY,
        password TEXT,
        first_name TEXT,
        last_name TEXT,
        address TEXT,
        gender TEXT,
        phone TEXT,
        email TEXT
    )`);

    // 2. Insert the 6 records
    const users = [
        ['ahmed54792', 'AS7348$%', 'Ahmed', 'Mansoor', '3031 Tisch Way', 'Male', '7204863686', 'ahmed.mohammedmansoo@jessup.edu'],
        ['john_d', 'Pwd123!@', 'John', 'Doe', '123 Maple St', 'Male', '1112223333', 'john@test.com'],
        ['sarah_js', 'Dev#2026', 'Sarah', 'Smith', '456 Oak Ave', 'Female', '4445556666', 'sarah@web.org'],
        ['mike_coder', 'Code$4life', 'Michael', 'Brown', '789 Pine Rd', 'Male', '7778889999', 'mike@code.io'],
        ['lisa_v', 'Admin%99', 'Lisa', 'Vance', '321 Elm Blvd', 'Female', '1231231234', 'lisa@service.net'],
        ['alex_tech', 'NextGen22!', 'Alex', 'Rivera', '654 Cedar Ln', 'Other', '5554443333', 'alex@tech.com']
    ];

    const stmt = db.prepare("INSERT OR REPLACE INTO users VALUES (?,?,?,?,?,?,?,?)");
    users.forEach(user => stmt.run(user));
    stmt.finalize();
    
    console.log("Success: Table created and 6 records inserted!");
});

db.close();