import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Contact } from '../../../core/models/contact.model';
import { UserService } from '../../../core/services/user.service';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [AsyncPipe, SocialLinksComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {

  readonly contact$: Observable<Contact> = inject(UserService).getContact();

}
