// src/app/charts/heatmap-chart-config.ts
import { ChartConfiguration } from 'chart.js';

export function getHeatmapChartConfig(dates: Date[], prices: number[], volumes: number[], timeFrame: 'day' | 'week' | 'month'): ChartConfiguration<'line', number[], Date> {
  // Normalize volumes for heatmap
  const maxVolume = Math.max(...volumes);
  const heatmapData = volumes.map(volume => volume / maxVolume);

  return {
    type: 'line',
    data: {
      labels: dates,
      datasets: [
        {
          label: 'Price',
          data: prices,
          borderColor: 'rgba(255, 255, 0, 1)', // Yellow line
          fill: false,
          cubicInterpolationMode: 'monotone',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 1.5,
        },
        {
          label: 'Liquidity Heatmap',
          data: heatmapData,
          borderColor: 'transparent',
          backgroundColor: (context) => {
            const index = context.dataIndex;
            const value = heatmapData[index];
            return `rgba(0, 255, 255, ${value * 0.8 + 0.2})`; // Adjusted opacity for better visibility
          },
          type: 'line', // Use bubble to create heatmap effect
          yAxisID: 'y-heatmap'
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
            color: 'cyan'
          }
        },
        title: {
          display: true,
          text: 'Price and Liquidity Heatmap',
          color: 'white'
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: timeFrame === 'day' ? 'hour' : timeFrame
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
          }
        },
        y: {
          title: {
            display: true,
            text: 'Price',
            color: 'white'
          },
          ticks: {
            color: 'white'
          },
          grid: {
            display: false
          }
        },
        'y-heatmap': {
          type: 'linear',
          position: 'right',
          display: false
        }
      }
    }
  };
}
