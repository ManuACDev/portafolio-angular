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
    expect(component.isMenuOpen).toBeFalse();

    component.toggleMenu();
    fixture.detectChanges();
    expect(component.isMenuOpen).toBeTrue();
    expect(nav.classList).toContain('open');

    component.toggleMenu();
    fixture.detectChanges();
    expect(component.isMenuOpen).toBeFalse();
    expect(nav.classList).not.toContain('open');
  });
});
