import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirestoreService } from './firestore.service';
import { Contacto } from '../models/contacto.model';
import { Sobremi } from '../models/sobremi.model';

/**
 * Servicio de dominio para los documentos de la colección "Usuario".
 * Centraliza el acceso que antes repetían SobremiComponent y ContactoComponent.
 */
@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private static readonly COLECCION = 'Usuario';

  private readonly firestoreService = inject(FirestoreService);

  getContacto(): Observable<Contacto> {
    return this.getDocumento<Contacto>('Contacto');
  }

  getSobremi(): Observable<Sobremi> {
    return this.getDocumento<Sobremi>('Sobremi');
  }

  private getDocumento<T>(docId: string): Observable<T> {
    return this.firestoreService.getDocumentById<T>(UsuarioService.COLECCION, docId);
  }

}
