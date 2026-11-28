
export interface ProdukModel {
  id: number;
  nama: string;
  kategori: string;
  harga_beli: number;
  harga_jual: number;
  stok: number;
  foto: string;
}

export const DAFTAR_KATEGORI = ['Sembako', 'Minuman', 'Makanan Ringan', 'Perawatan Diri', 'Kebutuhan Rumah'];
export const GAMBAR_DEFAULT = 'assets/no-image.svg';

export interface PelangganModel {
  id: number;
  nama: string;
  telepon: string;
}

export interface ItemTransaksiModel {
  produk_id: number;
  nama: string;
  harga: number;
  qty: number;
}

export interface TransaksiModel {
  id: number;
  tanggal: string;
  total: number;
  pelanggan: PelangganModel;
  items: ItemTransaksiModel[];
}

export interface ItemKeranjang {
  id: number;
  nama: string;
  harga: number;
  qty: number;
  foto: string;
  stok: number;
}

export interface CabangModel {
  id: number;
  nama: string;
  alamat: string;
  jam: string;
  lat: number;
  lon: number;
}
