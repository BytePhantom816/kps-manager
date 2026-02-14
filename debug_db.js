const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'server/school.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    console.log("Checking Permissions Table...");
    db.all("SELECT * FROM permissions ORDER BY id DESC LIMIT 5", (err, rows) => {
        if (err) {
            console.error(err);
        } else {
            console.log(JSON.stringify(rows, null, 2));
        }
    });

    console.log("Checking Students Table...");
    db.all("SELECT * FROM students LIMIT 5", (err, rows) => {
        if (err) {
            console.error(err);
        } else {
            // simplified output
            console.log(`Found ${rows.length} students.`);
        }
    });

    console.log("Current Server Time (UTC):", new Date().toISOString());
    console.log("Current Server Time (Local):", new Date().toString());
});

db.close();
