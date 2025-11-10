export interface Libro {
  id?: number; // Ya no es opcional, siempre debe ser un número
  titulo: string;
  autor: string;
  genero: string;
  publicacion: number;
  disponible: boolean;
}
