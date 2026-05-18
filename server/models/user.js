const pool = require('../db');

const User = {
  async findByOpenid(openid) {
    const [rows] = await pool.query('SELECT * FROM users WHERE openid = ?', [openid]);
    return rows[0] || null;
  },

  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO users (openid, nickname, avatar_url) VALUES (?, ?, ?)',
      [data.openid, data.nickname || '', data.avatar_url || '']
    );
    return { id: result.insertId, ...data };
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, nickname, avatar_url, school, student_id, verify_status, role, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async updateVerify(id, data) {
    await pool.query(
      'UPDATE users SET verify_status = ?, school = ?, student_id = ?, verify_image = ? WHERE id = ?',
      [data.verify_status, data.school || '', data.student_id || '', data.verify_image || '', id]
    );
  },

  async findPending() {
    const [rows] = await pool.query(
      'SELECT id, nickname, avatar_url, school, student_id, verify_image, verify_status, created_at FROM users WHERE verify_status = ? ORDER BY created_at ASC',
      ['pending']
    );
    return rows;
  },

  async approveVerify(id) {
    await pool.query('UPDATE users SET verify_status = ? WHERE id = ?', ['approved', id]);
  },

  async rejectVerify(id) {
    await pool.query('UPDATE users SET verify_status = ? WHERE id = ?', ['rejected', id]);
  },
};

module.exports = User;
