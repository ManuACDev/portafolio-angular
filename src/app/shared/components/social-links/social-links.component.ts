import { Icon } from '@manuacdev/nex-ui';
import { BrandIconComponent } from '../brand-icon/brand-icon.component';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { Contact } from '../../../core/models/contact.model';

// Enlaces de LinkedIn, GitHub, correo y CV de "Sobre mí" y "Contacto"
@Component({
  selector: 'app-social-links',
  standalone: true,
  imports: [Icon, BrandIconComponent],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.variant-contact]': "variant() === 'contact'"
  }
})
export class SocialLinksComponent {

  static readonly CONFIRMATION_MS = 2000;

  readonly contact = input.required<Contact>();
  readonly variant = input<'about' | 'contact'>('about');

  readonly copied = signal(false);

  private timeoutId?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timeoutId));
  }

  copyToClipboard(email: string): Promise<void> {
    if (!navigator.clipboard) {
      console.error('El portapapeles no está disponible en este navegador.');
      return Promise.resolve();
    }
    return navigator.clipboard.writeText(email).then(() => {
      this.copied.set(true);
      clearTimeout(this.timeoutId);
      this.timeoutId = setTimeout(() => this.copied.set(false), SocialLinksComponent.CONFIRMATION_MS);
    }).catch(err => {
      console.error('Error al intentar copiar al portapapeles: ', err);
    });
  }

}
