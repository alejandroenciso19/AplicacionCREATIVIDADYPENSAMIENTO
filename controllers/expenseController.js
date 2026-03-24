const pool = require('../db');

const CATEGORIES = ['Alimentación', 'Transporte', 'Vivienda', 'Ocio', 'Otros'];

exports.renderExpensePage = async (req, res) => {
  const userId = req.session.user.id;
  try {
    const [gastos] = await pool.execute(
      'SELECT id, monto, categoria, descripcion, fecha FROM gastos WHERE usuario_id = ? ORDER BY fecha DESC',
      [userId]
    );

    return res.render('gastos', {
      title: 'Gastos',
      gastos,
      categorias: CATEGORIES
    });
  } catch (error) {
    console.error('Error al obtener gastos:', error.message);
    req.session.errors = ['No fue posible cargar los gastos.'];
    return res.redirect('/dashboard');
  }
};

exports.createExpense = async (req, res) => {
  const userId = req.session.user.id;
  const { monto, categoria, descripcion, fecha } = req.body;

  if (!monto || !fecha || !categoria) {
    req.session.errors = ['Monto, categoría y fecha son obligatorios.'];
    return res.redirect('/gastos');
  }

  if (!CATEGORIES.includes(categoria)) {
    req.session.errors = ['La categoría seleccionada no es válida.'];
    return res.redirect('/gastos');
  }

  try {
    await pool.execute(
      'INSERT INTO gastos (usuario_id, monto, categoria, descripcion, fecha) VALUES (?, ?, ?, ?, ?)',
      [userId, Number(monto), categoria, descripcion?.trim() || 'Sin descripción', fecha]
    );
    req.session.success = ['Gasto registrado correctamente.'];
    return res.redirect('/gastos');
  } catch (error) {
    console.error('Error al crear gasto:', error.message);
    req.session.errors = ['No fue posible registrar el gasto.'];
    return res.redirect('/gastos');
  }
};

exports.deleteExpense = async (req, res) => {
  const userId = req.session.user.id;
  const { id } = req.params;

  try {
    await pool.execute('DELETE FROM gastos WHERE id = ? AND usuario_id = ?', [id, userId]);
    req.session.success = ['Gasto eliminado correctamente.'];
    return res.redirect('/gastos');
  } catch (error) {
    console.error('Error al eliminar gasto:', error.message);
    req.session.errors = ['No fue posible eliminar el gasto.'];
    return res.redirect('/gastos');
  }
};
