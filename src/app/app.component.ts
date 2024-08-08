import { Component } from '@angular/core';
import { AdMob, AdMobInitializationOptions } from '@capacitor-community/admob';
import { TranslateService } from '@ngx-translate/core';
import {
  AppTrackingTransparency,
  // AppTrackingStatusResponse,
} from 'capacitor-plugin-app-tracking-transparency';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor( private translate: TranslateService ) {
    this.initialize();
  }

  async initialize() {
    const response = await AppTrackingTransparency.getStatus();
    const {status} = await AdMob.trackingAuthorizationStatus();

    const admobOptions: AdMobInitializationOptions = {
      testingDevices: [''],
      initializeForTesting: false, //isTesting
      // other properties if needed...
    };
    
    // Call the initialize method with the options
    AdMob.initialize(admobOptions);
    
    // Separately call the requestTrackingAuthorization method
    AdMob.requestTrackingAuthorization().then((status) => {
      // Handle the tracking authorization status
    });

    
    
    // AdMob.initialize({
    //   requestTrackingAuthorization: true,
    //   testingDevices: [''],
    //   initializeForTesting: false, //isTesting
    // });
    this.translate.setDefaultLang('en'); 
    this.translate.use('en');
  }

}
