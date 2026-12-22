import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { ContactoComponent } from './contacto.component';
import { FirestoreService } from '../../services/firestore.service';
import { Contacto } from '../../models/contacto.model';

describe('ContactoComponent', () => {
  let component: ContactoComponent;
  let fixture: ComponentFixture<ContactoComponent>;
  let firestore: MockedObject<FirestoreService>;

  const contacto: Contacto = {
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
    firestore.getDocumentById.mockReturnValue(of(contacto));

    await TestBed.configureTestingModule({
      imports: [ContactoComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactoComponent);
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
    expect(compiled.querySelector('a.linkedin')?.getAttribute('href')).toBe(contacto.linkedin);
    expect(compiled.querySelector('a.github')?.getAttribute('href')).toBe(contacto.github);
    expect(compiled.querySelector('a.cv')?.getAttribute('href')).toBe(contacto.cv);
    const correo = compiled.querySelector('a.correo');
    expect(correo?.getAttribute('href')).toBe(`mailto:${contacto.correo}`);
    expect(correo?.textContent).toContain(contacto.correo);
  });
});
