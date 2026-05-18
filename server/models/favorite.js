const pool = require('../db');

const Favorite = {
  async toggle(userId, goodsId) {
    const [existing] = await pool.query('SELECT id FROM favorites WHERE user_id = ? AND goods_id = ?', [userId, goodsId]);
    if (existing.length > 0) {
      await pool.query('DELETE FROM favorites WHERE user_id = ? AND goods_id = ?', [userId, goodsId]);
      return { favorited: false };
    }
    await pool.query('INSERT INTO favorites (user_id, goods_id) VALUES (?, ?)', [userId, goodsId]);
    return { favorited: true };
  },

  async check(userId, goodsId) {
    const [rows] = await pool.query('SELECT id FROM favorites WHERE user_id = ? AND goods_id = ?', [userId, goodsId]);
    return rows.length > 0;
  },

  async listByUser(userId, page = 1, pageSize = 10) {
    const [countRows] = await pool.query('SELECT COUNT(*) AS total FROM favorites WHERE user_id = ?', [userId]);
    const total = countRows[0].total;
    const [rows] = await pool.query(
      'SELECT f.*, g.title, g.price, g.images, g.status, g.created_at AS goods_created FROM favorites f JOIN goods g ON f.goods_id = g.id WHERE f.user_id = ? ORDER BY f.created_at DESC LIMIT ? OFFSET ?',
      [userId, pageSize, (page - 1) * pageSize]
    );
    return { list: rows.map(r => ({ ...r, images: typeof r.images === 'string' ? JSON.parse(r.images) : r.images })), total };
  },
};

module.exports = Favorite;
