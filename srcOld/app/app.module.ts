import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { MyApp } from './app.component';

import { HammerGestureConfig, HAMMER_GESTURE_CONFIG } from '@angular/platform-browser';
import * as Hammer from 'hammerjs';

import { IonicSwipeAllModule } from 'ionic-swipe-all';

import { Gameplay } from '../pages/gameplay/gameplay';
import { HomePage } from '../pages/home/home';
import { TabsPage } from '../pages/tabs/tabs';
import { GameTypePage } from '../pages/game-type/game-type'

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { AdMobFree } from '@ionic-native/admob-free';
import { CommonProvider } from '../providers/common/common';


// create a class that overrides hammer default config

export class MyHammerConfig extends HammerGestureConfig  {
  overrides = <any>{
    'swipe': { direction: Hammer.DIRECTION_ALL } // override default settings
  }
}

@NgModule({
  declarations: [
    MyApp,
    Gameplay,
    GameTypePage,
    HomePage,
    TabsPage
  ],
  imports: [
    BrowserModule,
    IonicSwipeAllModule,
    IonicModule.forRoot(MyApp, {swipeBackEnabled: false})
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    Gameplay,
    GameTypePage,
    HomePage,
    TabsPage
  ],
  providers: [
    StatusBar,
    AdMobFree,
    SplashScreen,
    CommonProvider,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    {provide: HAMMER_GESTURE_CONFIG, useClass: MyHammerConfig}
  ]
})
export class AppModule {}
