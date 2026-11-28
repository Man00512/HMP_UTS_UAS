import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-offline',
  templateUrl: './offline.page.html',
  styleUrls: ['./offline.page.scss'],
  standalone: false,
})
export class OfflinePage {
  pesan = '';

  constructor(private router: Router) {}

  cobaLagi() {
    if (navigator.onLine) {
      this.pesan = '';
      this.router.navigateByUrl('/produk', { replaceUrl: true });
    } else {
      this.pesan = 'Masih offline. Periksa koneksi internet Anda.';
    }
  }
}
