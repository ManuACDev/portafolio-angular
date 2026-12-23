import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { Education } from '../models/education.model';
import { Skill } from '../models/skill.model';
import { createSpyObj } from '../../testing/test-doubles';
import { EducationService } from './education.service';
import { FirestoreService } from './firestore.service';
import { SkillService } from './skill.service';

describe('ContentService', () => {
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById', 'documentExists', 'setDocument', 'deleteDocument']);
    firestore.documentExists.mockResolvedValue(false);
    firestore.setDocument.mockResolvedValue();
    firestore.deleteDocument.mockResolvedValue();
    TestBed.configureTestingModule({ providers: [{ provide: FirestoreService, useValue: firestore }] });
  });

  describe('create', () => {
    it('guarda con id siguiente al mayor y el nombre como id de documento (id numérico)', async () => {
      firestore.getCollection.mockReturnValue(of([{ id: 3 }, { id: 7 }] as Skill[]));

      const created = await TestBed.inject(SkillService).create({ titulo: 'Rust Lang', img: 'x.png' }, 'Rust Lang');

      expect(firestore.setDocument).toHaveBeenCalledWith('Tecnologias', 'RustLang', { titulo: 'Rust Lang', img: 'x.png', id: 8 });
      expect(created).toEqual({ titulo: 'Rust Lang', img: 'x.png', id: 8, docId: 'RustLang' });
    });

    it('guarda el id como texto en las colecciones que lo usan así', async () => {
      firestore.getCollection.mockReturnValue(of([{ id: '1' }, { id: '2' }] as unknown as Education[]));

      await TestBed.inject(EducationService).create({ academia: 'A' } as Omit<Education, 'id' | 'docId'>, 'Máster IA');

      expect(firestore.setDocument).toHaveBeenCalledWith('Formaciones', 'MasterIA', { academia: 'A', id: '3' });
    });

    it('empieza en 1 si la colección está vacía', async () => {
      firestore.getCollection.mockReturnValue(of([]));

      await TestBed.inject(SkillService).create({ titulo: 'Git', img: '' }, 'Git');

      expect(firestore.setDocument).toHaveBeenCalledWith('Tecnologias', 'Git', { titulo: 'Git', img: '', id: 1 });
    });

    it('añade un número si el id de documento ya existe', async () => {
      firestore.getCollection.mockReturnValue(of([]));
      firestore.documentExists.mockImplementation(async (_collection, id) => id === 'Git' || id === 'Git2');

      await TestBed.inject(SkillService).create({ titulo: 'Git', img: '' }, 'Git');

      expect(firestore.setDocument).toHaveBeenCalledWith('Tecnologias', 'Git3', expect.anything());
    });

    it('usa un id genérico si el nombre no tiene caracteres válidos', async () => {
      firestore.getCollection.mockReturnValue(of([]));

      await TestBed.inject(SkillService).create({ titulo: '¿?', img: '' }, '¿?');

      expect(firestore.setDocument).toHaveBeenCalledWith('Tecnologias', 'Item', expect.anything());
    });
  });

  describe('update', () => {
    it('reemplaza el documento sin el id de documento', async () => {
      const skill = { id: 2, docId: 'Angular', titulo: 'Angular 21', img: 'a.png' } as Skill;

      await TestBed.inject(SkillService).update(skill);

      expect(firestore.setDocument).toHaveBeenCalledWith('Tecnologias', 'Angular', { id: 2, titulo: 'Angular 21', img: 'a.png' });
    });

    it('falla si el elemento no tiene id de documento', () => {
      expect(() => TestBed.inject(SkillService).update({ id: 2 } as Skill)).toThrow('id de documento');
    });
  });

  describe('remove', () => {
    it('borra el documento por su id de documento', async () => {
      await TestBed.inject(SkillService).remove({ id: 2, docId: 'Angular' } as Skill);

      expect(firestore.deleteDocument).toHaveBeenCalledWith('Tecnologias', 'Angular');
    });

    it('falla si el elemento no tiene id de documento', () => {
      expect(() => TestBed.inject(SkillService).remove({ id: 2 } as Skill)).toThrow('id de documento');
    });
  });
});
