const pool = require('../db');

// Flujo de datos end-to-end:
// Usuario → Formulario HTML → JS → Express → MySQL → Respuesta → Actualización Dashboard
exports.renderDashboard = async (req, res) => {
  const userId = req.session.user.id;

  try {
    const [[{ totalIngresos = 0 } = {}]] = await pool.execute(
      'SELECT IFNULL(SUM(monto), 0) AS totalIngresos FROM ingresos WHERE usuario_id = ?',
      [userId]
    );

    const [[{ totalGastos = 0 } = {}]] = await pool.execute(
      'SELECT IFNULL(SUM(monto), 0) AS totalGastos FROM gastos WHERE usuario_id = ?',
      [userId]
    );

    const ahorro = Number(totalIngresos) - Number(totalGastos);

    const [ingresosRecientes] = await pool.execute(
      'SELECT id, monto, descripcion, fecha FROM ingresos WHERE usuario_id = ? ORDER BY fecha DESC LIMIT 5',
      [userId]
    );

    const [gastosRecientes] = await pool.execute(
      'SELECT id, monto, categoria, descripcion, fecha FROM gastos WHERE usuario_id = ? ORDER BY fecha DESC LIMIT 5',
      [userId]
    );

    const tablaResumen = [
      ...ingresosRecientes.map((registro) => ({
        ...registro,
        tipo: 'Ingreso'
      })),
      ...gastosRecientes.map((registro) => ({
        ...registro,
        tipo: 'Gasto'
      }))
    ].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    const chartData = {
      labels: ['Ingresos', 'Gastos'],
      values: [Number(totalIngresos), Number(totalGastos)]
    };

    return res.render('dashboard', {
      title: 'Panel principal',
      totalIngresos: Number(totalIngresos).toFixed(2),
      totalGastos: Number(totalGastos).toFixed(2),
      ahorro: ahorro.toFixed(2),
      tablaResumen,
      chartData: JSON.stringify(chartData)
    });
  } catch (error) {
    console.error('Error al cargar el dashboard:', error.message);
    req.session.errors = ['No fue posible cargar el dashboard.'];
    return res.redirect('/login');
  }
};
