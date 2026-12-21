import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Contacto } from '../../models/contacto.model';
import { UsuarioService } from '../../services/usuario.service';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [AsyncPipe, SocialLinksComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactoComponent {

  readonly contacto$: Observable<Contacto> = inject(UsuarioService).getContacto();

}
