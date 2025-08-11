

function ensureLoggedIn(req, res, next) {
    if (req.session && req.session.user) {
      // User is logged in, proceed
      return next();
    } else {
      // Not logged in, redirect to login page
      return res.redirect('/');
    }
  }
  
  module.exports = ensureLoggedIn;
  