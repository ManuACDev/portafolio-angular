import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Education } from '../models/education.model';
import { FirestoreService } from './firestore.service';

// Documentos de la colección "Formaciones"
@Injectable({
  providedIn: 'root'
})
export class EducationService {

  private static readonly COLLECTION = 'Formaciones';

  private readonly firestoreService = inject(FirestoreService);

  getEducation(): Observable<Education[]> {
    return this.firestoreService.getCollection<Education>(EducationService.COLLECTION).pipe(
      map(items => [...items].sort((a, b) => b.id - a.id))
    );
  }

}
