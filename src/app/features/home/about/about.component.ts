import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Text as NexText } from '@manuacdev/nex-ui';
import { catchError, of } from 'rxjs';
import { UserService } from '../../../core/services/user.service';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-about',
  imports: [NexText, SectionComponent, SectionTitleComponent, SocialLinksComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {

  private readonly userService = inject(UserService);

  readonly contact = toSignal(this.userService.getContact().pipe(
    catchError(error => {
      console.error('Error al obtener el contacto: ', error);
      return of(null);
    })
  ), { initialValue: null });

  readonly about = toSignal(this.userService.getAbout().pipe(
    catchError(error => {
      console.error('Error al obtener la información personal: ', error);
      return of(null);
    })
  ), { initialValue: null });

}
