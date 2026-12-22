import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Card, Icon, Tag, Text as NexText } from '@manuacdev/nex-ui';

// Tarjeta de línea de tiempo: logo, título, subtítulo, periodo y lista de puntos
@Component({
  selector: 'app-timeline-item',
  imports: [Card, Icon, NexText, Tag],
  templateUrl: './timeline-item.component.html',
  styleUrl: './timeline-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TimelineItemComponent {

  readonly image = input.required<string>();
  readonly imageAlt = input.required<string>();
  readonly heading = input.required<string>();
  readonly subheading = input.required<string>();
  readonly startDate = input<string | null>();
  readonly endDate = input<string | null>();
  readonly highlight = input<string>();
  readonly description = input<string>();
  readonly items = input<readonly string[]>([]);
  readonly tags = input<readonly string[]>([]);

  // Solo pinta las fechas que existen; si no hay ninguna, no pinta nada
  readonly period = computed(() => [this.startDate(), this.endDate()].filter(Boolean).join(' - '));

}
