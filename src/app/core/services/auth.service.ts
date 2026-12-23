import { Injectable, InjectionToken, inject } from '@angular/core';
import { FirebaseApp } from '@angular/fire/app';
import { User } from '../models/user.model';

type AuthSdk = typeof import('firebase/auth');

// Carga del SDK de Auth; un token permite sustituirla en los tests
export const AUTH_SDK = new InjectionToken<() => Promise<AuthSdk>>('AUTH_SDK', {
  factory: () => () => import('firebase/auth')
});

// El SDK de Auth se carga bajo demanda: los visitantes sin sesión no lo descargan
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly app = inject(FirebaseApp);

  private readonly loadSdk = inject(AUTH_SDK);

  private sdk?: Promise<AuthSdk>;

  async login(email: string, password: string): Promise<void> {
    const sdk = await this.load();
    await sdk.signInWithEmailAndPassword(sdk.getAuth(this.app), email, password);
  }

  async logout(): Promise<void> {
    const sdk = await this.load();
    await sdk.signOut(sdk.getAuth(this.app));
  }

  // Avisa de cada cambio de sesión con el usuario o null; el claim `admin` se refresca para recoger cambios recientes
  async watch(listener: (user: User | null) => void): Promise<void> {
    const sdk = await this.load();
    sdk.onAuthStateChanged(sdk.getAuth(this.app), async user => {
      if (!user) {
        listener(null);
        return;
      }
      const current: User = { uid: user.uid, email: user.email, perfil: 'usuario' };
      try {
        const token = await user.getIdTokenResult(true);
        listener({ ...current, perfil: token.claims['admin'] === true ? 'admin' : 'usuario' });
      } catch (error) {
        console.error('Error al comprobar los permisos de administrador:', error);
        listener(current);
      }
    });
  }

  private load(): Promise<AuthSdk> {
    return (this.sdk ??= this.loadSdk());
  }

}
