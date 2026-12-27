import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, linkedSignal, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Banner, Button, NexPageChange, Paginator, Skeleton } from '@manuacdev/nex-ui';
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
  imports: [Banner, Button, Paginator, Skeleton, EditableComponent, SectionComponent, SectionTitleComponent, SkillCardComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {

  protected readonly editor = inject(EditorService);
  protected readonly session = inject(SessionService);

  private readonly skillService = inject(SkillService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  // Mismo corte que la rejilla: con 2 columnas la página tiene que ser par
  private readonly narrow = signal(false);

  protected readonly pageSizes = computed(() => (this.narrow() ? [8, 16] : [9, 18]));
  protected readonly placeholders = computed(() => Array.from({ length: this.pageSizes()[0] }, (_, i) => i));
  protected readonly offset = linkedSignal({ source: this.pageSizes, computation: () => 0 });
  protected readonly limit = linkedSignal(() => this.pageSizes()[0]);

  readonly skills = loadResource(toObservable(this.editor.version('skills')).pipe(switchMap(() => this.skillService.getSkills())), 'Error al obtener las tecnologías: ', []);

  // Si al borrar una tecnología la página deja de existir, vuelve a la primera
  protected readonly start = computed(() => (this.offset() < this.skills.data().length ? this.offset() : 0));
  protected readonly visible = computed(() => this.skills.data().slice(this.start(), this.start() + this.limit()));

  constructor() {
    const query = window.matchMedia?.('(max-width: 576px)');
    if (!query) return;
    const update = () => this.narrow.set(query.matches);
    update();
    query.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', update));
  }

  protected changePage(change: NexPageChange): void {
    this.offset.set(change.offset);
    this.limit.set(change.limit);
    // Salto directo y con la página ya pintada: Safari de iPhone deja a medias el scroll animado
    afterNextRender(() => this.host.nativeElement.scrollIntoView({ behavior: 'instant', block: 'start' }), { injector: this.injector });
  }

}
