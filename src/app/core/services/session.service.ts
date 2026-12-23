import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';

// Marca de que este navegador tuvo sesión: sin ella no se carga Auth
const SESSION_HINT = 'portafolio.session';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private readonly auth = inject(AuthService);

  readonly user = signal<User | null>(null);
  readonly isAuthenticated = computed(() => this.user() !== null);
  readonly isAdmin = computed(() => this.user()?.perfil === 'admin');

  // Se resuelve cuando se conoce el estado de la sesión
  readonly ready: Promise<void>;

  constructor() {
    this.ready = localStorage.getItem(SESSION_HINT) ? this.start() : Promise.resolve();
  }

  async login(email: string, password: string): Promise<void> {
    await this.auth.login(email, password);
    await this.start();
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    localStorage.removeItem(SESSION_HINT);
  }

  private watching?: Promise<void>;

  // Un único oyente de sesión, aunque se llame varias veces
  private start(): Promise<void> {
    return (this.watching ??= new Promise<void>((resolve, reject) => {
      this.auth.watch(user => {
        this.user.set(user);
        if (user) {
          localStorage.setItem(SESSION_HINT, '1');
        }
        resolve();
      }).catch(reject);
    }));
  }

}
