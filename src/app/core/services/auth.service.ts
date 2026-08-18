// core/auth/auth.service.ts
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { TokenResponse, RefreshResponse, LoginPayload } from '../models/auth.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/token`;

  private _accessToken = signal<string | null>(sessionStorage.getItem('access_token'));
  private _refreshToken = signal<string | null>(localStorage.getItem('refresh_token'));

  accessToken = this._accessToken.asReadonly();
  isAuthenticated = computed(() => !!this._accessToken());

  login(payload: LoginPayload) {
    return this.http.post<TokenResponse>(`${this.apiUrl}/`, payload).pipe(
      tap(res => {
        this._accessToken.set(res.access);
        this._refreshToken.set(res.refresh);
        sessionStorage.setItem('access_token', res.access);
        localStorage.setItem('refresh_token', res.refresh);
      })
    );
  }

  refresh() {
    const refreshToken = this._refreshToken();
    if (!refreshToken) throw new Error('Aucun refresh token disponible');

    return this.http.post<RefreshResponse>(`${this.apiUrl}/refresh/`, {
      refresh: refreshToken,
    }).pipe(
      tap(res => {
        this._accessToken.set(res.access);
        sessionStorage.setItem('access_token', res.access);
      })
    );
  }

  logout() {
    this._accessToken.set(null);
    this._refreshToken.set(null);
    sessionStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  getRefreshToken(): string | null {
    return this._refreshToken();
  }
}