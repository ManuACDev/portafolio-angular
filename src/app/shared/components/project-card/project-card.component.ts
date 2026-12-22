import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Button, Text } from '@manuacdev/nex-ui';
import { Project } from '../../../core/models/project.model';
import { BrandIconComponent } from '../brand-icon/brand-icon.component';

@Component({
  selector: 'app-project-card',
  imports: [Button, Text, BrandIconComponent],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectCardComponent {

  readonly project = input.required<Project>();

}
