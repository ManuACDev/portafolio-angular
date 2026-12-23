import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Banner, Button, Skeleton } from '@manuacdev/nex-ui';
import { EditorService } from '../../../core/services/editor.service';
import { SessionService } from '../../../core/services/session.service';
import { SkillService } from '../../../core/services/skill.service';
import { loadResource } from '../../../core/utils/load-resource';
import { EditableComponent } from '../../../shared/components/editable/editable.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { SkillCardComponent } from '../../../shared/components/skill-card/skill-card.component';

@Component({
  selector: 'app-skills',
  imports: [Banner, Button, Skeleton, EditableComponent, SectionComponent, SectionTitleComponent, SkillCardComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {

  protected readonly editor = inject(EditorService);
  protected readonly session = inject(SessionService);

  private readonly skillService = inject(SkillService);

  readonly placeholders = [1, 2, 3, 4];

  readonly skills = loadResource(toObservable(this.editor.version('skills')).pipe(switchMap(() => this.skillService.getSkills())), 'Error al obtener las tecnologías: ', []);

}
