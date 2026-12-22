import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { ExperienceService } from './experience.service';
import { FirestoreService } from './firestore.service';
import { Experience } from '../models/experience.model';

describe('ExperienceService', () => {
  let service: ExperienceService;
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById']);

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(ExperienceService);
  });

  it('getExperiences: pide la colección Experiencias y la ordena por id', async () => {
    const items = [{ id: 2 }, { id: 3 }, { id: 1 }] as Experience[];
    firestore.getCollection.mockReturnValue(of(items));

    const result = await lastValueFrom(service.getExperiences());

    expect(firestore.getCollection).toHaveBeenCalledWith('Experiencias');
    expect(result.map((item) => item.id)).toEqual([3, 2, 1]);
    expect(items.map((item) => item.id)).toEqual([2, 3, 1]);
  });
});
