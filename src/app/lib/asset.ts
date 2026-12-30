/*
 * Prefijo para recursos de /public cuando el sitio se sirve bajo un subpath
 * (por ejemplo, GitHub Pages en /Portafolio). En Vercel o dominios propios
 * la variable no está definida y el prefijo queda vacío.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
