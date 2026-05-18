const axios = require('axios');
const jwt = require('jsonwebtoken');
const { jwt: jwtConfig, wechat } = require('../config');
const User = require('../models/user');

exports.login = async (req, res) => {
  try {
    const { code, nickname, avatarUrl } = req.body;
    if (!code) return res.status(400).json({ code: 400, msg: '缺少code' });

    const wxRes = await axios.get('https://api.weixin.qq.com/sns/jscode2session', {
      params: { appid: wechat.appId, secret: wechat.appSecret, js_code: code, grant_type: 'authorization_code' },
    });
    const { openid, errmsg } = wxRes.data;
    if (!openid) return res.status(400).json({ code: 400, msg: errmsg || '微信登录失败' });

    let user = await User.findByOpenid(openid);
    if (!user) {
      user = await User.create({ openid, nickname, avatar_url: avatarUrl });
    }

    const token = jwt.sign({ id: user.id, openid }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
    res.json({ code: 0, data: { token, user: { id: user.id, nickname: user.nickname, avatarUrl: user.avatar_url, verifyStatus: user.verify_status, role: user.role } } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ code: 500, msg: '服务器错误' });
  }
};

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ code: 404, msg: '用户不存在' });
  res.json({ code: 0, data: user });
};
