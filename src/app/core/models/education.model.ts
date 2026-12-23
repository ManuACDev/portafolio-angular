export interface Education {
  id: string;
  docId?: string;
  academia: string;
  img: string
  grado: string;
  ubicacion: string;
  fechaInicio?: string | null;
  fechaFin?: string | null;
  aptitudes: string[];
}
