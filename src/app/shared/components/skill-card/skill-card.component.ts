import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Text } from '@manuacdev/nex-ui';

// Tarjeta de una tecnología: logo y nombre
@Component({
  selector: 'app-skill-card',
  imports: [Text],
  templateUrl: './skill-card.component.html',
  styleUrl: './skill-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillCardComponent {

  readonly image = input.required<string>();
  readonly title = input.required<string>();

}
