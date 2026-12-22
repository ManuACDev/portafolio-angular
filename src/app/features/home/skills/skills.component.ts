import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Banner, Skeleton } from '@manuacdev/nex-ui';
import { SkillService } from '../../../core/services/skill.service';
import { loadResource } from '../../../core/utils/load-resource';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { SkillCardComponent } from '../../../shared/components/skill-card/skill-card.component';

@Component({
  selector: 'app-skills',
  imports: [Banner, Skeleton, SectionComponent, SectionTitleComponent, SkillCardComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {

  private readonly skillService = inject(SkillService);

  readonly placeholders = [1, 2, 3, 4];

  readonly skills = loadResource(this.skillService.getSkills(), 'Error al obtener las tecnologías: ', []);

}
