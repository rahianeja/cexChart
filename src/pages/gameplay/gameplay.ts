import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import * as $ from "jquery";


@Component({
  selector: 'page-gameplay',
  templateUrl: 'gameplay.html'
})

export class Gameplay {

  swipe(event){
    if(event.direction === 1){
      console.log("ho gya, take break");
    }
    }

  constructor(public navCtrl: NavController, public navParam: NavParams, public alertCtrl: AlertController) {

    this.images = [];

    var shuffleArray = function(array) {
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
    }
    this.loadImages(); 
    console.log("what images contain:"+this.images);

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
  // swipe: any;


  ngOnInit() {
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

    this.puzzleItem = this.navParam.data.puzzleItem;
    // this.params.isTimeBased = this.navParam.data.isTimeBased
    // this.params.isTimeBased = false;
    var myInterval = null;
    // $ionicTabsDelegate.showBar(false);

    this.timer = "05:00";
    this.isHidden = this.navParam.data.isTimeBased;
    // $scope.$digest();
    setTimeout(function () {
      if (this.isHidden) {
        var fiveMinutes = 60 * 5,
          display = document.querySelector('.timerStyle');
        startTimer(fiveMinutes, display);
        this.timer = "05:00";
      }
    }, 300);



    function startTimer(duration, display) {
      var timer: any = duration, minutes, seconds;
      myInterval = setInterval(function () {
        minutes = timer / 60;
        seconds = timer % 60;

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
          alert("Game over");
          timer = null;
          this.navCtrl.pop();
          clearInterval(myInterval);

        }
      }, 1000);
    }

  
    this.checkPuzzleCracked = function () {
      for (var i = 0; i < this.images.length - 1; i++) {
        if (this.images[i].id >= this.images[i + 1].id) {
          return false;
        }
      }
      return true;
    }

    // An alert dialog
    var showAlert = function () {
      const alert = this.alertCtrl.create({
        title: 'Awesome !',
        subTitle: 'You cracked the puzzle, superb !',
        buttons: ['OK']
      });
      alert.present();

      this.navCtrl.pop();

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
      console.log("dragged Left"+index);
      var flag: any;
      // $('img[src$="' + this.images[index].src + '"]').on('touchend', function () {
      //   flag = 0;
      // })

      // if (flag == 0) {
        // if($scope.images[index-1].src == "img/"+puzzleFolder+"/text"+15+".png"){
        if (1) {

          var toSrc = this.images[index - 1].src;
          var toId = this.images[index - 1].id;
          this.images[index - 1].src = this.images[index].src;
          this.images[index - 1].id = this.images[index].id;
          this.images[index].src = toSrc;
          this.images[index].id = toId;

          $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInRight');
          $('img[src$="' + this.images[index - 1].src + '"]').addClass('animated slideInLeft');
          _this=this
          setTimeout(function (_this) {
            $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
            $('img[src$="' + _this.images[index - 1].src + '"]').removeAttr('class');
          }, 900, this);

          if (this.checkPuzzleCracked()) {
            showAlert();
          }
          var audio = new Audio('assets/imgs/img/swipe.mp3');
          audio.play();
        } else {
          $('img[src$="' + this.images[index - 1].src + '"]').addClass('animated tada');
          $('img[src$="' + this.images[index].src + '"]').addClass('animated tada');
          setTimeout(function () {
            $('img[src$="' + this.images[index - 1].src + '"]').removeClass('animated tada');
            $('img[src$="' + this.images[index].src + '"]').removeClass('animated tada');
          }, 3000);

          var audio = new Audio('assets/imgs/img/noswipe.mp3');
          audio.play();
        }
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
        if (1) {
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
          }, 900, this);

          if (this.checkPuzzleCracked()) {
            showAlert();
          }
          var audio = new Audio('assets/imgs/img/swipe.mp3');
          audio.play();
        } else {
          $('img[src$="' + this.images[index + 1].src + '"]').addClass('animated tada');
          $('img[src$="' + this.images[index].src + '"]').addClass('animated tada');
          setTimeout(function () {
            $('img[src$="' + this.images[index + 1].src + '"]').removeClass('animated tada');
            $('img[src$="' + this.images[index].src + '"]').removeClass('animated tada');
          }, 3000);
          var audio = new Audio('img/noswipe.mp3');
          audio.play();

        }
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
        if (1) {
          var toSrc = this.images[index - 4].src;
          var toId = this.images[index - 4].id;
          this.images[index - 4].src = this.images[index].src;
          this.images[index - 4].id = this.images[index].id;
          this.images[index].src = toSrc;
          this.images[index].id = toId;

          $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInUp');
          $('img[src$="' + this.images[index - 4].src + '"]').addClass('animated slideInDown');
          setTimeout(function () {
            $('img[src$="' + this.images[index].src + '"]').removeAttr('class');
            $('img[src$="' + this.images[index - 4].src + '"]').removeAttr('class');
          }, 900);


          if (this.checkPuzzleCracked()) {
            showAlert();
          }
          var audio = new Audio('assets/imgs/img/swipe.mp3');
          audio.play();
        } else {
          $('img[src$="' + this.images[index - 4].src + '"]').addClass('animated tada');
          $('img[src$="' + this.images[index].src + '"]').addClass('animated tada');
          setTimeout(function () {
            $('img[src$="' + this.images[index - 4].src + '"]').removeClass('animated tada');
            $('img[src$="' + this.images[index].src + '"]').removeClass('animated tada');
          }, 3000);

          var audio = new Audio('img/noswipe.mp3');
          audio.play();
        }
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
        if (1) {
          var toSrc = this.images[index + 4].src;
          var toId = this.images[index + 4].id;
          this.images[index + 4].src = this.images[index].src;
          this.images[index + 4].id = this.images[index].id;
          this.images[index].src = toSrc;
          this.images[index].id = toId;

          $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInDown');
          $('img[src$="' + this.images[index + 4].src + '"]').addClass('animated slideInUp');
          setTimeout(function () {
            $('img[src$="' + this.images[index].src + '"]').removeAttr('class');
            $('img[src$="' + this.images[index + 4].src + '"]').removeAttr('class');
          }, 3000);

          if (this.checkPuzzleCracked()) {
            showAlert();
          }
          var audio = new Audio('assets/imgs/img/swipe.mp3');
          audio.play();
        } else {
          $('img[src$="' + this.images[index + 4].src + '"]').addClass('animated tada');
          $('img[src$="' + this.images[index].src + '"]').addClass('animated tada');
          setTimeout(function () {
            $('img[src$="' + this.images[index + 4].src + '"]').removeClass('animated tada');
            $('img[src$="' + this.images[index].src + '"]').removeClass('animated tada');
          }, 3000);
          var audio = new Audio('img/noswipe.mp3');
          audio.play();

        }
      // }
      // flag += 1;

    }


    // $scope.onDragRight=function(index){
    //   if($scope.images[index+1].src == "img/"+puzzleFolder+"/text"+15+".png"){
    //     $scope.images[index+1].src = $scope.images[index].src;
    //     $scope.images[index+1].id = $scope.images[index].id;
    //     $scope.images[index].src = "img/"+puzzleFolder+"/text"+15+".png";
    //     $scope.images[index].id = 15;
    //     if(checkPuzzleCracked()){
    //         showAlert();
    //     }
    //   }
    // }
    // $scope.onDragUp=function(index){
    //   if($scope.images[index-4].src == "img/"+puzzleFolder+"/text"+15+".png"){
    //     $scope.images[index-4].src = $scope.images[index].src;
    //     $scope.images[index-4].id = $scope.images[index].id;
    //     $scope.images[index].src = "img/"+puzzleFolder+"/text"+15+".png";
    //     $scope.images[index].id = 15;
    //     if(checkPuzzleCracked()){
    //         showAlert();
    //     }
    //   }
    // }
    // $scope.onDragDown=function(index){
    //   if($scope.images[index+4].src == "img/"+puzzleFolder+"/text"+15+".png"){
    //     $scope.images[index+4].src = $scope.images[index].src;
    //     $scope.images[index+4].id = $scope.images[index].id;
    //     $scope.images[index].src = "img/"+puzzleFolder+"/text"+15+".png";
    //     $scope.images[index].id = 15;
    //     if(checkPuzzleCracked()){
    //         showAlert();
    //     }
    //   }
    // }



    this.reload = function () {
      clearInterval(myInterval);
      var audio = new Audio('img/btn.mp3');
      audio.play();
      this.go(this.current, {}, { reload: true });
    }
    this.goHome = function () {
      var audio = new Audio('img/btn.mp3');
      audio.play();
      clearInterval(myInterval);
      this.go('tab.dash');
    }
    this.viewImage = function () {
      clearInterval(myInterval);
      var audio = new Audio('img/btn.mp3');
      audio.play();
      this.go('tab.account');
    }

    function handHandler(_this) {
      var handLeftPos = $("img[ng-src$='assets/imgs/img/" + _this.puzzleItem + "/text15.png']").offset().left;

      var handTopPos = $("img[ng-src$='assets/imgs/img/" + _this.puzzleItem + "/text15.png']").offset().top;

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
        var id = setInterval(frame(true), 4);
      } else {
        var id = setInterval(frame(false), 4);
      }
      // transform: translate3d(20px, 20px, 0px);
    }
    $(".handCls").css({ position: "absolute", left: 0, top: 0, visibility: "hidden" });
    var _this=this;
    setTimeout(function () {

      // handHandler(_this)

    }, 800);
  }





}
