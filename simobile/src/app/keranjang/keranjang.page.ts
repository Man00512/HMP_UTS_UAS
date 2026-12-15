import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { formatAngka, pesanError } from '../helper';
import { Animation } from '../animation';
import { Keranjang } from '../keranjang';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage {
  pelanggan_nama = '';
  pelanggan_telepon = '';
  menyimpan = false;

  constructor(
    public keranjang: Keranjang,
    private trxService: Transaksi,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private animasi: Animation
  ) {}

  ionViewWillEnter() {
    this.cdr.detectChanges();
  }

  ionViewDidEnter() {
    this.animasi.animateItemsIn('.item-muncul');
  }

  tambah(id: number) {
    if (!this.keranjang.tambahQty(id)) {
      alert('Jumlah melebihi stok yang tersedia');
    }
  }

  kurang(id: number) {
    this.keranjang.kurangQty(id);
  }

  hapus(id: number) {
    this.keranjang.hapus(id);
  }

  checkout() {
    if (this.keranjang.items.length === 0) {
      alert('Keranjang masih kosong');
      return;
    }
    if (!navigator.onLine) {
      alert('Konfirmasi transaksi membutuhkan koneksi internet. Isi keranjang Anda tetap tersimpan.');
      return;
    }
    if (!confirm('Simpan transaksi senilai Rp ' + this.keranjang.total().toLocaleString('id-ID') + '?')) {
      return;
    }

    const nama = this.pelanggan_nama.trim() === '' ? 'Pelanggan Umum' : this.pelanggan_nama.trim();
    this.menyimpan = true;
    this.trxService.simpanTransaksi(nama, this.pelanggan_telepon.trim(), this.keranjang.items).subscribe({
      next: (response: any) => {
        this.menyimpan = false;
        if (response.result === 'success') {
          this.keranjang.kosongkan();
          this.pelanggan_nama = '';
          this.pelanggan_telepon = '';
          alert('Transaksi berhasil disimpan');
          this.router.navigate(['/riwayat']);
        } else {
          alert(response.message);
        }
        this.cdr.detectChanges();
      },
      error: (e) => {
        this.menyimpan = false;
        alert(pesanError(e));
        this.cdr.detectChanges();
      },
    });
  }

  angka(nilai: number): string {
    return formatAngka(nilai);
  }
}
