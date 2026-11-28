import { Component } from '@angular/core';

@Component({
  selector: 'app-tabbar',
  standalone: false,
  styles: [':host { display: block; }'],
  template: `
    <ion-tab-bar slot="bottom">
      <ion-tab-button routerLink="/dashboard" routerLinkActive="tab-selected">
        <ion-icon name="home"></ion-icon>
        <ion-label>Dashboard</ion-label>
      </ion-tab-button>
      <ion-tab-button routerLink="/produk" routerLinkActive="tab-selected">
        <ion-icon name="cube"></ion-icon>
        <ion-label>Produk</ion-label>
      </ion-tab-button>
      <ion-tab-button routerLink="/riwayat" routerLinkActive="tab-selected">
        <ion-icon name="receipt"></ion-icon>
        <ion-label>Transaksi</ion-label>
      </ion-tab-button>
      <ion-tab-button routerLink="/profil" routerLinkActive="tab-selected">
        <ion-icon name="person"></ion-icon>
        <ion-label>Profil</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  `,
})
export class TabbarComponent {}
