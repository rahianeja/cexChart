import { Component, OnInit, OnDestroy } from '@angular/core';
import { CexioService } from '../../app/services/cexservice';
import { CacheService } from '../../app/services/cache.service';
import { Chart, registerables } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { getBTCChartConfig } from '../charts/btc-chart-config';
import { getBTCChartVariantConfig } from '../charts/btc-chart-variant-config';
import { getETHChartConfig } from '../charts/eth-chart-config';
import { getVolatilityChartConfig } from '../charts/volatility-chart-config';
import { AdMob, BannerAdOptions, BannerAdPosition, BannerAdSize } from '@capacitor-community/admob';
import { AdOptions, AdLoadInfo, InterstitialAdPluginEvents } from '@capacitor-community/admob';
import { getETHChartVariantConfig } from '../charts/eth-chart-variant-config';
import * as moment from 'moment-timezone';
import { getOrderBookVisualizationConfig } from '../charts/orderbook-visualization-config';
import { getMarketDepthConfig } from '../charts/market-depth-config';

interface OrderBookData {
  ok: string;
  data: {
    timestamp: number;
    currency1: string;
    currency2: string;
    bids: [string, string][];
    asks: [string, string][];
  };
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page implements OnInit, OnDestroy {
  public btcChart: any;
  public btcChart2: any;
  public ethChart: any;
  public ethChart2: any;
  public volatilityChart: any;
  private timeFrame: 'day' | 'week' | 'month' = 'month';
  private charts: { [key: string]: Chart } = {};
  private orderBookUpdateInterval: any;

  public chartConfig = {
    btcChart: true,
    btcChart2: false,
    ethChart: true,
    ethChart2: false,
    marketDepth: true,
    orderBook: true,
    volatility: true
  };

  public loading = {
    btcChart: false,
    btcChart2: false,
    ethChart: false,
    ethChart2: false,
    marketDepth: false,
    orderBook: false,
    volatility: false
  };

  constructor(
    private cexioService: CexioService,
    private cacheService: CacheService
  ) {
    Chart.register(...registerables);
  }

  ngOnInit() {
    this.updateChart(this.timeFrame);
    this.showBanner();
    
    // Initial order book update
    this.updateOrderBook();
    
    // Set up interval for order book updates (every 30 seconds)
    this.orderBookUpdateInterval = setInterval(() => {
      this.updateOrderBook();
    }, 30000);
  }

  async showBanner() {
    const options: BannerAdOptions = {
      adId: 'ca-app-pub-7258311048762690/2167735672', //ios cex banner
      adSize: BannerAdSize.BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: false
      // npa: true
    };

    await AdMob.showBanner(options);
  }

  updateChart(timeFrame: 'day' | 'week' | 'month') {
    this.timeFrame = timeFrame;
    if (this.chartConfig.btcChart || this.chartConfig.btcChart2) {
      this.fetchBTCPriceData();
    }
    if (this.chartConfig.ethChart || this.chartConfig.ethChart2) {
      this.fetchETHPriceData();
    }
    this.updateOrderBook();
  
    // Update active class for buttons
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${timeFrame}Tab`)?.classList.add('active');
  
    let count = localStorage.getItem('opencount');
    if (count) {
      const newCount = parseInt(count) + 1;
      localStorage.setItem('opencount', newCount.toString());
      if (newCount % 9 === 0) {
        this.interstitial();
      }
    } else {
      localStorage.setItem('opencount', '1');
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
  

  fetchBTCPriceData() {
    const pair = 'BTC/USD';
    const cacheKey = `btc-${this.timeFrame}`;
    const cachedData = this.cacheService.get(cacheKey);

    if (cachedData) {
      if (this.chartConfig.btcChart) {
        this.makeBTCChart(cachedData);
      }
      if (this.chartConfig.btcChart2) {
        this.makeBTCChartVariant(cachedData);
      }
      return;
    }

    this.loading.btcChart = true;
    this.loading.btcChart2 = true;

    const today = new Date();
    let startDate = new Date();
    if (this.timeFrame === 'day') {
      startDate.setHours(today.getHours() - 21); 
    } else if (this.timeFrame === 'week') {
      startDate.setDate(today.getDate() - 1); 
    } else if (this.timeFrame === 'month') {
      startDate.setDate(today.getDate() - 1);
    }
    const dateStr = startDate.toISOString().split('T')[0].replace(/-/g, '');
  
    this.cexioService.getPriceData(pair, dateStr).subscribe({
      next: (response) => {
        this.cacheService.set(cacheKey, response);
        if (this.chartConfig.btcChart) {
          this.makeBTCChart(response);
        }
        if (this.chartConfig.btcChart2) {
          this.makeBTCChartVariant(response);
        }
      },
      error: (error) => {
        console.error('Error fetching data', error);
      },
      complete: () => {
        this.loading.btcChart = false;
        this.loading.btcChart2 = false;
      }
    });
  }

  fetchETHPriceData() {
    const pair = 'ETH/USD';
    const cacheKey = `eth-${this.timeFrame}`;
    const cachedData = this.cacheService.get(cacheKey);

    if (cachedData) {
      if (this.chartConfig.ethChart) {
        this.makeETHChart(cachedData);
      }
      if (this.chartConfig.ethChart2) {
        this.makeETHChartVariant(cachedData);
      }
      return;
    }

    this.loading.ethChart = true;
    this.loading.ethChart2 = true;

    const today = new Date();
    let startDate = new Date();
    if (this.timeFrame === 'day') {
      startDate.setHours(today.getHours() - 21);
    } else if (this.timeFrame === 'week') {
      startDate.setDate(today.getDate() - 1);
    } else if (this.timeFrame === 'month') {
      startDate.setDate(today.getDate() - 1);
    }
    const dateStr = startDate.toISOString().split('T')[0].replace(/-/g, '');
  
    this.cexioService.getPriceData(pair, dateStr).subscribe({
      next: (response) => {
        this.cacheService.set(cacheKey, response);
        if (this.chartConfig.ethChart) {
          this.makeETHChart(response);
        }
        if (this.chartConfig.ethChart2) {
          this.makeETHChartVariant(response);
        }
      },
      error: (error) => {
        console.error('Error fetching data', error);
      },
      complete: () => {
        this.loading.ethChart = false;
        this.loading.ethChart2 = false;
      }
    });
  }

  makeETHChartVariant(_data: any) {
    const data1d = JSON.parse(_data.data1d);
    const dates = data1d.map((item: number[]) => new Date(item[0] * 1000));
    const prices = data1d.map((item: any[]) => item[4]);
  
    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.ethChart2) {
        this.ethChart2.destroy();
      }
      
      this.ethChart2 = new Chart('canvasETH2', getETHChartVariantConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
    }, 0);
  }

  makeBTCChart(_data: any) {
    let dates: Date[] = [];
    let prices: number[] = [];
  
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
    if (this.timeFrame === 'day') {
      const data1h = JSON.parse(_data.data1h);
      const filteredData = data1h.slice(-15);
      dates = filteredData.map((item: number[]) => 
        moment.utc(item[0] * 1000).tz(userTimezone).toDate()
      );
      prices = filteredData.map((item: any[]) => item[4]);
    } else {
      const data1d = JSON.parse(_data.data1d);
      const today = new Date();
  
      if (this.timeFrame === 'week') {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);
        const filteredData = data1d.filter((item: number[]) => {
          const date = new Date(item[0] * 1000);
          return date >= sevenDaysAgo && date <= today;
        });
        dates = filteredData.map((item: number[]) => 
          moment.utc(item[0] * 1000).tz(userTimezone).toDate()
        ).slice(-10);
        prices = filteredData.map((item: any[]) => item[4]).slice(-10);
      } else if (this.timeFrame === 'month') {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);
        const filteredData = data1d.filter((item: number[]) => {
          const date = new Date(item[0] * 1000);
          return date >= thirtyDaysAgo && date <= today;
        });
        dates = filteredData.map((item: number[]) => 
          moment.utc(item[0] * 1000).tz(userTimezone).toDate()
        ).slice(-15);
        prices = filteredData.map((item: any[]) => item[4]).slice(-15);
      }
    }
  
    setTimeout(() => {
      if (this.btcChart) {
        this.btcChart.destroy();
      }
      this.btcChart = new Chart('canvasBTC', getBTCChartConfig(dates, prices, this.getTimeUnit(this.timeFrame)));

      // Create volatility chart if enabled
      if (this.chartConfig.volatility) {
        if (this.volatilityChart) {
          this.volatilityChart.destroy();
        }
        this.volatilityChart = new Chart('volatilityChart', getVolatilityChartConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
      }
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
    let dates: Date[] = [];
    let prices: number[] = [];
  
    // Fetch user's timezone
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
    if (this.timeFrame === 'day') {
      const data1h = JSON.parse(_data.data1h);
  
      // Pick the last 15 items from data1h
      const filteredData = data1h.slice(-15);
  
      dates = filteredData.map((item: number[]) =>
        moment.utc(item[0] * 1000).tz(userTimezone).toDate()
      );
      prices = filteredData.map((item: any[]) => item[4]);
    } else {
      const data1d = JSON.parse(_data.data1d);
      const today = new Date();
  
      if (this.timeFrame === 'week') {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);
  
        // Filter data to include only the last 7 days
        const filteredData = data1d.filter((item: number[]) => {
          const date = new Date(item[0] * 1000);
          return date >= sevenDaysAgo && date <= today;
        });
  
        // Ensure we get exactly 15 points (in case there are fewer than 15 days available)
        dates = filteredData.map((item: number[]) =>
          moment.utc(item[0] * 1000).tz(userTimezone).toDate()
        ).slice(-15);
        prices = filteredData.map((item: any[]) => item[4]).slice(-15);
      } else if (this.timeFrame === 'month') {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);
  
        // Filter data to include only the last 30 days
        const filteredData = data1d.filter((item: number[]) => {
          const date = new Date(item[0] * 1000);
          return date >= thirtyDaysAgo && date <= today;
        });
  
        // Ensure we get exactly 15 points (in case there are fewer than 30 days available)
        dates = filteredData.map((item: number[]) =>
          moment.utc(item[0] * 1000).tz(userTimezone).toDate()
        ).slice(-15);
        prices = filteredData.map((item: any[]) => item[4]).slice(-15);
      }
    }
  
    setTimeout(() => {
      // Destroy existing chart instance if it exists
      if (this.ethChart) {
        this.ethChart.destroy();
      }
  
      this.ethChart = new Chart('canvasETH', getETHChartConfig(dates, prices, this.getTimeUnit(this.timeFrame)));
    }, 0);
  }
  
  

  private getTimeUnit(timeFrame: 'day' | 'week' | 'month'): 'hour' | 'day' {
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

  createMarketDepthChart(orderBookData: OrderBookData) {
    try {
      if (this.charts['marketDepth']) {
        this.charts['marketDepth'].destroy();
      }

      if (!orderBookData?.data?.bids || !orderBookData?.data?.asks) {
        return;
      }

      const canvas = document.getElementById('marketDepthChart') as HTMLCanvasElement;
      if (!canvas) {
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }

      this.charts['marketDepth'] = new Chart(ctx, getMarketDepthConfig(orderBookData.data.bids, orderBookData.data.asks));
    } catch (error) {
      if (error instanceof Error) {
        console.error('Error creating market depth chart:', error.message);
      }
    }
  }

  createOrderBookVisualization(orderBookData: OrderBookData) {
    try {
      if (this.charts['orderBook']) {
        this.charts['orderBook'].destroy();
      }

      if (!orderBookData?.data?.bids || !orderBookData?.data?.asks) {
        return;
      }

      const canvas = document.getElementById('orderBookChart') as HTMLCanvasElement;
      if (!canvas) {
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }

      this.charts['orderBook'] = new Chart(ctx, getOrderBookVisualizationConfig(orderBookData.data.bids, orderBookData.data.asks));
    } catch (error) {
      if (error instanceof Error) {
        console.error('Error creating order book chart:', error.message);
      }
    }
  }

  updateOrderBook() {
    const cacheKey = 'orderbook';
    const cachedData = this.cacheService.get<OrderBookData>(cacheKey);

    if (cachedData) {
      if (this.chartConfig.orderBook) {
        this.createOrderBookVisualization(cachedData);
      }
      if (this.chartConfig.marketDepth) {
        this.createMarketDepthChart(cachedData);
      }
      return;
    }

    this.loading.orderBook = true;
    this.loading.marketDepth = true;

    this.cexioService.getOrderBook().subscribe({
      next: (data: OrderBookData) => {
        this.cacheService.set(cacheKey, data);
        if (this.chartConfig.orderBook) {
          this.createOrderBookVisualization(data);
        }
        if (this.chartConfig.marketDepth) {
          this.createMarketDepthChart(data);
        }
      },
      error: (error: Error) => {
        console.error('Error fetching order book:', error.message);
      },
      complete: () => {
        this.loading.orderBook = false;
        this.loading.marketDepth = false;
      }
    });
  }

  ngOnDestroy() {
    // Clear the interval when component is destroyed
    if (this.orderBookUpdateInterval) {
      clearInterval(this.orderBookUpdateInterval);
    }
    // Destroy all charts
    if (this.volatilityChart) {
      this.volatilityChart.destroy();
    }
    Object.values(this.charts).forEach(chart => chart.destroy());
    this.cacheService.clear();
  }
}
