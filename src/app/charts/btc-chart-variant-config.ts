import { ChartConfiguration } from 'chart.js';

export function getBTCChartVariantConfig(dates: Date[], prices: number[], timeUnit: 'hour' | 'day' | 'week' | 'month'): ChartConfiguration {
  return {
    type: 'line',
    data: {
      labels: dates,
      datasets: [
        {
          label: 'BTC/USD Price',
          data: prices,
          borderColor: 'purple',
          backgroundColor: 'rgba(177, 3, 220, 0.5)',
          fill: false,
          cubicInterpolationMode: 'monotone',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 1.5  // Adjust line width here
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: 'white'
          }
        },
        title: {
          display: true,
          text: 'BTC/USD Price Trend',
          color: 'white'
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: timeUnit
          },
          title: {
            display: true,
            text: 'Date',
            color: 'white'
          },
          ticks: {
            color: 'white'
          },
          grid: {
            display: false
          },
          border: {
            color: 'white'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Price',
            color: 'white'
          },
          ticks: {
            maxTicksLimit: 5, // Limits the number of ticks
            stepSize: 10,     // Sets the interval between tick marks
            color: 'white'    // Ensure tick labels are visible
          },
          grid: {
            display: false
          }
        }
      }
    }
  };
}
