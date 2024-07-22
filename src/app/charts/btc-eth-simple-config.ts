import { ChartConfiguration } from 'chart.js';

export function getBTCEthSimpleConfig(dates: Date[], btcPrices: number[], ethPrices: number[], timeFrame: 'day' | 'week' | 'month'): ChartConfiguration<'line', number[], Date> {
  const getGranularData = (data: any[], points: number) => {
    const step = Math.floor(data.length / points);
    return data.filter((_, index) => index % step === 0);
  };

  const getTimeUnitAndStepSize = (timeFrame: 'day' | 'week' | 'month'): { unit: 'hour' | 'day' | 'month'; points: number } => {
    switch (timeFrame) {
      case 'day':
        return { unit: 'hour', points: 8 };
      case 'week':
        return { unit: 'day', points: 7 };
      case 'month':
        return { unit: 'day', points: 10 };
      default:
        return { unit: 'day', points: 10 };
    }
  };

  const { unit, points } = getTimeUnitAndStepSize(timeFrame);

  const filteredDates = getGranularData(dates, points);
  const filteredBTCPrices = getGranularData(btcPrices, points);
  const filteredETHPrices = getGranularData(ethPrices, points);

  return {
    type: 'line',
    data: {
      labels: filteredDates,
      datasets: [
        {
          label: 'BTC/USD Price',
          data: filteredBTCPrices,
          borderColor: '#3cba9f',
          fill: false,
          cubicInterpolationMode: 'monotone',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 1.5,
          yAxisID: 'y-axis-btc'
        },
        {
          label: 'ETH/USD Price',
          data: filteredETHPrices,
          borderColor: '#ff6384',
          fill: false,
          cubicInterpolationMode: 'monotone',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 1.5,
          yAxisID: 'y-axis-eth'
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
          text: 'BTC/USD and ETH/USD Price Trend (Simplified)',
          color: 'white'
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: unit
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
        'y-axis-btc': {
          position: 'left',
          title: {
            display: true,
            text: 'BTC Price',
            color: 'white'
          },
          ticks: {
            maxTicksLimit: 5,
            color: 'white'
          },
          grid: {
            display: false
          }
        },
        'y-axis-eth': {
          position: 'right',
          title: {
            display: true,
            text: 'ETH Price',
            color: 'white'
          },
          ticks: {
            maxTicksLimit: 5,
            color: 'white'
          },
          grid: {
            display: false
          }
        }
      }
    }
  };
}

export function makeSimpleCombinedChart(btcData: any, ethData: any, timeFrame: 'day' | 'week' | 'month'): ChartConfiguration<'line', number[], Date> {
  const btcData1d = JSON.parse(btcData.data1d);
  const ethData1d = JSON.parse(ethData.data1d);

  const dates = btcData1d.map((item: number[]) => new Date(item[0] * 1000));
  const btcPrices = btcData1d.map((item: any[]) => item[4]);
  const ethPrices = ethData1d.map((item: any[]) => item[4]);

  return getBTCEthSimpleConfig(dates, btcPrices, ethPrices, timeFrame);
}
