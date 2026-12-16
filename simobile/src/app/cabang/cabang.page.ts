import { ChangeDetectorRef, Component } from '@angular/core';
import * as L from 'leaflet';
import { CabangModel } from '../models';

@Component({
  selector: 'app-cabang',
  templateUrl: './cabang.page.html',
  styleUrls: ['./cabang.page.scss'],
  standalone: false,
})
export class CabangPage {

  cabang: CabangModel[] = [
    { id: 1, nama: 'Toko Makmur Jaya - Pusat', alamat: 'Jl. Raya Darmo No. 10, Surabaya', jam: 'Setiap hari 07.00 - 21.00', lat: -7.2894, lon: 112.7385 },
    { id: 2, nama: 'Toko Makmur Jaya - Cabang Ngagel', alamat: 'Jl. Ngagel Jaya No. 25, Surabaya', jam: 'Setiap hari 07.00 - 20.00', lat: -7.2958, lon: 112.7506 },
    { id: 3, nama: 'Toko Makmur Jaya - Cabang Kalirungkut', alamat: 'Jl. Raya Kalirungkut No. 12, Surabaya', jam: 'Setiap hari 06.30 - 21.00', lat: -7.3263, lon: 112.7777 },
  ];
  map: any;
  markers: any[] = [];
  markerLokasi: any;
  markerIcon: any;

  constructor(private cdr: ChangeDetectorRef) { }

  ionViewDidEnter() {
    this.initializeMap();
  }

  ionViewWillLeave() {
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.markers = [];
      this.markerLokasi = null;
    }
  }

  initializeMap() {
    this.map = L.map('map').setView([this.cabang[0].lat, this.cabang[0].lon], 12);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(this.map);

    this.markerIcon = L.icon({
      iconUrl: 'assets/marker.svg',
      iconSize: [40, 50],
      iconAnchor: [20, 50],
      popupAnchor: [0, -45],
    });

    for (const c of this.cabang) {
      const marker = L.marker([c.lat, c.lon], { icon: this.markerIcon });
      marker.addTo(this.map);
      marker.bindPopup('<b>' + c.nama + '</b><br>' + c.alamat + '<br>Jam operasional: ' + c.jam);
      this.markers.push(marker);
    }

    setTimeout(() => this.map && this.map.invalidateSize(), 300);
  }

  fokus(index: number) {
    if (!this.map) { return; }
    this.map.flyTo([this.cabang[index].lat, this.cabang[index].lon], 16);
    this.markers[index].openPopup();
  }

  lokasiSaya() {
    if (!navigator.geolocation) {
      alert('Geolocation tidak didukung di perangkat ini.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        if (this.map) {
          if (this.markerLokasi) {
            this.markerLokasi.setLatLng([lat, lon]);
          } else {
            this.markerLokasi = L.circleMarker([lat, lon], { radius: 9, color: '#1565c0', fillColor: '#42a5f5', fillOpacity: 0.9 });
            this.markerLokasi.addTo(this.map);
            this.markerLokasi.bindPopup('Lokasi Anda');
          }
          this.map.flyTo([lat, lon], 14);
          this.markerLokasi.openPopup();
        }
        this.cdr.detectChanges();
      },
      (error) => {
        if (error.code === 1) {
          alert('Izin lokasi ditolak. Aktifkan izin lokasi di pengaturan browser/perangkat.');
        } else {
          alert('Lokasi Anda tidak dapat ditentukan. Coba lagi.');
        }
      }
    );
  }
}
