import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { ProjectsComponent } from './projects.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Project } from '../../../core/models/project.model';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;
  let firestore: MockedObject<FirestoreService>;

  // Devuelve una copia nueva en cada llamada: el componente ordena el array en sitio.
  const datos = (): Project[] => [
    {
      id: 1,
      nombre: 'Proyecto antiguo',
      img: 'a.png',
      descripcion: 'Primer proyecto',
      botonVideo: { activo: false },
      botonDemo: { activo: false },
      botonCodigo: { activo: true, url: 'https://example.com/codigo-1' },
    },
    {
      id: 2,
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
    firestore.getCollection.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('pide la colección Proyectos y la ordena por id descendente', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getProjects();

    expect(firestore.getCollection).toHaveBeenCalledWith('Proyectos');
    expect(component.projects().map((item) => item.id)).toEqual([2, 1]);
  });

  it('renderiza un elemento por cada registro, en orden', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getProjects();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const textos = Array.from(compiled.querySelectorAll('.project-info h3')).map((el) =>
      el.textContent?.trim(),
    );
    expect(textos).toEqual(['Proyecto reciente', 'Proyecto antiguo']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', async () => {
    const error = new Error('sin conexión');
    firestore.getCollection.mockReturnValue(throwError(() => error));
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await component.getProjects();

    expect(component.projects()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener los proyectos: ', error);
  });

  it('muestra solo los botones activos de cada proyecto', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getProjects();
    fixture.detectChanges();

    const [reciente, antiguo] = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.project'),
    );
    expect(reciente.querySelector('.btn-codigo')).toBeNull();
    expect(reciente.querySelector('.btn-demo')?.getAttribute('href')).toBe(
      'https://example.com/demo-2',
    );
    expect(reciente.querySelector('.btn-video')?.getAttribute('href')).toBe(
      'https://example.com/video-2',
    );
    expect(antiguo.querySelector('.btn-codigo')?.getAttribute('href')).toBe(
      'https://example.com/codigo-1',
    );
    expect(antiguo.querySelector('.btn-demo')).toBeNull();
    expect(antiguo.querySelector('.btn-video')).toBeNull();
  });
});
