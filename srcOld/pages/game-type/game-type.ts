import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Gameplay } from '../gameplay/gameplay';

/**
 * Generated class for the GameTypePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

// @IonicPage()
@Component({
  selector: 'page-game-type',
  templateUrl: 'game-type.html',
})
export class GameTypePage {

  puzzleImage = "";

  constructor(public navCtrl: NavController, public navParam: NavParams, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad GameTypePage');
    console.log(this.navParam.data.level);
    
  }

  ngOnInit() {
    this.puzzleImage = "assets/imgs/img/" + this.navParam.data.level + "/main.png";
  }
  
  normalGame = function () {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(Gameplay, {
      isTimeBased: false,
      puzzleItem: this.navParam.data.level
    })
  }

  back = function () {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.pop();
  }
  timeGame = function () {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.navCtrl.push(Gameplay, {
      isTimeBased: true,
      puzzleItem: this.navParam.data.level
    })
  }

}
