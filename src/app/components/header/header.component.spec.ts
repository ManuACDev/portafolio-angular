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

  it('renderiza un enlace por cada sección', () => {
    const enlaces = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.nav-links a'),
    ).map((a) => a.getAttribute('href'));
    expect(enlaces).toEqual([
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
    const boton = (fixture.nativeElement as HTMLElement).querySelector('button.menu-toggle') as HTMLButtonElement;
    expect(boton).not.toBeNull();
    expect(boton.getAttribute('type')).toBe('button');
    expect(boton.getAttribute('aria-controls')).toBe('nav-links');
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    expect(boton.getAttribute('aria-label')).toBe('Abrir menú');

    boton.click();
    fixture.detectChanges();
    expect(boton.getAttribute('aria-expanded')).toBe('true');
    expect(boton.getAttribute('aria-label')).toBe('Cerrar menú');
  });

  it('cerrar al pulsar un enlace o Escape', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    component.toggleMenu();
    fixture.detectChanges();

    const enlace = compiled.querySelector('.nav-links a') as HTMLAnchorElement;
    // Evita que el test cambie el hash de la página de Karma.
    enlace.addEventListener('click', (e) => e.preventDefault());
    enlace.dispatchEvent(new MouseEvent('click', { cancelable: true }));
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
