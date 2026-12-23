import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { ProjectsComponent } from './projects.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Project } from '../../../core/models/project.model';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let firestore: MockedObject<FirestoreService>;

  const data = (): Project[] => [
    {
      id: '1',
      nombre: 'Proyecto antiguo',
      img: 'a.png',
      descripcion: 'Primer proyecto',
      botonVideo: { activo: false },
      botonDemo: { activo: false },
      botonCodigo: { activo: true, url: 'https://example.com/codigo-1' },
    },
    {
      id: '2',
      nombre: 'Proyecto reciente',
      img: 'b.png',
      descripcion: 'Segundo proyecto',
      botonVideo: { activo: true, video: 'https://example.com/video-2' },
      botonDemo: { activo: true, url: 'https://example.com/demo-2' },
      botonCodigo: { activo: false },
    },
  ];

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);

    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();
  });

  const render = (source: Observable<Project[]>) => {
    firestore.getCollection.mockReturnValue(source);
    fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('should create', () => {
    render(of([]));
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pide la colección Proyectos y la ordena por id descendente', () => {
    render(of(data()));

    expect(firestore.getCollection).toHaveBeenCalledWith('Proyectos');
    expect(fixture.componentInstance.projects.data().map((item) => item.id)).toEqual(['2', '1']);
  });

  it('renderiza un elemento por cada registro, en orden', () => {
    const compiled = render(of(data()));

    const texts = Array.from(compiled.querySelectorAll('app-project-card h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(texts).toEqual(['Proyecto reciente', 'Proyecto antiguo']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', () => {
    const error = new Error('sin conexión');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(throwError(() => error));

    expect(fixture.componentInstance.projects.data()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener los proyectos: ', error);
    expect((fixture.nativeElement as HTMLElement).querySelector('nex-banner')).not.toBeNull();
  });
});
