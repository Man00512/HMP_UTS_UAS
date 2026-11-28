import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { pesanError, pesanForm, POLA_ANGKA, wajibIsi } from '../helper';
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
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private produkService: Produk,
    private kamera: Kamera,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    this.form = this.fb.group({
      nama: ['', [wajibIsi, Validators.maxLength(100)]],
      kategori: ['', [Validators.required]],
      harga_beli: ['', [wajibIsi, Validators.pattern(POLA_ANGKA), Validators.min(1)]],
      harga_jual: ['', [wajibIsi, Validators.pattern(POLA_ANGKA), Validators.min(1)]],
      stok: ['0', [wajibIsi, Validators.pattern(POLA_ANGKA), Validators.min(0)]],
      url: [''],
    });
  }

  pesan(field: string, label: string): string {
    const c = this.form.controls[field];
    if (!(c.touched || this.sudahCoba)) { return ''; }
    if (field === 'kategori' && c.errors) { return 'Pilih kategori produk'; }
    return pesanForm(c, label);
  }

  async ambilFoto(sumber: 'kamera' | 'galeri') {
    const hasil = await this.kamera.ambilFoto(sumber);
    if (hasil) { this.base64 = hasil; }
    this.cdr.detectChanges();
  }

  simpan() {
    this.sudahCoba = true;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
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

    const v = this.form.value;
    this.menyimpan = true;

    if (this.imageType === 'Camera') {

      const namaFile = v.nama.trim().replace(/[^a-zA-Z0-9]+/g, '_') + '_' + Date.now();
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
      this.kirimProduk((v.url || '').trim());
    }
  }

  kirimProduk(foto: string) {
    const v = this.form.value;
    this.produkService
      .addProduk(v.nama.trim(), v.kategori, Number(v.harga_beli), Number(v.harga_jual), Number(v.stok), foto)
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
    this.form.reset({ nama: '', kategori: '', harga_beli: '', harga_jual: '', stok: '0', url: '' });
    this.base64 = '';
    this.imageType = 'URL';
    this.sudahCoba = false;
  }
}
