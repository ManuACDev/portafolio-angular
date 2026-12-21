import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Contacto } from '../../models/contacto.model';
import { Sobremi } from '../../models/sobremi.model';
import { UsuarioService } from '../../services/usuario.service';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
  selector: 'app-sobremi',
  standalone: true,
  imports: [AsyncPipe, SocialLinksComponent],
  templateUrl: './sobremi.component.html',
  styleUrl: './sobremi.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SobremiComponent {

  private readonly usuarioService = inject(UsuarioService);

  readonly contacto$: Observable<Contacto> = this.usuarioService.getContacto();
  readonly sobremi$: Observable<Sobremi> = this.usuarioService.getSobremi();

}
