import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { UserService } from '../../../core/services/user.service';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-contact',
  imports: [SectionComponent, SocialLinksComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {

  readonly contact = toSignal(inject(UserService).getContact().pipe(
    catchError(error => {
      console.error('Error al obtener el contacto: ', error);
      return of(null);
    })
  ), { initialValue: null });

}
