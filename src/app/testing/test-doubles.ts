import { Provider } from '@angular/core';
import { EMPTY, of } from 'rxjs';
import { MockedObject } from 'vitest';
import { FirestoreService } from '../core/services/firestore.service';

export function createSpyObj<T>(methods: (keyof T & string)[]): MockedObject<T> {
  return Object.fromEntries(methods.map(method => [method, vi.fn()])) as unknown as MockedObject<T>;
}

function createFirestoreDouble(): MockedObject<FirestoreService> {
  const double = createSpyObj<FirestoreService>(['getCollection', 'getDocumentById']);
  double.getCollection.mockReturnValue(of([]));
  double.getDocumentById.mockReturnValue(EMPTY);
  return double;
}

// Un doble por cada servicio que llame a Firebase
export function provideTestDoubles(): Provider[] {
  return [{ provide: FirestoreService, useFactory: createFirestoreDouble }];
}
