import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { EducationComponent } from './education.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Education } from '../../../core/models/education.model';

describe('EducationComponent', () => {
  let fixture: ComponentFixture<EducationComponent>;
  let firestore: MockedObject<FirestoreService>;

  const data = (): Education[] => [
    {
      id: '1',
      academia: 'Instituto A',
      img: 'a.png',
      grado: 'Grado Medio',
      ubicacion: 'Madrid',
      fechaInicio: '2018',
      fechaFin: '2020',
      aptitudes: ['Redes'],
    },
    {
      id: '2',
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

    await TestBed.configureTestingModule({
      imports: [EducationComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();
  });

  const render = (source: Observable<Education[]>) => {
    firestore.getCollection.mockReturnValue(source);
    fixture = TestBed.createComponent(EducationComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('should create', () => {
    render(of([]));
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pide la colección Formaciones y la ordena por id descendente', () => {
    render(of(data()));

    expect(firestore.getCollection).toHaveBeenCalledWith('Formaciones');
    expect(fixture.componentInstance.education.data().map((item) => item.id)).toEqual(['2', '1']);
  });

  it('renderiza un elemento por cada registro, en orden', () => {
    const compiled = render(of(data()));

    const texts = Array.from(compiled.querySelectorAll('.timeline-content h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(texts).toEqual(['Grado Superior', 'Grado Medio']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', () => {
    const error = new Error('sin conexión');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(throwError(() => error));

    expect(fixture.componentInstance.education.data()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las formaciones: ', error);
    expect((fixture.nativeElement as HTMLElement).querySelector('nex-banner')).not.toBeNull();
    consoleError.mockRestore();
  });

  it('separa las aptitudes agrupadas en una etiqueta por cada una', () => {
    render(of([]));

    expect(fixture.componentInstance.tagsOf(['Java, SQL', ' Git ', ''])).toEqual(['Java', 'SQL', 'Git']);
  });
});
