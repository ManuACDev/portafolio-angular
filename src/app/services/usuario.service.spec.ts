import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { UsuarioService } from './usuario.service';
import { FirestoreService } from './firestore.service';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let firestore: jasmine.SpyObj<FirestoreService>;

  beforeEach(() => {
    firestore = jasmine.createSpyObj<FirestoreService>('FirestoreService', [
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getDocumentById.and.returnValue(of({}));

    TestBed.configureTestingModule({
      providers: [{ provide: FirestoreService, useValue: firestore }],
    });
    service = TestBed.inject(UsuarioService);
  });

  it('getContacto lee Usuario/Contacto', () => {
    service.getContacto().subscribe();
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Contacto');
  });

  it('getSobremi lee Usuario/Sobremi', () => {
    service.getSobremi().subscribe();
    expect(firestore.getDocumentById).toHaveBeenCalledWith('Usuario', 'Sobremi');
  });
});
