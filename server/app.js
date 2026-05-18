const express = require('express');
const cors = require('cors');
const { port } = require('./config');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

const pool = require('./db');

app.get('/api/ping', (req, res) => res.json({ ok: true }));

app.get('/api/db-test', async (req, res) => {
  const [rows] = await pool.query('SELECT 1 + 1 AS result');
  res.json(rows[0]);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
