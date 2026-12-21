import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore/lite';

import { FirestoreService } from './firestore.service';

describe('FirestoreService', () => {
  let service: FirestoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Instancia falsa de Firestore: el test no debe conectarse a Firebase.
      providers: [{ provide: Firestore, useValue: {} }],
    });
    service = TestBed.inject(FirestoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
