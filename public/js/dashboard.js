document.addEventListener('DOMContentLoaded', () => {
  const chartCanvas = document.getElementById('financeChart');

  if (chartCanvas) {
    try {
      const dataset = JSON.parse(chartCanvas.dataset.chart || '{}');
      const chart = new Chart(chartCanvas, {
        type: 'doughnut',
        data: {
          labels: dataset.labels || ['Ingresos', 'Gastos'],
          datasets: [
            {
              data: dataset.values || [0, 0],
              backgroundColor: ['#3d5af1', '#ff7f50'],
              borderWidth: 0
            }
          ]
        },
        options: {
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
      window.financeChart = chart;
    } catch (error) {
      console.warn('No fue posible generar la gráfica:', error.message);
    }
  }
});
