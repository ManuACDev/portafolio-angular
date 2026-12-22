import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialLinksComponent } from './social-links.component';
import { Contact } from '../../../core/models/contact.model';

describe('SocialLinksComponent', () => {
  let component: SocialLinksComponent;
  let fixture: ComponentFixture<SocialLinksComponent>;

  const contact: Contact = {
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
    fixture.componentRef.setInput('contact', contact);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renderiza los enlaces con los datos de contacto', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a.linkedin')?.getAttribute('href')).toBe(contact.linkedin);
    expect(compiled.querySelector('a.github')?.getAttribute('href')).toBe(contact.github);
    expect(compiled.querySelector('a.cv')?.getAttribute('href')).toBe(contact.cv);
    expect(compiled.querySelector('a.email')?.getAttribute('href')).toBe(`mailto:${contact.correo}`);
  });

  it('los enlaces externos usan rel="noopener noreferrer" y los iconos son decorativos', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelectorAll('a[target="_blank"]').forEach((a) => {
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
    const icons = compiled.querySelectorAll('nex-icon, app-brand-icon');
    expect(icons.length).toBeGreaterThan(0);
    icons.forEach((icon) => {
      expect(icon.getAttribute('aria-hidden')).toBe('true');
    });
    expect(compiled.querySelector('button.copy-email')?.getAttribute('aria-label')).toBeTruthy();
  });

  it('copyToClipboard muestra la confirmación y la oculta pasado el tiempo', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

    await component.copyToClipboard(contact.correo);
    fixture.detectChanges();

    const confirmation = (fixture.nativeElement as HTMLElement).querySelector('.copy-confirmation') as HTMLElement;
    expect(writeText).toHaveBeenCalledWith(contact.correo);
    expect(component.copied()).toBe(true);
    expect(confirmation.classList).toContain('visible');
    expect(confirmation.textContent).toContain('¡Correo copiado!');

    vi.advanceTimersByTime(SocialLinksComponent.CONFIRMATION_MS);
    fixture.detectChanges();
    expect(component.copied()).toBe(false);
    expect(confirmation.classList).not.toContain('visible');
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, 'clipboard');
  });
});
