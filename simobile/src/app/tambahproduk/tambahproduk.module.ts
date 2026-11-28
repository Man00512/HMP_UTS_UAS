import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { TambahprodukPageRoutingModule } from './tambahproduk-routing.module';

import { TambahprodukPage } from './tambahproduk.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    TambahprodukPageRoutingModule
  ],
  declarations: [TambahprodukPage]
})
export class TambahprodukPageModule {}
