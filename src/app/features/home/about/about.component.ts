import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Contact } from '../../../core/models/contact.model';
import { About } from '../../../core/models/about.model';
import { UserService } from '../../../core/services/user.service';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AsyncPipe, SocialLinksComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {

  private readonly userService = inject(UserService);

  readonly contact$: Observable<Contact> = this.userService.getContact();
  readonly about$: Observable<About> = this.userService.getAbout();

}
