import { ComponentFixture, TestBed } from '@angular/core/testing';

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
      '#sobremi',
      '#tecnologias',
      '#experiencia',
      '#proyectos',
      '#formacion',
      '#contacto',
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

  it('el botón del menú es accesible y refleja aria-expanded', () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector('button.menu-toggle') as HTMLButtonElement;
    expect(button).not.toBeNull();
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-controls')).toBe('nav-links');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('Abrir menú');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Cerrar menú');
  });

  it('cerrar al pulsar un link o Escape', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    component.toggleMenu();
    fixture.detectChanges();

    const link = compiled.querySelector('.nav-links a') as HTMLAnchorElement;
    // Evita que el test cambie el hash de la página de Karma.
    link.addEventListener('click', (e) => e.preventDefault());
    link.dispatchEvent(new MouseEvent('click', { cancelable: true }));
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
});
