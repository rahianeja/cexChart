import { Component, OnInit } from '@angular/core';
import { CexioService } from '../../app/services/cexservice';
import { Chart, registerables } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { getHeatmapChartConfig } from '../charts/heatmap-chart-config';
import { AdMob, AdOptions, AdLoadInfo, InterstitialAdPluginEvents } from '@capacitor-community/admob';

const imgExtention = '.jpg';
@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  private timeFrame: 'day' | 'week' | 'month' = 'day';
  public heatmapChart: any;

  public chartConfig = {
    btcChart: false,
    btcChart2: false,
    ethChart: false,
    btcEthChart: false,
    simpleBtcEthChart: false,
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

    this.fetchPriceAndVolumeData();
    
    // Update active class for buttons
    document.querySelectorAll('.tab-button1').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${timeFrame}Tab1`)?.classList.add('active');







    let count = localStorage.getItem('opencount');
    if (count)
      localStorage.setItem('opencount', `${parseInt(count) + 1}`);
    else {
      count = '1';
      localStorage.setItem('opencount', '1');
    }
    if (count && parseInt(count) % 9 === 0) {
      console.log("count is : " + count);
      console.log("show interstitial for count ");
      this.interstitial();
    }
  }

  async interstitial(): Promise<void> {
    AdMob.addListener(InterstitialAdPluginEvents.Loaded, (info: AdLoadInfo) => {
      // Subscribe prepared interstitial
    });
  
    const options: AdOptions = {
      adId: 'ca-app-pub-7258311048762690/3452897184', // IOS interstitial cex
      isTesting: false
      // npa: true
    };
    await AdMob.prepareInterstitial(options);
    await AdMob.showInterstitial();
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
