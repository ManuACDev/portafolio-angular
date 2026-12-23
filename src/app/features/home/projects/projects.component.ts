import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Banner, Button } from '@manuacdev/nex-ui';
import { EditorService } from '../../../core/services/editor.service';
import { SessionService } from '../../../core/services/session.service';
import { ProjectService } from '../../../core/services/project.service';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card.component';
import { loadResource } from '../../../core/utils/load-resource';
import { EditableComponent } from '../../../shared/components/editable/editable.component';
import { SkeletonListComponent } from '../../../shared/components/skeleton-list/skeleton-list.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-projects',
  imports: [Banner, Button, EditableComponent, SkeletonListComponent, SectionComponent, ProjectCardComponent, SectionTitleComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  protected readonly editor = inject(EditorService);
  protected readonly session = inject(SessionService);

  private readonly projectService = inject(ProjectService);

  readonly projects = loadResource(toObservable(this.editor.version('projects')).pipe(switchMap(() => this.projectService.getProjects())), 'Error al obtener los proyectos: ', []);

}
