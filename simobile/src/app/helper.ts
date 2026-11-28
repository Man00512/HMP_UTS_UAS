import { AbstractControl, ValidationErrors } from '@angular/forms';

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

export function wajibIsi(c: AbstractControl): ValidationErrors | null {
  const v = c.value === null || c.value === undefined ? '' : String(c.value);
  return v.trim() === '' ? { required: true } : null;
}

export const POLA_ANGKA = '^-?[0-9]+$';

export function pesanForm(c: AbstractControl | null, label: string): string {
  if (!c || !c.errors) { return ''; }
  const e = c.errors;
  if (e['required']) { return label + ' wajib diisi'; }
  if (e['pattern']) { return label + ' harus berupa angka bulat (tanpa huruf, titik, atau koma)'; }
  if (e['min']) {
    return e['min'].min <= 0 ? label + ' tidak boleh negatif' : label + ' harus lebih dari 0';
  }
  if (e['maxlength']) { return label + ' maksimal ' + e['maxlength'].requiredLength + ' karakter'; }
  return label + ' tidak valid';
}
