import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Project } from '../models/project.model';
import { ContentService } from './content.service';

// Documentos de la colección "Proyectos"
@Injectable({
  providedIn: 'root'
})
export class ProjectService extends ContentService<Project> {

  protected readonly collection = 'Proyectos';

  protected override readonly idAsString = true;

  getProjects(): Observable<Project[]> {
    return this.list();
  }

}
