import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Experience } from '../models/experience.model';
import { FirestoreService } from './firestore.service';

// Documentos de la colección "Experiencias"
@Injectable({
  providedIn: 'root'
})
export class ExperienceService {

  private static readonly COLLECTION = 'Experiencias';

  private readonly firestoreService = inject(FirestoreService);

  getExperiences(): Observable<Experience[]> {
    return this.firestoreService.getCollection<Experience>(ExperienceService.COLLECTION).pipe(
      map(items => [...items].sort((a, b) => b.id - a.id))
    );
  }

}
