import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({ providedIn: 'root' })
export class Kamera {

  async ambilFoto(sumber: 'kamera' | 'galeri'): Promise<string> {
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: sumber === 'kamera' ? CameraSource.Camera : CameraSource.Photos,
      });
      return 'data:image/png;base64,' + image.base64String;
    } catch (e: any) {
      const msg = String(e && e.message ? e.message : e).toLowerCase();
      if (msg.includes('cancel')) {
        return '';
      }
      if (msg.includes('denied') || msg.includes('permission') || msg.includes('notallowed')) {
        alert('Izin kamera ditolak. Aktifkan izin kamera/galeri di pengaturan browser atau perangkat, atau isi foto produk lewat URL.');
      } else {
        alert('Kamera tidak dapat dibuka: ' + msg);
      }
      return '';
    }
  }
}
