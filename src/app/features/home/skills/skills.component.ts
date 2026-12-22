import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { SkillService } from '../../../core/services/skill.service';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { SkillCardComponent } from '../../../shared/components/skill-card/skill-card.component';

@Component({
  selector: 'app-skills',
  imports: [SectionComponent, SectionTitleComponent, SkillCardComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {

  private readonly skillService = inject(SkillService);

  readonly skills = toSignal(this.skillService.getSkills().pipe(
    catchError(error => {
      console.error('Error al obtener las tecnologías: ', error);
      return of([]);
    })
  ), { initialValue: [] });

}
