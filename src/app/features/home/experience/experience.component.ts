import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { ExperienceService } from '../../../core/services/experience.service';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { TimelineItemComponent } from '../../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-experience',
  imports: [SectionComponent, SectionTitleComponent, TimelineItemComponent],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {

  private readonly experienceService = inject(ExperienceService);

  readonly experiences = toSignal(this.experienceService.getExperiences().pipe(
    catchError(error => {
      console.error('Error al obtener las experiencias: ', error);
      return of([]);
    })
  ), { initialValue: [] });

}
