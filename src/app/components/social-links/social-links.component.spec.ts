import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialLinksComponent } from './social-links.component';
import { Contacto } from '../../models/contacto.model';

describe('SocialLinksComponent', () => {
  let component: SocialLinksComponent;
  let fixture: ComponentFixture<SocialLinksComponent>;

  const contacto: Contacto = {
    avatar: 'avatar.png',
    linkedin: 'https://example.com/linkedin',
    github: 'https://example.com/github',
    correo: 'persona@example.com',
    cv: 'https://example.com/cv.pdf',
    localizacion: { ciudad: 'Ciudad', comunidad: 'Comunidad' },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocialLinksComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SocialLinksComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('contacto', contacto);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renderiza los enlaces con los datos de contacto', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a.linkedin')?.getAttribute('href')).toBe(contacto.linkedin);
    expect(compiled.querySelector('a.github')?.getAttribute('href')).toBe(contacto.github);
    expect(compiled.querySelector('a.cv')?.getAttribute('href')).toBe(contacto.cv);
    expect(compiled.querySelector('a.correo')?.getAttribute('href')).toBe(`mailto:${contacto.correo}`);
  });

  it('los enlaces externos usan rel="noopener noreferrer" y los iconos son decorativos', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelectorAll('a[target="_blank"]').forEach((a) => {
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
    compiled.querySelectorAll('i').forEach((i) => {
      expect(i.getAttribute('aria-hidden')).toBe('true');
    });
    expect(compiled.querySelector('button.copy-email')?.getAttribute('aria-label')).toBeTruthy();
  });

  it('copyToClipboard muestra la confirmación y la oculta pasado el tiempo', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

    await component.copyToClipboard(contacto.correo);
    fixture.detectChanges();

    const confirmacion = (fixture.nativeElement as HTMLElement).querySelector('.copy-confirmation') as HTMLElement;
    expect(writeText).toHaveBeenCalledWith(contacto.correo);
    expect(component.copiado()).toBe(true);
    expect(confirmacion.classList).toContain('visible');
    expect(confirmacion.textContent).toContain('¡Correo copiado!');

    vi.advanceTimersByTime(SocialLinksComponent.CONFIRMACION_MS);
    fixture.detectChanges();
    expect(component.copiado()).toBe(false);
    expect(confirmacion.classList).not.toContain('visible');
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, 'clipboard');
  });
});
