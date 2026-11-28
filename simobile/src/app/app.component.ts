import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { Auth } from './auth';
import { Sinkron } from './sinkron';
import { Theme } from './theme';
import { pesanError } from './helper';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {

  username = '';
  password = '';
  fullname = '';
  pesanLogin = '';
  sedangLogin = false;

  constructor(
    private auth: Auth,
    private theme: Theme,
    private sinkron: Sinkron,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    defineCustomElements(window);

    this.theme.muat();

    this.username = this.auth.usernameTersimpan();
    this.fullname = this.auth.namaTersimpan();

    window.addEventListener('online', () => {
      this.sinkron.jalankan((berhasil) => {
        if (berhasil) {
          alert('Koneksi kembali. Data sudah disinkronkan dengan server.');
          if (this.router.url.startsWith('/offline')) {
            this.router.navigateByUrl('/produk', { replaceUrl: true });
          }
        }
      });
    });
  }

  ngOnInit() {

    setTimeout(() => {
      const splash = document.getElementById('splash');
      if (splash) {
        splash.classList.add('hilang');
        setTimeout(() => splash.remove(), 500);
      }
    }, 900);
  }

  login() {
    this.pesanLogin = '';
    if (this.username.trim() === '' || this.password === '') {
      this.pesanLogin = 'Username dan password wajib diisi';
      return;
    }
    if (!navigator.onLine) {
      this.pesanLogin = 'Login membutuhkan koneksi internet';
      return;
    }
    this.sedangLogin = true;
    this.auth.login(this.username.trim(), this.password).subscribe({
      next: (response: any) => {
        this.sedangLogin = false;
        if (response.result === 'success') {
          this.fullname = response.fullname;
          this.auth.simpanSesi(this.username.trim(), this.fullname);
          this.password = '';
          this.router.navigateByUrl('/dashboard', { replaceUrl: true });
        } else {
          this.pesanLogin = response.message;
        }
        this.cdr.markForCheck();
      },
      error: (e) => {
        this.sedangLogin = false;
        this.pesanLogin = pesanError(e);
        this.cdr.markForCheck();
      },
    });
  }

  logout() {
    this.auth.hapusSesi();
    this.username = '';
    this.password = '';
    this.fullname = '';
    this.pesanLogin = '';
    this.router.navigateByUrl('/dashboard', { replaceUrl: true });
  }
}
