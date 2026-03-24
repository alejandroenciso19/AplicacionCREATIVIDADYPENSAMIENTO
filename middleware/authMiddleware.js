function ensureAuth(req, res, next) {
  if (!req.session.user) {
    req.session.errors = ['Por favor, inicie sesión para continuar.'];
    return res.redirect('/login');
  }
  return next();
}

module.exports = ensureAuth;
