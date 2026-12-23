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
