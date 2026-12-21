import { Component, HostListener, signal } from '@angular/core';

/** Secciones enlazadas desde la navegación. */
export interface SeccionNav {
  id: string;
  titulo: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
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

  /** true cuando la página se ha desplazado más de 50px. */
  readonly isScrolled = signal(false);
  /** Estado del menú en móvil. */
  readonly isMenuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.isMenuOpen.update(abierto => !abierto);
  }

  /**
   * Cierra el menú al elegir una sección. El desplazamiento suave lo hace el
   * navegador (scroll-behavior: smooth en styles.css), sin tocar el DOM.
   */
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

}
