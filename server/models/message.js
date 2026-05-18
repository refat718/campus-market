const pool = require('../db');

const Message = {
  async send(fromUser, toUser, content, goodsId = null) {
    const [result] = await pool.query(
      'INSERT INTO messages (from_user, to_user, content, goods_id) VALUES (?, ?, ?, ?)',
      [fromUser, toUser, content, goodsId]
    );
    const [rows] = await pool.query(
      'SELECT m.*, u.nickname AS from_name, u.avatar_url AS from_avatar FROM messages m JOIN users u ON m.from_user = u.id WHERE m.id = ?',
      [result.insertId]
    );
    return rows[0];
  },

  async getConversation(userA, userB, page = 1, pageSize = 50) {
    const [rows] = await pool.query(
      `SELECT m.*, u.nickname AS from_name, u.avatar_url AS from_avatar
       FROM messages m JOIN users u ON m.from_user = u.id
       WHERE (m.from_user = ? AND m.to_user = ?) OR (m.from_user = ? AND m.to_user = ?)
       ORDER BY m.created_at DESC LIMIT ? OFFSET ?`,
      [userA, userB, userB, userA, pageSize, (page - 1) * pageSize]
    );
    return rows.reverse();
  },

  async getConversationList(userId) {
    const [rows] = await pool.query(
      `SELECT t.other_id, u.nickname, u.avatar_url, u.verify_status,
              t.last_content, t.last_time, t.unread_count
       FROM (
         SELECT CASE WHEN from_user = ? THEN to_user ELSE from_user END AS other_id,
                SUBSTRING_INDEX(GROUP_CONCAT(content ORDER BY created_at DESC), ',', 1) AS last_content,
                MAX(created_at) AS last_time,
                SUM(CASE WHEN to_user = ? AND is_read = 0 THEN 1 ELSE 0 END) AS unread_count
         FROM messages
         WHERE from_user = ? OR to_user = ?
         GROUP BY other_id
       ) t JOIN users u ON t.other_id = u.id
       ORDER BY t.last_time DESC`,
      [userId, userId, userId, userId]
    );
    return rows;
  },

  async markRead(fromUser, toUser) {
    await pool.query(
      'UPDATE messages SET is_read = 1 WHERE from_user = ? AND to_user = ? AND is_read = 0',
      [fromUser, toUser]
    );
  },
};

module.exports = Message;
