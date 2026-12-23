import { EditableSection } from '../../core/services/editor.service';
import { EDUCATION_FORM } from './forms/education.form';
import { EXPERIENCE_FORM } from './forms/experience.form';
import { PROJECT_FORM } from './forms/project.form';
import { SKILL_FORM } from './forms/skill.form';
import { SectionForm } from './section-form';

export const SECTION_FORMS: Record<EditableSection, SectionForm> = {
  skills: SKILL_FORM as unknown as SectionForm,
  experience: EXPERIENCE_FORM as unknown as SectionForm,
  projects: PROJECT_FORM as unknown as SectionForm,
  education: EDUCATION_FORM as unknown as SectionForm
};
