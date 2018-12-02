import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import * as $ from "jquery";
import { AdMobFree, AdMobFreeBannerConfig, AdMobFreeInterstitialConfig } from '@ionic-native/admob-free';
import { CommonProvider } from '../../providers/common/common';

const bannerConfig: AdMobFreeBannerConfig = {
  // add your config here
  // for the sake of this example we will just use the test config
  id:'ca-app-pub-7258311048762690/9032962367', // android
  // id:'ca-app-pub-7258311048762690/9088166588', //ios
  isTesting: false,
  bannerAtTop: false,
  autoShow: true
 };

 const interConfig: AdMobFreeInterstitialConfig = {
  // add your config here
  // for the sake of this example we will just use the test config
  id:'ca-app-pub-7258311048762690/1509695563',//android
  // id:'ca-app-pub-7258311048762690/5972663057', //ios
  isTesting: false,
  autoShow: true
 };


@Component({
  selector: 'page-gameplay',
  templateUrl: 'gameplay.html'
})

export class Gameplay {

  swipe(event) {
    if (event.direction === 1) {
      console.log("ho gya, take break");
    }
  }

  constructor(public navCtrl: NavController, public navParam: NavParams, public isOpenedOnce: CommonProvider ,public alertCtrl: AlertController, private admobFree: AdMobFree) {

    this.pageParams = this.navParam.data;
    this.images = [];

    var shuffleArray = function (array) {
      var m = array.length, t, i;

      // While there remain elements to shuffle
      while (m) {
        // Pick a remaining element…
        i = Math.floor(Math.random() * m--);

        // And swap it with the current element.
        t = array[m];
        array[m] = array[i];
        array[i] = t;
      }

      return array;
    }


    this.loadImages = function () {
      for (var i = 0; i < 16; i++) {
        this.images.push({ id: i, src: "assets/imgs/img/" + this.navParam.data.puzzleItem + "/text" + i + ".png" });
      }
      this.images = shuffleArray(this.images);
      // For testing puzzle cracked scenario
      // var temp = this.images[2];
      // this.images[2] = this.images[3];
      // this.images[3] = temp;
    }
    this.loadImages();
    console.log("what images contain:" + this.images);

  }
  timer: any;
  isHidden: any;
  params = {};
  puzzleItem: any;
  images: any;
  loadImages: any;
  checkPuzzleCracked: any;
  reload: any;
  goHome: any;
  viewImage: any;
  current: any;
  onDragLeft: any;
  onDragRight: any;
  onDragUp: any;
  onDragDown: any;
  pageParams: any;
  myInterval: any;
  // swipe: any;

  ionViewDidLoad() {
    // $ionicTabsDelegate.showBar(false);

    this.timer = "05:00";
    this.isHidden = this.pageParams.isTimeBased;
    // $scope.$digest();
    setTimeout(function (_this) {
      if (_this.isHidden) {
        $('div.topRow:first').addClass("leaveMarginTop")
        var fiveMinutes = 60 * 5,
          display = document.querySelector('.timerStyle');
        startTimer(fiveMinutes, display, _this);
        _this.timer = "05:00";
      }
    }, 300, this);



    function startTimer(duration, display, _this) {
      var timer: any = duration, minutes, seconds;
      _this.myInterval = setInterval(function () {
        minutes = Math.floor(timer / 60);
        seconds = Number(timer % 60);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
          alert("Game over");
          timer = null;
          _this.navCtrl.pop();
          clearInterval(_this.myInterval);

        }
      }, 1000);
    }
  }

  ionViewWillLeave() {

    let _this=this;
    this.admobFree.interstitial.config(interConfig);
    this.admobFree.interstitial.prepare()
    .then(() => {

      // currently provider not working
      if(_this.isOpenedOnce.openedOnce) { _this.admobFree.interstitial.show();}
      else { _this.isOpenedOnce.openedOnce = true; }
      // Not showing on 1st load.

      //  Ad is ready
      // if we set autoShow to false, then we will need to call the show method here
    })
    .catch(e => console.log(e));

  }

  ngOnInit() {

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


    // if(Chats.adReady){
    //   if(window.AdMob) AdMob.showInterstitial();
    // }

    // if ($rootScope.isInterShownOnce) { // To avoid interstitial on 1st load.
    //   if ($rootScope.isInterstitialAvailable) {
    //     admob.showInterstitialAd();
    //   }
    // } else {
    //   $rootScope.isInterShownOnce = true;
    // }




    //   var myVar = setInterval(myTimer, 2000);
    //
    //   function myTimer() {
    //
    // if(window.AdMob) AdMob.showInterstitial();
    //
    //   //if(window.AdMob) AdMob.prepareInterstitial( {adId:admobid.interstitial, autoShow:false} );
    //
    //
    //   }

    this.puzzleItem = this.pageParams.puzzleItem;
    // this.params.isTimeBased = this.navParam.data.isTimeBased
    // this.params.isTimeBased = false;

    this.checkPuzzleCracked = function () {
      for (var i = 0; i < this.images.length - 1; i++) {
        if (this.images[i].id >= this.images[i + 1].id) {
          return false;
        }
      }
      return true;
    }

    // An alert dialog
    var showAlert = function (_this) {
      const alert = _this.alertCtrl.create({
        title: 'Awesome !',
        subTitle: 'You cracked the puzzle, superb !',
        buttons: ['OK']
      });
      alert.present();

      _this.navCtrl.pop();

    };

    // $scope.onDragLeft=function(index){
    //   if($scope.images[index-1].src == "img/"+puzzleFolder+"/text"+15+".png"){
    //     $scope.images[index-1].src = $scope.images[index].src;
    //     $scope.images[index-1].id = $scope.images[index].id;
    //     $scope.images[index].src = "img/"+puzzleFolder+"/text"+15+".png";
    //     $scope.images[index].id = 15;
    //     if(checkPuzzleCracked()){
    //       showAlert();
    //     }
    //   }
    // }


    this.onDragLeft = function (index) {
      console.log("dragged Left" + index);
      var flag: any;
      // $('img[src$="' + this.images[index].src + '"]').on('touchend', function () {
      //   flag = 0;
      // })

      // if (flag == 0) {
      // if($scope.images[index-1].src == "img/"+puzzleFolder+"/text"+15+".png"){


      var toSrc = this.images[index - 1].src;
      var toId = this.images[index - 1].id;
      this.images[index - 1].src = this.images[index].src;
      this.images[index - 1].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;

      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInRight');
      $('img[src$="' + this.images[index - 1].src + '"]').addClass('animated slideInLeft');

      setTimeout(function (_this) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index - 1].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      var audio = new Audio('assets/imgs/img/swipe.mp3');
      audio.play();

      // }
      // flag += 1;

    }





    this.onDragRight = function (index) {
      // var flag: any;
      // $('img[src$="' + this.images[index].src + '"]').on('touchend', function () {
      //   flag = 0;
      // })

      // if (flag == 0) {
      // if($scope.images[index+1].src == "img/"+puzzleFolder+"/text"+15+".png"){

      var toSrc = this.images[index + 1].src;
      var toId = this.images[index + 1].id;
      this.images[index + 1].src = this.images[index].src;
      this.images[index + 1].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;

      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInLeft');
      $('img[src$="' + this.images[index + 1].src + '"]').addClass('animated slideInRight');
      setTimeout(function (_this) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index + 1].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      var audio = new Audio('assets/imgs/img/swipe.mp3');
      audio.play();



      // }
      // flag += 1;

    }

    this.onDragUp = function (index) {
      // var flag: any;
      // $('img[src$="' + this.images[index].src + '"]').on('touchend', function () {
      //   flag = 0;
      // })

      // if (flag == 0) {
      // if(this.images[index-4].src == "img/"+puzzleFolder+"/text"+15+".png"){

      var toSrc = this.images[index - 4].src;
      var toId = this.images[index - 4].id;
      this.images[index - 4].src = this.images[index].src;
      this.images[index - 4].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;

      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInUp');
      $('img[src$="' + this.images[index - 4].src + '"]').addClass('animated slideInDown');
      setTimeout(function (_this) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index - 4].src + '"]').removeAttr('class');
      }, 600, this);


      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      var audio = new Audio('assets/imgs/img/swipe.mp3');
      audio.play();

      // }
      // flag += 1;

    }

    this.onDragDown = function (index) {
      // var flag: any;
      // $('img[src$="' + this.images[index].src + '"]').on('touchend', function () {
      //   flag = 0;
      // })

      // if (flag == 0) {
      // if(this.images[index+4].src == "img/"+puzzleFolder+"/text"+15+".png"){

      var toSrc = this.images[index + 4].src;
      var toId = this.images[index + 4].id;
      this.images[index + 4].src = this.images[index].src;
      this.images[index + 4].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;

      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInDown');
      $('img[src$="' + this.images[index + 4].src + '"]').addClass('animated slideInUp');
      setTimeout(function (_this) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index + 4].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      var audio = new Audio('assets/imgs/img/swipe.mp3');
      audio.play();

      // }
      // flag += 1;

    }



    this.reload = function () {
      clearInterval(this.myInterval);
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      var puzzle = this.navParam.data.puzzleItem;
      var isTimeBAsed = this.navParam.data.isTimeBased;
      this.navCtrl.pop();
      this.navCtrl.push(Gameplay, {
        puzzleItem: puzzle,
        isTimeBased: isTimeBAsed
      });
    }
    this.goHome = function () {
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      clearInterval(this.myInterval);
      this.navCtrl.remove(2, 1);
      this.navCtrl.pop();
    }
    this.viewImage = function () {
      clearInterval(this.myInterval);
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      this.navCtrl.pop();
    }

    function handHandler(_this) {
      var handLeftPos = $("img[src$='assets/imgs/img/" + _this.puzzleItem + "/text15.png']").offset().left;

      var handTopPos = $("img[src$='assets/imgs/img/" + _this.puzzleItem + "/text15.png']").offset().top;

      var posFlag = "left";

      if (handLeftPos > 10) {
        var startHandLeftPos = handLeftPos - 90;
      } else {
        posFlag = "right";
        var startHandLeftPos = handLeftPos + 90;
      }

      var startHandTopPos = handTopPos;
      $(".handCls").css({ position: "absolute", left: startHandLeftPos, top: startHandTopPos, visibility: "unset" });

      var elem = $(".handCls");

      function frame(method) {
        if (startHandLeftPos == handLeftPos) {
          setTimeout(function () {
            $(".handCls").css({ visibility: "hidden" });
          }, 800);
          clearInterval(id);
        } else {
          if (method) { startHandLeftPos-- }
          else { startHandLeftPos++ }
          $(".handCls").css({ left: startHandLeftPos, top: startHandTopPos });
        }
      }

      if (posFlag === "right") {
        var id = setInterval(() => {
          frame(true)
        }, 4);
      } else {
        var id = setInterval(() => {
          frame(false)
        }, 4);
      }
      // transform: translate3d(20px, 20px, 0px);
    }
    $(".handCls").css({ position: "absolute", left: 0, top: 0, visibility: "hidden" });

    setTimeout(function (_this) {

      handHandler(_this)

    }, 800, this);
  }





}
