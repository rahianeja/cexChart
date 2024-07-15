import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as Const from '../../assets/constants';
import { AdMob, AdOptions, AdLoadInfo, InterstitialAdPluginEvents } from '@capacitor-community/admob';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {

  puzzleImage = "";
  normalGameStr = Const.NORMAL_GAME;
  timeChStr = Const.TIME_CHALLENGE;
  mainMenuStr = Const.MAIN_MENU;
  level = '';
  bestScore:any;
  attempts:any;
  bgApp ='assets/imgs/img/bgApp1.gif';
  constructor(private router: Router, private route: ActivatedRoute) {
    // this.interstitial();
    // this.bestScore = this.yourService.getBestScoreForLevel(level);
    // this.bestScore = '--:--';
    // this.attempts = 0;
  }

  ionViewDidEnter() {
    this.bgApp = 'assets/imgs/img/bgApp' + (Math.floor(Math.random() * 5) + 1).toString() + '.gif'
    // event not getting called for some reason - old comment, TBC
    // this.bestScore = localStorage.getItem(this.level+'-bestscore')?localStorage.getItem(this.level+'-bestscore'):'--:--';
    // this.attempts = localStorage.getItem(this.level+'-attempts')?localStorage.getItem(this.level+'-attempts'):0;
    this.bestScore = localStorage.getItem(this.level+'-bestscore')?localStorage.getItem(this.level+'-bestscore'):'--:--';
    this.attempts = localStorage.getItem(this.level+'-attempts')?localStorage.getItem(this.level+'-attempts'):0;
  }
  ionViewWillLeave() {
  }

  async interstitial(): Promise<void> {
    AdMob.addListener(InterstitialAdPluginEvents.Loaded, (info: AdLoadInfo) => {
      // Subscribe prepared interstitial
    });
  
    const options: AdOptions = {
      adId: 'ca-app-pub-7258311048762690/3827506866', // IOS interstitial supercar game
      isTesting: false
      // npa: true
    };
    await AdMob.prepareInterstitial(options);
    await AdMob.showInterstitial();
  }


  async ngOnInit() {
    let count = localStorage.getItem('opencount');
    if (count)
      localStorage.setItem('opencount', `${parseInt(count) + 1}`);
    else {
      count = '1';
      localStorage.setItem('opencount', '1');
    }
    if (count && parseInt(count) % 2 && count && parseInt(count)>1) {
      console.log("count is : " + count);
      console.log("show interstitial for count ");
      this.interstitial();
    }
    this.route.params.subscribe((params: any) => {
      this.level = params['level'];
    });
    this.puzzleImage = "assets/imgs/img/levels/" + this.level + "/main.jpg";
  }

  normalGame = async () => {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    await Haptics.impact({ style: ImpactStyle.Heavy });
    this.router.navigate(['tabs/tab3', {
      isTimeBased: false,
      puzzleItem: this.level
    }]);

  }

  back = async function () {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    await Haptics.impact({ style: ImpactStyle.Heavy });
    window.history.back();
  }
  timeGame = () => {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.router.navigate(['tabs/tab3', {
      isTimeBased: true,
      puzzleItem: this.level
    }]);
  };

}
