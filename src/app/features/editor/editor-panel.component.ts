import { ChangeDetectionStrategy, Component, Injector, computed, inject, signal } from '@angular/core';
import { Button, Form, Modal, NexFormValues, SideContainer, Text, ToastService } from '@manuacdev/nex-ui';
import { ContentItem } from '../../core/services/content.service';
import { EditorService } from '../../core/services/editor.service';
import { StorageService } from '../../core/services/storage.service';
import { toDocId } from '../../core/utils/doc-id';
import { fileUrl } from './forms/form-values';
import { SectionForm } from './section-form';
import { SECTION_FORMS } from './section-forms';

// Panel lateral de edición y confirmación de borrado; se carga solo con sesión de administrador
@Component({
  selector: 'app-editor-panel',
  imports: [Button, Form, Modal, SideContainer, Text],
  templateUrl: './editor-panel.component.html',
  styleUrl: './editor-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditorPanelComponent {

  protected readonly editor = inject(EditorService);
  private readonly injector = inject(Injector);
  private readonly toast = inject(ToastService);
  private readonly storage = inject(StorageService);

  protected readonly saving = signal(false);
  protected readonly deleting = signal(false);
  protected readonly error = signal('');

  protected readonly view = computed(() => {
    const target = this.editor.editing();
    const definition = target && SECTION_FORMS[target.section];
    return target && definition ? { target, definition, values: definition.toValues(target.item) } : null;
  });

  protected readonly title = computed(() => {
    const view = this.view();
    return view ? `${view.target.item ? 'Editar' : 'Añadir'} ${view.definition.singular}` : '';
  });

  protected readonly deleteTitle = computed(() => {
    const target = this.editor.deleting();
    return target ? `Borrar ${SECTION_FORMS[target.section].singular}` : '';
  });

  protected onEditOpenChange(open: boolean): void {
    if (!open) {
      this.error.set('');
      this.editor.closeEdit();
    }
  }

  protected async save(values: NexFormValues): Promise<void> {
    const view = this.view();
    if (!view) {
      return;
    }

    const { target, definition } = view;
    const service = this.injector.get(definition.service);

    this.saving.set(true);
    this.error.set('');
    const uploaded: string[] = [];
    try {
      const final = { ...values };
      for (const field of definition.fields.filter(field => field.type === 'file')) {
        const file = values[field.key];
        if (file instanceof File) {
          const name = toDocId(definition.nameOf(values)) || 'Elemento';
          const url = await this.storage.upload(`${definition.folder}/${name}/${Date.now()}-${file.name.replace(/[^\w.-]+/g, '-')}`, file);
          uploaded.push(url);
          final[field.key] = url;
        }
      }
      const data = definition.toData(final);
      if (target.item) {
        await service.update({ ...target.item, ...data } as typeof target.item);
        await this.removeFiles(definition, target.item, final);
      } else {
        await service.create(data, definition.nameOf(values));
      }
      this.toast.success('Cambios guardados');
      this.editor.changed(target.section);
      this.editor.closeEdit();
    } catch {
      await Promise.all(uploaded.map(url => this.storage.remove(url)));
      this.error.set('No se han podido guardar los cambios. Inténtalo de nuevo.');
    } finally {
      this.saving.set(false);
    }
  }

  protected async confirmDelete(): Promise<void> {
    const target = this.editor.deleting();
    const definition = target && SECTION_FORMS[target.section];
    if (!target || !definition) {
      return;
    }

    this.deleting.set(true);
    try {
      await this.injector.get(definition.service).remove(target.item);
      await this.removeFiles(definition, target.item);
      this.toast.success('Elemento borrado');
      this.editor.changed(target.section);
    } catch {
      this.toast.error('No se ha podido borrar');
    } finally {
      this.deleting.set(false);
      this.editor.closeDelete();
    }
  }

  // Borra de Storage los archivos del elemento que ya no se usan (todos, si no se pasan los valores nuevos)
  private async removeFiles(definition: SectionForm, item: ContentItem, current?: NexFormValues): Promise<void> {
    const keys = definition.fields.filter(field => field.type === 'file').map(field => field.key);
    const kept = current ? keys.map(key => fileUrl(current, key)) : [];
    const old = keys.map(key => fileUrl(definition.toValues(item), key));
    await Promise.all(old.filter(url => url && !kept.includes(url)).map(url => this.storage.remove(url)));
  }

}
