import { Injectable } from '@angular/core';
import { Dexieservice } from './dexieservice';
import { Produk } from './produk';
import { Transaksi } from './transaksi';

@Injectable({ providedIn: 'root' })
export class Sinkron {
  constructor(private produkService: Produk, private trxService: Transaksi, private dex: Dexieservice) {}

  jalankan(selesai: (berhasil: boolean) => void) {
    this.produkService.produkList().subscribe({
      next: (dataProduk) => {
        this.dex.simpanProduk(this.produkService.rapikanList(dataProduk)).catch(() => {});
        this.trxService.transaksiList().subscribe({
          next: (dataTrx) => {
            this.dex.simpanTransaksi(this.trxService.rapikanList(dataTrx)).catch(() => {});
            selesai(true);
          },
          error: () => selesai(false),
        });
      },
      error: () => selesai(false),
    });
  }
}
