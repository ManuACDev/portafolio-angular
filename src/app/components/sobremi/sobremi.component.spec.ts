import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { SobremiComponent } from './sobremi.component';
import { FirestoreService } from '../../services/firestore.service';
import { Contacto } from '../../models/contacto.model';
import { Sobremi } from '../../models/sobremi.model';

describe('SobremiComponent', () => {
  let component: SobremiComponent;
  let fixture: ComponentFixture<SobremiComponent>;
  let firestore: MockedObject<FirestoreService>;

  const contacto: Contacto = {
    avatar: 'avatar.png',
    linkedin: 'https://example.com/linkedin',
    github: 'https://example.com/github',
    correo: 'persona@example.com',
    cv: 'https://example.com/cv.pdf',
    localizacion: { ciudad: 'Ciudad', comunidad: 'Comunidad' },
  };
  const sobremi: Sobremi = { desc: 'Descripción de prueba', img: 'perfil.png' };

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
      imports: [SobremiComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(SobremiComponent);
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
    expect(compiled.querySelector('img.avatar')?.getAttribute('src')).toBe(contacto.avatar);
    expect(compiled.querySelector('.localizacion')?.textContent).toContain('Ciudad, Comunidad');
    expect(compiled.querySelector('.detalle-texto p')?.textContent?.trim()).toBe(sobremi.desc);
    expect(compiled.querySelector('img.imagen-derecha')?.getAttribute('src')).toBe(sobremi.img);
  });
});
