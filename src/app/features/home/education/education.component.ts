import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Banner } from '@manuacdev/nex-ui';
import { EducationService } from '../../../core/services/education.service';
import { loadResource } from '../../../core/utils/load-resource';
import { SkeletonListComponent } from '../../../shared/components/skeleton-list/skeleton-list.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { TimelineItemComponent } from '../../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-education',
  imports: [Banner, SkeletonListComponent, SectionComponent, SectionTitleComponent, TimelineItemComponent],
  templateUrl: './education.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {

  private readonly educationService = inject(EducationService);

  readonly education = loadResource(this.educationService.getEducation(), 'Error al obtener las formaciones: ', []);

  // Cada aptitud de Firestore agrupa varias separadas por comas: una etiqueta por cada una
  tagsOf(aptitudes: readonly string[]): string[] {
    return aptitudes.flatMap(group => group.split(',').map(tag => tag.trim()).filter(Boolean));
  }

}
