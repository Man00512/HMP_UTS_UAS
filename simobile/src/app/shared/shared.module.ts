import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { TabbarComponent } from './tabbar.component';

@NgModule({
  imports: [CommonModule, RouterModule, IonicModule],
  declarations: [TabbarComponent],
  exports: [TabbarComponent],
})
export class SharedModule {}
