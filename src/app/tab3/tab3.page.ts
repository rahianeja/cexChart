import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import * as Const from '../../assets/constants';
import { AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import * as $ from "jquery";
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import confetti from 'canvas-confetti';

const imgExtention = '.jpg';
@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  
  handTimeout: any;
  timer: any;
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
  shuffleTimeout: any;
  exited = false;
  viewOrigStr = Const.VIEW_ORIGINAL;
  homeStr = Const.HOME;
  restartStr = Const.RESTART;
  globalAudio = new Audio('assets/imgs/img/swipe.mp3');
  shuffleTimeouts: any[] = [];

  swipe(event: any) {
    if (event.direction === 1) {
      console.log("ho gya");
    }
  }

  showConfetti() {
    confetti({
      particleCount: 300,
      spread: 100,
      origin: { y: 0.6 }
    });
  }

  constructor(public alertCtrl: AlertController, private route: ActivatedRoute) {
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
    }
    console.log("what images contain:" + this.images);
    this.resetHandTimer();
  }


  ionViewDidEnter() {
    let attempts: any = localStorage.getItem(this.pageParams.puzzleItem + '-attempts') ? localStorage.getItem(this.pageParams.puzzleItem + '-attempts') : 0;
    attempts = parseInt(attempts);
    localStorage.setItem(this.pageParams.puzzleItem + '-attempts', attempts + 1);
    this.shufflePuzzle();
    this.timer = "00:00";

    setTimeout(function (_this: any) {
      $('div.topRow:first').addClass("leaveMarginTop")
      let display = document.querySelector('.timerStyle');
      startTimer(60 * 0, display, _this);
      _this.timer = "00:00";
    }, 300, this);

    const startTimer = (duration: any, display: any, _this: any) => {
      var timer: any = duration, minutes, seconds;
      _this.myInterval = setInterval(() => {
        timer += 1;
        minutes = Math.floor(timer / 60);
        seconds = Number(timer % 60);
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        display.textContent = minutes + ":" + seconds;
      }, 1000);
    }
    this.resetHandTimer();
  }

  resetHandTimer() {
    // Clear any existing timeout
    clearTimeout(this.handTimeout);

    // Set a new timeout to trigger the handHandler after 10 seconds of inactivity
    this.handTimeout = setTimeout(() => {
      this.handHandler(this); // Call your hand animation function
      this.resetHandTimer();
    }, 10000); // 10 seconds
  }

  addEventListenersForHandTimer() {
    document.addEventListener('click', this.resetHandTimer.bind(this));
    document.addEventListener('touchstart', this.resetHandTimer.bind(this));
    document.addEventListener('keydown', this.resetHandTimer.bind(this));
  }

  ionViewWillLeave() {
    let _this = this;
    clearTimeout(this.myInterval);
  }

  shufflePuzzle() {
    let _ctx = this;
    let downList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    let upList = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    let leftList = [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15];
    let rightList = [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14];
    let flag = true;
    for (let i = 0; i < 10; i++) {
      let timeoutId = setTimeout(function () {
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
      }, Math.floor(i * 200));
      this.shuffleTimeouts.push(timeoutId);
    }
  }

  ngOnDestroy(): void {
    this.exited = true;
    this.shuffleTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  }


  playSwipeSound() {
    if (!this.exited) {
      this.globalAudio.src = 'assets/imgs/img/swipe.mp3';
      this.globalAudio.play();
    }
  }

  ngOnInit() {
   
    this.route.params.subscribe(params => {
      this.pageParams = params;
      this.loadImages();
      this.globalAudio.load();
    });

    this.puzzleItem = this.pageParams.puzzleItem;
    this.checkPuzzleCracked = function () {
      for (var i = 0; i < this.images.length - 1; i++) {
        if (this.images[i].id >= this.images[i + 1].id) {
          return false;
        }
      }
      return true;
    }
    var showAlert = async (_this: any) => {
      this.showConfetti();
      this.showConfetti();
      await Haptics.impact({ style: ImpactStyle.Light });
      await Haptics.impact({ style: ImpactStyle.Heavy });
      await Haptics.impact({ style: ImpactStyle.Light });
      await Haptics.impact({ style: ImpactStyle.Heavy });
      await Haptics.impact({ style: ImpactStyle.Light });
      let bestscore: any = localStorage.getItem(_this.pageParams.puzzleItem + '-bestscore') ? localStorage.getItem(_this.pageParams.puzzleItem + '-bestscore') : '--:--';
      let wonTime: any = document.querySelector('.timerStyle')?.textContent;
      if (bestscore === '--:--') {
        localStorage.setItem(_this.pageParams.puzzleItem + '-bestscore', wonTime ? wonTime : '--:--');
      } else {
        const result = getShorterTime(bestscore, wonTime);
        localStorage.setItem(_this.pageParams.puzzleItem + '-bestscore', result ? result : '--:--');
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

    this.onDragLeft = async function (index: any) {
      document.querySelector('.puzzleTip')?.classList.remove('visible');
      console.log("dragged Left optimised vib" + index);
      // Avoid dragging if index is 0 or outside bounds
      if (index === 0 || index >= this.images.length) return;
      // Play the audio immediately on swipe
      //  this.playSwipeSound();
      await Haptics.impact({ style: ImpactStyle.Light });
      // Swap the image information.
      [this.images[index - 1], this.images[index]] = [this.images[index], this.images[index - 1]];
      // Using jQuery to apply the animation classes
      const currentImageElement = $(`img[src="${this.images[index].src}"]`);
      const leftImageElement = $(`img[src="${this.images[index - 1].src}"]`);
      // Apply the animation using CSS classes if elements are found
      if (currentImageElement.length && leftImageElement.length) {
        currentImageElement.addClass('slideInRight').on('animationend', function () {
          $(this).removeClass('slideInRight');
        });
        leftImageElement.addClass('slideInLeft').on('animationend', function () {
          $(this).removeClass('slideInLeft');
        });
      }
      // Check if the puzzle is solved
      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
    };


    this.onDragRight = async function (index: any) {
      document.querySelector('.puzzleTip')?.classList.remove('visible');
      // Check if there is an element to the right to swap with
      if (index >= this.images.length - 1) return;
      // Play the audio immediately on swipe
      // this.playSwipeSound();
      await Haptics.impact({ style: ImpactStyle.Light });
      console.log("dragged Right optimised" + index);
      // Swap the image information
      var toSrc = this.images[index + 1].src;
      var toId = this.images[index + 1].id;
      this.images[index + 1].src = this.images[index].src;
      this.images[index + 1].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;
      // Using jQuery to apply the animation classes
      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInLeft');
      $('img[src$="' + this.images[index + 1].src + '"]').addClass('animated slideInRight');
      // Use a shorter timeout or consider using the 'animationend' event
      setTimeout(() => {
        $('img[src$="' + this.images[index].src + '"]').removeClass('animated slideInLeft');
        $('img[src$="' + this.images[index + 1].src + '"]').removeClass('animated slideInRight');
      }, 200); // Should match your CSS animation duration
      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
    };

    this.onDragDown = async function (index: any) {
      document.querySelector('.puzzleTip')?.classList.remove('visible');
      // Check if there is an element below to swap with (assuming a 4x4 grid)
      if (index > this.images.length - 5) return; // Adjust as needed based on grid size
      // Play the audio immediately on swipe
      // this.playSwipeSound();
      await Haptics.impact({ style: ImpactStyle.Light });
      console.log("dragged Down optimised" + index);
      // Swap the image information
      var toSrc = this.images[index + 4].src; // Assuming a 4x4 grid
      var toId = this.images[index + 4].id;
      this.images[index + 4].src = this.images[index].src;
      this.images[index + 4].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;
      // Apply the animation using jQuery
      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInDown');
      $('img[src$="' + this.images[index + 4].src + '"]').addClass('animated slideInUp');
      // Use requestAnimationFrame to ensure class removal after animation completes
      requestAnimationFrame(() => {
        setTimeout(() => {
          $('img[src$="' + this.images[index].src + '"]').removeClass('animated slideInDown');
          $('img[src$="' + this.images[index + 4].src + '"]').removeClass('animated slideInUp');
        }, 600); // This duration should match the animation-duration of your CSS animation
      });
      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
    };

    this.onDragUp = async function (index: any) {
      document.querySelector('.puzzleTip')?.classList.remove('visible');
      // Check if there is an element above to swap with (assuming a 4x4 grid)
      if (index < 4) return; // Assuming the top row indices are 0, 1, 2, 3
      // Play the audio immediately on swipe
      // this.playSwipeSound();
      await Haptics.impact({ style: ImpactStyle.Light });
      console.log("dragged Up optimised" + index);
      // Swap the image information
      var toSrc = this.images[index - 4].src; // Assuming a 4x4 grid
      var toId = this.images[index - 4].id;
      this.images[index - 4].src = this.images[index].src;
      this.images[index - 4].id = this.images[index].id;
      this.images[index].src = toSrc;
      this.images[index].id = toId;
      // Apply the animation using jQuery
      $('img[src$="' + this.images[index].src + '"]').addClass('animated slideInUp');
      $('img[src$="' + this.images[index - 4].src + '"]').addClass('animated slideInDown');
      // Use requestAnimationFrame to ensure class removal after animation completes
      requestAnimationFrame(() => {
        setTimeout(() => {
          $('img[src$="' + this.images[index].src + '"]').removeClass('animated slideInUp');
          $('img[src$="' + this.images[index - 4].src + '"]').removeClass('animated slideInDown');
        }, 300); // This duration should match the animation-duration of your CSS animation
      });
      if (this.checkPuzzleCracked()) {
        showAlert(this);
      }
    };


    this.reload = async function () {
      clearInterval(this.myInterval);
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      await Haptics.impact({ style: ImpactStyle.Heavy });
      window.location.reload();
    }
    this.goHome = async function () {
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      await Haptics.impact({ style: ImpactStyle.Heavy });
      window.history.go(-2);
    }
    this.viewImage = async function () {
      var audio = new Audio('assets/imgs/img/btn.mp3');
      audio.play();
      await Haptics.impact({ style: ImpactStyle.Heavy });
      window.history.back();
    }

    const handElement = document.querySelector(".handCls") as HTMLElement;
    handElement.style.visibility = "hidden";
    // Start the hand animation after a delay
    setTimeout(() => {
      this.handHandler(this);
    }, 2200);
    this.addEventListenersForHandTimer(); 
  }


  handHandler(_this: any) {

    document.querySelector('.puzzleTip')?.classList.add('visible');

    const handElement = document.querySelector(".handCls") as HTMLElement;
    const puzzleArea = document.querySelector(".puzzleArea") as HTMLElement;
  
    if (!handElement || !puzzleArea) return;
  
    // Randomly choose the direction of movement
    const moveVertically = Math.random() < 0.5;
  
    // Define the fixed start and end positions
    const puzzleAreaRect = puzzleArea.getBoundingClientRect();
    let startPos: any, endPos: any;
  
    const startPercent = 1;
    const endPercent = 28.5;
  
    if (moveVertically) {
      // Top to bottom movement
      startPos = {
        left: puzzleAreaRect.left + (puzzleAreaRect.width * startPercent / 100),
        top: puzzleAreaRect.top + (puzzleAreaRect.height * startPercent / 100)
      };
      endPos = {
        left: startPos.left,
        top: puzzleAreaRect.top + (puzzleAreaRect.height * endPercent / 100)
      };
    } else {
      // Left to right movement
      startPos = {
        left: puzzleAreaRect.left + (puzzleAreaRect.width * startPercent / 100),
        top: puzzleAreaRect.top + (puzzleAreaRect.height * startPercent / 100)
      };
      endPos = {
        left: puzzleAreaRect.left + (puzzleAreaRect.width * endPercent / 100),
        top: startPos.top
      };
    }
  
    handElement.style.position = "absolute";
    handElement.style.left = `${startPos.left}px`;
    handElement.style.top = `${startPos.top}px`;
    handElement.style.visibility = "visible";
  
    const id = setInterval(frame, 6);
  
    function frame() {
      // Check if the end position is reached
      if ((moveVertically && startPos.top >= endPos.top) ||
          (!moveVertically && startPos.left >= endPos.left)) {
        clearInterval(id);
        handElement.style.visibility = "hidden";
        return;
      }
      
      // Move the hand accordingly
      if (moveVertically) {
        startPos.top++;
        handElement.style.top = `${startPos.top}px`;
      } else {
        startPos.left++;
        handElement.style.left = `${startPos.left}px`;
      }
    }
  }
  
  

}
