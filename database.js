// database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'plants.db');
const db = new sqlite3.Database(dbPath);

function initDatabase() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS plants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      species TEXT NOT NULL,
      location TEXT,
      watering_frequency TEXT,
      notes TEXT
    )`);

    db.get('SELECT COUNT(*) AS count FROM plants', (err, row) => {
      if (err) {
        console.error(err.message);
      } else if (row.count === 0) {
        const stmt = db.prepare('INSERT INTO plants (name, species, location, watering_frequency, notes) VALUES (?, ?, ?, ?, ?)');

        stmt.run('Monstera', 'Monstera deliciosa', 'Olohuone ikkuna', 'Kerran viikossa', 'Kasvaa hyvin');
        stmt.run('Rauhanlilja', 'Spathiphyllum', 'Makuuhuone', 'Kahdesti viikossa', 'Pitää varjosta');
        stmt.run('Kaktus', 'Echinopsis', 'Keittiö', 'Kerran kuussa', 'Kastele harvoin');
        stmt.run('Orkidea', 'Phalaenopsis', 'Kylpyhuone', 'Kerran viikossa', 'Vaatii kosteutta');
        stmt.run('Joulutähti', 'Euphorbia pulcherrima', 'Olohuone pöytä', 'Kahdesti viikossa', "Ei pidä vedosta");

        stmt.finalize();
        console.log('Test plants added to database.');
      }
    });
  });
}

module.exports = { db, initDatabase };
