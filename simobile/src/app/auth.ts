import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api';

@Injectable({ providedIn: 'root' })
export class Auth {
  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);
    return this.http.post(API + '/login.php', body.toString(), { headers });
  }

  simpanSesi(username: string, fullname: string) {
    localStorage.setItem('app_username', username);
    localStorage.setItem('app_fullname', fullname);
  }

  hapusSesi() {
    localStorage.removeItem('app_username');
    localStorage.removeItem('app_fullname');
  }

  usernameTersimpan(): string {
    return localStorage.getItem('app_username') ?? '';
  }

  namaTersimpan(): string {
    return localStorage.getItem('app_fullname') ?? '';
  }
}
