import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

export interface SeccionNav {
  id: string;
  titulo: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onWindowScroll()',
    '(document:keydown.escape)': 'onEscape()'
  }
})
export class HeaderComponent {

  readonly secciones: readonly SeccionNav[] = [
    { id: 'sobremi', titulo: 'Sobre Mí' },
    { id: 'tecnologias', titulo: 'Tecnologías' },
    { id: 'experiencia', titulo: 'Experiencia' },
    { id: 'proyectos', titulo: 'Proyectos' },
    { id: 'formacion', titulo: 'Formación' },
    { id: 'contacto', titulo: 'Contacto' },
  ];

  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);

  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.isMenuOpen.update(abierto => !abierto);
  }

  // El scroll suave lo hace styles.scss (scroll-behavior)
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

}
