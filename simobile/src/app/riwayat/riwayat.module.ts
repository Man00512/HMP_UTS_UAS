import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';
import { SharedModule } from '../shared/shared.module';

import { RiwayatPageRoutingModule } from './riwayat-routing.module';

import { RiwayatPage } from './riwayat.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    RiwayatPageRoutingModule
  ],
  declarations: [RiwayatPage]
})
export class RiwayatPageModule {}
