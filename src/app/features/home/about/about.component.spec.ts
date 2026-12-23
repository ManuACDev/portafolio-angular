import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { AboutComponent } from './about.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Contact } from '../../../core/models/contact.model';
import { About } from '../../../core/models/about.model';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;
  let firestore: MockedObject<FirestoreService>;

  const contact: Contact = {
    avatar: 'avatar.png',
    linkedin: 'https://example.com/linkedin',
    github: 'https://example.com/github',
    correo: 'persona@example.com',
    cv: 'https://example.com/cv.pdf',
    localizacion: { ciudad: 'Ciudad', comunidad: 'Comunidad' },
  };
  const about: About = { desc: 'Descripción de prueba', img: 'perfil.png' };

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getDocumentById.mockImplementation(
      (_collection: string, docId: string) =>
        (docId === 'Contacto' ? of(contact) : of(about)) as Observable<never>,
    );

    await TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('lee los documentos Contacto y Sobremi de la colección Usuario', () => {
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Contacto');
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Sobremi');
  });

  it('renderiza la cabecera y el detalle con los datos de Firestore', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img.avatar')?.getAttribute('src')).toBe(contact.avatar);
    expect(compiled.querySelector('.location')?.textContent).toContain('Ciudad, Comunidad');
    expect(compiled.querySelector('.detail-text p')?.textContent?.trim()).toBe(about.desc);
    expect(compiled.querySelector('img.image-right')?.getAttribute('src')).toBe(about.img);
  });

  it('separa la descripción en párrafos y destaca el primero', () => {
    firestore.getDocumentById.mockImplementation(
      (_collection: string, docId: string) =>
        (docId === 'Contacto' ? of(contact) : of({ ...about, desc: 'Uno.\n\nDos.\n\n\nTres.' })) as Observable<never>,
    );
    fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();

    const paragraphs = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.detail-text p'));
    expect(paragraphs.map((p) => p.textContent?.trim())).toEqual(['Uno.', 'Dos.', 'Tres.']);
    const hosts = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.detail-text .detail-paragraph'));
    expect(hosts.map((host) => host.classList.contains('lead'))).toEqual([true, false, false]);
  });

  it('si Firestore falla, registra el error y no pinta nada', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    firestore.getDocumentById.mockReturnValue(throwError(() => new Error('fallo')));

    fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();

    expect(consoleError).toHaveBeenCalledTimes(2);
    expect((fixture.nativeElement as HTMLElement).querySelector('img')).toBeNull();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('nex-banner')).toHaveLength(2);
    consoleError.mockRestore();
  });
});
