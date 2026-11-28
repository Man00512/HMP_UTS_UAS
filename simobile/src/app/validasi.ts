import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function wajibIsi(c: AbstractControl): ValidationErrors | null {
  const v = c.value === null || c.value === undefined ? '' : String(c.value);
  return v.trim() === '' ? { wajib: true } : null;
}

export function angkaMin(min: number): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    const v = c.value === null || c.value === undefined ? '' : String(c.value).trim();
    if (v === '') { return null; }
    if (!/^-?\d+$/.test(v)) { return { angka: true }; }
    const n = parseInt(v, 10);
    if (n < min) { return { nilaiMin: { min, aktual: n } }; }
    return null;
  };
}

export function pesanError(c: AbstractControl | null, label: string): string {
  if (!c || !c.errors) { return ''; }
  const e = c.errors;
  if (e['wajib']) { return label + ' wajib diisi'; }
  if (e['angka']) { return label + ' harus berupa angka bulat (tanpa huruf, titik, atau koma)'; }
  if (e['nilaiMin']) {
    return e['nilaiMin'].min <= 0
      ? label + ' tidak boleh negatif'
      : label + ' harus lebih dari 0';
  }
  if (e['maxlength']) { return label + ' maksimal ' + e['maxlength'].requiredLength + ' karakter'; }
  return label + ' tidak valid';
}
