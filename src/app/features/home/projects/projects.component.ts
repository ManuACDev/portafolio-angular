import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Banner, Button, NexPageChange, Paginator } from '@manuacdev/nex-ui';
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
  imports: [Banner, Button, EditableComponent, Paginator, SkeletonListComponent, SectionComponent, ProjectCardComponent, SectionTitleComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  protected readonly editor = inject(EditorService);
  protected readonly session = inject(SessionService);

  private readonly projectService = inject(ProjectService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  // Los proyectos van de más a menos importante; la primera página recoge los principales
  protected readonly pageSizes = [6, 12];
  protected readonly offset = signal(0);
  protected readonly limit = signal(this.pageSizes[0]);

  readonly projects = loadResource(toObservable(this.editor.version('projects')).pipe(switchMap(() => this.projectService.getProjects())), 'Error al obtener los proyectos: ', []);

  // Si al borrar un proyecto la página deja de existir, vuelve a la primera
  protected readonly start = computed(() => (this.offset() < this.projects.data().length ? this.offset() : 0));
  protected readonly visible = computed(() => this.projects.data().slice(this.start(), this.start() + this.limit()));

  protected changePage(change: NexPageChange): void {
    this.offset.set(change.offset);
    this.limit.set(change.limit);
    // Salto directo y con la página ya pintada: Safari de iPhone deja a medias el scroll animado
    afterNextRender(() => this.host.nativeElement.scrollIntoView({ behavior: 'instant', block: 'start' }), { injector: this.injector });
  }

}
