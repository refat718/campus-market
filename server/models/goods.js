const pool = require('../db');

const Goods = {
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO goods (title, description, price, original_price, images, category_id, `condition`, seller_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [data.title, data.description, data.price, data.original_price || null, JSON.stringify(data.images), data.category_id, data.condition, data.seller_id]
    );
    return { id: result.insertId, ...data };
  },

  async findList({ page = 1, pageSize = 10, category_id, keyword, seller_id, status = 'on_sale' }) {
    let sql = 'SELECT g.*, u.nickname AS seller_name, u.avatar_url AS seller_avatar, u.verify_status AS seller_verified, c.name AS category_name FROM goods g JOIN users u ON g.seller_id = u.id JOIN categories c ON g.category_id = c.id WHERE g.status = ?';
    const params = [status];

    if (category_id) { sql += ' AND g.category_id = ?'; params.push(category_id); }
    if (keyword) { sql += ' AND g.title LIKE ?'; params.push(`%${keyword}%`); }
    if (seller_id) { sql += ' AND g.seller_id = ?'; params.push(seller_id); }

    const [countRows] = await pool.query(sql.replace(/SELECT.*?FROM/s, 'SELECT COUNT(*) AS total FROM'), params);
    const total = countRows[0].total;

    sql += ' ORDER BY g.created_at DESC LIMIT ? OFFSET ?';
    params.push(pageSize, (page - 1) * pageSize);
    const [rows] = await pool.query(sql, params);

    return { list: rows.map(r => ({ ...r, images: typeof r.images === 'string' ? JSON.parse(r.images) : r.images })), total, page, pageSize };
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT g.*, u.nickname AS seller_name, u.avatar_url AS seller_avatar, u.verify_status AS seller_verified, u.school AS seller_school, c.name AS category_name FROM goods g JOIN users u ON g.seller_id = u.id JOIN categories c ON g.category_id = c.id WHERE g.id = ?',
      [id]
    );
    if (!rows[0]) return null;
    const g = rows[0];
    g.images = typeof g.images === 'string' ? JSON.parse(g.images) : g.images;
    return g;
  },

  async incViewCount(id) {
    await pool.query('UPDATE goods SET view_count = view_count + 1 WHERE id = ?', [id]);
  },

  async updateStatus(id, status) {
    await pool.query('UPDATE goods SET status = ? WHERE id = ?', [status, id]);
  },
};

module.exports = Goods;
