import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { SessionService } from '../../core/services/session.service';
import { createSpyObj } from '../../testing/test-doubles';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let component: LoginComponent;
  let session: ReturnType<typeof createSpyObj<SessionService>>;
  let navigate: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    session = createSpyObj<SessionService>(['login']);
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [{ provide: SessionService, useValue: session }]
    }).compileComponents();

    navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fill = (email: string, password: string) => {
    component.email.set(email);
    component.password.set(password);
  };

  it('muestra el formulario con correo y contraseña', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('input[type="email"]')).not.toBeNull();
    expect(el.querySelector('input[type="password"]')).not.toBeNull();
  });

  it('la contraseña tiene un botón para verla u ocultarla', () => {
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector('nex-input[type="password"] button') as HTMLButtonElement;
    expect(toggle).not.toBeNull();

    toggle.click();
    fixture.detectChanges();
    expect(el.querySelector('nex-input input[type="text"][autocomplete="current-password"]')).not.toBeNull();
  });

  it('con campos vacíos no llama a la sesión y marca los errores', async () => {
    await component.submit();

    expect(session.login).not.toHaveBeenCalled();
    expect(component.emailStatus()).toBe('error');
    expect(component.passwordStatus()).toBe('error');
  });

  it('inicia sesión y vuelve al inicio', async () => {
    session.login.mockResolvedValue();
    fill('yo@correo.com', 'secreta');
    await component.submit();

    expect(session.login).toHaveBeenCalledWith('yo@correo.com', 'secreta');
    expect(navigate).toHaveBeenCalledWith('/');
    expect(component.error()).toBe('');
    expect(component.loading()).toBe(false);
  });

  it('avisa si las credenciales son incorrectas y no navega', async () => {
    session.login.mockRejectedValue({ code: 'auth/invalid-credential' });
    fill('yo@correo.com', 'mala');
    await component.submit();

    expect(component.error()).toBe('Las credenciales son incorrectas.');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('usa un mensaje genérico ante cualquier otro error', async () => {
    session.login.mockRejectedValue(new Error('red'));
    fill('a@b.c', 'x');
    await component.submit();

    expect(component.error()).toBe('No se ha podido iniciar sesión.');
  });
});
