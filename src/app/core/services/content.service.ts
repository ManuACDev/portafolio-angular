import { inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { map } from 'rxjs/operators';
import { toDocId } from '../utils/doc-id';
import { FirestoreService } from './firestore.service';

export interface ContentItem {
  id: number | string;
  img: string;
  // Id del documento en Firestore (p. ej. "BatteryManager"); `id` es solo el orden
  docId?: string;
}

// Lectura y edición de una colección de contenido de la web
export abstract class ContentService<T extends ContentItem> {

  protected abstract readonly collection: string;

  // Hay colecciones que guardan `id` como texto; se respeta al crear
  protected readonly idAsString: boolean = false;

  protected readonly newestFirst: boolean = true;

  protected readonly firestoreService = inject(FirestoreService);

  async create(data: Omit<T, 'id' | 'docId'>, name: string): Promise<T> {
    const items = await firstValueFrom(this.list());
    const nextId = items.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;
    const docId = await this.freeDocId(name);
    const stored = { ...data, id: this.idAsString ? String(nextId) : nextId };

    await this.firestoreService.setDocument(this.collection, docId, stored);
    return { ...stored, docId } as unknown as T;
  }

  update(item: T): Promise<void> {
    const { docId, ...data } = item;
    return this.firestoreService.setDocument(this.collection, this.requireDocId(docId), data);
  }

  remove(item: T): Promise<void> {
    return this.firestoreService.deleteDocument(this.collection, this.requireDocId(item.docId));
  }

  protected list(): Observable<T[]> {
    const direction = this.newestFirst ? -1 : 1;
    return this.firestoreService.getCollection<T>(this.collection).pipe(
      map(items => [...items].sort((a, b) => direction * (Number(a.id) - Number(b.id))))
    );
  }

  // Si el nombre ya existe como id de documento, añade un número
  private async freeDocId(name: string): Promise<string> {
    const base = toDocId(name) || 'Item';
    let candidate = base;
    for (let suffix = 2; await this.firestoreService.documentExists(this.collection, candidate); suffix++) {
      candidate = `${base}${suffix}`;
    }
    return candidate;
  }

  private requireDocId(docId: string | undefined): string {
    if (!docId) {
      throw new Error('El elemento no tiene id de documento.');
    }
    return docId;
  }

}
