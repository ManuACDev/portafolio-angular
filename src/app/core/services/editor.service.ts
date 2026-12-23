import { Injectable, Signal, computed, signal } from '@angular/core';
import { ContentItem } from './content.service';

export type EditableSection = 'skills' | 'experience' | 'projects' | 'education';

// `item` vacío significa crear uno nuevo
export interface EditTarget {
  section: EditableSection;
  item?: ContentItem;
}

// Elemento que se va a borrar; `name` es el texto que se enseña al confirmar
export interface DeleteTarget {
  section: EditableSection;
  item: ContentItem;
  name: string;
}

// Estado del editor: qué se edita o se borra, y aviso a cada sección de que sus datos cambiaron
@Injectable({
  providedIn: 'root'
})
export class EditorService {

  readonly editing = signal<EditTarget | null>(null);
  readonly deleting = signal<DeleteTarget | null>(null);

  private readonly versions = signal<Record<EditableSection, number>>({ skills: 0, experience: 0, projects: 0, education: 0 });

  // Cambia cada vez que se guarda o borra algo de la sección; las secciones recargan al verlo
  version(section: EditableSection): Signal<number> {
    return computed(() => this.versions()[section]);
  }

  edit(section: EditableSection, item?: ContentItem): void {
    this.editing.set({ section, item });
  }

  remove(section: EditableSection, item: ContentItem, name: string): void {
    this.deleting.set({ section, item, name });
  }

  closeEdit(): void {
    this.editing.set(null);
  }

  closeDelete(): void {
    this.deleting.set(null);
  }

  changed(section: EditableSection): void {
    this.versions.update(current => ({ ...current, [section]: current[section] + 1 }));
  }

}
