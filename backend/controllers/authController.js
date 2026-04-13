const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ✅ REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // 🔒 hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 💾 insert user
    await db.query(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      [name, email, phone, hashedPassword]
    );

    res.send('User Registered Successfully ✅');
  } catch (err) {
    console.error(err);
    res.status(500).send('Registration Failed ❌');
  }
};

// ✅ LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 check user
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(400).send('User not found ❌');
    }

    const user = users[0];

    // 🔑 compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send('Invalid password ❌');
    }

    // 🔐 create token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login Successful ✅',
      token
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Login Failed ❌');
  }
};