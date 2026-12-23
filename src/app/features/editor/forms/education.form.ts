import { FieldDefinition } from '@manuacdev/nex-ui';
import { Education } from '../../../core/models/education.model';
import { EducationService } from '../../../core/services/education.service';
import { SectionForm } from '../section-form';
import { fromRows, imageUrl, text, textOrNull, toImageValue, toRows } from './form-values';

const FIELDS: FieldDefinition[] = [
  { type: 'text', key: 'grado', label: 'Titulación', required: true },
  { type: 'text', key: 'academia', label: 'Centro', required: true },
  { type: 'text', key: 'ubicacion', label: 'Ubicación', required: true },
  { type: 'file', key: 'img', label: 'Logo', accept: 'image/*', maxSizeMb: 5, preview: true, required: true },
  { type: 'text', key: 'fechaInicio', label: 'Desde', placeholder: 'oct. 2020', span: 6 },
  { type: 'text', key: 'fechaFin', label: 'Hasta', placeholder: 'jun. 2022', span: 6 },
  { type: 'list', key: 'aptitudes', label: 'Aptitudes', addText: 'Añadir aptitud', fields: [{ type: 'text', key: 'texto', label: 'Aptitud' }] }
];

export const EDUCATION_FORM: SectionForm<Education> = {
  singular: 'formación',
  folder: 'Formaciones',
  service: EducationService,
  fields: FIELDS,
  toValues: item => ({
    grado: item?.grado ?? '',
    academia: item?.academia ?? '',
    ubicacion: item?.ubicacion ?? '',
    img: toImageValue(item?.img),
    fechaInicio: item?.fechaInicio ?? '',
    fechaFin: item?.fechaFin ?? '',
    aptitudes: toRows(item?.aptitudes)
  }),
  toData: values => ({
    grado: text(values, 'grado'),
    academia: text(values, 'academia'),
    ubicacion: text(values, 'ubicacion'),
    img: imageUrl(values),
    fechaInicio: textOrNull(values, 'fechaInicio'),
    fechaFin: textOrNull(values, 'fechaFin'),
    aptitudes: fromRows(values, 'aptitudes')
  }),
  nameOf: values => text(values, 'academia')
};
