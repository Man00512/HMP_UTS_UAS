import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Animation } from '../animation';
import { Dexieservice } from '../dexieservice';
import { formatAngka, pesanError } from '../helper';
import { Keranjang } from '../keranjang';
import { GAMBAR_DEFAULT, ProdukModel } from '../models';
import { Produk } from '../produk';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit, OnDestroy {
  produk: ProdukModel[] = [];
  kategoriList: string[] = ['Semua'];
  keyword = '';
  kategoriDipilih = 'Semua';
  loading = false;
  offline = false;
  errorMsg = '';
  private saatOnline = () => this.muat();

  constructor(
    private produkService: Produk,
    private keranjang: Keranjang,
    private dex: Dexieservice,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private animasi: Animation
  ) {}

  ngOnInit() {

    window.addEventListener('online', this.saatOnline);
  }

  ngOnDestroy() {
    window.removeEventListener('online', this.saatOnline);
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
    this.produkService.produkList().subscribe({
      next: (data) => {
        this.produk = this.produkService.rapikanList(data);
        this.offline = false;
        this.dex.simpanProduk(this.produk).catch(() => {});
        this.siapkanKategori();
        this.loading = false;
        this.cdr.detectChanges();
        this.animasi.animateItemsIn('.item-muncul');
      },
      error: (e) => this.muatDariCache(pesanError(e)),
    });
  }

  muatDariCache(pesan: string) {
    this.dex.ambilProduk().then((data) => {
      this.produk = data;
      this.offline = true;
      this.errorMsg = pesan;
      this.loading = false;

      if (data.length === 0 && !navigator.onLine) {
        this.router.navigateByUrl('/offline');
        return;
      }
      this.siapkanKategori();
      this.cdr.detectChanges();
      this.animasi.animateItemsIn('.item-muncul');
    });
  }

  siapkanKategori() {
    const k: string[] = [];
    for (const p of this.produk) {
      if (k.indexOf(p.kategori) === -1) { k.push(p.kategori); }
    }
    this.kategoriList = ['Semua'].concat(k.sort());
    if (this.kategoriList.indexOf(this.kategoriDipilih) === -1) {
      this.kategoriDipilih = 'Semua';
    }
  }

  jumlahKeranjang(): number {
    return this.keranjang.jumlah();
  }

  get hasil(): ProdukModel[] {
    const kata = this.keyword.trim().toLowerCase();
    return this.produk.filter(
      (p) =>
        (this.kategoriDipilih === 'Semua' || p.kategori === this.kategoriDipilih) &&
        p.nama.toLowerCase().includes(kata)
    );
  }

  gambar(p: ProdukModel): string {
    return p.foto ? p.foto : GAMBAR_DEFAULT;
  }

  gagalGambar(event: any) {
    event.target.src = GAMBAR_DEFAULT;
  }

  tambahKeKeranjang(p: ProdukModel) {
    if (this.keranjang.tambah(p)) {

      this.animasi.animatePop(document.querySelector('#ikonKeranjang') as HTMLElement);
    } else {
      alert('Stok ' + p.nama + ' tidak mencukupi');
    }
  }

  hapus(p: ProdukModel) {
    if (!navigator.onLine) {
      alert('Hapus produk membutuhkan koneksi internet.');
      return;
    }
    if (!confirm('Hapus "' + p.nama + '"?')) { return; }

    this.loading = true;
    this.produkService.deleteProduk(p.id).subscribe({
      next: (response: any) => {
        if (response.result === 'success') {
          alert('Produk berhasil dihapus');
          this.muat();
        } else {
          this.loading = false;
          alert(response.message);
          this.cdr.detectChanges();
        }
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
