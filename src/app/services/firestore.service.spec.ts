import { TestBed } from '@angular/core/testing';
import { deleteApp, FirebaseApp, initializeApp } from '@angular/fire/app';
import { Firestore, getFirestore } from '@angular/fire/firestore/lite';
import { lastValueFrom } from 'rxjs';

import { FirestoreService } from './firestore.service';

interface Item {
  id: string;
  titulo: string;
}

const DOCS = 'projects/demo-test/databases/(default)/documents';
const NOW = '2026-01-01T00:00:00Z';

const documento = (coleccion: string, id: string, titulo: string) => ({
  name: `${DOCS}/${coleccion}/${id}`,
  fields: { titulo: { stringValue: titulo } },
  createTime: NOW,
  updateTime: NOW,
});

describe('FirestoreService', () => {
  let service: FirestoreService;
  let app: FirebaseApp;
  let consoleError: jasmine.Spy;

  const responder = (cuerpo: unknown, status = 200) =>
    spyOn(window, 'fetch').and.callFake(() =>
      Promise.resolve(new Response(JSON.stringify(cuerpo), { status })),
    );

  beforeEach(() => {
    app = initializeApp({ apiKey: 'demo', projectId: 'demo-test' }, `test-${Date.now()}-${Math.random()}`);
    TestBed.configureTestingModule({
      providers: [{ provide: Firestore, useFactory: () => getFirestore(app) }],
    });
    service = TestBed.inject(FirestoreService);
    consoleError = spyOn(console, 'error');
  });

  afterEach(() => deleteApp(app));

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getCollection devuelve cada documento con su id', async () => {
    responder([
      { document: documento('Tecnologias', 'a', 'Angular'), readTime: NOW },
      { document: documento('Tecnologias', 'b', 'Firebase'), readTime: NOW },
    ]);

    const items = await lastValueFrom(service.getCollection<Item>('Tecnologias'));

    expect(items).toEqual([
      { id: 'a', titulo: 'Angular' },
      { id: 'b', titulo: 'Firebase' },
    ]);
  });

  it('getCollection devuelve una lista vacía si la colección no tiene documentos', async () => {
    responder([{ readTime: NOW }]);

    expect(await lastValueFrom(service.getCollection<Item>('Tecnologias'))).toEqual([]);
  });

  it('getCollection registra el error y lo propaga', async () => {
    responder({ error: { code: 403, message: 'denegado', status: 'PERMISSION_DENIED' } }, 403);

    await expectAsync(lastValueFrom(service.getCollection<Item>('Otra'))).toBeRejected();
    expect(consoleError).toHaveBeenCalledWith('Error al obtener la colección:', jasmine.anything());
  });

  it('getDocumentById devuelve el documento con su id', async () => {
    responder([{ found: documento('Usuario', 'Contacto', 'Manuel'), readTime: NOW }]);

    const item = await lastValueFrom(service.getDocumentById<Item>('Usuario', 'Contacto'));

    expect(item).toEqual({ id: 'Contacto', titulo: 'Manuel' });
  });

  it('getDocumentById falla si el documento no existe', async () => {
    responder([{ missing: `${DOCS}/Usuario/Nada`, readTime: NOW }]);

    await expectAsync(lastValueFrom(service.getDocumentById<Item>('Usuario', 'Nada'))).toBeRejectedWithError(
      'Document does not exist',
    );
    expect(consoleError).toHaveBeenCalledWith('Error al obtener el documento:', jasmine.anything());
  });

  it('getDocumentById registra el error de Firestore y lo propaga', async () => {
    responder({ error: { code: 403, message: 'denegado', status: 'PERMISSION_DENIED' } }, 403);

    await expectAsync(lastValueFrom(service.getDocumentById<Item>('Usuario', 'Contacto'))).toBeRejected();
    expect(consoleError).toHaveBeenCalledWith('Error al obtener el documento:', jasmine.anything());
  });
});
