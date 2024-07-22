import { Component, OnInit } from '@angular/core';
import { CexioService } from '../../app/services/cexservice';
import { Chart, registerables, ChartConfiguration } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { getBTCChartConfig } from '../charts/btc-chart-config';
import { getBTCChartVariantConfig } from '../charts/btc-chart-variant-config';
import { getETHChartConfig } from '../charts/eth-chart-config';
import { makeCombinedChart } from '../charts/btc-eth-chart-config';
import { makeSimpleCombinedChart } from '../charts/btc-eth-simple-config';
import { getHeatmapChartConfig } from '../charts/heatmap-chart-config';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page implements OnInit {
  public btcChart: any;
  public btcChart2: any;
  public ethChart: any;
  public btcEthChart: any;
  private timeFrame: 'day' | 'week' | 'month' = 'day';
  public simpleBtcEthChart: any;
  public heatmapChart: any;

  public chartConfig = {
    btcChart: true,
    btcChart2: true,
    ethChart: true,
    btcEthChart: true,
    simpleBtcEthChart: true,
    heatmapChart: true
  };

  constructor(private cexioService: CexioService) {
    Chart.register(...registerables);
  }

  ngOnInit() {
    this.updateChart(this.timeFrame);
  }

  updateChart(timeFrame: 'day' | 'week' | 'month') {
    this.timeFrame = timeFrame;
    if (this.chartConfig.btcChart || this.chartConfig.btcChart2 || this.chartConfig.btcEthChart || this.chartConfig.simpleBtcEthChart) {
      this.fetchBTCPriceData();
    }
    if (this.chartConfig.ethChart) {
      this.fetchETHPriceData();
    }

    this.fetchPriceAndVolumeData();
    
    // Update active class for buttons
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${timeFrame}Tab`)?.classList.add('active');
  }
  
  fetchPriceAndVolumeData() {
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

    this.cexioService.getPriceData(pair, dateStr).subscribe(priceResponse => {
      this.cexioService.getVolumeData(pair, dateStr).subscribe(volumeResponse => {
        this.makeHeatmapChart(priceResponse, volumeResponse);
      }, error => {
        console.error('Error fetching volume data', error);
      });
    }, error => {
      console.error('Error fetching price data', error);
    });
  }

  makeHeatmapChart(priceData: any, volumeData: any) {
    const priceData1d = JSON.parse(priceData.data1d);
    const volumeData1d = JSON.parse(volumeData.data1d);

    const dates = priceData1d.map((item: number[]) => new Date(item[0] * 1000));
    const prices = priceData1d.map((item: any[]) => item[4]);
    const volumes = volumeData1d.map((item: any[]) => item[5]);

    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.heatmapChart) {
        this.heatmapChart.destroy();
      }

      this.heatmapChart = new Chart('canvasHeatmap', getHeatmapChartConfig(dates, prices, volumes, this.timeFrame));
    }, 0);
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
      if (this.chartConfig.btcChart) {
        this.makeBTCChart(response);
      }
      if (this.chartConfig.btcChart2) {
        this.makeBTCChartVariant(response);
      }
      if (this.chartConfig.btcEthChart) {
        this.fetchETHPriceDataForCombinedChart(response);
      }
      if (this.chartConfig.simpleBtcEthChart) {
        this.fetchETHPriceDataForSimpleCombinedChart(response);
      }
    }, error => {
      console.error('Error fetching data', error);
    });
  }

  fetchETHPriceDataForSimpleCombinedChart(btcResponse: any) {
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
      this.makeSimpleCombinedChart(btcResponse, response);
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
      if (this.chartConfig.ethChart) {
        this.makeETHChart(response);
      }
    }, error => {
      console.error('Error fetching data', error);
    });
  }

  fetchETHPriceDataForCombinedChart(btcResponse: any) {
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
      this.makeBTCETHChart(btcResponse, response);
    }, error => {
      console.error('Error fetching data', error);
    });
  }

  makeBTCETHChart(btcData: any, ethData: any) {
    const config = makeCombinedChart(btcData, ethData, this.timeFrame) as ChartConfiguration<'line', number[], Date>;
    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.btcEthChart) {
        this.btcEthChart.destroy();
      }
      
      this.btcEthChart = new Chart('canvasBTCETH', config);
    }, 0);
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
      
      this.btcChart = new Chart('canvasBTC', getBTCChartConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
    }, 0);
  }

  makeBTCChartVariant(_data: any) {
    const data1d = JSON.parse(_data.data1d);
    const dates = data1d.map((item: number[]) => new Date(item[0] * 1000));
    const prices = data1d.map((item: any[]) => item[4]);

    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.btcChart2) {
        this.btcChart2.destroy();
      }
      
      this.btcChart2 = new Chart('canvasBTC2', getBTCChartVariantConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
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

      this.ethChart = new Chart('canvasETH', getETHChartConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
    }, 0);
  }

  fetchSimpleCombinedChartData() {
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
      const btcData = response;
      const ethPair = 'ETH/USD';
      this.cexioService.getPriceData(ethPair, dateStr).subscribe(ethResponse => {
        this.makeSimpleCombinedChart(btcData, ethResponse);
      }, error => {
        console.error('Error fetching ETH data', error);
      });
    }, error => {
      console.error('Error fetching BTC data', error);
    });
  }
  
  makeSimpleCombinedChart(btcData: any, ethData: any) {
    const config = makeSimpleCombinedChart(btcData, ethData, this.timeFrame) as ChartConfiguration<'line', number[], Date>;
    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.simpleBtcEthChart) {
        this.simpleBtcEthChart.destroy();
      }
      
      this.simpleBtcEthChart = new Chart('canvasSimpleBTCETH', config);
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
