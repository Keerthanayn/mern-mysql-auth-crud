const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).send('No Token ❌');
    }

    // 🔥 Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).send('Invalid Token ❌');
    }

    // 🔥 Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🔥 IMPORTANT
    req.user = decoded;

    console.log("DECODED USER:", decoded); // 🔍 debug

    next();
  } catch (err) {
    console.error("AUTH ERROR:", err);
    res.status(401).send('Invalid Token ❌');
  }
};