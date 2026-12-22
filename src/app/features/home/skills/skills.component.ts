import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Skill } from '../../../core/models/skill.model';
import { SkillService } from '../../../core/services/skill.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent implements OnInit {

  private readonly skillService = inject(SkillService);

  readonly skills = signal<Skill[]>([]);

  ngOnInit(): void {
    this.getSkills();
  }

  async getSkills(): Promise<void> {
    try {
      this.skills.set(await lastValueFrom(this.skillService.getSkills()));
    } catch (error) {
      console.error('Error al obtener las tecnologías: ', error);
    }
  }

}
