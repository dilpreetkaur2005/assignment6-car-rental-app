const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.get('/', (req, res) => {
  if (req.session.user) {
    return res.redirect('/cars');
  }
  res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.render('login', { error: 'Email and password required' });
  }

  try {
    let user = await User.findOne({ email });

    if (!user) {
      // User not found, create new user
      const hashedPassword = await bcrypt.hash(password, 10);
      user = new User({ email, password: hashedPassword });
      await user.save();

      req.session.user = { id: user._id, email: user.email };
      return res.redirect('/cars');
    }

    // User found — check password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.render('login', { error: 'Incorrect password' });
    }

    req.session.user = { id: user._id, email: user.email };
    res.redirect('/cars');
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Server error' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) console.error(err);
    res.redirect('/');
  });
});

module.exports = router;
