require('dotenv').config();
const http = require('http');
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

app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/category'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/user', require('./routes/user'));
app.use('/api/goods', require('./routes/goods'));
app.use('/api/favorites', require('./routes/favorite'));
app.use('/api/comments', require('./routes/comment'));
app.use('/api/messages', require('./routes/message'));
app.use('/api/admin', require('./routes/admin'));
app.use('/admin', express.static('admin'));

const setupWS = require('./socket');

const server = http.createServer(app);
const ws = setupWS(server);
app.set('ws', ws);

server.listen(port, () => console.log(`Server running on port ${port}`));
