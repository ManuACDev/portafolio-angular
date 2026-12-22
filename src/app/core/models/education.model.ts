export interface Education {
  id: number;
  academia: string;
  img: string
  grado: string;
  ubicacion: string;
  fechaInicio?: string | null;
  fechaFin?: string | null;
  aptitudes: string[];
}
