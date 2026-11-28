import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api';
import { ProdukModel } from './models';

@Injectable({ providedIn: 'root' })
export class Produk {
  constructor(private http: HttpClient) {}

  produkList(): Observable<any> {
    return this.http.get(API + '/produk.php');
  }

  produkDetail(id: number): Observable<any> {
    return this.http.get(API + '/produk_detail.php?id=' + id);
  }

  private post(file: string, body: URLSearchParams): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    return this.http.post(API + '/' + file, body.toString(), { headers });
  }

  addProduk(p_nama: string, p_kategori: string, p_harga_beli: number, p_harga_jual: number, p_stok: number, p_foto: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('nama', p_nama);
    body.set('kategori', p_kategori);
    body.set('harga_beli', p_harga_beli.toString());
    body.set('harga_jual', p_harga_jual.toString());
    body.set('stok', p_stok.toString());
    body.set('foto', p_foto);
    return this.post('new_produk.php', body);
  }

  updateProduk(p_id: number, p_nama: string, p_kategori: string, p_harga_beli: number, p_harga_jual: number, p_stok: number, p_foto: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('id', p_id.toString());
    body.set('nama', p_nama);
    body.set('kategori', p_kategori);
    body.set('harga_beli', p_harga_beli.toString());
    body.set('harga_jual', p_harga_jual.toString());
    body.set('stok', p_stok.toString());
    body.set('foto', p_foto);
    return this.post('update_produk.php', body);
  }

  deleteProduk(p_id: number): Observable<any> {
    const body = new URLSearchParams();
    body.set('id', p_id.toString());
    return this.post('delete_produk.php', body);
  }

  uploadImage(p_name: string, p_base64: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('name', p_name);
    body.set('base64', p_base64);
    return this.post('upload_image.php', body);
  }

  alamatFoto(namaFile: string): string {
    return API + '/images/' + namaFile + '.png';
  }

  rapikan(p: any): ProdukModel {
    return {
      id: Number(p.id),
      nama: String(p.nama),
      kategori: String(p.kategori),
      harga_beli: Number(p.harga_beli),
      harga_jual: Number(p.harga_jual),
      stok: Number(p.stok),
      foto: p.foto ? String(p.foto) : '',
    };
  }

  rapikanList(data: any[]): ProdukModel[] {
    const hasil: ProdukModel[] = [];
    for (const p of data) {
      hasil.push(this.rapikan(p));
    }
    return hasil;
  }

  hitungStokHabis(list: ProdukModel[]): number {
    let jumlah = 0;
    for (const p of list) {
      if (p.stok === 0) { jumlah++; }
    }
    return jumlah;
  }
}
