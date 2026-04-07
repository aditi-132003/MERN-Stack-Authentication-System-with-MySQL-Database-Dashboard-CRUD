const sqlite3 = require('./backend/node_modules/sqlite3');
const db = new sqlite3.Database('./database.sqlite');

console.log('Tables:');
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, rows) => {
  if (err) {
    console.error(err);
  } else {
    rows.forEach(row => console.log('- ' + row.name));
  }

  console.log('\nUsers table:');
  db.all("SELECT * FROM users", (err, rows) => {
    if (err) {
      console.error(err);
    } else {
      console.table(rows);
    }

    console.log('\nItems table:');
    db.all("SELECT * FROM items", (err, rows) => {
      if (err) {
        console.error(err);
      } else {
        console.table(rows);
      }
      db.close();
    });
  });
});