import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, tap } from 'rxjs';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

interface LoginResponse {
  token: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api';
  private readonly tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}

  login(email: string, password: string, remember: boolean): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(tap(res => this.saveToken(res.token, remember)));
  }

  logout(): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/logout`, {})
      .pipe(finalize(() => this.clearToken()));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey) ?? sessionStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  clearToken(): void {
    localStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.tokenKey);
  }

  private saveToken(token: string, remember: boolean): void {
    this.clearToken();
    (remember ? localStorage : sessionStorage).setItem(this.tokenKey, token);
  }
} 