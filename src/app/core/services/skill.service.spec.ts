import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { SkillService } from './skill.service';
import { FirestoreService } from './firestore.service';
import { Skill } from '../models/skill.model';

describe('SkillService', () => {
  let service: SkillService;
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById']);

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(SkillService);
  });

  it('getSkills: pide la colección Tecnologias y la ordena por id', async () => {
    const items = [{ id: 2 }, { id: 3 }, { id: 1 }] as Skill[];
    firestore.getCollection.mockReturnValue(of(items));

    const result = await lastValueFrom(service.getSkills());

    expect(firestore.getCollection).toHaveBeenCalledWith('Tecnologias');
    expect(result.map((item) => item.id)).toEqual([1, 2, 3]);
    expect(items.map((item) => item.id)).toEqual([2, 3, 1]);
  });
});
