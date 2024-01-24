import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { GameTypePage } from './game-type';

@NgModule({
  declarations: [
    GameTypePage,
  ],
  imports: [
    IonicPageModule.forChild(GameTypePage),
  ],
})
export class GameTypePageModule {}
