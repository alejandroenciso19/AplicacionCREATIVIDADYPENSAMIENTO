const bcrypt = require('bcrypt');
const pool = require('../db');

const SALT_ROUNDS = 10;

exports.renderRegister = (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.render('register', { title: 'Crear cuenta' });
};

exports.renderLogin = (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.render('login', { title: 'Iniciar sesión' });
};

exports.registerUser = async (req, res) => {
  const { nombre, email, password } = req.body;
  const errors = [];

  if (!nombre || !email || !password) {
    errors.push('Todos los campos son obligatorios.');
  }

  try {
    const [existing] = await pool.execute('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existing.length > 0) {
      errors.push('El correo ya está registrado.');
    }

    if (errors.length) {
      req.session.errors = errors;
      return res.redirect('/register');
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    await pool.execute(
      'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
      [nombre.trim(), email.trim().toLowerCase(), hashedPassword]
    );

    req.session.success = ['Registro exitoso. Ahora puede iniciar sesión.'];
    return res.redirect('/login');
  } catch (error) {
    console.error('Error durante el registro:', error.message);
    req.session.errors = ['Ocurrió un error en el registro. Intente de nuevo.'];
    return res.redirect('/register');
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    req.session.errors = ['Ingrese su correo y contraseña.'];
    return res.redirect('/login');
  }

  try {
    const [users] = await pool.execute('SELECT * FROM usuarios WHERE email = ?', [email.trim().toLowerCase()]);

    if (users.length === 0) {
      req.session.errors = ['Credenciales inválidas.'];
      return res.redirect('/login');
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      req.session.errors = ['Credenciales inválidas.'];
      return res.redirect('/login');
    }

    req.session.user = { id: user.id, nombre: user.nombre, email: user.email };
    req.session.success = ['Inicio de sesión exitoso.'];
    return res.redirect('/dashboard');
  } catch (error) {
    console.error('Error durante el login:', error.message);
    req.session.errors = ['Ocurrió un error. Intente nuevamente.'];
    return res.redirect('/login');
  }
};

exports.logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
