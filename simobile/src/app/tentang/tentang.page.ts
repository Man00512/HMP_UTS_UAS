import { Component } from '@angular/core';
import { AnimationController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-tentang',
  templateUrl: './tentang.page.html',
  styleUrls: ['./tentang.page.scss'],
  standalone: false,
})
export class TentangPage {
  namaAplikasi = 'SIMOBILE';
  versiAplikasi = '2.0.0';
  logo = 'assets/icons/icon-192x192.png';

  constructor(private animationCtrl: AnimationController) {}

  putarLogo() {
    const elLogo = document.querySelector('#logoAplikasi') as HTMLElement;
    if (!elLogo) { return; }
    const animation = this.animationCtrl
      .create()
      .addElement(elLogo)
      .duration(800)
      .easing('ease-out')
      .keyframes([
        { offset: 0, opacity: '0', transform: 'rotate(-180deg) scale(0.5)' },
        { offset: 1, opacity: '1', transform: 'rotate(0deg) scale(1)' },
      ]);
    animation.play();
  }

  ionViewDidEnter() {
    this.putarLogo();
  }
}
