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

  it('muestra el formulario con correo y contraseña', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('input[type="email"]')).not.toBeNull();
    expect(el.querySelector('input[type="password"]')).not.toBeNull();
  });

  it('permite ver la contraseña y el botón ocupa todo el ancho', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[aria-label="Mostrar contraseña"]')).not.toBeNull();
    expect(el.querySelector('.form__actions nex-button')?.classList).toContain('nex-button--full-width');
  });

  it('inicia sesión y vuelve al inicio', async () => {
    session.login.mockResolvedValue();
    await component.submit({ email: 'yo@correo.com', password: 'secreta' });

    expect(session.login).toHaveBeenCalledWith('yo@correo.com', 'secreta');
    expect(navigate).toHaveBeenCalledWith('/');
    expect(component.error()).toBe('');
    expect(component.loading()).toBe(false);
  });

  it('avisa si las credenciales son incorrectas y no navega', async () => {
    session.login.mockRejectedValue({ code: 'auth/invalid-credential' });
    await component.submit({ email: 'yo@correo.com', password: 'mala' });

    expect(component.error()).toBe('Las credenciales son incorrectas.');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('usa un mensaje genérico ante cualquier otro error', async () => {
    session.login.mockRejectedValue(new Error('red'));
    await component.submit({ email: 'a@b.c', password: 'x' });

    expect(component.error()).toBe('No se ha podido iniciar sesión.');
  });
});
