import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as Const from '../../assets/constants';
import { AdMob, AdOptions, AdLoadInfo, InterstitialAdPluginEvents } from '@capacitor-community/admob';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { CexioService } from '../../app/services/cexservice';
import { Chart, registerables, ChartConfiguration } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { getBTCChartConfig } from '../charts/btc-chart-config';
import { getBTCChartVariantConfig } from '../charts/btc-chart-variant-config';
import { getETHChartConfig } from '../charts/eth-chart-config';
import { makeCombinedChart } from '../charts/btc-eth-chart-config';
import { makeSimpleCombinedChart } from '../charts/btc-eth-simple-config';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {

  public btcEthChart: any;
  private timeFrame: 'day' | 'week' | 'month' = 'day';
  public simpleBtcEthChart: any;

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
    
    // Update active class for buttons
    document.querySelectorAll('.tab-button2').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${timeFrame}Tab2`)?.classList.add('active');

    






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






















  // puzzleImage = "";
  // normalGameStr = Const.NORMAL_GAME;
  // timeChStr = Const.TIME_CHALLENGE;
  // mainMenuStr = Const.MAIN_MENU;
  // level = '';
  // bestScore:any;
  // attempts:any;
  // bgApp ='assets/imgs/img/bgApp1.gif';
  // constructor(private router: Router, private route: ActivatedRoute) {
  //   // this.interstitial();
  //   // this.bestScore = this.yourService.getBestScoreForLevel(level);
  //   // this.bestScore = '--:--';
  //   // this.attempts = 0;
  // }

  // ionViewDidEnter() {
  //   this.bgApp = 'assets/imgs/img/bgApp' + (Math.floor(Math.random() * 5) + 1).toString() + '.gif'
  //   // event not getting called for some reason - old comment, TBC
  //   // this.bestScore = localStorage.getItem(this.level+'-bestscore')?localStorage.getItem(this.level+'-bestscore'):'--:--';
  //   // this.attempts = localStorage.getItem(this.level+'-attempts')?localStorage.getItem(this.level+'-attempts'):0;
  //   this.bestScore = localStorage.getItem(this.level+'-bestscore')?localStorage.getItem(this.level+'-bestscore'):'--:--';
  //   this.attempts = localStorage.getItem(this.level+'-attempts')?localStorage.getItem(this.level+'-attempts'):0;
  // }
  // ionViewWillLeave() {
  // }

  async interstitial(): Promise<void> {
    AdMob.addListener(InterstitialAdPluginEvents.Loaded, (info: AdLoadInfo) => {
      // Subscribe prepared interstitial
    });
  
    const options: AdOptions = {
      adId: 'ca-app-pub-7258311048762690/3452897184', // IOS interstitial supercar game
      isTesting: true
      // npa: true
    };
    await AdMob.prepareInterstitial(options);
    await AdMob.showInterstitial();
  }


  // async ngOnInit() {
  //   let count = localStorage.getItem('opencount');
  //   if (count)
  //     localStorage.setItem('opencount', `${parseInt(count) + 1}`);
  //   else {
  //     count = '1';
  //     localStorage.setItem('opencount', '1');
  //   }
  //   if (count && parseInt(count) % 2 && count && parseInt(count)>1) {
  //     console.log("count is : " + count);
  //     console.log("show interstitial for count ");
  //     this.interstitial();
  //   }
  //   this.route.params.subscribe((params: any) => {
  //     this.level = params['level'];
  //   });
  //   this.puzzleImage = "assets/imgs/img/levels/" + this.level + "/main.jpg";
  // }

  // normalGame = async () => {
  //   var audio = new Audio('assets/imgs/img/btn.mp3');
  //   audio.play();
  //   await Haptics.impact({ style: ImpactStyle.Heavy });
  //   this.router.navigate(['tabs/tab3', {
  //     isTimeBased: false,
  //     puzzleItem: this.level
  //   }]);

  // }

  // back = async function () {
  //   var audio = new Audio('assets/imgs/img/btn.mp3');
  //   audio.play();
  //   await Haptics.impact({ style: ImpactStyle.Heavy });
  //   window.history.back();
  // }
  // timeGame = () => {
  //   var audio = new Audio('assets/imgs/img/btn.mp3');
  //   audio.play();
  //   this.router.navigate(['tabs/tab3', {
  //     isTimeBased: true,
  //     puzzleItem: this.level
  //   }]);
  // };

}
