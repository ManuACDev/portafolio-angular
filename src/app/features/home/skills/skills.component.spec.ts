import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../../testing/test-doubles';

import { SkillsComponent } from './skills.component';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Skill } from '../../../core/models/skill.model';

describe('SkillsComponent', () => {
  let component: SkillsComponent;
  let fixture: ComponentFixture<SkillsComponent>;
  let firestore: MockedObject<FirestoreService>;

  // Devuelve una copia nueva en cada llamada: el componente ordena el array en sitio.
  const datos = (): Skill[] => [
    { id: 3, titulo: 'Firebase', img: 'firebase.png' },
    { id: 1, titulo: 'Angular', img: 'angular.png' },
    { id: 2, titulo: 'TypeScript', img: 'typescript.png' },
  ];

  beforeEach(async () => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getCollection.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [SkillsComponent],
      providers: [{ provide: FirestoreService, useValue: firestore }],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('pide la colección Tecnologias y la ordena por id ascendente', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getSkills();

    expect(firestore.getCollection).toHaveBeenCalledWith('Tecnologias');
    expect(component.skills().map((item) => item.id)).toEqual([1, 2, 3]);
  });

  it('renderiza un elemento por cada registro, en orden', async () => {
    firestore.getCollection.mockReturnValue(of(datos()));

    await component.getSkills();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const textos = Array.from(compiled.querySelectorAll('.skill p')).map((el) =>
      el.textContent?.trim(),
    );
    expect(textos).toEqual(['Angular', 'TypeScript', 'Firebase']);
  });

  it('si Firestore falla, registra el error y deja la lista vacía', async () => {
    const error = new Error('sin conexión');
    firestore.getCollection.mockReturnValue(throwError(() => error));
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await component.getSkills();

    expect(component.skills()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error al obtener las tecnologías: ', error);
  });
});
