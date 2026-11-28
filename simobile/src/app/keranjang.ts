import { Injectable } from '@angular/core';
import { ItemKeranjang, ProdukModel } from './models';

const KEY = 'app_keranjang';

@Injectable({ providedIn: 'root' })
export class Keranjang {
  items: ItemKeranjang[] = [];

  constructor() {
    const dataString = localStorage.getItem(KEY);
    this.items = dataString ? JSON.parse(dataString) : [];
  }

  private simpan() {
    localStorage.setItem(KEY, JSON.stringify(this.items));
  }

  tambah(p: ProdukModel): boolean {
    const ada = this.items.find((i) => i.id === p.id);
    const sudahDiKeranjang = ada ? ada.qty : 0;
    if (p.stok <= 0 || sudahDiKeranjang + 1 > p.stok) { return false; }

    if (ada) {
      ada.qty += 1;
      ada.stok = p.stok;
      ada.harga = p.harga_jual;
    } else {
      this.items.push({ id: p.id, nama: p.nama, harga: p.harga_jual, qty: 1, foto: p.foto, stok: p.stok });
    }
    this.simpan();
    return true;
  }

  tambahQty(id: number): boolean {
    const item = this.items.find((i) => i.id === id);
    if (!item || item.qty + 1 > item.stok) { return false; }
    item.qty += 1;
    this.simpan();
    return true;
  }

  kurangQty(id: number) {
    const item = this.items.find((i) => i.id === id);
    if (!item) { return; }
    item.qty -= 1;
    if (item.qty <= 0) {
      this.hapus(id);
    } else {
      this.simpan();
    }
  }

  hapus(id: number) {
    this.items = this.items.filter((i) => i.id !== id);
    this.simpan();
  }

  kosongkan() {
    this.items = [];
    localStorage.removeItem(KEY);
  }

  jumlah(): number {
    let n = 0;
    for (const i of this.items) { n += i.qty; }
    return n;
  }

  total(): number {
    let t = 0;
    for (const i of this.items) { t += i.harga * i.qty; }
    return t;
  }
}
