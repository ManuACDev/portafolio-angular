import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Skill } from '../models/skill.model';
import { FirestoreService } from './firestore.service';

// Documentos de la colección "Tecnologias"
@Injectable({
  providedIn: 'root'
})
export class SkillService {

  private static readonly COLLECTION = 'Tecnologias';

  private readonly firestoreService = inject(FirestoreService);

  getSkills(): Observable<Skill[]> {
    return this.firestoreService.getCollection<Skill>(SkillService.COLLECTION).pipe(
      map(items => [...items].sort((a, b) => a.id - b.id))
    );
  }

}
