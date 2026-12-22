import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { ContactComponent } from './contact.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Contact } from '../../../core/models/contact.model';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let firestore: MockedObject<FirestoreService>;

  const contact: Contact = {
    avatar: 'avatar.png',
    linkedin: 'https://example.com/linkedin',
    github: 'https://example.com/github',
    correo: 'persona@example.com',
    cv: 'https://example.com/cv.pdf',
    localizacion: { ciudad: 'Ciudad', comunidad: 'Comunidad' },
  };

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getDocumentById.mockReturnValue(of(contact));

    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('lee el documento Usuario/Contacto', () => {
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Contacto');
  });

  it('renderiza los enlaces de contacto con los datos de Firestore', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.linkedin a')?.getAttribute('href')).toBe(contact.linkedin);
    expect(compiled.querySelector('.github a')?.getAttribute('href')).toBe(contact.github);
    expect(compiled.querySelector('.cv a')?.getAttribute('href')).toBe(contact.cv);
    const emailLink = compiled.querySelector('.email a');
    expect(emailLink?.getAttribute('href')).toBe(`mailto:${contact.correo}`);
    expect(emailLink?.textContent).toContain(contact.correo);
  });

  it('si Firestore falla, registra el error y no pinta los enlaces', () => {
    const error = new Error('sin conexión');
    firestore.getDocumentById.mockReturnValue(throwError(() => error));
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const failed = TestBed.createComponent(ContactComponent);
    failed.detectChanges();

    expect(failed.nativeElement.querySelector('app-social-links')).toBeNull();
    expect(failed.nativeElement.querySelector('nex-banner')).not.toBeNull();
    expect(consoleError).toHaveBeenCalledWith('Error al obtener el contacto: ', error);
  });
});
