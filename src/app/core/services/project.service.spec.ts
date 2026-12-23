import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { ProjectService } from './project.service';
import { FirestoreService } from './firestore.service';
import { Project } from '../models/project.model';

describe('ProjectService', () => {
  let service: ProjectService;
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById']);

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(ProjectService);
  });

  it('getProjects: pide la colección Proyectos y la ordena por id', async () => {
    const items = [{ id: '2' }, { id: '10' }, { id: '1' }] as unknown as Project[];
    firestore.getCollection.mockReturnValue(of(items));

    const result = await lastValueFrom(service.getProjects());

    expect(firestore.getCollection).toHaveBeenCalledWith('Proyectos');
    expect(result.map((item) => item.id)).toEqual(['10', '2', '1']);
    expect(items.map((item) => item.id)).toEqual(['2', '10', '1']);
  });
});
