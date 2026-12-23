import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Skill } from '../models/skill.model';
import { ContentService } from './content.service';

// Documentos de la colección "Tecnologias"
@Injectable({
  providedIn: 'root'
})
export class SkillService extends ContentService<Skill> {

  protected readonly collection = 'Tecnologias';

  protected override readonly newestFirst = false;

  getSkills(): Observable<Skill[]> {
    return this.list();
  }

}
