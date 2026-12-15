import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Dexieservice } from '../dexieservice';
import { formatAngka, pesanError } from '../helper';
import { Keranjang } from '../keranjang';
import { GAMBAR_DEFAULT, ProdukModel } from '../models';
import { Produk } from '../produk';

@Component({
  selector: 'app-detailproduk',
  templateUrl: './detailproduk.page.html',
  styleUrls: ['./detailproduk.page.scss'],
  standalone: false,
})
export class DetailprodukPage implements OnInit {
  id = 0;
  p?: ProdukModel;
  loading = false;
  offline = false;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produkService: Produk,
    private keranjang: Keranjang,
    private dex: Dexieservice,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.route.params.subscribe((params) => {
      this.id = +params['id'];
    });
  }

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
    this.produkService.produkDetail(this.id).subscribe({
      next: (data) => {
        if (data && data.id) {
          this.p = this.produkService.rapikan(data);
          this.offline = false;
        } else {
          this.errorMsg = 'Produk tidak ditemukan di server.';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (e) => this.muatDariCache(pesanError(e)),
    });
  }

  muatDariCache(pesan: string) {
    this.dex.ambilProdukSatu(this.id).then((data) => {
      if (data) {
        this.p = data;
        this.offline = true;
        this.errorMsg = pesan;
      } else {
        this.errorMsg = pesan || 'Produk ini belum tersimpan di perangkat. Hubungkan ke internet terlebih dahulu.';
      }
      this.loading = false;
      this.cdr.detectChanges();
    });
  }

  gambar(): string {
    return this.p && this.p.foto ? this.p.foto : GAMBAR_DEFAULT;
  }

  gagalGambar(event: any) {
    event.target.src = GAMBAR_DEFAULT;
  }

  untung(): number {
    return this.p ? this.p.harga_jual - this.p.harga_beli : 0;
  }

  tambahKeKeranjang() {
    if (!this.p) { return; }
    if (this.keranjang.tambah(this.p)) {
      alert(this.p.nama + ' ditambahkan ke keranjang');
    } else {
      alert('Stok tidak mencukupi');
    }
  }

  hapus() {
    if (!this.p) { return; }
    if (!navigator.onLine) {
      alert('Hapus produk membutuhkan koneksi internet.');
      return;
    }
    if (!confirm('Hapus "' + this.p.nama + '"?')) { return; }

    this.loading = true;
    this.produkService.deleteProduk(this.p.id).subscribe({
      next: (response: any) => {
        this.loading = false;
        if (response.result === 'success') {
          alert('Produk berhasil dihapus');
          this.router.navigate(['/produk']);
        } else {
          alert(response.message);
        }
        this.cdr.detectChanges();
      },
      error: (e) => {
        this.loading = false;
        alert(pesanError(e));
        this.cdr.detectChanges();
      },
    });
  }

  angka(nilai: number): string {
    return formatAngka(nilai);
  }
}
