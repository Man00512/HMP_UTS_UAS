import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { cekAngka, cekTeks, pesanError } from '../helper';
import { Kamera } from '../kamera';
import { DAFTAR_KATEGORI } from '../models';
import { Produk } from '../produk';

@Component({
  selector: 'app-ubahproduk',
  templateUrl: './ubahproduk.page.html',
  styleUrls: ['./ubahproduk.page.scss'],
  standalone: false,
})
export class UbahprodukPage implements OnInit {
  kategoriList = DAFTAR_KATEGORI;
  id = 0;
  dimuat = false;
  loading = false;
  menyimpan = false;
  errorMsg = '';
  base64 = '';
  sudahCoba = false;

  e_nama = '';
  e_kategori = '';
  e_harga_beli = '';
  e_harga_jual = '';
  e_stok = '';
  e_url = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produkService: Produk,
    private kamera: Kamera,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.route.params.subscribe((params) => {
      this.id = +params['id'];
      this.muat();
    });
  }

  muat() {
    if (!navigator.onLine) {
      this.errorMsg = 'Mengubah produk membutuhkan koneksi internet.';
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.produkService.produkDetail(this.id).subscribe({
      next: (data) => {
        if (data && data.id) {
          const p = this.produkService.rapikan(data);
          this.e_nama = p.nama;
          this.e_kategori = p.kategori;
          this.e_harga_beli = String(p.harga_beli);
          this.e_harga_jual = String(p.harga_jual);
          this.e_stok = String(p.stok);
          this.e_url = p.foto;
          this.dimuat = true;
        } else {
          this.errorMsg = 'Produk tidak ditemukan di server.';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (e) => {
        this.loading = false;
        this.errorMsg = pesanError(e);
        this.cdr.detectChanges();
      },
    });
  }

  pesan(field: string): string {
    if (!this.sudahCoba) { return ''; }
    if (field === 'nama') { return cekTeks(this.e_nama, 'Nama produk', 100); }
    if (field === 'kategori') { return this.e_kategori === '' ? 'Pilih kategori produk' : ''; }
    if (field === 'harga_beli') { return cekAngka(this.e_harga_beli, 'Harga beli', 1); }
    if (field === 'harga_jual') { return cekAngka(this.e_harga_jual, 'Harga jual', 1); }
    if (field === 'stok') { return cekAngka(this.e_stok, 'Stok', 0); }
    return '';
  }

  formValid(): boolean {
    return cekTeks(this.e_nama, 'Nama produk', 100) === '' &&
      this.e_kategori !== '' &&
      cekAngka(this.e_harga_beli, 'Harga beli', 1) === '' &&
      cekAngka(this.e_harga_jual, 'Harga jual', 1) === '' &&
      cekAngka(this.e_stok, 'Stok', 0) === '';
  }

  async ambilFoto(sumber: 'kamera' | 'galeri') {
    const hasil = await this.kamera.ambilFoto(sumber);
    if (hasil) { this.base64 = hasil; }
    this.cdr.detectChanges();
  }

  ubah() {
    if (!this.dimuat) {
      alert('Data produk belum dimuat, tidak dapat disimpan.');
      return;
    }
    this.sudahCoba = true;
    if (!this.formValid()) {
      alert('Periksa kembali isian yang ditandai merah.');
      return;
    }
    if (!navigator.onLine) {
      alert('Mengubah produk membutuhkan koneksi internet. Isian Anda tetap aman.');
      return;
    }

    this.menyimpan = true;
    if (this.base64 !== '') {

      const namaFile = this.e_nama.trim().replace(/[^a-zA-Z0-9]+/g, '_') + '_' + Date.now();
      this.produkService.uploadImage(namaFile, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.kirimUpdate(this.produkService.alamatFoto(namaFile));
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
      this.kirimUpdate(this.e_url.trim());
    }
  }

  kirimUpdate(foto: string) {
    this.produkService
      .updateProduk(this.id, this.e_nama.trim(), this.e_kategori, Number(this.e_harga_beli), Number(this.e_harga_jual), Number(this.e_stok), foto)
      .subscribe({
        next: (response: any) => {
          this.menyimpan = false;
          if (response.result === 'success') {
            alert('Produk berhasil diubah');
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
}
