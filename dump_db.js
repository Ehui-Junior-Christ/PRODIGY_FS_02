const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const db = new sqlite3.Database('./database.sqlite');
const dump = {};

db.serialize(() => {
    db.all("SELECT * FROM users", [], (err, users) => {
        if (!err) dump.users = users;
        
        db.all("SELECT * FROM employees", [], (err, employees) => {
            if (!err) dump.employees = employees;
            
            fs.writeFileSync('database_dump.json', JSON.stringify(dump, null, 4));
            console.log('Base de données exportée dans database_dump.json');
            db.close();
        });
    });
});
