import { Injectable } from '@angular/core';
import { AlertController, LoadingController, ToastController } from '@ionic/angular/lazy';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Ui {
  constructor(
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  async panggil<T>(req: Observable<T>, onOk: (data: T) => void, pesan = 'Memuat...', onError?: (e: any) => void) {
    const loading = await this.loadingCtrl.create({ message: String(pesan || 'Memuat...') });
    await loading.present();
    let selesai = false;
    const tutup = () => {
      if (!selesai) {
        selesai = true;
        loading.dismiss().catch(() => {});
      }
    };
    req.subscribe({
      next: (data) => {
        tutup();
        onOk(data);
      },
      error: (e) => {
        tutup();
        this.error(this.pesanError(e));
        if (onError) { onError(e); }
      },
    });
  }

  pesanError(e: any): string {
    if (e && e.status === 0) { return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'; }
    if (e && e.status === 404) { return 'Data atau alamat API tidak ditemukan (404).'; }
    if (e && e.status >= 500) { return 'Server sedang bermasalah (kode ' + e.status + '). Coba lagi nanti.'; }
    if (e && e.name === 'HttpErrorResponse') { return 'Respon server tidak valid. Periksa alamat API.'; }
    return 'Terjadi kesalahan: ' + (e && e.message ? e.message : 'tidak diketahui');
  }

  private async toast(message: string, color: string, duration = 3000) {
    const t = await this.toastCtrl.create({ message, color, duration, position: 'bottom' });
    await t.present();
  }
  sukses(message: string) { return this.toast(message, 'success'); }
  info(message: string) { return this.toast(message, 'warning'); }
  error(message: string) { return this.toast(message, 'danger', 4000); }

  async alert(header: string, message: string) {
    const a = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await a.present();
  }

  async konfirmasi(header: string, message: string): Promise<boolean> {
    return new Promise(async (resolve) => {
      const a = await this.alertCtrl.create({
        header,
        message,
        buttons: [
          { text: 'Batal', role: 'cancel', handler: () => resolve(false) },
          { text: 'Ya', handler: () => resolve(true) },
        ],
      });
      await a.present();
    });
  }
}
