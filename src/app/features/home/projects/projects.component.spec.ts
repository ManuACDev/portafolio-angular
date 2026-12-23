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

  describe('con más proyectos que una página', () => {
    const many = (): Project[] =>
      Array.from({ length: 8 }, (_, i) => ({ ...data()[0], id: String(i + 1), nombre: `Proyecto ${i + 1}` }));
    const names = (el: HTMLElement) => Array.from(el.querySelectorAll('app-project-card h3')).map((n) => n.textContent?.trim());

    it('enseña los 6 primeros con paginador', () => {
      const compiled = render(of(many()));

      expect(names(compiled)).toEqual(['Proyecto 8', 'Proyecto 7', 'Proyecto 6', 'Proyecto 5', 'Proyecto 4', 'Proyecto 3']);
      expect(compiled.querySelector('nex-paginator')).not.toBeNull();
    });

    it('la segunda página enseña el resto', () => {
      const compiled = render(of(many()));
      const component = fixture.componentInstance as unknown as { changePage(c: { offset: number; limit: number; page: number }): void };
      compiled.scrollIntoView = vi.fn();

      component.changePage({ offset: 6, limit: 6, page: 2 });
      fixture.detectChanges();

      expect(names(compiled)).toEqual(['Proyecto 2', 'Proyecto 1']);
      expect(compiled.scrollIntoView).toHaveBeenCalled();
    });

    it('sin más de una página no pinta el paginador', () => {
      expect(render(of(data())).querySelector('nex-paginator')).toBeNull();
    });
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
