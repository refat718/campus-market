const Message = require('../models/message');

exports.conversationList = async (req, res) => {
  const list = await Message.getConversationList(req.user.id);
  res.json({ code: 0, data: list });
};

exports.conversation = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const messages = await Message.getConversation(req.user.id, parseInt(req.params.userId), page);
  await Message.markRead(parseInt(req.params.userId), req.user.id);
  res.json({ code: 0, data: messages });
};

exports.send = async (req, res) => {
  const { content, goodsId } = req.body;
  if (!content || content.trim().length === 0) {
    return res.status(400).json({ code: 400, msg: '请输入消息' });
  }
  const msg = await Message.send(req.user.id, parseInt(req.params.userId), content.trim(), goodsId || null);
  const ws = req.app.get('ws');
  if (ws) {
    ws.sendToUser(parseInt(req.params.userId), { type: 'new_message', data: msg });
  }
  res.json({ code: 0, data: msg });
};
