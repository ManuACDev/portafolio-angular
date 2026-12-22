import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { ProjectService } from '../../../core/services/project.service';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-projects',
  imports: [SectionComponent, ProjectCardComponent, SectionTitleComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  private readonly projectService = inject(ProjectService);

  readonly projects = toSignal(this.projectService.getProjects().pipe(
    catchError(error => {
      console.error('Error al obtener los proyectos: ', error);
      return of([]);
    })
  ), { initialValue: [] });

}
