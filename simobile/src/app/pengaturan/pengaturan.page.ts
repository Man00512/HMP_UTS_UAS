import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Dexieservice } from '../dexieservice';
import { Keranjang } from '../keranjang';
import { Sinkron } from '../sinkron';
import { Theme } from '../theme';
import { formatTanggal } from '../helper';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false,
})
export class PengaturanPage implements OnInit {
  gelap = false;
  syncTerakhir = '';
  menyinkron = false;

  constructor(
    private theme: Theme,
    private dex: Dexieservice,
    private sinkron: Sinkron,
    private keranjang: Keranjang,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.gelap = this.theme.aktif();
  }

  ionViewWillEnter() {
    this.syncTerakhir = this.dex.syncTerakhir();
    this.cdr.detectChanges();
  }

  ubahTema() {
    this.theme.set(this.gelap);
  }

  sinkronSekarang() {
    if (!navigator.onLine) {
      alert('Tidak ada koneksi internet. Sinkronisasi dilakukan otomatis saat koneksi kembali.');
      return;
    }
    this.menyinkron = true;
    this.sinkron.jalankan((berhasil) => {
      this.menyinkron = false;
      this.syncTerakhir = this.dex.syncTerakhir();
      alert(berhasil ? 'Data berhasil disinkronkan' : 'Sinkronisasi gagal. Periksa koneksi lalu coba lagi.');
      this.cdr.detectChanges();
    });
  }

  kosongkanKeranjang() {
    if (confirm('Hapus semua isi keranjang yang belum di-checkout?')) {
      this.keranjang.kosongkan();
      alert('Keranjang dikosongkan');
    }
  }

  tanggal(nilai: string): string {
    return formatTanggal(nilai);
  }
}
