import { NexFormValues, NexStoredFile } from '@manuacdev/nex-ui';

// Texto recortado; vacío si el campo no tiene valor
export function text(values: NexFormValues, key: string): string {
  return String(values[key] ?? '').trim();
}

// Texto recortado, o null si está vacío (las fechas opcionales se guardan como null)
export function textOrNull(values: NexFormValues, key: string): string | null {
  return text(values, key) || null;
}

// Texto recortado, o undefined si está vacío (el campo no se guarda)
export function textOrUndefined(values: NexFormValues, key: string): string | undefined {
  return text(values, key) || undefined;
}

// Una lista de textos del modelo se edita como filas con una columna `texto`
export function toRows(items: readonly string[] | undefined): NexFormValues[] {
  return (items ?? []).map(texto => ({ texto }));
}

export function fromRows(values: NexFormValues, key: string): string[] {
  const rows = Array.isArray(values[key]) ? (values[key] as NexFormValues[]) : [];
  return rows.map(row => text(row, 'texto')).filter(Boolean);
}

// La imagen guardada se muestra en el campo de archivo con el nombre que tiene en Storage
export function toImageValue(url: string | undefined): NexStoredFile | null {
  if (!url) {
    return null;
  }
  const path = decodeURIComponent(url.split('?')[0].split('/o/')[1] ?? url);
  return { name: path.split('/').pop() ?? path, url };
}

// URL de la imagen: la subida nueva ya viene como texto; la existente, como archivo guardado
export function imageUrl(values: NexFormValues): string {
  const image = values['img'];
  return typeof image === 'string' ? image.trim() : ((image as NexStoredFile | null)?.url ?? '');
}
