const crypto = require('node:crypto');

const KEY = 'session:' + process.env.TURSO_AUTH_TOKEN;
const MONTH = 30 * 24 * 60 * 60;

function sign(text) {
  return crypto.createHmac('sha256', KEY).update(text).digest('base64url');
}

function readEmail(req) {
  const found = /(?:^|;\s*)session=([^;]+)/.exec(req.headers.cookie || '');
  if (!found) return null;

  const [data, mac] = found[1].split('.');
  if (!data || !mac) return null;

  const given = Buffer.from(mac);
  const good = Buffer.from(sign(data));
  if (given.length !== good.length || !crypto.timingSafeEqual(given, good)) return null;

  const session = JSON.parse(Buffer.from(data, 'base64url').toString());
  return session.exp > Date.now() ? session.email : null;
}

module.exports = function (req, res, next) {
  const path = req.path.toLowerCase().replace(/\/+$/, '');
    if (path === '/logout') {
    res.setHeader('Set-Cookie', 'session=; Path=/; Max-Age=0');
    return res.json({ message: 'Logged out' });
  }

  if (path === '/login' || path === '/google-login') {
    const send = res.json.bind(res);
    res.json = function (body) {
      if (res.statusCode === 200) {
        const email = body.email || req.body.email;
        const data = Buffer.from(JSON.stringify({ email, exp: Date.now() + MONTH * 1000 })).toString('base64url');
        const secure = process.env.RENDER ? '; Secure' : '';
        res.setHeader('Set-Cookie',
          'session=' + data + '.' + sign(data) + '; HttpOnly; SameSite=Lax; Path=/; Max-Age=' + MONTH + secure);
      }
      return send(body);
    };
  }

  // In routes par sirf apna hi email chalega
  if (['/history', '/submit-quiz', '/save-result'].includes(path)) {
    const email = readEmail(req);
    const asked = req.method === 'POST' ? (req.body || {}).email : req.query.email;
    if (!email || asked !== email) {
      return res.status(401).json({ message: 'Please log out and log in again' });
    }
  }

  next();
};