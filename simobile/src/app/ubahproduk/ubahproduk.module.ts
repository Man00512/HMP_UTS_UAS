import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { UbahprodukPageRoutingModule } from './ubahproduk-routing.module';

import { UbahprodukPage } from './ubahproduk.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UbahprodukPageRoutingModule
  ],
  declarations: [UbahprodukPage]
})
export class UbahprodukPageModule {}
