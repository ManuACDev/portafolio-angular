import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Banner } from '@manuacdev/nex-ui';
import { ExperienceService } from '../../../core/services/experience.service';
import { loadResource } from '../../../core/utils/load-resource';
import { SkeletonListComponent } from '../../../shared/components/skeleton-list/skeleton-list.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { TimelineItemComponent } from '../../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-experience',
  imports: [Banner, SkeletonListComponent, SectionComponent, SectionTitleComponent, TimelineItemComponent],
  templateUrl: './experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {

  private readonly experienceService = inject(ExperienceService);

  readonly experiences = loadResource(this.experienceService.getExperiences(), 'Error al obtener las experiencias: ', []);

}
