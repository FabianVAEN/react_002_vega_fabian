// src/utils/validationUtils.js

/**
 * ============================================================================
 * EXPRESIONES REGULARES (REGEX) - EXPLICACIÓN DETALLADA
 * ============================================================================
 * 
 * Las REGEX son patrones que nos permiten validar texto.
 * Funcionan como "filtros" que verifican si un texto cumple ciertas reglas.
 */

/**
 * REGEX PARA NOMBRE
 * 
 * Patrón: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s]{3,50}$/
 * 
 * Desglose:
 * - ^ : Inicio de la cadena (debe empezar aquí)
 * - [ ] : Define un conjunto de caracteres permitidos
 * - a-z : Letras minúsculas de la 'a' a la 'z'
 * - A-Z : Letras mayúsculas de la 'A' a la 'Z'
 * - áéíóúÁÉÍÓÚñÑ : Letras con acentos y la ñ (para español)
 * - 0-9 : Números del 0 al 9
 * - \s : Espacios en blanco
 * - {3,50} : Debe tener entre 3 y 50 caracteres
 * - $ : Final de la cadena (debe terminar aquí)
 * 
 * Ejemplos:
 * ✓ "Cereal" -> válido (letras)
 * ✓ "Laptop HP" -> válido (letras, espacio, letras)
 * ✓ "Café 2024" -> válido (letra con acento, espacio, número)
 * ✗ "AB" -> inválido (menos de 3 caracteres)
 * ✗ "Product@" -> inválido (@ no está permitido)
 */
export const NOMBRE_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s]{3,50}$/;

/**
 * REGEX PARA PRECIO
 * 
 * Patrón: /^\d+(\.\d{2})?$/
 * 
 * Desglose:
 * - ^ : Inicio de la cadena
 * - \d+ : Uno o más dígitos (la parte entera del precio)
 *         El + significa "uno o más"
 * - ( ) : Grupo (agrupa la parte decimal)
 * - \. : Punto literal (el punto decimal)
 *        La \ es para "escapar" el punto, ya que . tiene significado especial
 * - \d{2} : Exactamente 2 dígitos (los centavos)
 * - ? : El grupo anterior es opcional (puede o no estar)
 * - $ : Final de la cadena
 * 
 * Ejemplos:
 * ✓ "5" -> válido (número sin decimales)
 * ✓ "5.00" -> válido (número con 2 decimales)
 * ✓ "125.99" -> válido (número con 2 decimales)
 * ✗ "5.5" -> inválido (solo 1 decimal)
 * ✗ "5.999" -> inválido (3 decimales)
 * ✗ "abc" -> inválido (no es número)
 */
export const PRECIO_REGEX = /^\d+(\.\d{2})?$/;

/**
 * ============================================================================
 * FUNCIÓN: validateNombre
 * ============================================================================
 * 
 * Esta función valida si un nombre de producto es correcto.
 * 
 * CÓMO FUNCIONA:
 * 1. Verifica si el nombre está vacío
 * 2. Verifica si es muy corto (menos de 3 caracteres)
 * 3. Verifica si es muy largo (más de 50 caracteres)
 * 4. Verifica con REGEX si contiene solo caracteres permitidos
 * 
 * @param {string} nombre - El nombre a validar
 * @returns {object} - Retorna un objeto con:
 *                     - isValid: true/false si es válido
 *                     - error: mensaje de error (vacío si es válido)
 */
export function validateNombre(nombre) {
  // PASO 1: Verificar si está vacío
  if (!nombre || nombre.trim() === '') {
    return {
      isValid: false,
      error: 'El nombre es requerido'
    };
  }

  // PASO 2: Verificar longitud mínima
  if (nombre.trim().length < 3) {
    return {
      isValid: false,
      error: 'El nombre debe tener al menos 3 caracteres'
    };
  }

  // PASO 3: Verificar longitud máxima
  if (nombre.trim().length > 50) {
    return {
      isValid: false,
      error: 'El nombre no debe exceder 50 caracteres'
    };
  }

  // PASO 4: Aplicar REGEX para verificar caracteres permitidos
  // .test() retorna true si el texto cumple con el patrón, false si no
  if (!NOMBRE_REGEX.test(nombre.trim())) {
    return {
      isValid: false,
      error: 'El nombre solo puede contener letras, números y espacios'
    };
  }

  // Si pasó todas las validaciones, es válido
  return {
    isValid: true,
    error: ''
  };
}

/**
 * ============================================================================
 * FUNCIÓN: validatePrecio
 * ============================================================================
 * 
 * Esta función valida si un precio es correcto.
 * 
 * CÓMO FUNCIONA:
 * 1. Convierte el precio a string (por si viene como número)
 * 2. Verifica si está vacío
 * 3. Aplica REGEX para verificar formato (número con 0 o 2 decimales)
 * 4. Verifica que sea mayor a 0
 * 
 * @param {string|number} precio - El precio a validar
 * @returns {object} - Retorna {isValid, error}
 */
export function validatePrecio(precio) {
  // Convertir a string y quitar espacios
  // String(5) -> "5"
  // String("5.00") -> "5.00"
  const precioStr = String(precio).trim();

  // PASO 1: Verificar si está vacío
  if (!precioStr || precioStr === '') {
    return {
      isValid: false,
      error: 'El precio es requerido'
    };
  }

  // PASO 2: Aplicar REGEX para verificar formato
  // Debe ser: número con 0 decimales o exactamente 2 decimales
  if (!PRECIO_REGEX.test(precioStr)) {
    return {
      isValid: false,
      error: 'El precio debe ser un número válido con hasta 2 decimales (ej: 5.00)'
    };
  }

  // PASO 3: Convertir a número y verificar que sea positivo
  const precioNum = parseFloat(precioStr);
  
  if (precioNum <= 0) {
    return {
      isValid: false,
      error: 'El precio debe ser mayor a 0'
    };
  }

  // Validación extra: no permitir precios muy grandes
  if (precioNum > 999999.99) {
    return {
      isValid: false,
      error: 'El precio no puede exceder 999,999.99'
    };
  }

  // Si pasó todas las validaciones, es válido
  return {
    isValid: true,
    error: ''
  };
}

/**
 * ============================================================================
 * FUNCIÓN: formatPrecio
 * ============================================================================
 * 
 * Esta función formatea un precio para asegurar que tenga 2 decimales.
 * 
 * CÓMO FUNCIONA:
 * - Convierte el precio a número flotante
 * - Usa .toFixed(2) para redondear a 2 decimales
 * - Convierte de nuevo a número (para enviar al API)
 * 
 * Ejemplos:
 * formatPrecio("5") -> 5.00
 * formatPrecio("5.5") -> 5.50
 * formatPrecio("5.999") -> 6.00 (redondea)
 * 
 * @param {string|number} precio - El precio a formatear
 * @returns {number} - Precio formateado con 2 decimales
 */
export function formatPrecio(precio) {
  const num = parseFloat(precio);
  
  // Si no es un número válido, retornar 0
  if (isNaN(num)) {
    return 0;
  }
  
  // .toFixed(2) convierte a string con 2 decimales: "5.00"
  // parseFloat() lo convierte de nuevo a número: 5.00
  return parseFloat(num.toFixed(2));
}