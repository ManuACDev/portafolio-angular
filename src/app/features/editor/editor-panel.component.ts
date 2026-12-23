import { ChangeDetectionStrategy, Component, Injector, computed, inject, signal } from '@angular/core';
import { Button, Form, Modal, NexFormValues, SideContainer, Text, ToastService } from '@manuacdev/nex-ui';
import { EditorService } from '../../core/services/editor.service';
import { StorageService } from '../../core/services/storage.service';
import { toDocId } from '../../core/utils/doc-id';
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
    let uploaded = '';
    try {
      const image = values['img'];
      if (image instanceof File) {
        const name = toDocId(definition.nameOf(values)) || 'Elemento';
        uploaded = await this.storage.upload(`${definition.folder}/${name}/${Date.now()}-${image.name.replace(/[^\w.-]+/g, '-')}`, image);
      }
      const data = definition.toData(uploaded ? { ...values, img: uploaded } : values);
      if (target.item) {
        await service.update({ ...target.item, ...data } as typeof target.item);
        if (uploaded) {
          await this.storage.remove(target.item.img);
        }
      } else {
        await service.create(data, definition.nameOf(values));
      }
      this.toast.success('Cambios guardados');
      this.editor.changed(target.section);
      this.editor.closeEdit();
    } catch {
      if (uploaded) {
        await this.storage.remove(uploaded);
      }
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
      await this.storage.remove(target.item.img);
      this.toast.success('Elemento borrado');
      this.editor.changed(target.section);
    } catch {
      this.toast.error('No se ha podido borrar');
    } finally {
      this.deleting.set(false);
      this.editor.closeDelete();
    }
  }

}
