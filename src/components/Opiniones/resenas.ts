// Reseñas REALES de Google, cargadas como datos.
// Reglas: no inventar ni parafrasear. Copiar el texto tal cual figura en Google,
// con el nombre del autor tal como aparece, las estrellas (1 a 5), la fecha
// (AAAA-MM-DD) y el enlace a la ficha de Google donde se ve la reseña.
// Si el arreglo está vacío, el bloque «La opinión de nuestros pacientes» no se muestra.

export interface Resena {
  autor: string // tal como figura en Google
  texto: string // tal cual en Google
  estrellas: 1 | 2 | 3 | 4 | 5
  fecha: string // AAAA-MM-DD
  enlace: string // URL de la ficha de Google con la reseña
}

export const resenas: Resena[] = []
