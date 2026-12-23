import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Experience } from '../models/experience.model';
import { ContentService } from './content.service';

// Documentos de la colección "Experiencias"
@Injectable({
  providedIn: 'root'
})
export class ExperienceService extends ContentService<Experience> {

  protected readonly collection = 'Experiencias';

  getExperiences(): Observable<Experience[]> {
    return this.list();
  }

}
