// src/app/services/auth.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { utilisateurs } from '../models/utilisateurs/utilisateurs';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.apiUrl + '/auth';
  private TOKEN_KEY = 'authToken';

  constructor(private http: HttpClient, private router: Router) {}

  // --- API ---
  login(payload: any): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, payload);
  }

  signup(user: utilisateurs): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, user);
  }

  // --- Session ---
  setSession(token: string) {
    sessionStorage.setItem(this.TOKEN_KEY, token);
  }

  get token(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  logout() {
    sessionStorage.removeItem(this.TOKEN_KEY);
    this.router.navigateByUrl('/login');
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  // --- Décodage du JWT pour récupérer le rôle ---
  private decode<T = any>(token: string | null): T | null {
    if (!token) return null;
    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  /** Adapte la clé selon ton backend: 'role', 'roles', 'authorities'... */
  getRole(): string | null {
    const payload = this.decode(this.token);
    return payload?.role ?? null; // change ici si nécessaire
  }

  isAdmin(): boolean {
    return this.getRole() === 'ROLE_ADMIN';
  }
}
