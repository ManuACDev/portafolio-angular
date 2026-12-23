import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Education } from '../models/education.model';
import { ContentService } from './content.service';

// Documentos de la colección "Formaciones"
@Injectable({
  providedIn: 'root'
})
export class EducationService extends ContentService<Education> {

  protected readonly collection = 'Formaciones';

  protected override readonly idAsString = true;

  getEducation(): Observable<Education[]> {
    return this.list();
  }

}
