export interface Experience {
  id: number;
  empresa: string;
  img: string
  puesto: string;
  ubicacion: string;
  fechaInicio?: string | null;
  fechaFin?: string | null;
  proyecto?: string;
  descripcion?: string;
  responsabilidades: string[];
}
