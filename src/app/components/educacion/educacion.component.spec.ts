import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { EducacionComponent } from './educacion.component';
import { FirestoreService } from '../../services/firestore.service';
import { Formacion } from '../../models/formacion.model';

describe('EducacionComponent', () => {
  let component: EducacionComponent;
  let fixture: ComponentFixture<EducacionComponent>;
  let firestore: MockedObject<FirestoreService>;

  // Devuelve una copia nueva en cada llamada: el componente ordena el array en sitio.
  const datos = (): Formacion[] => [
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
      imports: [EducacionComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(EducacionComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('pide la colección Formaciones y la ordena por id descendente', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getFormacion();

    expect(firestore.getCollection).toHaveBeenCalledWith('Formaciones');
    expect(component.formaciones().map((item) => item.id)).toEqual([2, 1]);
  });

  it('renderiza un elemento por cada registro, en orden', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getFormacion();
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

    await component.getFormacion();

    expect(component.formaciones()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las formaciones: ', error);
  });
});
