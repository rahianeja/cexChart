import { ChartConfiguration } from 'chart.js';

export function getOrderBookVisualizationConfig(bids: [string, string][], asks: [string, string][]): ChartConfiguration<'bar'> {
  // Sort and limit to top 15 entries for better visualization
  const sortedBids = bids
    .map(([price, volume]) => [parseFloat(price), parseFloat(volume)])
    .sort((a, b) => b[0] - a[0])
    .slice(0, 15);

  const sortedAsks = asks
    .map(([price, volume]) => [parseFloat(price), parseFloat(volume)])
    .sort((a, b) => a[0] - b[0])
    .slice(0, 15);

  // Calculate maximum volume for y-axis scale
  const maxVolume = Math.max(
    ...sortedBids.map(bid => bid[1]),
    ...sortedAsks.map(ask => ask[1])
  );

  return {
    type: 'bar' as const,
    data: {
      labels: [...sortedBids.map(bid => bid[0].toFixed(2)), ...sortedAsks.map(ask => ask[0].toFixed(2))],
      datasets: [
        {
          label: 'Bids',
          data: [...sortedBids.map(bid => bid[1]), ...Array(sortedAsks.length).fill(0)],
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1
        },
        {
          label: 'Asks',
          data: [...Array(sortedBids.length).fill(0), ...sortedAsks.map(ask => ask[1])],
          backgroundColor: 'rgba(255, 99, 132, 0.6)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: {
        duration: 0 // Disable animations for better performance
      },
      scales: {
        x: {
          stacked: false,
          title: {
            display: true,
            text: 'Price (USD)'
          },
          ticks: {
            maxRotation: 45,
            minRotation: 45
          }
        },
        y: {
          stacked: false,
          title: {
            display: true,
            text: 'Volume (BTC)'
          },
          beginAtZero: true,
          max: maxVolume * 1.1, // Add 10% padding
          ticks: {
            callback: (tickValue: string | number) => {
              const value = typeof tickValue === 'string' ? parseFloat(tickValue) : tickValue;
              return value >= 1 ? value.toFixed(2) : value.toFixed(6);
            }
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const value = context.parsed.y;
              return value >= 1 ? value.toFixed(2) : value.toFixed(6);
            }
          }
        }
      }
    }
  };
} 