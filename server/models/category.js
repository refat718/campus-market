const pool = require('../db');

const Category = {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY sort_order ASC');
    return rows;
  },
};
module.exports = Category;
