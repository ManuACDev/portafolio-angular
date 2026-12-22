import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { ExperienceComponent } from './experience.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Experience } from '../../../core/models/experience.model';

describe('ExperienceComponent', () => {
  let component: ExperienceComponent;
  let fixture: ComponentFixture<ExperienceComponent>;
  let firestore: MockedObject<FirestoreService>;

  // Devuelve una copia nueva en cada llamada: el componente ordena el array en sitio.
  const datos = (): Experience[] => [
    {
      id: 1,
      empresa: 'Empresa A',
      img: 'a.png',
      puesto: 'Becario',
      ubicacion: 'Madrid',
      fechaInicio: '2021',
      fechaFin: '2022',
      responsabilidades: ['Soporte'],
    },
    {
      id: 2,
      empresa: 'Empresa B',
      img: 'b.png',
      puesto: 'Desarrollador',
      ubicacion: 'Remoto',
      fechaInicio: '2022',
      fechaFin: 'Actualidad',
      proyecto: 'Portal',
      descripcion: 'Desarrollo web',
      responsabilidades: ['Frontend', 'Backend'],
    },
  ];

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getCollection.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [ExperienceComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('pide la colección Experiencias y la ordena por id descendente', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getExperiences();

    expect(firestore.getCollection).toHaveBeenCalledWith('Experiencias');
    expect(component.experiences().map((item) => item.id)).toEqual([2, 1]);
  });

  it('renderiza un elemento por cada registro, en orden', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getExperiences();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const textos = Array.from(compiled.querySelectorAll('.job-details h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(textos).toEqual(['Desarrollador', 'Becario']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', async () => {
    const error = new Error('sin conexión');
    firestore.getCollection.mockReturnValue(throwError(() => error));
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await component.getExperiences();

    expect(component.experiences()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las experiencias: ', error);
  });
});
