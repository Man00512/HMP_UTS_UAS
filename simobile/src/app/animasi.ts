import { Injectable } from '@angular/core';
import { AnimationController } from '@ionic/angular/lazy';

@Injectable({ providedIn: 'root' })
export class Animasi {
  constructor(private animationCtrl: AnimationController) {}

  munculBertahap(selector: string) {
    const items = document.querySelectorAll(selector);
    const batas = Math.min(items.length, 12);
    for (let i = 0; i < batas; i++) {
      this.animationCtrl
        .create()
        .addElement(items[i])
        .duration(400)
        .delay(i * 50)
        .easing('ease-out')
        .fromTo('opacity', '0', '1')
        .fromTo('transform', 'translateY(16px)', 'translateY(0px)')
        .play();
    }
  }

  pop(el: Element | null) {
    if (!el) { return; }
    this.animationCtrl
      .create()
      .addElement(el)
      .duration(300)
      .keyframes([
        { offset: 0, transform: 'scale(1)' },
        { offset: 0.5, transform: 'scale(1.25)' },
        { offset: 1, transform: 'scale(1)' },
      ])
      .play();
  }

  masuk(selector: string, durasi = 600) {
    const el = document.querySelector(selector);
    if (!el) { return; }
    this.animationCtrl
      .create()
      .addElement(el)
      .duration(durasi)
      .easing('ease-out')
      .fromTo('opacity', '0', '1')
      .fromTo('transform', 'translateY(24px)', 'translateY(0px)')
      .play();
  }
}
