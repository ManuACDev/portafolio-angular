import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Project } from '../models/project.model';
import { FirestoreService } from './firestore.service';

// Documentos de la colección "Proyectos"
@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private static readonly COLLECTION = 'Proyectos';

  private readonly firestoreService = inject(FirestoreService);

  getProjects(): Observable<Project[]> {
    return this.firestoreService.getCollection<Project>(ProjectService.COLLECTION).pipe(
      map(items => [...items].sort((a, b) => b.id - a.id))
    );
  }

}
