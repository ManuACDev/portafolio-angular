import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon, Text as NexText } from '@manuacdev/nex-ui';

// nex-ui no exporta el tipo de nombres de icono
type IconName = ReturnType<Icon['name']>;

// Título de sección con icono; el texto se proyecta
@Component({
  selector: 'app-section-title',
  imports: [Icon, NexText],
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SectionTitleComponent {

  readonly icon = input.required<IconName>();

}
