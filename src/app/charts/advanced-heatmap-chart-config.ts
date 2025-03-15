 // src/app/charts/heatmap-chart-config.ts
import { ChartConfiguration } from 'chart.js';

export function getAdvancedHeatmapChartConfig(dates: Date[], prices: number[], volumes: number[], timeFrame: 'day' | 'week' | 'month'): ChartConfiguration<'line'> {
  // Normalize volumes for heatmap
  const maxVolume = Math.max(...volumes);
  const heatmapData = volumes.map(volume => volume / maxVolume);

  // Calculate moving average for volumes (5-period)
  const movingAverageVolumes = volumes.map((_, index) => {
    if (index < 4) return null;
    const slice = volumes.slice(index - 4, index + 1);
    return slice.reduce((sum, val) => sum + val, 0) / 5;
  });

  // Calculate price changes for color intensity
  const priceChanges = prices.map((price, index) => {
    if (index === 0) return 0;
    return ((price - prices[index - 1]) / prices[index - 1]) * 100;
  });

  return {
    type: 'line' as const,
    data: {
      labels: dates,
      datasets: [
        {
          label: 'Price',
          data: prices,
          borderColor: 'rgba(255, 215, 0, 1)', // Gold color for price line
          borderWidth: 1, // Thin line
          fill: false,
          cubicInterpolationMode: 'monotone',
          tension: 0.4,
          pointRadius: 0,
          yAxisID: 'y-price',
          order: 1
        },
        {
          label: 'Volume Heatmap',
          data: heatmapData,
          borderColor: 'transparent',
          backgroundColor: (context) => {
            const index = context.dataIndex;
            const volume = heatmapData[index];
            const priceChange = priceChanges[index];
            
            // Create gradient based on price change and volume
            if (priceChange > 0) {
              // Green for positive changes
              return `rgba(0, 255, 128, ${volume * 0.7 + 0.1})`;
            } else {
              // Red for negative changes
              return `rgba(255, 50, 50, ${volume * 0.7 + 0.1})`;
            }
          },
          fill: true,
          yAxisID: 'y-heatmap',
          order: 2
        },
        {
          label: 'Volume Trend',
          data: movingAverageVolumes as number[], // Type assertion since Chart.js can handle null values
          borderColor: 'rgba(147, 112, 219, 0.8)', // Light purple for volume trend
          borderWidth: 1,
          borderDash: [5, 5],
          fill: false,
          tension: 0.4,
          pointRadius: 0,
          yAxisID: 'y-volume',
          order: 0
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
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: 'cyan',
            filter: (item) => item.text !== 'Volume Heatmap' // Hide heatmap from legend
          }
        },
        title: {
          display: true,
          text: 'Price and Trading Activity Heatmap',
          color: 'white',
          font: {
            size: 16,
            weight: 'bold'
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const label = context.dataset.label;
              if (label === 'Price') {
                return `Price: $${context.parsed.y.toFixed(2)}`;
              } else if (label === 'Volume Trend') {
                return `Volume MA: ${context.parsed.y?.toFixed(2) || 'N/A'}`;
              }
              return '';
            }
          }
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: timeFrame === 'day' ? 'hour' : timeFrame
          },
          grid: {
            display: false
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.8)',
            maxRotation: 0
          },
          border: {
            color: 'rgba(255, 255, 255, 0.3)'
          }
        },
        'y-price': {
          type: 'linear',
          position: 'left',
          title: {
            display: true,
            text: 'Price (USD)',
            color: 'white'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.8)'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        'y-volume': {
          type: 'linear',
          position: 'right',
          title: {
            display: true,
            text: 'Volume',
            color: 'white'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.8)'
          },
          grid: {
            display: false
          }
        },
        'y-heatmap': {
          type: 'linear',
          display: false,
          min: 0,
          max: 1
        }
      }
    }
  };
}
