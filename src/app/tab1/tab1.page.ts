import { Component, OnInit } from '@angular/core';
import { CexioService } from '../../app/services/cexservice';
import { Chart, registerables } from 'chart.js';
import 'chartjs-adapter-date-fns';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page implements OnInit {
  public btcChart: any;
  public ethChart: any;
  private timeFrame: 'day' | 'week' | 'month' = 'day';

  constructor(private cexioService: CexioService) {
    Chart.register(...registerables);
  }

  ngOnInit() {
    this.updateChart(this.timeFrame);
  }

  updateChart(timeFrame: 'day' | 'week' | 'month') {
    this.timeFrame = timeFrame;
    this.fetchBTCPriceData();
    this.fetchETHPriceData();

    // Update active class for buttons
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${timeFrame}Tab`)?.classList.add('active');
  }

  fetchBTCPriceData() {
    const pair = 'BTC/USD';
    const today = new Date();
    let startDate = new Date();
    if (this.timeFrame === 'day') {
      startDate.setDate(today.getDate() - 1);
    } else if (this.timeFrame === 'week') {
      startDate.setDate(today.getDate() - 7);
    } else if (this.timeFrame === 'month') {
      startDate.setMonth(today.getMonth() - 1);
    }
    const dateStr = startDate.toISOString().split('T')[0].replace(/-/g, '');

    this.cexioService.getPriceData(pair, dateStr).subscribe(response => {
      console.log(JSON.stringify(response));
      this.makeBTCChart(response);
    }, error => {
      console.error('Error fetching data', error);
    });
  }

  fetchETHPriceData() {
    const pair = 'ETH/USD';
    const today = new Date();
    let startDate = new Date();
    if (this.timeFrame === 'day') {
      startDate.setDate(today.getDate() - 1);
    } else if (this.timeFrame === 'week') {
      startDate.setDate(today.getDate() - 7);
    } else if (this.timeFrame === 'month') {
      startDate.setMonth(today.getMonth() - 1);
    }
    const dateStr = startDate.toISOString().split('T')[0].replace(/-/g, '');

    this.cexioService.getPriceData(pair, dateStr).subscribe(response => {
      console.log(JSON.stringify(response));
      this.makeETHChart(response);
    }, error => {
      console.error('Error fetching data', error);
    });
  }

  makeBTCChart(_data: any) {
    const data1d = JSON.parse(_data.data1d);
    const dates = data1d.map((item: number[]) => new Date(item[0] * 1000));
    const prices = data1d.map((item: any[]) => item[4]);

    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.btcChart) {
        this.btcChart.destroy();
      }
      
      this.btcChart = new Chart('canvasBTC', {
        type: 'line',
        data: {
          labels: dates,
          datasets: [
            {
              label: 'BTC/USD Price',
              data: prices,
              borderColor: '#3cba9f',
              fill: false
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
                unit: this.getTimeUnit(this.timeFrame)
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
      });
    }, 0);
  }

  makeETHChart(_data: any) {
    const data1d = JSON.parse(_data.data1d);
    const dates = data1d.map((item: number[]) => new Date(item[0] * 1000));
    const prices = data1d.map((item: any[]) => item[4]);

    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.ethChart) {
        this.ethChart.destroy();
      }

      this.ethChart = new Chart('canvasETH', {
        type: 'line',
        data: {
          labels: dates,
          datasets: [
            {
              label: 'ETH/USD Price',
              data: prices,
              borderColor: '#ff6384',
              fill: false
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
              text: 'ETH/USD Price Trend'
            }
          },
          scales: {
            x: {
              type: 'time',
              time: {
                unit: this.getTimeUnit(this.timeFrame)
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
      });
    }, 0);
  }

  private getTimeUnit(timeFrame: 'day' | 'week' | 'month'): 'hour' | 'day' | 'week' | 'month' {
    switch (timeFrame) {
      case 'day':
        return 'hour';
      case 'week':
        return 'day';
      case 'month':
        return 'day';
      default:
        return 'day';
    }
  }
}
