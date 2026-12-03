/**
 * Valida nombres de recursos cloud (buckets, instancias, etc.).
 * Reglas: debe iniciar con una letra minúscula, solo puede contener
 * letras minúsculas, números y guiones, y tener máximo 24 caracteres.
 */
/**
 * Valida nombres de recursos cloud (buckets, instancias, etc.).
 * Reglas: debe iniciar con una letra minúscula, solo puede contener
 * letras minúsculas, números y guiones, no terminar en guion y tener máximo 24 caracteres.
 */
export function isValidResourceName(name: string): boolean {
  if (name.endsWith('-')) {
    return false;
  }
  const regex = /^[a-z][a-z0-9-]{0,23}$/;
  return regex.test(name);
}
