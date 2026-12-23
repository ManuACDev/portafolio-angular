import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Banner, Skeleton, Text as NexText } from '@manuacdev/nex-ui';
import { UserService } from '../../../core/services/user.service';
import { loadResource } from '../../../core/utils/load-resource';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { SocialLinksComponent } from '../../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-about',
  imports: [Banner, Skeleton, NexText, SectionComponent, SectionTitleComponent, SocialLinksComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {

  private readonly userService = inject(UserService);

  readonly contact = loadResource(this.userService.getContact(), 'Error al obtener el contacto: ', null);

  readonly about = loadResource(this.userService.getAbout(), 'Error al obtener la información personal: ', null);

  // La descripción se escribe en párrafos separados por líneas en blanco
  protected readonly paragraphs = computed(() =>
    (this.about.data()?.desc ?? '').split(/\n+/).map(paragraph => paragraph.trim()).filter(Boolean)
  );

}
