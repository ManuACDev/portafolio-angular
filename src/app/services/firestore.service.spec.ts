import { TestBed } from '@angular/core/testing';
import { deleteApp, FirebaseApp, initializeApp } from '@angular/fire/app';
import { Firestore, getFirestore } from '@angular/fire/firestore/lite';
import { lastValueFrom } from 'rxjs';
import type { MockInstance } from 'vitest';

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
  let consoleError: MockInstance;

  const responder = (cuerpo: unknown, status = 200) =>
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(new Response(JSON.stringify(cuerpo), { status })),
    );

  beforeEach(() => {
    app = initializeApp({ apiKey: 'demo', projectId: 'demo-test' }, `test-${Date.now()}-${Math.random()}`);
    TestBed.configureTestingModule({
      providers: [
        { provide: FirestoreService, useClass: FirestoreService },
        { provide: Firestore, useFactory: () => getFirestore(app) },
      ],
    });
    service = TestBed.inject(FirestoreService);
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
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

    await expect(lastValueFrom(service.getCollection<Item>('Otra'))).rejects.toThrow();
    expect(consoleError).toHaveBeenCalledWith('Error al obtener la colección:', expect.anything());
  });

  it('getDocumentById devuelve el documento con su id', async () => {
    responder([{ found: documento('Usuario', 'Contacto', 'Manuel'), readTime: NOW }]);

    const item = await lastValueFrom(service.getDocumentById<Item>('Usuario', 'Contacto'));

    expect(item).toEqual({ id: 'Contacto', titulo: 'Manuel' });
  });

  it('getDocumentById falla si el documento no existe', async () => {
    responder([{ missing: `${DOCS}/Usuario/Nada`, readTime: NOW }]);

    await expect(lastValueFrom(service.getDocumentById<Item>('Usuario', 'Nada'))).rejects.toThrow(
      'Document does not exist',
    );
    expect(consoleError).toHaveBeenCalledWith('Error al obtener el documento:', expect.anything());
  });

  it('getDocumentById registra el error de Firestore y lo propaga', async () => {
    responder({ error: { code: 403, message: 'denegado', status: 'PERMISSION_DENIED' } }, 403);

    await expect(lastValueFrom(service.getDocumentById<Item>('Usuario', 'Contacto'))).rejects.toThrow();
    expect(consoleError).toHaveBeenCalledWith('Error al obtener el documento:', expect.anything());
  });
});
