import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Skeleton } from '@manuacdev/nex-ui';

// Marcadores de carga apilados mientras llegan los datos de una sección
@Component({
  selector: 'app-skeleton-list',
  imports: [Skeleton],
  templateUrl: './skeleton-list.component.html',
  styleUrl: './skeleton-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkeletonListComponent {

  readonly count = input(2);
  readonly height = input('200px');

  protected readonly items = computed(() => Array.from({ length: this.count() }, (_, index) => index));

}
