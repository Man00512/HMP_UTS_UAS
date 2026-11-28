import { Component } from '@angular/core';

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
}
