import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Button, ToastService, Tooltip } from '@manuacdev/nex-ui';
import { Contact } from '../../../core/models/contact.model';

// Enlaces de LinkedIn, GitHub, correo y CV de "Sobre mí" y "Contacto"
@Component({
  selector: 'app-social-links',
  imports: [Button, Tooltip],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.variant-contact]': "variant() === 'contact'"
  }
})
export class SocialLinksComponent {

  private readonly toast = inject(ToastService);

  readonly contact = input.required<Contact>();
  readonly variant = input<'about' | 'contact'>('about');

  async copyToClipboard(email: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(email);
      this.toast.success('Correo copiado al portapapeles');
    } catch (error) {
      console.error('Error al intentar copiar al portapapeles: ', error);
      this.toast.error('No se ha podido copiar el correo');
    }
  }

}
