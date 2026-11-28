import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { pesanError, pesanForm, POLA_ANGKA, wajibIsi } from '../helper';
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
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private produkService: Produk,
    private kamera: Kamera,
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
          this.form.setValue({
            nama: p.nama,
            kategori: p.kategori,
            harga_beli: String(p.harga_beli),
            harga_jual: String(p.harga_jual),
            stok: String(p.stok),
            url: p.foto,
          });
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

  ubah() {
    if (!this.dimuat) {
      alert('Data produk belum dimuat, tidak dapat disimpan.');
      return;
    }
    this.sudahCoba = true;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      alert('Periksa kembali isian yang ditandai merah.');
      return;
    }
    if (!navigator.onLine) {
      alert('Mengubah produk membutuhkan koneksi internet. Isian Anda tetap aman.');
      return;
    }

    this.menyimpan = true;
    if (this.base64 !== '') {

      const v = this.form.value;
      const namaFile = v.nama.trim().replace(/[^a-zA-Z0-9]+/g, '_') + '_' + Date.now();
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
      this.kirimUpdate((this.form.value.url || '').trim());
    }
  }

  kirimUpdate(foto: string) {
    const v = this.form.value;
    this.produkService
      .updateProduk(this.id, v.nama.trim(), v.kategori, Number(v.harga_beli), Number(v.harga_jual), Number(v.stok), foto)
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
