import { Injectable } from '@angular/core';

const KEY = 'app_tema';
const KELAS_GELAP = 'ion-palette-dark';

@Injectable({ providedIn: 'root' })
export class Theme {
  isDarkMode = false;

  muat() {
    this.terapkan(this.aktif());
  }

  aktif(): boolean {
    return localStorage.getItem(KEY) === 'dark';
  }

  set(gelap: boolean) {
    localStorage.setItem(KEY, gelap ? 'dark' : 'light');
    this.terapkan(gelap);
  }

  private terapkan(gelap: boolean) {
    this.isDarkMode = gelap;
    document.documentElement.classList.toggle(KELAS_GELAP, gelap);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { meta.setAttribute('content', gelap ? '#1b3a1d' : '#2e7d32'); }
  }
}
