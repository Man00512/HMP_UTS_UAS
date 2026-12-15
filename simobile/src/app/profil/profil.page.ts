import { Component } from '@angular/core';
import { AnimationController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: false,
})
export class ProfilPage {
  namaToko = 'Toko Makmur Jaya';
  namaPemilik = 'Bu Marni';
  alamat = 'Jl. Raya Kalirungkut No. 12, Surabaya';
  telepon = '0812-3456-7890';
  fotoProfil = 'assets/avatar.svg';

  constructor(private animationCtrl: AnimationController) {}

  munculkanAvatar() {
    const avatarElement = document.querySelector('#bingkaiAvatar') as HTMLElement;
    if (!avatarElement) { return; }
    const animation = this.animationCtrl
      .create()
      .addElement(avatarElement)
      .duration(700)
      .easing('ease-out')
      .keyframes([
        { offset: 0, opacity: '0', transform: 'scale(0.6)' },
        { offset: 1, opacity: '1', transform: 'scale(1)' },
      ]);
    animation.play();
  }

  ionViewDidEnter() {
    this.munculkanAvatar();
  }
}
