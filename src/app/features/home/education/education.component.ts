import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Banner, Button } from '@manuacdev/nex-ui';
import { EditorService } from '../../../core/services/editor.service';
import { SessionService } from '../../../core/services/session.service';
import { EducationService } from '../../../core/services/education.service';
import { loadResource } from '../../../core/utils/load-resource';
import { EditableComponent } from '../../../shared/components/editable/editable.component';
import { SkeletonListComponent } from '../../../shared/components/skeleton-list/skeleton-list.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { TimelineItemComponent } from '../../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-education',
  imports: [Banner, Button, EditableComponent, SkeletonListComponent, SectionComponent, SectionTitleComponent, TimelineItemComponent],
  templateUrl: './education.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {

  protected readonly editor = inject(EditorService);
  protected readonly session = inject(SessionService);

  private readonly educationService = inject(EducationService);

  readonly education = loadResource(toObservable(this.editor.version('education')).pipe(switchMap(() => this.educationService.getEducation())), 'Error al obtener las formaciones: ', []);

  // Cada aptitud de Firestore agrupa varias separadas por comas: una etiqueta por cada una
  tagsOf(aptitudes: readonly string[]): string[] {
    return aptitudes.flatMap(group => group.split(',').map(tag => tag.trim()).filter(Boolean));
  }

}
