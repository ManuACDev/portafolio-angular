import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Skill } from '../../../core/models/skill.model';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent implements OnInit {

  private readonly firestoreService = inject(FirestoreService);

  readonly skills = signal<Skill[]>([]);

  ngOnInit(): void {
    this.getSkills();
  }

  async getSkills(): Promise<void> {
    try {
      const items = await lastValueFrom(this.firestoreService.getCollection<Skill>('Tecnologias'));
      this.skills.set([...items].sort((a, b) => a.id - b.id));
    } catch (error) {
      console.error('Error al obtener las tecnologías: ', error);
    }
  }

}
