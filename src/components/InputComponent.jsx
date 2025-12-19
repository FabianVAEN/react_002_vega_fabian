// src/components/InputComponent.jsx

/**
 * ============================================================================
 * TU COMPONENTE ORIGINAL - CON MEJORAS PARA VALIDACIÓN
 * ============================================================================
 * 
 * CAMBIOS REALIZADOS (manteniendolo más posible tu código):
 * ✅ Se agregaron props: value, onChange, error, placeholder
 * ✅ Se mejoró el label con htmlFor (buena práctica de accesibilidad)
 * ✅ Se agregó lógica para cambiar el borde a rojo si hay error
 * ✅ Se agregó un párrafo para mostrar el mensaje de error
 */

export default function InputComponent({
  label,                // ✅ YA LO TENÍAS - El texto del label
  type = "text",        // ✅ YA LO TENÍAS - Tipo de input (text, number, etc)
  id,                   // ✅ YA LO TENÍAS - ID del input
  name,                 // ✅ YA LO TENÍAS - Name del input (importante para formularios)
  
  // ⭐ NUEVAS PROPS AGREGADAS (necesarias para validación)
  value,                // ⭐ NUEVO - Valor actual del input (viene del estado del formulario)
  onChange,             // ⭐ NUEVO - Función que se ejecuta cuando el usuario escribe
  error,                // ⭐ NUEVO - Mensaje de error (si existe)
  placeholder           // ⭐ NUEVO - Texto de ayuda dentro del input
}) {
  return (
    <div className="pb-3">
      
      {/**
       * LABEL DEL INPUT
       * 
       * htmlFor={id}: Conecta el label con el input (al hacer click en el label,
       *               el input recibe el foco)
       * 
       * Clases de Tailwind:
       * - block: Hace que el label ocupe toda la línea
       * - text-left: Alinea el texto a la izquierda
       * - mb-1: Margen inferior pequeño (separación con el input)
       * - font-medium: Peso de fuente medio
       * - text-gray-700: Color gris oscuro
       */}
      <label htmlFor={id} className="block text-left mb-1 font-medium text-gray-700">
        {label}
      </label>
      
      {/**
       * INPUT PRINCIPAL
       * 
       * ⭐ NUEVAS PROPS AGREGADAS:
       * 
       * value={value}:
       * - Hace que el input sea "controlado" por React
       * - El valor siempre viene del estado (formData)
       * - Ejemplo: Si formData.name = "Cereal", el input muestra "Cereal"
       * 
       * onChange={onChange}:
       * - Se ejecuta cada vez que el usuario escribe
       * - Actualiza el estado del formulario
       * - Ejemplo: Usuario escribe "C" -> onChange actualiza formData.name = "C"
       * 
       * placeholder={placeholder}:
       * - Texto de ayuda que aparece cuando el input está vacío
       * - Ejemplo: "Ej: Cereal, Laptop, etc."
       * 
       * 
       * ⭐ LÓGICA CONDICIONAL PARA EL ESTILO (VALIDACIÓN VISUAL):
       * 
       * className={`...`}:
       * - Usa template literals (backticks) para construir clases dinámicamente
       * 
       * ${error ? 'clase-si-hay-error' : 'clase-normal'}:
       * - Si hay error: borde rojo
       * - Si no hay error: borde gris normal
       * 
       * EJEMPLO:
       * Si error = "El nombre es requerido":
       *   -> borde rojo (border-red-500)
       * Si error = "" (vacío):
       *   -> borde normal (border-gray-300)
       */}
      <input 
        type={type}
        id={id}
        name={name}
        value={value}           // ⭐ NUEVO - Valor controlado
        onChange={onChange}     // ⭐ NUEVO - Manejador de cambios
        placeholder={placeholder} // ⭐ NUEVO - Texto de ayuda
        className={`w-full px-3 py-2 border rounded-md focus:outline-none transition-colors ${
          error 
            ? 'border-red-500 focus:border-red-600'    // ⭐ Borde ROJO si hay error
            : 'border-gray-300 focus:border-blue-500'  // ✅ Borde NORMAL (tu código)
        }`}
      />
      
      {/**
       * MENSAJE DE ERROR
       * 
       * ⭐ RENDERIZADO CONDICIONAL:
       * 
       * {error && <elemento>}:
       * - Solo se muestra si error tiene contenido (no está vacío)
       * - Si error = "", no se muestra nada
       * - Si error = "El nombre es requerido", se muestra el párrafo
       * 
       * CÓMO FUNCIONA:
       * 1. error && ... : JavaScript evalúa el lado izquierdo
       * 2. Si error es "" (vacío/falsy) -> no renderiza nada
       * 3. Si error tiene texto (truthy) -> renderiza el <p>
       * 
       * EJEMPLO:
       * error = "" -> No se muestra nada
       * error = "El nombre es requerido" -> Se muestra el párrafo en rojo
       * 
       * Clases de Tailwind:
       * - text-red-500: Color rojo para el texto de error
       * - text-sm: Tamaño de fuente pequeño
       * - mt-1: Margen superior pequeño
       * - text-left: Alineado a la izquierda
       */}
      {error && (
        <p className="text-red-500 text-sm mt-1 text-left">{error}</p>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * COMPARACIÓN: TU CÓDIGO ORIGINAL vs CÓDIGO NUEVO
 * ============================================================================
 * 
 * TU CÓDIGO ORIGINAL:
 * -------------------
 * <input 
 *   type="text"
 *   id="name"
 *   name="name" 
 *   className='w-full px-3 py-2 border border-gray-300 rounded-md...'
 * />
 * 
 * CÓDIGO NUEVO:
 * -------------
 * <input 
 *   type={type}
 *   id={id}
 *   name={name}
 *   value={value}           // ⭐ AGREGADO - para control
 *   onChange={onChange}     // ⭐ AGREGADO - para detectar cambios
 *   placeholder={placeholder} // ⭐ AGREGADO - ayuda visual
 *   className={`... ${error ? 'rojo' : 'normal'}`} // ⭐ AGREGADO - cambio de color
 * />
 * {error && <p>{error}</p>}  // ⭐ AGREGADO - mostrar error
 * 
 * 
 * LO QUE MANTUVIMOS DE TU CÓDIGO:
 * --------------------------------
 * ✅ Estructura general del componente
 * ✅ Clases de Tailwind originales
 * ✅ Props básicas (label, type, id, name)
 * ✅ Diseño y espaciado (pb-3, w-full, px-3, py-2)
 */