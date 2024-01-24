
import { Injectable } from '@angular/core';

/*
  Generated class for the CommonProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
@Injectable()
export class CommonProvider {

  constructor() {
    console.log('Hello CommonProvider Provider');
  }

  public openedOnce = false;
  public audio: any;

}
