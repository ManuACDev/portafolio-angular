import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Banner, Skeleton } from '@manuacdev/nex-ui';
import { UserService } from '../../../core/services/user.service';
import { loadResource } from '../../../core/utils/load-resource';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-contact',
  imports: [Banner, Skeleton, SectionComponent, SocialLinksComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {

  readonly contact = loadResource(inject(UserService).getContact(), 'Error al obtener el contacto: ', null);

}
