import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { EducationComponent } from './education.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Education } from '../../../core/models/education.model';

describe('EducationComponent', () => {
  let component: EducationComponent;
  let fixture: ComponentFixture<EducationComponent>;
  let firestore: MockedObject<FirestoreService>;

  // Devuelve una copia nueva en cada llamada: el componente ordena el array en sitio.
  const datos = (): Education[] => [
    {
      id: 1,
      academia: 'Instituto A',
      img: 'a.png',
      grado: 'Grado Medio',
      ubicacion: 'Madrid',
      fechaInicio: '2018',
      fechaFin: '2020',
      aptitudes: ['Redes'],
    },
    {
      id: 2,
      academia: 'Instituto B',
      img: 'b.png',
      grado: 'Grado Superior',
      ubicacion: 'Sevilla',
      fechaInicio: '2020',
      fechaFin: '2022',
      aptitudes: ['Angular', 'Firebase'],
    },
  ];

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getCollection.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [EducationComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(EducationComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('pide la colección Formaciones y la ordena por id descendente', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getEducation();

    expect(firestore.getCollection).toHaveBeenCalledWith('Formaciones');
    expect(component.education().map((item) => item.id)).toEqual([2, 1]);
  });

  it('renderiza un elemento por cada registro, en orden', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getEducation();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const textos = Array.from(compiled.querySelectorAll('.timeline-content h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(textos).toEqual(['Grado Superior', 'Grado Medio']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', async () => {
    const error = new Error('sin conexión');
    firestore.getCollection.mockReturnValue(throwError(() => error));
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await component.getEducation();

    expect(component.education()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las formaciones: ', error);
  });
});
