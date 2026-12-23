import { ProviderToken } from '@angular/core';
import { FieldDefinition, NexFormValues } from '@manuacdev/nex-ui';
import { ContentItem, ContentService } from '../../core/services/content.service';

// Cómo se edita una sección: servicio, campos del formulario y conversión entre modelo y valores
export interface SectionForm<T extends ContentItem = ContentItem> {
  readonly singular: string;
  // Carpeta de Storage donde se suben las imágenes
  readonly folder: 'Tecnologias' | 'Experiencias' | 'Proyectos' | 'Formaciones';
  readonly service: ProviderToken<ContentService<T>>;
  readonly fields: FieldDefinition[];
  toValues(item?: T): NexFormValues;
  toData(values: NexFormValues): Omit<T, 'id' | 'docId'>;
  nameOf(values: NexFormValues): string;
}
