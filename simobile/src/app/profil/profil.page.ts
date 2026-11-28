import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: false,
})
export class ProfilPage {
  namaToko = 'Toko Makmur Jaya';
  namaPemilik = 'Bu Marni';
  alamat = 'Jl. Raya Kalirungkut No. 12, Surabaya';
  telepon = '0812-3456-7890';
  fotoProfil = 'assets/avatar.svg';
}
