import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Dexieservice } from '../dexieservice';
import { formatAngka, formatTanggal, pesanError } from '../helper';
import { TransaksiModel } from '../models';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-detailtransaksi',
  templateUrl: './detailtransaksi.page.html',
  styleUrls: ['./detailtransaksi.page.scss'],
  standalone: false,
})
export class DetailtransaksiPage implements OnInit {
  id = 0;
  t?: TransaksiModel;
  loading = false;
  offline = false;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    public trxService: Transaksi,
    private dex: Dexieservice,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = +params['id'];
      this.muat();
    });
  }

  muat() {
    this.loading = true;
    this.errorMsg = '';
    if (!navigator.onLine) {
      this.muatDariCache('');
      return;
    }
    this.trxService.transaksiDetail(this.id).subscribe({
      next: (data) => {
        if (data && data.id) {
          this.t = this.trxService.rapikan(data);
          this.offline = false;
        } else {
          this.errorMsg = 'Transaksi tidak ditemukan di server.';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (e) => this.muatDariCache(pesanError(e)),
    });
  }

  muatDariCache(pesan: string) {
    this.dex.ambilTransaksiSatu(this.id).then((data) => {
      if (data) {
        this.t = data;
        this.offline = true;
        this.errorMsg = pesan;
      } else {
        this.errorMsg = pesan || 'Transaksi ini belum tersimpan di perangkat. Hubungkan ke internet terlebih dahulu.';
      }
      this.loading = false;
      this.cdr.detectChanges();
    });
  }

  angka(nilai: number): string {
    return formatAngka(nilai);
  }

  tanggal(nilai: string): string {
    return formatTanggal(nilai);
  }
}
