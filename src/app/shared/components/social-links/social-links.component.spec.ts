import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastService } from '@manuacdev/nex-ui';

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
    expect(compiled.querySelector('.linkedin a')?.getAttribute('href')).toBe(contact.linkedin);
    expect(compiled.querySelector('.github a')?.getAttribute('href')).toBe(contact.github);
    expect(compiled.querySelector('.cv a')?.getAttribute('href')).toBe(contact.cv);
    expect(compiled.querySelector('.email a')?.getAttribute('href')).toBe(`mailto:${contact.correo}`);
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
    expect(compiled.querySelector('.copy-email button')?.getAttribute('aria-label')).toBeTruthy();
  });

  describe('copyToClipboard', () => {
    afterEach(() => Reflect.deleteProperty(navigator, 'clipboard'));

    it('copia el correo y avisa con un toast', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
      const toast = TestBed.inject(ToastService);

      await component.copyToClipboard(contact.correo);

      expect(writeText).toHaveBeenCalledWith(contact.correo);
      expect(toast.toasts().map((item) => item.type)).toEqual(['success']);
    });

    it('si falla, registra el error y avisa con un toast de error', async () => {
      const error = new Error('sin permiso');
      const writeText = vi.fn().mockRejectedValue(error);
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      const toast = TestBed.inject(ToastService);

      await component.copyToClipboard(contact.correo);

      expect(consoleError).toHaveBeenCalledWith('Error al intentar copiar al portapapeles: ', error);
      expect(toast.toasts().map((item) => item.type)).toEqual(['error']);
    });
  });
});
