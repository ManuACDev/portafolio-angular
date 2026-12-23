import { TestBed } from '@angular/core/testing';
import { FirebaseApp } from '@angular/fire/app';
import { AUTH_SDK, AuthService } from './auth.service';
import { User } from '../models/user.model';

const sdk = vi.hoisted(() => ({
  getAuth: vi.fn(() => ({ name: 'auth' })),
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn()
}));

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useClass: AuthService },
        { provide: FirebaseApp, useValue: { name: 'app' } },
        { provide: AUTH_SDK, useValue: () => Promise.resolve(sdk) }
      ]
    });
    service = TestBed.inject(AuthService);
  });

  it('inicia sesión con correo y contraseña', async () => {
    await service.login('a@b.c', 'x');
    expect(sdk.signInWithEmailAndPassword).toHaveBeenCalledWith({ name: 'auth' }, 'a@b.c', 'x');
  });

  it('cierra la sesión', async () => {
    await service.logout();
    expect(sdk.signOut).toHaveBeenCalledWith({ name: 'auth' });
  });

  describe('watch', () => {
    const states: (User | null)[] = [];
    const emitUser = async (user: unknown) => {
      await service.watch(state => states.push(state));
      await sdk.onAuthStateChanged.mock.calls[0][1](user);
    };

    beforeEach(() => { states.length = 0; });

    it('sin usuario avisa de que no hay sesión', async () => {
      await emitUser(null);
      expect(states).toEqual([null]);
    });

    it('con el claim admin marca administrador y refresca el token', async () => {
      const getIdTokenResult = vi.fn().mockResolvedValue({ claims: { admin: true } });
      await emitUser({ uid: 'u1', email: 'yo@correo.com', getIdTokenResult });
      expect(getIdTokenResult).toHaveBeenCalledWith(true);
      expect(states).toEqual([{ uid: 'u1', email: 'yo@correo.com', perfil: 'admin' }]);
    });

    it('sin el claim no es administrador', async () => {
      await emitUser({ uid: 'u1', email: 'yo@correo.com', getIdTokenResult: vi.fn().mockResolvedValue({ claims: {} }) });
      expect(states).toEqual([{ uid: 'u1', email: 'yo@correo.com', perfil: 'usuario' }]);
    });

    it('si falla el token, mantiene la sesión sin permisos', async () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      await emitUser({ uid: 'u1', email: 'yo@correo.com', getIdTokenResult: vi.fn().mockRejectedValue(new Error('red')) });
      expect(states).toEqual([{ uid: 'u1', email: 'yo@correo.com', perfil: 'usuario' }]);
      expect(consoleError).toHaveBeenCalled();
    });
  });
});
