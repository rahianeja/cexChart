import { ChartConfiguration } from 'chart.js';

export function getBTCChartConfig(dates: Date[], prices: number[], timeUnit: 'hour' | 'day' ): ChartConfiguration {
  return {
    type: 'line',
    data: {
      labels: dates,
      datasets: [
        {
          label: 'BTC/USD Price',
          data: prices,
          borderColor: '#3cba9f',
          fill: false,
          borderWidth: 1.5,  // Adjust line width here
          pointRadius: 5,  // Adjust point size here
          pointHoverRadius: 7  // Adjust hover point size here
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        title: {
          display: true,
          text: 'BTC/USD Price Trend'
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
            text: 'Date'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Price'
          }
        }
      }
    }
  };
}
