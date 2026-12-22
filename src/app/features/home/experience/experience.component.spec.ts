import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { ExperienceComponent } from './experience.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Experience } from '../../../core/models/experience.model';

describe('ExperienceComponent', () => {
  let fixture: ComponentFixture<ExperienceComponent>;
  let firestore: MockedObject<FirestoreService>;

  const data = (): Experience[] => [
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

    await TestBed.configureTestingModule({
      imports: [ExperienceComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();
  });

  const render = (source: Observable<Experience[]>) => {
    firestore.getCollection.mockReturnValue(source);
    fixture = TestBed.createComponent(ExperienceComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('should create', () => {
    render(of([]));
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pide la colección Experiencias y la ordena por id descendente', () => {
    render(of(data()));

    expect(firestore.getCollection).toHaveBeenCalledWith('Experiencias');
    expect(fixture.componentInstance.experiences.data().map((item) => item.id)).toEqual([2, 1]);
  });

  it('renderiza un elemento por cada registro, en orden', () => {
    const compiled = render(of(data()));

    const texts = Array.from(compiled.querySelectorAll('.timeline-content h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(texts).toEqual(['Desarrollador', 'Becario']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', () => {
    const error = new Error('sin conexión');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(throwError(() => error));

    expect(fixture.componentInstance.experiences.data()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las experiencias: ', error);
    expect((fixture.nativeElement as HTMLElement).querySelector('nex-banner')).not.toBeNull();
    consoleError.mockRestore();
  });
});
