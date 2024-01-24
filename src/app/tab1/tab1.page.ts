import { Component } from '@angular/core';
import { AdMob, BannerAdOptions, BannerAdPosition, BannerAdSize } from '@capacitor-community/admob';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';
// import { PopoverComponent } from './popover.component';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {

  prods:any = [];
  enabledBonusLevel1 = false;
  enabledBonusLevel2 = false;
  constructor(private router: Router, public popoverController: PopoverController) { }

  levels: number[] = [1, 2, 4, 5,  8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 21, 23, 24, 25, 27, 28];
  // maps: string[] = ['Sweden', 'Africa', 'India', 'Spain', 'France', 'Japan', 'Thailand', 'Sri Lanka', 'United Kingdom', 'Canada', 'Singapore', 'Australia', 'USA', 'Spain'];

  lvl7_bonus =  () => {
    if (this.enabledBonusLevel1) {
      this.lvl7();
    } else {
      // this.admobFree.rewardVideo.isReady().then(()=>{
      //   this.admobFree.rewardVideo.show();
      //   this.enabledBonusLevel1 = true;
      // }).catch(e => console.log(e));
      // console.log(this.prods);
      // console.log(this.prods[0]);
      // if (this.prods && this.prods[0] && this.prods[0].productId) {
      //   this.iap.buy(this.prods[0].productId);
      // }

      this.enabledBonusLevel1 = true;
    }
  }

  lvl8_bonus =  () => {
    if (this.enabledBonusLevel2) {
      this.lvl8();
    } else {
      // code to enable reward video
      
      // this.admobFree.rewardVideo.isReady().then(() => {
      //   this.admobFree.rewardVideo.show();
      //   this.enabledBonusLevel2 = true;
      // }).catch(e => console.log(e));
    }
  }

  lvl7 =  () => {

    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.router.navigate(['tabs/tab2', { level: "lvl7" }]);
    // this.navCtrl.push(GameTypePage, {
    //   level: "lvl7"
    // })
  }

  lvl8 =  () => {

    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    this.router.navigate(['tabs/tab2', { level: "lvl8" }]);
    // this.navCtrl.push(GameTypePage, {
    //   level: "lvl8"
    // })
  }

  ngOnInit(): any {
    // this.admobFree.rewardVideo.config(rewardedVideoConfig);
    // this.admobFree.rewardVideo.prepare().then(() => {

    // }).catch(e => console.log(e));
    // if (gtag)
      // console.log(this.navParam.data.level);
      // gtag('event', 'screen_view', {
      //   'app_name': 'LamboGameMobile',
      //   'screen_name': 'Game Home Screen'
      // });
  }

  launchPlayScreen =  async (levelSelected: any) => {
    var audio = new Audio('assets/imgs/img/btn.mp3');
    audio.play();
    await Haptics.impact({ style: ImpactStyle.Heavy });
    this.showBanner();
    this.router.navigate(['tabs/tab2', { level: levelSelected }]);
  };

  // async presentPopover(ev: any) {
  //   const popover = await this.popoverController.create({
  //     component: PopoverComponent,
  //     event: ev,
  //     translucent: true,
  //     showBackdrop: true
  //   }, );
  //   return await popover.present();
  // }

  async showBanner() {
    const options: BannerAdOptions = {
      adId: 'ca-app-pub-7258311048762690/9088166588',
      adSize: BannerAdSize.BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: false
      // npa: true
    };

    await AdMob.showBanner(options);
  }

  async navDos() {
    this.router.navigate(['/dosndonts'])
    this.showBanner();
  }

  async navNews() {
    this.router.navigate(['/news'])
    this.showBanner();
  }

  async navMaps() {
    this.router.navigate(['/offlinemap'])
    this.showBanner();
  }
  async navBeaches() {
    this.router.navigate(['/beaches'])
    this.showBanner();
  }

  async navEmergency() {
    this.router.navigate(['/emergency'])
    this.showBanner();
  }

  async navimpapps() {
    this.router.navigate(['/importantapps'])
    this.showBanner();
  }

  async navaccomodation() {
    this.router.navigate(['/accomodation'])
    this.showBanner();
  }

  async navspecialneeds() {
    this.router.navigate(['/specialneeds'])
    this.showBanner();
  }
  async navFireworks() {
    this.router.navigate(['/fireworks'])
    this.showBanner();
  }
}
