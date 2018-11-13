import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';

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
  
  // $scope.back = function () {
  //   var audio = new Audio('img/btn.mp3');
  //   audio.play();
  //   $state.go('tab.chats');
  // }
  // $scope.timeGame = function () {
  //   var audio = new Audio('img/btn.mp3');
  //   audio.play();
  //   $state.go('tab.chats', { isTimeBased: true });
  // }

}
