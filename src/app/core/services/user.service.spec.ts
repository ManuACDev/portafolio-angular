import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { createSpyObj } from '../../testing/test-doubles';

import { UserService } from './user.service';
import { FirestoreService } from './firestore.service';

describe('UserService', () => {
  let service: UserService;
  let firestore: MockedObject<FirestoreService>;

  beforeEach(() => {
    firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getDocumentById.mockReturnValue(of({}));

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(UserService);
  });

  it('getContact lee Usuario/Contacto', () => {
    service.getContact().subscribe();
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Contacto');
  });

  it('getAbout lee Usuario/Sobremi', () => {
    service.getAbout().subscribe();
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Sobremi');
  });
});
