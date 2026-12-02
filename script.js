
const baseRevenue = 500000;
const variableCost = 280000;
const otherCost = 70000;
const ads0 = 30000;

let chart = null;

const money = n =>
  Math.round(n).toLocaleString('ru-RU') + ' ₸';

function result(revenue, ads) {
  return revenue - variableCost - otherCost - ads;
}

function showScenario() {
  const ads = Number(document.getElementById('adsInput').value);
  const growth = Number(document.getElementById('growthInput').value);
  const message = document.getElementById('message');

  if (!Number.isFinite(ads) ||
      !Number.isFinite(growth) ||
      ads < 0 || growth < 0 || growth > 100) {
    message.textContent = 'Қате: соманы және пайызды тексеріңіз.';
    return;
  }

  const newRevenue = baseRevenue * (1 + growth / 100);
  const baseProfit = result(baseRevenue, ads0);
  const newProfit = result(newRevenue, ads);

  document.getElementById('revenue').textContent = money(newRevenue);
  document.getElementById('totalCost').textContent =
    money(variableCost + otherCost + ads);
  document.getElementById('profit').textContent = money(newProfit);

  message.textContent =
    'Бастапқы нәтиже: ' + money(baseProfit) +
    '; өзгерісі: ' + money(newProfit - baseProfit);

  const requiredGrowth = Math.max(0, ads - ads0);
  const requiredPercent = requiredGrowth / baseRevenue * 100;

  const breakEvenMessage =
    document.getElementById('breakEvenMessage');

  if (ads <= ads0) {
    breakEvenMessage.textContent =
      'Қосымша түсім өсімі қажет емес.';
  } else {
    breakEvenMessage.textContent =
      'Қажетті ең аз түсім өсімі: ' +
      money(requiredGrowth) +
      ' (' + requiredPercent.toFixed(2) + '%)';
  }

  if (typeof Chart === 'undefined') {
    message.textContent += ' (Chart.js жүктелмеді)';
    return;
  }

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById('financeChart'), {
    type: 'bar',
    data: {
      labels: ['Бастапқы', 'Жаңа'],
      datasets: [{
        label: 'Қаржылық нәтиже (₸)',
        data: [baseProfit, newProfit],
        backgroundColor: ['#5079a4', '#5b997c']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

document.getElementById('calculateBtn')
  .addEventListener('click', showScenario);

showScenario();
