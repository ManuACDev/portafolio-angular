import { Provider } from '@angular/core';
import { EMPTY, of } from 'rxjs';
import { MockedObject } from 'vitest';
import { AuthService } from '../core/services/auth.service';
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

function createAuthDouble(): MockedObject<AuthService> {
  const double = createSpyObj<AuthService>(['login', 'logout', 'watch']);
  double.login.mockResolvedValue();
  double.logout.mockResolvedValue();
  double.watch.mockResolvedValue();
  return double;
}

// Un doble por cada servicio que llame a Firebase
export function provideTestDoubles(): Provider[] {
  return [
    { provide: FirestoreService, useFactory: createFirestoreDouble },
    { provide: AuthService, useFactory: createAuthDouble }
  ];
}
