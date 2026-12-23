import { TestBed } from '@angular/core/testing';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';
import { SessionService } from './session.service';
import { createSpyObj } from '../../testing/test-doubles';

describe('SessionService', () => {
  let auth: ReturnType<typeof createSpyObj<AuthService>>;
  let emit: (user: User | null) => void;

  const owner = (admin: boolean): User => ({ uid: 'u1', email: 'yo@correo.com', perfil: admin ? 'admin' : 'usuario' });

  const create = () => TestBed.inject(SessionService);

  beforeEach(() => {
    localStorage.clear();
    auth = createSpyObj<AuthService>(['login', 'logout', 'watch']);
    auth.login.mockResolvedValue();
    auth.logout.mockResolvedValue();
    auth.watch.mockImplementation(async listener => { emit = listener; });
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: auth }] });
  });

  it('sin marca de sesión no carga Auth', async () => {
    const session = create();
    await session.ready;

    expect(auth.watch).not.toHaveBeenCalled();
    expect(session.isAuthenticated()).toBe(false);
    expect(session.isAdmin()).toBe(false);
  });

  it('con marca de sesión escucha el estado y publica los permisos', async () => {
    localStorage.setItem('portafolio.session', '1');
    const session = create();
    emit(owner(true));
    await session.ready;

    expect(session.user()).toEqual(owner(true));
    expect(session.isAuthenticated()).toBe(true);
    expect(session.isAdmin()).toBe(true);
  });

  it('una sesión sin claim admin no da permisos', async () => {
    localStorage.setItem('portafolio.session', '1');
    const session = create();
    emit(owner(false));
    await session.ready;

    expect(session.isAuthenticated()).toBe(true);
    expect(session.isAdmin()).toBe(false);
  });

  it('al iniciar sesión guarda la marca y escucha una sola vez', async () => {
    const session = create();
    const login = session.login('a@b.c', 'x');
    await Promise.resolve();
    await Promise.resolve();
    emit(owner(true));
    await login;
    await session.login('a@b.c', 'x').catch(() => undefined);

    expect(auth.watch).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem('portafolio.session')).toBe('1');
    expect(session.isAdmin()).toBe(true);
  });

  it('al cerrar sesión quita la marca y el usuario', async () => {
    localStorage.setItem('portafolio.session', '1');
    const session = create();
    emit(owner(true));
    await session.logout();
    emit(null);

    expect(auth.logout).toHaveBeenCalled();
    expect(localStorage.getItem('portafolio.session')).toBeNull();
    expect(session.isAuthenticated()).toBe(false);
  });
});
