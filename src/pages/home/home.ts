import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AdMobFree, AdMobFreeBannerConfig } from '@ionic-native/admob-free';
import { GameTypePage } from '../game-type/game-type';

const bannerConfig: AdMobFreeBannerConfig = {
  // add your config here
  // for the sake of this example we will just use the test config
  isTesting: true,
  autoShow: true
 };


@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {

  constructor(public navCtrl: NavController, private admobFree: AdMobFree) {

  }

  ngOnInit(): any{
    
    this.admobFree.banner.config(bannerConfig);
    this.admobFree.banner.prepare()
    .then(() => {
      // banner Ad is ready
      // if we set autoShow to false, then we will need to call the show method here
    })
    .catch(e => console.log(e));

    // this.navCtrl.push(GameTypePage, {
    //   level: "1"
    // })
  }

  whtLambo = function () {
    console.log("clicked White lambo")
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "whtLambo"
    })
  }
  raceLambo = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "raceLambo"
    })
  }
  tronLambo = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "tronLambo"
    })
  }
  consoleLambo = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "consoleLambo"
    })
  }
  steerLambo = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "steerLambo"
    })
  }

  lvl6 = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "lvl6"
    })
  }

  lvl7 = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "lvl7"
    })
  }

  lvl8 = function () {
    
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(GameTypePage, {
      level: "lvl8"
    })
  }
}
