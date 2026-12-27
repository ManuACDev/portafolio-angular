import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { vi, type MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { SkillsComponent } from './skills.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Skill } from '../../../core/models/skill.model';
import { EditorService } from '../../../core/services/editor.service';

describe('SkillsComponent', () => {
  let fixture: ComponentFixture<SkillsComponent>;
  let firestore: MockedObject<FirestoreService>;

  const data = (): Skill[] => [
    { id: 3, titulo: 'Firebase', img: 'firebase.png' },
    { id: 1, titulo: 'Angular', img: 'angular.png' },
    { id: 2, titulo: 'TypeScript', img: 'typescript.png' },
  ];

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);

    await TestBed.configureTestingModule({
      imports: [SkillsComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();
  });

  const render = (source: Observable<Skill[]>) => {
    firestore.getCollection.mockReturnValue(source);
    fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('should create', () => {
    render(of([]));
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pide la colección Tecnologias y la ordena por id ascendente', () => {
    render(of(data()));

    expect(firestore.getCollection).toHaveBeenCalledWith('Tecnologias');
    expect(fixture.componentInstance.skills.data().map((item) => item.id)).toEqual([1, 2, 3]);
  });

  it('renderiza un elemento por cada registro, en orden', () => {
    const compiled = render(of(data()));

    const texts = Array.from(compiled.querySelectorAll('app-skill-card p')).map((el) =>
      el.textContent?.trim(),
    );
    expect(texts).toEqual(['Angular', 'TypeScript', 'Firebase']);
  });

  describe('con más tecnologías que una página', () => {
    const many = (): Skill[] =>
      Array.from({ length: 11 }, (_, i) => ({ id: i + 1, titulo: `Tecnología ${i + 1}`, img: 'logo.png' }));
    const names = (el: HTMLElement) => Array.from(el.querySelectorAll('app-skill-card p')).map((n) => n.textContent?.trim());

    it('enseña las 9 primeras con paginador', () => {
      const compiled = render(of(many()));

      expect(names(compiled)).toHaveLength(9);
      expect(names(compiled)[0]).toBe('Tecnología 1');
      expect(compiled.querySelector('nex-paginator')).not.toBeNull();
    });

    it('la segunda página enseña el resto', () => {
      const compiled = render(of(many()));
      const component = fixture.componentInstance as unknown as { changePage(c: { offset: number; limit: number; page: number }): void };
      compiled.scrollIntoView = vi.fn();

      component.changePage({ offset: 9, limit: 9, page: 2 });
      fixture.detectChanges();

      expect(names(compiled)).toEqual(['Tecnología 10', 'Tecnología 11']);
      expect(compiled.scrollIntoView).toHaveBeenCalled();
    });

    it('en pantallas estrechas enseña 8 por página', () => {
      vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }));

      expect(names(render(of(many())))).toHaveLength(8);

      vi.unstubAllGlobals();
    });

    it('sin más de una página no pinta el paginador', () => {
      expect(render(of(data())).querySelector('nex-paginator')).toBeNull();
    });
  });

  it('si Firestore falla, registra el error y deja la lista vacía', () => {
    const error = new Error('sin conexión');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(throwError(() => error));

    expect(fixture.componentInstance.skills.data()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las tecnologías: ', error);
    expect((fixture.nativeElement as HTMLElement).querySelector('nex-banner')).not.toBeNull();
  });

  it('vuelve a pedir las tecnologías cuando el editor avisa de un cambio', () => {
    render(of(data()));
    expect(firestore.getCollection).toHaveBeenCalledTimes(1);

    TestBed.inject(EditorService).changed('skills');
    fixture.detectChanges();

    expect(firestore.getCollection).toHaveBeenCalledTimes(2);
  });
});
