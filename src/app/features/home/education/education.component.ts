import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { EducationService } from '../../../core/services/education.service';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { TimelineItemComponent } from '../../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-education',
  imports: [SectionComponent, SectionTitleComponent, TimelineItemComponent],
  templateUrl: './education.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {

  private readonly educationService = inject(EducationService);

  readonly education = toSignal(this.educationService.getEducation().pipe(
    catchError(error => {
      console.error('Error al obtener las formaciones: ', error);
      return of([]);
    })
  ), { initialValue: [] });

}
