import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SessionService } from '../../core/services/session.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renderiza un link por cada sección', () => {
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.nav-links a'),
    ).map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      '/#about',
      '/#skills',
      '/#experience',
      '/#projects',
      '/#education',
      '/#contact',
    ]);
  });

  it('toggleMenu abre y cierra el menú', () => {
    const nav = (fixture.nativeElement as HTMLElement).querySelector('nav') as HTMLElement;
    expect(component.isMenuOpen()).toBe(false);

    component.toggleMenu();
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(true);
    expect(nav.classList).toContain('open');

    component.toggleMenu();
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(false);
    expect(nav.classList).not.toContain('open');
  });

  it('el botón del menú tiene etiqueta accesible y cambia al abrir', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const label = () => compiled.querySelector('nex-button.menu-toggle button')?.getAttribute('aria-label');
    const expanded = () => compiled.querySelector('nex-button.menu-toggle button')?.getAttribute('aria-expanded');
    expect(label()).toBe('Abrir menú');
    expect(expanded()).toBe('false');

    (compiled.querySelector('nex-button.menu-toggle button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(true);
    expect(label()).toBe('Cerrar menú');
    expect(expanded()).toBe('true');
  });

  it('cerrar al pulsar un link o Escape', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    component.toggleMenu();
    fixture.detectChanges();

    const link = compiled.querySelector('.nav-links a') as HTMLAnchorElement;
    // Evita que el test cambie el hash de la página de Karma.
    link.addEventListener('click', (e) => e.preventDefault());
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(false);

    component.toggleMenu();
    component.onEscape();
    expect(component.isMenuOpen()).toBe(false);
  });

  it('isScrolled refleja si el scroll supera 50px', () => {
    component.onWindowScroll();
    fixture.detectChanges();
    expect(component.isScrolled()).toBe(window.scrollY > 50);
  });

  describe('sesión', () => {
    it('sin sesión no muestra el botón de cerrar sesión', () => {
      expect((fixture.nativeElement as HTMLElement).querySelector('.logout')).toBeNull();
    });

    it('con sesión lo muestra y al pulsarlo cierra la sesión', async () => {
      const session = TestBed.inject(SessionService);
      const logout = vi.spyOn(session, 'logout').mockResolvedValue();
      session.user.set({ uid: 'u1', email: 'yo@correo.com', perfil: 'admin' });
      fixture.detectChanges();

      const button = (fixture.nativeElement as HTMLElement).querySelector('.logout button') as HTMLButtonElement;
      expect(button).not.toBeNull();
      button.click();

      expect(logout).toHaveBeenCalled();
    });
  });
});
