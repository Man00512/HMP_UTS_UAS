import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api';
import { ItemKeranjang, TransaksiModel } from './models';

@Injectable({ providedIn: 'root' })
export class Transaksi {
  constructor(private http: HttpClient) {}

  transaksiList(): Observable<any> {
    return this.http.get(API + '/transaksi.php');
  }

  transaksiDetail(id: number): Observable<any> {
    return this.http.get(API + '/transaksi_detail.php?id=' + id);
  }

  simpanTransaksi(p_nama: string, p_telepon: string, p_items: ItemKeranjang[]): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });

    const daftar = [];
    for (const i of p_items) {
      daftar.push({ id: i.id, qty: i.qty });
    }
    const body = new URLSearchParams();
    body.set('pelanggan_nama', p_nama);
    body.set('pelanggan_telepon', p_telepon);
    body.set('items', JSON.stringify(daftar));
    return this.http.post(API + '/new_transaksi.php', body.toString(), { headers });
  }

  rapikan(t: any): TransaksiModel {
    const items = [];
    for (const i of t.items ?? []) {
      items.push({
        produk_id: Number(i.produk_id),
        nama: String(i.nama),
        harga: Number(i.harga),
        qty: Number(i.qty),
      });
    }
    return {
      id: Number(t.id),
      tanggal: String(t.tanggal).replace(' ', 'T'),
      total: Number(t.total),
      pelanggan: {
        id: Number(t.pelanggan?.id ?? 0),
        nama: String(t.pelanggan?.nama ?? 'Pelanggan Umum'),
        telepon: String(t.pelanggan?.telepon ?? ''),
      },
      items: items,
    };
  }

  rapikanList(data: any[]): TransaksiModel[] {
    const hasil: TransaksiModel[] = [];
    for (const t of data) {
      hasil.push(this.rapikan(t));
    }
    return hasil;
  }

  jumlahItem(t: TransaksiModel): number {
    let jumlah = 0;
    for (const i of t.items) {
      jumlah += i.qty;
    }
    return jumlah;
  }

  ringkasanHariIni(list: TransaksiModel[]) {
    const hariIni = new Date().toDateString();
    let jumlah = 0;
    let total = 0;
    const terjual: any = {};

    for (const t of list) {
      if (new Date(t.tanggal).toDateString() !== hariIni) { continue; }
      jumlah++;
      total += t.total;
      for (const i of t.items) {
        if (!terjual[i.produk_id]) { terjual[i.produk_id] = { nama: i.nama, qty: 0 }; }
        terjual[i.produk_id].qty += i.qty;
      }
    }

    let terlaris = '-';
    let qtyTerlaris = 0;
    for (const id in terjual) {
      if (terjual[id].qty > qtyTerlaris) {
        qtyTerlaris = terjual[id].qty;
        terlaris = terjual[id].nama;
      }
    }
    return { jumlah, total, terlaris, qtyTerlaris };
  }
}
