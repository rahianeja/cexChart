import { ChartConfiguration } from 'chart.js';

export function getMarketDepthConfig(bids: [string, string][], asks: [string, string][]): ChartConfiguration<'line'> {
  // Convert string values to numbers and sort
  const sortedBids = bids
    .map(([price, volume]) => [parseFloat(price), parseFloat(volume)])
    .sort((a, b) => a[0] - b[0]);

  const sortedAsks = asks
    .map(([price, volume]) => [parseFloat(price), parseFloat(volume)])
    .sort((a, b) => a[0] - b[0]);

  // Calculate cumulative volumes
  let cumBidVolume = 0;
  const bidPoints = sortedBids.map(([price, volume]) => {
    cumBidVolume += volume;
    return { x: price, y: cumBidVolume };
  });

  let cumAskVolume = 0;
  const askPoints = sortedAsks.map(([price, volume]) => {
    cumAskVolume += volume;
    return { x: price, y: cumAskVolume };
  });

  // Calculate maximum volume for y-axis scale
  const maxVolume = Math.max(cumBidVolume, cumAskVolume);

  return {
    type: 'line' as const,
    data: {
      datasets: [
        {
          label: 'Bids',
          data: bidPoints.reverse(), // Reverse to show highest bid first
          borderColor: 'rgba(75, 192, 192, 1)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          fill: true,
          stepped: true
        },
        {
          label: 'Asks',
          data: askPoints,
          borderColor: 'rgba(255, 99, 132, 1)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          fill: true,
          stepped: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: {
        duration: 0
      },
      interaction: {
        intersect: false,
        mode: 'index'
      },
      scales: {
        x: {
          type: 'linear',
          title: {
            display: true,
            text: 'Price (USD)'
          },
          ticks: {
            callback: (tickValue: string | number) => {
              const value = typeof tickValue === 'string' ? parseFloat(tickValue) : tickValue;
              return value.toFixed(2);
            }
          }
        },
        y: {
          type: 'linear',
          title: {
            display: true,
            text: 'Cumulative Volume (BTC)'
          },
          beginAtZero: true,
          max: maxVolume * 1.1,
          ticks: {
            callback: (tickValue: string | number) => {
              const value = typeof tickValue === 'string' ? parseFloat(tickValue) : tickValue;
              return value.toFixed(6);
            }
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const label = context.dataset.label || '';
              const price = context.parsed.x.toFixed(2);
              const volume = context.parsed.y.toFixed(6);
              return `${label}: $${price} - ${volume} BTC`;
            }
          }
        }
      }
    }
  };
} 