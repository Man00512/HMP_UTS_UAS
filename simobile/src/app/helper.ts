export function pesanError(e: any): string {
  if (e && e.status === 0) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
  }
  if (e && e.status === 404) {
    return 'Alamat API tidak ditemukan (404). Periksa file PHP di server.';
  }
  if (e && e.status >= 500) {
    return 'Server sedang bermasalah (kode ' + e.status + '). Coba lagi nanti.';
  }
  return 'Respon server tidak valid. Periksa alamat API dan isi file PHP.';
}

export function cekTeks(nilai: string, label: string, maksimal: number): string {
  const teks = String(nilai ?? '').trim();
  if (teks === '') { return label + ' wajib diisi'; }
  if (teks.length > maksimal) { return label + ' maksimal ' + maksimal + ' karakter'; }
  return '';
}

export function cekAngka(nilai: string, label: string, minimal: number): string {
  const teks = String(nilai ?? '').trim();
  if (teks === '') { return label + ' wajib diisi'; }
  if (!/^[0-9]+$/.test(teks)) { return label + ' harus berupa angka bulat (tanpa huruf, titik, atau koma)'; }
  if (Number(teks) < minimal) {
    return minimal <= 0 ? label + ' tidak boleh negatif' : label + ' harus lebih dari 0';
  }
  return '';
}

export function formatAngka(nilai: number): string {
  return Number(nilai).toLocaleString('id-ID');
}

export function formatTanggal(tanggal: string): string {
  const namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const t = new Date(tanggal);
  const jam = t.getHours() < 10 ? '0' + t.getHours() : '' + t.getHours();
  const menit = t.getMinutes() < 10 ? '0' + t.getMinutes() : '' + t.getMinutes();
  return namaHari[t.getDay()] + ', ' + t.getDate() + ' ' + namaBulan[t.getMonth()] + ' ' + t.getFullYear() + ' ' + jam + ':' + menit;
}
