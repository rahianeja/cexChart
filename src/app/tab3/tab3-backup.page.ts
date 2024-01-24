import { Component } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import * as Const from '../../assets/constants';
import { AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
// import { CommonProvider } from '../../app/common';
import * as $ from "jquery";
// import { CommonProvider } from '../common';
const imgExtention = '.jpg';
@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  

  viewOrigStr = Const.VIEW_ORIGINAL;
  homeStr = Const.HOME;
  restartStr = Const.RESTART;
  globalAudio = new Audio();

  playAudio(audioPath: string) {
    if(!this.exited){
      this.globalAudio.src = audioPath;
      this.globalAudio.play();
    }
    
  }

  stopAudio() {
    this.globalAudio.pause();
    this.globalAudio.currentTime = 0;
  }

  swipe(event: any) {
    if (event.direction === 1) {
      console.log("ho gya, take break");
    }
  }

  constructor(public alertCtrl: AlertController, private route: ActivatedRoute) {

    // this.pageParams = this.navParam.data;
    this.images = [];

    var shuffleArray = function (array: any) {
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
        this.images.push({ id: i, src: "assets/imgs/img/levels/" + this.pageParams.puzzleItem + "/part_" + i + imgExtention });
      }
      this.images = shuffleArray(this.images);
      // For testing puzzle cracked scenario
      // var temp = this.images[2];
      // this.images[2] = this.images[3];
      // this.images[3] = temp;
    }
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
  shuffleTimeout: any;
  exited=false;

  ionViewDidEnter() {
    let attempts: any = localStorage.getItem(this.pageParams.puzzleItem+'-attempts')?localStorage.getItem(this.pageParams.puzzleItem+'-attempts'):0;
    attempts=parseInt(attempts);
    localStorage.setItem(this.pageParams.puzzleItem+'-attempts', attempts+1);
    // let _this = this;
    // $ionicTabsDelegate.showBar(false);
    this.shufflePuzzle();

    this.timer = "00:00";
    // this.isHidden = this.pageParams.isTimeBased == 'true';

    // $scope.$digest();

    setTimeout(function (_this: any) {
        $('div.topRow:first').addClass("leaveMarginTop")

         let display = document.querySelector('.timerStyle');
        startTimer(60*0, display, _this);
        _this.timer = "00:00";
      
    }, 300, this);

    const startTimer = (duration: any, display: any, _this: any) => {
      var timer: any = duration, minutes, seconds;
      _this.myInterval = setInterval( () => {
        timer+=1;
        minutes = Math.floor(timer / 60);
        seconds = Number(timer % 60);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

      
      }, 1000);
    }

//old runs times backwards 5 min to 0
    // const startTimer = (duration: any, display: any, _this: any) => {
    //   var timer: any = duration, minutes, seconds;
    //   _this.myInterval = setInterval( () => {
    //     minutes = Math.floor(timer / 60);
    //     seconds = Number(timer % 60);

    //     minutes = minutes < 10 ? "0" + minutes : minutes;
    //     seconds = seconds < 10 ? "0" + seconds : seconds;

    //     display.textContent = minutes + ":" + seconds;

    //     if (--timer < 0) {
    //       alert("Game over");
    //       timer = null;
    //       // _this.navCtrl.pop();
    //       window.history.back()
    //       clearInterval(_this.myInterval);

    //     }
    //   }, 1000);
    // }
  }

  ionViewWillLeave() {
    let _this = this;
    clearTimeout(this.myInterval);
    // if (_this.isOpenedOnce.openedOnce) {
      // Admob inter here
    // } else {
      // _this.isOpenedOnce.openedOnce = true;
      // alert('ad was not opened before');
    // }
  }

  shufflePuzzle() {
    let _ctx = this;
    // setTimeout(function () {
    //   _ctx.onDragDown(2);
    // }, 500);

    // setTimeout(function () {
    //   _ctx.onDragRight(1);
    // }, 1000);

    // setTimeout(function () {
    //   _ctx.onDragUp(10);
    // }, 1800);

    let downList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    let upList = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    let leftList = [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15];
    let rightList = [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14];
    let flag = true;

    for (let i = 0; i < 10; i++) {
      setTimeout(function () {
        switch (i) {
          case i % 2:
            !flag ?
              _ctx.onDragDown(downList[Math.floor((Math.random() * downList.length))]) :
              _ctx.onDragLeft(leftList[Math.floor((Math.random() * leftList.length))]);
            break;
          default:
            !flag ?
              _ctx.onDragUp(upList[Math.floor((Math.random() * upList.length))]) :
              _ctx.onDragRight(rightList[Math.floor((Math.random() * rightList.length))]);
            break;
        }
        flag = !flag;
      }, Math.floor(i * 300));
    }

  }


     ngOnDestroy(): void {
      this.exited = true;
    }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.pageParams = params;
      this.loadImages();
    });

 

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
    // this.alertCtrl.create
    var showAlert = async function (_this: any) {
      let bestscore: any = localStorage.getItem(_this.pageParams.puzzleItem+'-bestscore')?localStorage.getItem(_this.pageParams.puzzleItem+'-bestscore'):'--:--';
      let wonTime: any = document.querySelector('.timerStyle')?.textContent;
      if(bestscore ==='--:--'){
        localStorage.setItem(_this.pageParams.puzzleItem+'-bestscore', wonTime?wonTime:'--:--');
      } else {
        const result = getShorterTime(bestscore, wonTime);
        localStorage.setItem(_this.pageParams.puzzleItem+'-bestscore', result?result:'--:--');
      }

      const alert = await _this.alertCtrl.create({
        header: Const.AWESOME,
        subHeader: Const.CRACKED_PUZZLE_DESC + ' ' + wonTime.split(':')[0] + ' minuites & ' + wonTime.split(':')[1] + ' seconds!',
        buttons: [{
          text: Const.OK,
          handler: () => {
            window.history.back();
          }
        }]
      });
      clearTimeout(_this.myInterval);
      await alert.present();

    function getShorterTime(time1: string, time2: string): string {
  // Extract minutes and seconds from time strings
  const [min1, sec1] = time1.split(':').map(Number);
  const [min2, sec2] = time2.split(':').map(Number);

  // Calculate total seconds for each time
  const totalSeconds1 = min1 * 60 + sec1;
  const totalSeconds2 = min2 * 60 + sec2;

  // Return the shorter time
  return totalSeconds1 < totalSeconds2 ? time1 : time2;
}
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


    this.onDragLeft = function (index: any) {
      console.log("dragged Left" + index);
      // var flag: any;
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

      setTimeout(function (_this: any) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index - 1].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
        // if (gtag)
        //   gtag('event', 'Game Play', {
        //     'event_category': 'Puzzle Game Play',
        //     'event_label': 'cracked'
      }
      this.playAudio('assets/imgs/img/swipe.mp3');

      // }
      // flag += 1;

    }





    this.onDragRight = function (index: any) {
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
      setTimeout(function (_this: any) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index + 1].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      this.playAudio('assets/imgs/img/swipe.mp3');



      // }
      // flag += 1;

    }

    this.onDragUp = function (index: any) {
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
      setTimeout(function (_this: any) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index - 4].src + '"]').removeAttr('class');
      }, 600, this);


      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      this.playAudio('assets/imgs/img/swipe.mp3');

      // }
      // flag += 1;

    }

    this.onDragDown = function (index: any) {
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
      setTimeout(function (_this: any) {
        $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
        $('img[src$="' + _this.images[index + 4].src + '"]').removeAttr('class');
      }, 600, this);

      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
      this.playAudio('assets/imgs/img/swipe.mp3');

      // }
      // flag += 1;

    }



    this.reload = function () {
      clearInterval(this.myInterval);
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      // var puzzle =  this.pageParams.puzzleItem;
      // var isTimeBAsed =  this.pageParams.isTimeBased == 'true';
      // this.navCtrl.pop();
      //   this.router.navigate(['tabs/tab3',{puzzleItem: puzzle,
      //     isTimeBased: isTimeBAsed
      // }]);
      // this.navCtrl.push(Gameplay, {
      //   puzzleItem: puzzle,
      //   isTimeBased: isTimeBAsed
      // });
      window.location.reload();
    }
    this.goHome = function () {
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      // clearInterval(this.myInterval);
      // this.navCtrl.remove(2, 1);
      // this.navCtrl.pop();
      window.history.go(-2);
    }
    this.viewImage = function () {
      // clearInterval(this.myInterval);
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      // this.navCtrl.pop();
      window.history.back();
    }

    function handHandler(_this: any) {
      var handLeftPos = $("img[src$='assets/imgs/img/levels" + _this.puzzleItem + "/part_15.jpg']")?.offset()?.left;

      var handTopPos = $("img[src$='assets/imgs/img/levels" + _this.puzzleItem + "/part_15.jpg']")?.offset()?.top;

      var posFlag = "left";
      var startHandLeftPos = 0;
      if (handLeftPos && handLeftPos > 10) {
        startHandLeftPos = handLeftPos - 90;
      } else {
        posFlag = "right";
        startHandLeftPos = handLeftPos? handLeftPos + 90:0;
      }

      var startHandTopPos = handTopPos;
      // TODO
      // $(".handCls").css({ position: "absolute", left: startHandLeftPos, top: startHandTopPos, visibility: "unset" });

      // var elem = $(".handCls");

      function frame(method: any) {
        if (startHandLeftPos == handLeftPos) {
          setTimeout(function () {
            $(".handCls").css({ visibility: "hidden" });
          }, 800);
          clearInterval(id);
        } else {
          if (method) { startHandLeftPos-- }
          else { startHandLeftPos++ }
          // TODO
          // $(".handCls").css({ left: startHandLeftPos, top: startHandTopPos });
        }
      }
      var id: any;

      if (posFlag === "right") {
        id = setInterval(() => {
          frame(true)
        }, 4);
      } else {
        id = setInterval(() => {
          frame(false)
        }, 4);
      }
      // transform: translate3d(20px, 20px, 0px);
    }
    $(".handCls").css({ position: "absolute", left: 0, top: 0, visibility: "hidden" });


  }




}










// onDragLeft, onDragRight, onDragUp, onDragDown before chatgpt optimisations:
    // this.onDragDown = function (index: any) {
    //   var toSrc = this.images[index + 4].src;
    //   var toId = this.images[index + 4].id;
    //   this.images[index + 4].src = this.images[index].src;
    //   this.images[index + 4].id = this.images[index].id;
    //   this.images[index].src = toSrc;
    //   this.images[index].id = toId;
    //   $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInDown');
    //   $('img[src$="' + this.images[index + 4].src + '"]').addClass('animated slideInUp');
    //   setTimeout(function (_this: any) {
    //     $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
    //     $('img[src$="' + _this.images[index + 4].src + '"]').removeAttr('class');
    //   }, 600, this);

    //   if (this.checkPuzzleCracked()) {
    //     showAlert(this);
    //   }
    //   this.playAudio('assets/imgs/img/swipe.mp3');
    // }

        // this.onDragUp = function (index: any) {
    //   var toSrc = this.images[index - 4].src;
    //   var toId = this.images[index - 4].id;
    //   this.images[index - 4].src = this.images[index].src;
    //   this.images[index - 4].id = this.images[index].id;
    //   this.images[index].src = toSrc;
    //   this.images[index].id = toId;
    //   $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInUp');
    //   $('img[src$="' + this.images[index - 4].src + '"]').addClass('animated slideInDown');
    //   setTimeout(function (_this: any) {
    //     $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
    //     $('img[src$="' + _this.images[index - 4].src + '"]').removeAttr('class');
    //   }, 300, this);
    //   if (this.checkPuzzleCracked()) {
    //     showAlert(this);
    //   }
    //   this.playAudio('assets/imgs/img/swipe.mp3');
    // }

        // this.onDragRight = function (index: any) {
    //   var toSrc = this.images[index + 1].src;
    //   var toId = this.images[index + 1].id;
    //   this.images[index + 1].src = this.images[index].src;
    //   this.images[index + 1].id = this.images[index].id;
    //   this.images[index].src = toSrc;
    //   this.images[index].id = toId;
    //   $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInLeft');
    //   $('img[src$="' + this.images[index + 1].src + '"]').addClass('animated slideInRight');
    //   setTimeout(function (_this: any) {
    //     $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
    //     $('img[src$="' + _this.images[index + 1].src + '"]').removeAttr('class');
    //   }, 200, this);
    //   if (this.checkPuzzleCracked()) {
    //     showAlert(this);
    //   }
    //   this.playAudio('assets/imgs/img/swipe.mp3');
    // }

        // this.onDragLeft = function (index: any) {
    //   console.log("dragged Left" + index);
    //   var toSrc = this.images[index - 1].src;
    //   var toId = this.images[index - 1].id;
    //   this.images[index - 1].src = this.images[index].src;
    //   this.images[index - 1].id = this.images[index].id;
    //   this.images[index].src = toSrc;
    //   this.images[index].id = toId;
    //   $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInRight');
    //   $('img[src$="' + this.images[index - 1].src + '"]').addClass('animated slideInLeft');
    //   setTimeout(function (_this: any) {
    //     $('img[src$="' + _this.images[index].src + '"]').removeAttr('class');
    //     $('img[src$="' + _this.images[index - 1].src + '"]').removeAttr('class');
    //   }, 100, this);
    //   if (this.checkPuzzleCracked()) {
    //     showAlert(this);
    //   }
    //   this.playAudio('assets/imgs/img/swipe.mp3');
    // }    