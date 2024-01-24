import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AdMobFree, AdMobFreeRewardVideoConfig } from '@ionic-native/admob-free';
import { GameTypePage } from '../game-type/game-type';
import { CommonProvider } from '../../providers/common/common';

const rewardedVideoConfig: AdMobFreeRewardVideoConfig = {
  // add your config here
  // for the sake of this example we will just use the test config
  id:'ca-app-pub-7258311048762690/5471092065',//android
  // id:'ca-app-pub-7258311048762690/2583748853', //ios
  isTesting: false,
  autoShow: false
 };


@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {

  constructor(public navCtrl: NavController, private admobFree: AdMobFree) {


  }

  enabledBonusLevel1 = false;
  enabledBonusLevel2 = false;

  lvl7_bonus = function() {
    if(this.enabledBonusLevel1){
      this.lvl7();
    } else {
      this.admobFree.rewardVideo.isReady().then(()=>{
        this.admobFree.rewardVideo.show();
        this.enabledBonusLevel1 = true;
      }).catch(e => console.log(e));
    }
  }

  lvl8_bonus = function() {
    if(this.enabledBonusLevel2){
      this.lvl8();
    } else {
      this.admobFree.rewardVideo.isReady().then(()=>{
        this.admobFree.rewardVideo.show();
        this.enabledBonusLevel2 = true;
      }).catch(e => console.log(e));
    }
  }

  ngOnInit(): any{
    
    this.admobFree.rewardVideo.config(rewardedVideoConfig);
    this.admobFree.rewardVideo.prepare().then(()=>{
      
    }).catch(e => console.log(e));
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
