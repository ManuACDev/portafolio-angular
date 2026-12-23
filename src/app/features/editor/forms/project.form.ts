import { FieldDefinition, NexFormValues } from '@manuacdev/nex-ui';
import { Project } from '../../../core/models/project.model';
import { ProjectService } from '../../../core/services/project.service';
import { SectionForm } from '../section-form';
import { fileUrl, text, toFileValue } from './form-values';

const active = (key: string) => (values: NexFormValues) => values[key] === true;

const FIELDS: FieldDefinition[] = [
  { type: 'text', key: 'nombre', label: 'Nombre', required: true },
  { type: 'textarea', key: 'descripcion', label: 'Descripción', rows: 4, required: true },
  { type: 'file', key: 'img', label: 'Imagen', accept: 'image/*', maxSizeMb: 5, preview: true, required: true },
  { type: 'checkbox', key: 'codigoActivo', label: 'Botón Código', asSwitch: true },
  { type: 'text', key: 'codigoUrl', label: 'URL del código', inputType: 'url', required: true, visibleWhen: active('codigoActivo') },
  { type: 'checkbox', key: 'demoActivo', label: 'Botón Demo', asSwitch: true },
  { type: 'text', key: 'demoUrl', label: 'URL de la demo', inputType: 'url', required: true, visibleWhen: active('demoActivo') },
  { type: 'checkbox', key: 'videoActivo', label: 'Botón Vídeo', asSwitch: true },
  { type: 'file', key: 'videoFile', label: 'Vídeo', accept: 'video/*', maxSizeMb: 100, required: true, visibleWhen: active('videoActivo') }
];

export const PROJECT_FORM: SectionForm<Project> = {
  singular: 'proyecto',
  folder: 'Proyectos',
  service: ProjectService,
  fields: FIELDS,
  toValues: project => ({
    nombre: project?.nombre ?? '',
    descripcion: project?.descripcion ?? '',
    img: toFileValue(project?.img),
    codigoActivo: project?.botonCodigo.activo ?? false,
    codigoUrl: project?.botonCodigo.url ?? '',
    demoActivo: project?.botonDemo.activo ?? false,
    demoUrl: project?.botonDemo.url ?? '',
    videoActivo: project?.botonVideo.activo ?? false,
    videoFile: toFileValue(project?.botonVideo.video)
  }),
  toData: values => ({
    nombre: text(values, 'nombre'),
    descripcion: text(values, 'descripcion'),
    img: fileUrl(values),
    botonCodigo: values['codigoActivo'] === true ? { activo: true, url: text(values, 'codigoUrl') } : { activo: false },
    botonDemo: values['demoActivo'] === true ? { activo: true, url: text(values, 'demoUrl') } : { activo: false },
    botonVideo: values['videoActivo'] === true ? { activo: true, video: fileUrl(values, 'videoFile') } : { activo: false }
  }),
  nameOf: values => text(values, 'nombre')
};
