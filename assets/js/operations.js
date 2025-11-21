
const ctx = document.getElementById('waitChart').getContext('2d');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['10:00','10:05','10:10','10:15','10:20'],
    datasets: [{
      label: 'Avg Wait Time (min)',
      data: [8, 9, 12, 15, 11],
      borderColor: 'cyan',
      borderWidth: 2
    }]
  },
  options: { scales: { y: { beginAtZero: true } } }
});
