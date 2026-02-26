export type SectionId = 
  | 'home'
  | 'justificacion' 
  | 'objetivo-general' 
  | 'objetivos-especificos' 
  | 'metodologia' 
  | 'descripcion' 
  | 'contenido' 
  | 'beneficios' 
  | 'propuesta-economica' 
  | 'justificacion-inversion' 
  | 'biografia';

export interface Section {
  id: SectionId;
  title: string;
  label: string;
}

export const SECTIONS: Section[] = [
  { id: 'justificacion', title: 'Justificación del Proyecto', label: 'Justificación' },
  { id: 'objetivo-general', title: 'Objetivo General', label: 'Objetivo General' },
  { id: 'objetivos-especificos', title: 'Objetivos Específicos', label: 'Objetivos Específicos' },
  { id: 'metodologia', title: 'Metodología', label: 'Metodología' },
  { id: 'descripcion', title: 'Descripción del Taller', label: 'Descripción' },
  { id: 'contenido', title: 'Contenido del Taller', label: 'Contenido' },
  { id: 'beneficios', title: 'Beneficios para la Entidad', label: 'Beneficios' },
  { id: 'propuesta-economica', title: 'Propuesta Económica', label: 'Propuesta' },
  { id: 'justificacion-inversion', title: 'Justificación de la Inversión', label: 'Inversión' },
  { id: 'biografia', title: 'Biografía – Franco Niebles', label: 'Biografía' },
];
