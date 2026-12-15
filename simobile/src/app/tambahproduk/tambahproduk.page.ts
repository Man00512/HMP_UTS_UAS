import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { cekAngka, cekTeks, pesanError } from '../helper';
import { Kamera } from '../kamera';
import { DAFTAR_KATEGORI } from '../models';
import { Produk } from '../produk';

@Component({
  selector: 'app-tambahproduk',
  templateUrl: './tambahproduk.page.html',
  styleUrls: ['./tambahproduk.page.scss'],
  standalone: false,
})
export class TambahprodukPage {
  kategoriList = DAFTAR_KATEGORI;
  imageType = 'URL';
  base64 = '';
  sudahCoba = false;
  menyimpan = false;

  new_nama = '';
  new_kategori = '';
  new_harga_beli = '';
  new_harga_jual = '';
  new_stok = '0';
  new_url = '';

  constructor(
    private produkService: Produk,
    private kamera: Kamera,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  pesan(field: string): string {
    if (!this.sudahCoba) { return ''; }
    if (field === 'nama') { return cekTeks(this.new_nama, 'Nama produk', 100); }
    if (field === 'kategori') { return this.new_kategori === '' ? 'Pilih kategori produk' : ''; }
    if (field === 'harga_beli') { return cekAngka(this.new_harga_beli, 'Harga beli', 1); }
    if (field === 'harga_jual') { return cekAngka(this.new_harga_jual, 'Harga jual', 1); }
    if (field === 'stok') { return cekAngka(this.new_stok, 'Stok', 0); }
    return '';
  }

  formValid(): boolean {
    return cekTeks(this.new_nama, 'Nama produk', 100) === '' &&
      this.new_kategori !== '' &&
      cekAngka(this.new_harga_beli, 'Harga beli', 1) === '' &&
      cekAngka(this.new_harga_jual, 'Harga jual', 1) === '' &&
      cekAngka(this.new_stok, 'Stok', 0) === '';
  }

  async ambilFoto(sumber: 'kamera' | 'galeri') {
    const hasil = await this.kamera.ambilFoto(sumber);
    if (hasil) { this.base64 = hasil; }
    this.cdr.detectChanges();
  }

  simpan() {
    this.sudahCoba = true;
    if (!this.formValid()) {
      alert('Periksa kembali isian yang ditandai merah.');
      return;
    }
    if (!navigator.onLine) {
      alert('Menyimpan produk membutuhkan koneksi internet. Isian Anda tetap aman.');
      return;
    }
    if (this.imageType === 'Camera' && this.base64 === '') {
      alert('Ambil foto terlebih dahulu, atau pilih opsi URL.');
      return;
    }

    this.menyimpan = true;

    if (this.imageType === 'Camera') {
      const namaFile = this.new_nama.trim().replace(/[^a-zA-Z0-9]+/g, '_') + '_' + Date.now();
      this.produkService.uploadImage(namaFile, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.kirimProduk(this.produkService.alamatFoto(namaFile));
          } else {
            this.menyimpan = false;
            alert('Upload foto gagal');
            this.cdr.detectChanges();
          }
        },
        error: (e) => {
          this.menyimpan = false;
          alert(pesanError(e));
          this.cdr.detectChanges();
        },
      });
    } else {
      this.kirimProduk(this.new_url.trim());
    }
  }

  kirimProduk(foto: string) {
    this.produkService
      .addProduk(this.new_nama.trim(), this.new_kategori, Number(this.new_harga_beli), Number(this.new_harga_jual), Number(this.new_stok), foto)
      .subscribe({
        next: (response: any) => {
          this.menyimpan = false;
          if (response.result === 'success') {
            alert('Produk berhasil disimpan');
            this.bersihkan();
            this.router.navigate(['/produk']);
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

  bersihkan() {
    this.new_nama = '';
    this.new_kategori = '';
    this.new_harga_beli = '';
    this.new_harga_jual = '';
    this.new_stok = '0';
    this.new_url = '';
    this.base64 = '';
    this.imageType = 'URL';
    this.sudahCoba = false;
  }
}
