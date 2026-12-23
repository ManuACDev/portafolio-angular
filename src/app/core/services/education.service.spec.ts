import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { EducationService } from './education.service';
import { FirestoreService } from './firestore.service';
import { Education } from '../models/education.model';

describe('EducationService', () => {
  let service: EducationService;
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById']);

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(EducationService);
  });

  it('getEducation: pide la colección Formaciones y la ordena por id', async () => {
    const items = [{ id: '2' }, { id: '10' }, { id: '1' }] as unknown as Education[];
    firestore.getCollection.mockReturnValue(of(items));

    const result = await lastValueFrom(service.getEducation());

    expect(firestore.getCollection).toHaveBeenCalledWith('Formaciones');
    expect(result.map((item) => item.id)).toEqual(['10', '2', '1']);
    expect(items.map((item) => item.id)).toEqual(['2', '10', '1']);
  });
});
