export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefixes root-relative local asset paths (e.g. "/stores/...") with NEXT_PUBLIC_BASE_PATH
 * so plain <img> tags resolve correctly under GitHub Pages subpaths.
 */
export function withBasePath(src: string): string {
  if (!src || /^https?:\/\//.test(src) || src.startsWith("data:") || !src.startsWith("/")) {
    return src;
  }
  if (!BASE_PATH || src.startsWith(`${BASE_PATH}/`)) {
    return src;
  }
  return `${BASE_PATH}${src}`;
}
