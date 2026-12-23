import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Card, FieldDefinition, Form, NexFormValues, Text, ToastService } from '@manuacdev/nex-ui';
import { SessionService } from '../../core/services/session.service';

const FIELDS: FieldDefinition[] = [
  { type: 'text', key: 'email', label: 'Correo electrónico', inputType: 'email', required: true },
  { type: 'text', key: 'password', label: 'Contraseña', inputType: 'password', passwordToggle: true, required: true }
];

const INVALID_CREDENTIALS = ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'];

@Component({
  selector: 'app-login',
  imports: [Card, Form, Text],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {

  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly fields = FIELDS;
  readonly loading = signal(false);

  async submit(values: NexFormValues): Promise<void> {
    this.loading.set(true);
    try {
      await this.session.login(String(values['email']), String(values['password']));
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.toast.error(this.messageFor(error));
    } finally {
      this.loading.set(false);
    }
  }

  private messageFor(error: unknown): string {
    const code = (error as { code?: string })?.code ?? '';
    if (INVALID_CREDENTIALS.includes(code)) {
      return 'Las credenciales son incorrectas.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Demasiados intentos. Espera un momento antes de volver a probar.';
    }
    return 'No se ha podido iniciar sesión.';
  }

}
