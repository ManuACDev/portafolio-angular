import { Injectable, inject } from '@angular/core';
import { FirebaseApp } from '@angular/fire/app';
import { DocumentReference, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, setDoc } from 'firebase/firestore/lite';
import { Observable, from } from 'rxjs';
import { catchError, map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  // Firestore Lite directo: el módulo de @angular/fire arrastra Auth y App Check al bundle inicial
  private readonly firestore = getFirestore(inject(FirebaseApp));

  // Método para obtener todos los documentos de una colección
  getCollection<T>(collectionPath: string): Observable<T[]> {
    const collectionRef = collection(this.firestore, collectionPath);
    return from(getDocs(collectionRef)).pipe(
      take(1),
      map(querySnapshot => 
        querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          docId: doc.id
        } as T))
      ),
      catchError(error => {
        console.error('Error al obtener la colección:', error);
        throw error;
      })
    );
  }

  // Método para obtener un documento por su ID
  getDocumentById<T>(collectionPath: string, docId: string): Observable<T> {
    const documentReference: DocumentReference = doc(this.firestore, `${collectionPath}/${docId}`);
    return from(getDoc(documentReference)).pipe(
      take(1),
      map(docSnapshot => {
        if (docSnapshot.exists()) {
          return { id: docSnapshot.id, ...docSnapshot.data() } as T;
        } else {
          throw new Error('Document does not exist');
        }
      }),
      catchError(error => {
        console.error('Error al obtener el documento:', error);
        throw error;
      })
    );
  }

  async documentExists(collectionPath: string, docId: string): Promise<boolean> {
    return this.run('comprobar el documento', async () => (await getDoc(doc(this.firestore, collectionPath, docId))).exists());
  }

  // Crea el documento o lo reemplaza entero; Firestore no admite `undefined`
  async setDocument(collectionPath: string, docId: string, data: object): Promise<void> {
    await this.run('guardar el documento', () => setDoc(doc(this.firestore, collectionPath, docId), withoutUndefined(data)));
  }

  async deleteDocument(collectionPath: string, docId: string): Promise<void> {
    await this.run('borrar el documento', () => deleteDoc(doc(this.firestore, collectionPath, docId)));
  }

  private async run<R>(action: string, task: () => Promise<R>): Promise<R> {
    try {
      return await task();
    } catch (error) {
      console.error(`Error al ${action}:`, error);
      throw error;
    }
  }

}

function withoutUndefined(data: object): object {
  return Object.fromEntries(
    Object.entries(data)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [key, isPlainObject(value) ? withoutUndefined(value) : value])
  );
}

function isPlainObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
