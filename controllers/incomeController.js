const pool = require('../db');

exports.renderIncomePage = async (req, res) => {
  const userId = req.session.user.id;
  try {
    const [ingresos] = await pool.execute(
      'SELECT id, monto, descripcion, fecha FROM ingresos WHERE usuario_id = ? ORDER BY fecha DESC',
      [userId]
    );

    return res.render('ingresos', {
      title: 'Ingresos',
      ingresos
    });
  } catch (error) {
    console.error('Error al obtener ingresos:', error.message);
    req.session.errors = ['No fue posible cargar los ingresos.'];
    return res.redirect('/dashboard');
  }
};

exports.createIncome = async (req, res) => {
  const userId = req.session.user.id;
  const { monto, descripcion, fecha } = req.body;

  if (!monto || !fecha) {
    req.session.errors = ['Monto y fecha son obligatorios.'];
    return res.redirect('/ingresos');
  }

  try {
    await pool.execute(
      'INSERT INTO ingresos (usuario_id, monto, descripcion, fecha) VALUES (?, ?, ?, ?)',
      [userId, Number(monto), descripcion?.trim() || 'Sin descripción', fecha]
    );
    req.session.success = ['Ingreso registrado correctamente.'];
    return res.redirect('/ingresos');
  } catch (error) {
    console.error('Error al crear ingreso:', error.message);
    req.session.errors = ['No fue posible registrar el ingreso.'];
    return res.redirect('/ingresos');
  }
};

exports.deleteIncome = async (req, res) => {
  const userId = req.session.user.id;
  const { id } = req.params;

  try {
    await pool.execute('DELETE FROM ingresos WHERE id = ? AND usuario_id = ?', [id, userId]);
    req.session.success = ['Ingreso eliminado correctamente.'];
    return res.redirect('/ingresos');
  } catch (error) {
    console.error('Error al eliminar ingreso:', error.message);
    req.session.errors = ['No fue posible eliminar el ingreso.'];
    return res.redirect('/ingresos');
  }
};
