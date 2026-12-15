import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular/lazy';
import { Dexieservice } from '../dexieservice';
import { formatAngka, pesanError } from '../helper';
import { Keranjang } from '../keranjang';
import { Produk } from '../produk';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit, OnDestroy {

  jumlahProduk = 0;
  stokHabis = 0;
  totalTransaksi = 0;
  totalPenjualan = 0;
  terlaris = '-';
  terlarisQty = 0;

  loading = false;
  offline = false;
  errorMsg = '';
  private saatOnline = () => this.muat();

  constructor(
    private produkService: Produk,
    private trxService: Transaksi,
    private keranjang: Keranjang,
    private dex: Dexieservice,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private animationCtrl: AnimationController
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

  ionViewDidEnter() {
    this.munculkanRingkasan();
  }

  munculkanRingkasan() {
    const elemen = document.querySelector('#ringkasan') as HTMLElement;
    if (!elemen) { return; }
    const animation = this.animationCtrl
      .create()
      .addElement(elemen)
      .duration(600)
      .easing('ease-out')
      .keyframes([
        { offset: 0, opacity: '0', transform: 'translateY(30px)' },
        { offset: 1, opacity: '1', transform: 'translateY(0px)' },
      ]);
    animation.play();
  }

  muat() {
    this.loading = true;
    this.errorMsg = '';
    this.offline = false;
    this.muatProduk();
  }

  muatProduk() {
    if (!navigator.onLine) {
      this.produkDariCache('');
      return;
    }
    this.produkService.produkList().subscribe({
      next: (data) => {
        const list = this.produkService.rapikanList(data);
        this.dex.simpanProduk(list).catch(() => {});
        this.isiProduk(list);
        this.muatTransaksi();
      },
      error: (e) => this.produkDariCache(pesanError(e)),
    });
  }

  produkDariCache(pesan: string) {
    this.dex.ambilProduk().then((list) => {
      this.offline = true;
      this.errorMsg = pesan;
      this.isiProduk(list);
      this.muatTransaksi();
    });
  }

  isiProduk(list: any[]) {
    this.jumlahProduk = list.length;
    this.stokHabis = this.produkService.hitungStokHabis(list);
  }

  muatTransaksi() {
    if (!navigator.onLine) {
      this.transaksiDariCache('');
      return;
    }
    this.trxService.transaksiList().subscribe({
      next: (data) => {
        const list = this.trxService.rapikanList(data);
        this.dex.simpanTransaksi(list).catch(() => {});
        this.isiTransaksi(list);
      },
      error: (e) => this.transaksiDariCache(pesanError(e)),
    });
  }

  transaksiDariCache(pesan: string) {
    this.dex.ambilTransaksi().then((list) => {
      this.offline = true;
      if (pesan) { this.errorMsg = pesan; }
      this.isiTransaksi(list);
    });
  }

  isiTransaksi(list: any[]) {
    const r = this.trxService.ringkasanHariIni(list);
    this.totalTransaksi = r.jumlah;
    this.totalPenjualan = r.total;
    this.terlaris = r.terlaris;
    this.terlarisQty = r.qtyTerlaris;
    this.loading = false;
    this.cdr.detectChanges();
  }

  jumlahKeranjang(): number {
    return this.keranjang.jumlah();
  }

  bukaKeranjang() {
    this.router.navigate(['/keranjang']);
  }

  angka(nilai: number): string {
    return formatAngka(nilai);
  }
}
