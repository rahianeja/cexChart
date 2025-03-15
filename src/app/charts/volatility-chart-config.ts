import { ChartConfiguration } from 'chart.js';

export function getVolatilityChartConfig(dates: Date[], prices: number[], timeUnit: 'hour' | 'day'): ChartConfiguration<'line'> {
  // Calculate volatility as percentage change between consecutive prices
  const volatility = prices.slice(1).map((price, index) => {
    const previousPrice = prices[index];
    return ((price - previousPrice) / previousPrice) * 100;
  });

  // Calculate moving average of volatility (5-period)
  const movingAverage = volatility.map((_, index) => {
    if (index < 4) return null;
    const slice = volatility.slice(index - 4, index + 1);
    return slice.reduce((sum, val) => sum + val, 0) / 5;
  });

  return {
    type: 'line',
    data: {
      labels: dates.slice(1), // Remove first date since we lose one point calculating volatility
      datasets: [
        {
          label: 'Price Volatility (%)',
          data: volatility,
          borderColor: 'rgba(255, 99, 132, 1)',
          backgroundColor: 'rgba(255, 99, 132, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: '5-Period Moving Average',
          data: movingAverage,
          borderColor: 'rgba(54, 162, 235, 1)',
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index'
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: timeUnit
          },
          title: {
            display: true,
            text: 'Time'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: '#999'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Volatility (%)'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: '#999',
            callback: function(tickValue: string | number) {
              const value = typeof tickValue === 'number' ? tickValue.toFixed(2) : parseFloat(tickValue).toFixed(2);
              return `${value}%`;
            }
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const value = typeof context.parsed.y === 'number' ? context.parsed.y.toFixed(2) : 'N/A';
              return `${context.dataset.label}: ${value}%`;
            }
          }
        },
        legend: {
          labels: {
            color: '#fff'
          }
        }
      }
    }
  };
} 