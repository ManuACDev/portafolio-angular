import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirestoreService } from './firestore.service';
import { Contact } from '../models/contact.model';
import { About } from '../models/about.model';

// Documentos de la colección "Usuario"
@Injectable({
  providedIn: 'root'
})
export class UserService {

  private static readonly COLLECTION = 'Usuario';

  private readonly firestoreService = inject(FirestoreService);

  getContact(): Observable<Contact> {
    return this.getDocument<Contact>('Contacto');
  }

  getAbout(): Observable<About> {
    return this.getDocument<About>('Sobremi');
  }

  private getDocument<T>(docId: string): Observable<T> {
    return this.firestoreService.getDocumentById<T>(UserService.COLLECTION, docId);
  }

}
