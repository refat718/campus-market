const pool = require('../db');

const Comment = {
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO comments (goods_id, user_id, content) VALUES (?, ?, ?)',
      [data.goods_id, data.user_id, data.content]
    );
    return { id: result.insertId, ...data };
  },

  async listByGoods(goodsId, page = 1, pageSize = 20) {
    const [countRows] = await pool.query('SELECT COUNT(*) AS total FROM comments WHERE goods_id = ?', [goodsId]);
    const total = countRows[0].total;
    const [rows] = await pool.query(
      'SELECT c.*, u.nickname, u.avatar_url, u.verify_status FROM comments c JOIN users u ON c.user_id = u.id WHERE c.goods_id = ? ORDER BY c.created_at ASC LIMIT ? OFFSET ?',
      [goodsId, pageSize, (page - 1) * pageSize]
    );
    return { list: rows, total };
  },
};

module.exports = Comment;
