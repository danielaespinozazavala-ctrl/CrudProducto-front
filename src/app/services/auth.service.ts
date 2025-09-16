import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedUser: string | null = null;

  login(username: string, password: string): boolean {
    // ⚡ Datos de ejemplo: admin / 1234
    if (username === 'admin' && password === '1234') {
      this.loggedUser = username;
      localStorage.setItem('user', username);
      return true;
    }
    return false;
  }

  logout() {
    this.loggedUser = null;
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return this.loggedUser != null || localStorage.getItem('user') != null;
  }

  getHeaders(): HttpHeaders {
    if (!this.isAuthenticated()) throw new Error('Usuario no autenticado');
    return new HttpHeaders({
      'Authorization': 'Basic ' + btoa('admin:1234') // coincide con Spring Security
    });
  }
}
