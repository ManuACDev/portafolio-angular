import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { SessionService } from '../services/session.service';
import { adminGuard } from './admin.guard';

describe('adminGuard', () => {
  const isAdmin = signal(false);

  const run = () => TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never));

  beforeEach(() => {
    isAdmin.set(false);
    TestBed.configureTestingModule({
      providers: [{ provide: SessionService, useValue: { ready: Promise.resolve(), isAdmin } }]
    });
  });

  it('deja pasar a un administrador', async () => {
    isAdmin.set(true);
    expect(await run()).toBe(true);
  });

  it('manda al inicio a quien no es administrador', async () => {
    const result = await run();
    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/');
  });
});
