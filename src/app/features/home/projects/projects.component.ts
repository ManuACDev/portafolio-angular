import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Banner } from '@manuacdev/nex-ui';
import { ProjectService } from '../../../core/services/project.service';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card.component';
import { loadResource } from '../../../core/utils/load-resource';
import { SkeletonListComponent } from '../../../shared/components/skeleton-list/skeleton-list.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-projects',
  imports: [Banner, SkeletonListComponent, SectionComponent, ProjectCardComponent, SectionTitleComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  private readonly projectService = inject(ProjectService);

  readonly projects = loadResource(this.projectService.getProjects(), 'Error al obtener los proyectos: ', []);

}
