import { ChangeDetectorRef, Component } from '@angular/core';
import { Animation } from '../animation';
import { Dexieservice } from '../dexieservice';
import { formatAngka, formatTanggal, pesanError } from '../helper';
import { TransaksiModel } from '../models';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-riwayat',
  templateUrl: './riwayat.page.html',
  styleUrls: ['./riwayat.page.scss'],
  standalone: false,
})
export class RiwayatPage {
  daftar: TransaksiModel[] = [];
  loading = false;
  offline = false;
  errorMsg = '';

  constructor(
    public trxService: Transaksi,
    private dex: Dexieservice,
    private cdr: ChangeDetectorRef,
    private animasi: Animation
  ) {}

  ionViewWillEnter() {
    this.muat();
  }

  muat() {
    this.loading = true;
    this.errorMsg = '';
    if (!navigator.onLine) {
      this.muatDariCache('');
      return;
    }
    this.trxService.transaksiList().subscribe({
      next: (data) => {
        this.daftar = this.trxService.rapikanList(data);
        this.offline = false;
        this.dex.simpanTransaksi(this.daftar).catch(() => {});
        this.loading = false;
        this.cdr.detectChanges();
        this.animasi.animateItemsIn('.item-muncul');
      },
      error: (e) => this.muatDariCache(pesanError(e)),
    });
  }

  muatDariCache(pesan: string) {
    this.dex.ambilTransaksi().then((data) => {
      this.daftar = data;
      this.offline = true;
      this.errorMsg = pesan;
      this.loading = false;
      this.cdr.detectChanges();
      this.animasi.animateItemsIn('.item-muncul');
    });
  }

  angka(nilai: number): string {
    return formatAngka(nilai);
  }

  tanggal(nilai: string): string {
    return formatTanggal(nilai);
  }
}
