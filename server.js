const express = require('express');
const path = require('path');
const { db, initDatabase } = require('./database');

const app = express();
const PORT = 3000;

initDatabase();

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve plant detail page
app.get('/plants/:id/view', (req, res) => {
  res.sendFile(path.join(__dirname, 'plant.html'));
});

// API: get all plants
app.get('/plants', (req, res) => {
  db.all('SELECT * FROM plants', [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// API: get one plant
app.get('/api/plants/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM plants WHERE id = ?', [id], (err, row) => {
    if (err) res.status(500).json({ error: err.message });
    else if (!row) res.status(404).json({ error: 'Plant not found' });
    else res.json(row);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
