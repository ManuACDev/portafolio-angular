import { FieldDefinition } from '@manuacdev/nex-ui';
import { Skill } from '../../../core/models/skill.model';
import { SkillService } from '../../../core/services/skill.service';
import { SectionForm } from '../section-form';
import { imageUrl, text, toImageValue } from './form-values';

const FIELDS: FieldDefinition[] = [
  { type: 'text', key: 'titulo', label: 'Nombre', required: true },
  { type: 'file', key: 'img', label: 'Imagen', accept: 'image/*', maxSizeMb: 5, preview: true, required: true }
];

export const SKILL_FORM: SectionForm<Skill> = {
  singular: 'tecnología',
  folder: 'Tecnologias',
  service: SkillService,
  fields: FIELDS,
  toValues: skill => ({ titulo: skill?.titulo ?? '', img: toImageValue(skill?.img) }),
  toData: values => ({ titulo: text(values, 'titulo'), img: imageUrl(values) }),
  nameOf: values => text(values, 'titulo')
};
