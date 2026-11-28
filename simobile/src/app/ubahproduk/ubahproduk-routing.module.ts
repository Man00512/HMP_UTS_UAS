import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UbahprodukPage } from './ubahproduk.page';

const routes: Routes = [
  {
    path: '',
    component: UbahprodukPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UbahprodukPageRoutingModule {}
