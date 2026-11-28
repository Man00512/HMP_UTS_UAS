import { Injectable } from '@angular/core';
import Dexie from 'dexie';
import { ProdukModel, TransaksiModel } from './models';

@Injectable({ providedIn: 'root' })
export class Dexieservice extends Dexie {
  produkStore: Dexie.Table<ProdukModel, number>;
  transaksiStore: Dexie.Table<TransaksiModel, number>;

  constructor() {
    super('TokoMakmurDB');
    this.version(1).stores({
      produkStore: 'id, nama',
      transaksiStore: 'id',
    });
    this.produkStore = this.table('produkStore');
    this.transaksiStore = this.table('transaksiStore');
  }

  async simpanProduk(list: ProdukModel[]): Promise<void> {
    await this.produkStore.clear();
    for (const p of list) {
      await this.produkStore.put(p);
    }
    localStorage.setItem('app_sync_terakhir', new Date().toISOString());
  }

  async ambilProduk(): Promise<ProdukModel[]> {
    return this.produkStore.toArray();
  }

  async ambilProdukSatu(id: number): Promise<ProdukModel | undefined> {
    return this.produkStore.get(id);
  }

  async simpanTransaksi(list: TransaksiModel[]): Promise<void> {
    await this.transaksiStore.clear();
    for (const t of list) {
      await this.transaksiStore.put(t);
    }
  }

  async ambilTransaksi(): Promise<TransaksiModel[]> {
    const data = await this.transaksiStore.toArray();
    return data.sort((a, b) => b.id - a.id);
  }

  async ambilTransaksiSatu(id: number): Promise<TransaksiModel | undefined> {
    return this.transaksiStore.get(id);
  }

  syncTerakhir(): string {
    return localStorage.getItem('app_sync_terakhir') ?? '';
  }
}
