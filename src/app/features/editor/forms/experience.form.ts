import { FieldDefinition } from '@manuacdev/nex-ui';
import { Experience } from '../../../core/models/experience.model';
import { ExperienceService } from '../../../core/services/experience.service';
import { SectionForm } from '../section-form';
import { fromRows, imageUrl, text, textOrNull, textOrUndefined, toImageValue, toRows } from './form-values';

const FIELDS: FieldDefinition[] = [
  { type: 'text', key: 'empresa', label: 'Empresa', required: true },
  { type: 'text', key: 'puesto', label: 'Puesto', required: true },
  { type: 'text', key: 'ubicacion', label: 'Ubicación', required: true },
  { type: 'file', key: 'img', label: 'Logo', accept: 'image/*', maxSizeMb: 5, preview: true, required: true },
  { type: 'text', key: 'fechaInicio', label: 'Desde', placeholder: 'oct. 2020', span: 6 },
  { type: 'text', key: 'fechaFin', label: 'Hasta', placeholder: 'jun. 2022', span: 6 },
  { type: 'text', key: 'proyecto', label: 'Proyecto' },
  { type: 'textarea', key: 'descripcion', label: 'Descripción', rows: 4 },
  { type: 'list', key: 'responsabilidades', label: 'Responsabilidades', addText: 'Añadir responsabilidad', fields: [{ type: 'text', key: 'texto', label: 'Responsabilidad' }] }
];

export const EXPERIENCE_FORM: SectionForm<Experience> = {
  singular: 'experiencia',
  folder: 'Experiencias',
  service: ExperienceService,
  fields: FIELDS,
  toValues: item => ({
    empresa: item?.empresa ?? '',
    puesto: item?.puesto ?? '',
    ubicacion: item?.ubicacion ?? '',
    img: toImageValue(item?.img),
    fechaInicio: item?.fechaInicio ?? '',
    fechaFin: item?.fechaFin ?? '',
    proyecto: item?.proyecto ?? '',
    descripcion: item?.descripcion ?? '',
    responsabilidades: toRows(item?.responsabilidades)
  }),
  toData: values => ({
    empresa: text(values, 'empresa'),
    puesto: text(values, 'puesto'),
    ubicacion: text(values, 'ubicacion'),
    img: imageUrl(values),
    fechaInicio: textOrNull(values, 'fechaInicio'),
    fechaFin: textOrNull(values, 'fechaFin'),
    proyecto: textOrUndefined(values, 'proyecto'),
    descripcion: textOrUndefined(values, 'descripcion'),
    responsabilidades: fromRows(values, 'responsabilidades')
  }),
  nameOf: values => text(values, 'empresa')
};
