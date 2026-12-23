import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Banner, Button, Card, Input, Text } from '@manuacdev/nex-ui';
import { SessionService } from '../../core/services/session.service';

const INVALID_CREDENTIALS = ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'];

@Component({
  selector: 'app-login',
  imports: [Banner, Button, Card, Input, Text],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {

  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  readonly email = signal('');
  readonly password = signal('');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly submitted = signal(false);

  readonly emailStatus = computed(() => this.submitted() && !this.email().trim() ? 'error' : 'default');
  readonly passwordStatus = computed(() => this.submitted() && !this.password() ? 'error' : 'default');

  async submit(): Promise<void> {
    this.submitted.set(true);
    this.error.set('');
    if (!this.email().trim() || !this.password()) {
      return;
    }

    this.loading.set(true);
    try {
      await this.session.login(this.email().trim(), this.password());
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.error.set(this.messageFor(error));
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
