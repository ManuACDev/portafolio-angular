import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { AboutComponent } from './about.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Contact } from '../../../core/models/contact.model';
import { About } from '../../../core/models/about.model';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;
  let firestore: MockedObject<FirestoreService>;

  const contacto: Contact = {
    avatar: 'avatar.png',
    linkedin: 'https://example.com/linkedin',
    github: 'https://example.com/github',
    correo: 'persona@example.com',
    cv: 'https://example.com/cv.pdf',
    localizacion: { ciudad: 'Ciudad', comunidad: 'Comunidad' },
  };
  const sobremi: About = { desc: 'Descripción de prueba', img: 'perfil.png' };

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getDocumentById.mockImplementation(
      (_coleccion: string, docId: string) =>
        (docId === 'Contacto' ? of(contacto) : of(sobremi)) as Observable<never>,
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

  it('lee los documentos Contact y About de la colección Usuario', () => {
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Contacto');
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Sobremi');
  });

  it('renderiza la cabecera y el detalle con los datos de Firestore', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img.avatar')?.getAttribute('src')).toBe(contacto.avatar);
    expect(compiled.querySelector('.localizacion')?.textContent).toContain('Ciudad, Comunidad');
    expect(compiled.querySelector('.detalle-texto p')?.textContent?.trim()).toBe(sobremi.desc);
    expect(compiled.querySelector('img.imagen-derecha')?.getAttribute('src')).toBe(sobremi.img);
  });
});
