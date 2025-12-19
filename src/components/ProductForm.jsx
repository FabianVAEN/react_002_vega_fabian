// src/components/ProductForm.jsx

/**
 * ============================================================================
 * TU COMPONENTE ORIGINAL - CON VALIDACIONES Y POST
 * ============================================================================
 * 
 * CAMBIOS REALIZADOS (manteniendo tu estructura):
 * ✅ Se agregó useState para manejar datos del formulario
 * ✅ Se agregaron funciones de validación usando REGEX
 * ✅ Se agregó la llamada al API para crear producto
 * ✅ Se mantuvieron tus componentes Button e InputComponent
 */

import { useState } from 'react';  // ⭐ NUEVO - Para manejar estados
import Button from './Button'      // ✅ TU CÓDIGO
import InputComponent from './InputComponent'  // ✅ TU CÓDIGO
import { validateNombre, validatePrecio, formatPrecio } from '../utils/validationUtils';  // ⭐ NUEVO
import { productService } from '../services/productService';  // ⭐ NUEVO

export default function ProductForm({ 
  onSubmit,    // ✅ YA LO TENÍAS
  onCancel     // ✅ YA LO TENÍAS
}){
  
  /**
   * ==========================================================================
   * ⭐ ESTADOS DEL COMPONENTE (NUEVO)
   * ==========================================================================
   * 
   * CONCEPTO DE ESTADO EN REACT:
   * - El estado es información que el componente "recuerda"
   * - Cuando el estado cambia, el componente se re-renderiza
   * - useState retorna [valor_actual, función_para_cambiar_valor]
   */
  
  /**
   * ESTADO 1: formData
   * 
   * Guarda lo que el usuario escribe en los inputs
   * 
   * Estructura:
   * {
   *   name: "Cereal",    // Lo que escribe en el input de nombre
   *   price: "5.00"      // Lo que escribe en el input de precio
   * }
   * 
   * Empieza vacío: { name: '', price: '' }
   */
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  });

  /**
   * ESTADO 2: errors
   * 
   * Guarda los mensajes de error de cada campo
   * 
   * Estructura:
   * {
   *   name: "El nombre es requerido",  // Mensaje de error (o vacío si no hay)
   *   price: "El precio es requerido"  // Mensaje de error (o vacío si no hay)
   * }
   * 
   * Empieza vacío: { name: '', price: '' }
   */
  const [errors, setErrors] = useState({
    name: '',
    price: ''
  });

  /**
   * ESTADO 3: isSubmitting
   * 
   * Indica si el formulario se está enviando
   * 
   * Uso:
   * - true: Deshabilita botones mientras se crea el producto
   * - false: Habilita botones normalmente
   * 
   * Empieza en false
   */
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * ==========================================================================
   * ⭐ FUNCIÓN: handleChange (NUEVA)
   * ==========================================================================
   * 
   * Se ejecuta cada vez que el usuario escribe en un input
   * 
   * CÓMO FUNCIONA:
   * 
   * 1. Usuario escribe "C" en el input de nombre
   * 2. Se dispara el evento onChange
   * 3. Esta función se ejecuta con el evento (e)
   * 4. Extrae: name="name", value="C"
   * 5. Actualiza formData: {name: "C", price: ""}
   * 6. Si había error en ese campo, lo limpia
   * 
   * EJEMPLO PASO A PASO:
   * 
   * Estado inicial:
   * formData = {name: "", price: ""}
   * errors = {name: "El nombre es requerido", price: ""}
   * 
   * Usuario escribe "C" en input name:
   * 1. e.target.name = "name"
   * 2. e.target.value = "C"
   * 3. setFormData actualiza: {name: "C", price: ""}
   * 4. setErrors limpia: {name: "", price: ""}
   */
  const handleChange = (e) => {
    // Extraer name y value del input que cambió
    const { name, value } = e.target;
    
    /**
     * Actualizar formData
     * 
     * setFormData(prev => ({...prev, [name]: value}))
     * 
     * Desglose:
     * - prev: Estado anterior de formData
     * - {...prev}: Copia todo lo que había antes (spread operator)
     * - [name]: value: Actualiza solo el campo que cambió
     * 
     * Ejemplo:
     * Si prev = {name: "", price: "5.00"}
     * Y name = "name", value = "Cereal"
     * Resultado = {name: "Cereal", price: "5.00"}
     */
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    /**
     * Limpiar error del campo (si existe)
     * 
     * Solo limpia el error del campo que el usuario está editando
     * Esto mejora la UX porque el error desaparece al empezar a escribir
     */
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * ==========================================================================
   * ⭐ FUNCIÓN: validateForm (NUEVA)
   * ==========================================================================
   * 
   * Valida todo el formulario usando las funciones de validationUtils.js
   * 
   * CÓMO FUNCIONA:
   * 
   * 1. Llama validateNombre(formData.name)
   *    - Aplica REGEX y otras validaciones al nombre
   *    - Retorna: {isValid: true/false, error: "mensaje"}
   * 
   * 2. Llama validatePrecio(formData.price)
   *    - Aplica REGEX y otras validaciones al precio
   *    - Retorna: {isValid: true/false, error: "mensaje"}
   * 
   * 3. Construye objeto de errores:
   *    {
   *      name: "mensaje de error o vacío",
   *      price: "mensaje de error o vacío"
   *    }
   * 
   * 4. Actualiza el estado errors
   *    - Si hay errores, se muestran debajo de los inputs
   * 
   * 5. Retorna true/false
   *    - true: Todo válido, se puede enviar
     * - false: Hay errores, no se puede enviar
   * 
   * EJEMPLO:
   * 
   * formData = {name: "AB", price: "5.5"}
   * 
   * nombreValidation = {isValid: false, error: "Mínimo 3 caracteres"}
   * precioValidation = {isValid: false, error: "Debe tener 2 decimales"}
   * 
   * errors = {name: "Mínimo 3 caracteres", price: "Debe tener 2 decimales"}
   * 
   * return false (formulario inválido)
   */
  const validateForm = () => {
    // Validar nombre usando REGEX
    const nombreValidation = validateNombre(formData.name);
    
    // Validar precio usando REGEX
    const precioValidation = validatePrecio(formData.price);

    // Construir objeto con mensajes de error
    const newErrors = {
      name: nombreValidation.error,
      price: precioValidation.error
    };

    // Actualizar estado de errores (esto hace que se muestren en los inputs)
    setErrors(newErrors);

    // Retornar true solo si AMBOS son válidos
    return nombreValidation.isValid && precioValidation.isValid;
  };

  /**
   * ==========================================================================
   * ✏️ TU FUNCIÓN ORIGINAL - MEJORADA CON VALIDACIÓN Y POST
   * ==========================================================================
   * 
   * handleOnSubmit se ejecuta cuando el usuario hace click en "Guardar"
   * 
   * FLUJO COMPLETO:
   * 
   * 1. Usuario llena formulario:
   *    - Nombre: "Cereal"
   *    - Precio: "5.00"
   * 
   * 2. Usuario hace click en "Guardar"
   * 
   * 3. Se ejecuta handleOnSubmit:
   *    a) Previene el comportamiento por defecto (recarga de página)
   *    b) Valida el formulario con REGEX
   *    c) Si es válido, envía al API
   *    d) Si se crea exitosamente, limpia y cierra el formulario
   *    e) Si hay error, muestra alerta
   */
  async function handleOnSubmit(e){
    // ✅ TU CÓDIGO ORIGINAL - Prevenir recarga de página
    e.preventDefault();
    
    /**
     * ⭐ NUEVO - PASO 1: VALIDAR FORMULARIO
     * 
     * validateForm() retorna true/false
     * Si es false (inválido), salimos de la función
     * Los errores ya se están mostrando en los inputs
     */
    if (!validateForm()) {
      console.log('Formulario inválido - revisa los errores');
      return;  // Salir sin hacer nada más
    }

    /**
     * ⭐ NUEVO - PASO 2: DESHABILITAR BOTONES
     * 
     * Evita que el usuario haga click múltiples veces
     * mientras se está creando el producto
     */
    setIsSubmitting(true);

    try {
      /**
       * ⭐ NUEVO - PASO 3: PREPARAR DATOS PARA EL API
       * 
       * formatPrecio asegura que tenga 2 decimales:
       * "5" -> 5.00
       * "5.5" -> 5.50
       * "5.00" -> 5.00
       */
      const productData = {
        name: formData.name.trim(),      // trim() quita espacios al inicio/fin
        price: formatPrecio(formData.price)
      };

      console.log('Enviando producto:', productData);

      /**
       * ⭐ NUEVO - PASO 4: LLAMAR AL API (AQUÍ SE USA EL ENDPOINT)
       * 
       * productService.create() hace la petición POST al API
       * Es la implementación del CURL que te pidieron
       * 
       * await: Espera a que termine la petición antes de continuar
       */
      const newProduct = await productService.create(productData);
      
      console.log('Producto creado exitosamente:', newProduct);

      /**
       * ⭐ NUEVO - PASO 5: LIMPIAR FORMULARIO
       * 
       * Resetea los campos a vacío para crear otro producto
       */
      setFormData({ name: '', price: '' });
      setErrors({ name: '', price: '' });

      /**
       * ✅ TU CÓDIGO ORIGINAL - Notificar al componente padre
       * 
       * Esto hace que App.jsx recargue la lista de productos
       */
      onSubmit(newProduct);

      /**
       * ⭐ NUEVO - PASO 6: MOSTRAR ÉXITO
       */
      alert('¡Producto creado exitosamente!');
      
    } catch (error) {
      /**
       * ⭐ NUEVO - MANEJO DE ERRORES
       * 
       * Si algo sale mal (red caída, API error, etc):
       * 1. Log en consola para debugging
       * 2. Alerta al usuario
       */
      console.error('Error al crear producto:', error);
      alert('Error al crear el producto. Por favor intenta de nuevo.');
      
    } finally {
      /**
       * ⭐ NUEVO - PASO 7: HABILITAR BOTONES DE NUEVO
       * 
       * finally se ejecuta SIEMPRE (haya error o no)
       * Esto asegura que los botones se habiliten de nuevo
       */
      setIsSubmitting(false);
    }
  }

  /**
   * ==========================================================================
   * ✅ TU ESTRUCTURA JSX ORIGINAL - CON MEJORAS MÍNIMAS
   * ==========================================================================
   */
  return(
    <div className='bg-gray-100 rounded-lg shadow-md p-6 mb-6'>
      {/* ⭐ NUEVO - Título del formulario */}
      <h2 className='text-2xl font-bold mb-4 text-gray-800'>Nuevo Producto</h2>
      
      {/* ✅ TU CÓDIGO ORIGINAL */}
      <form onSubmit={handleOnSubmit}>
        <div>
          {/**
           * ✏️ TU InputComponent ORIGINAL - CON PROPS NUEVAS
           * 
           * Nuevas props agregadas:
           * - value={formData.name}: Valor del input (controlado por React)
           * - onChange={handleChange}: Se ejecuta al escribir
           * - error={errors.name}: Mensaje de error a mostrar
           * - placeholder: Texto de ayuda
           */}
          <InputComponent
            label="Nombre:"
            id="name"
            name="name"
            value={formData.name}        // ⭐ NUEVO
            onChange={handleChange}      // ⭐ NUEVO
            error={errors.name}          // ⭐ NUEVO
            placeholder="Ej: Cereal, Laptop, etc."  // ⭐ NUEVO
          />
          
          {/* Mismo para precio */}
          <InputComponent
            label="Precio:"
            type="text"
            id="price"
            name="price"
            value={formData.price}       // ⭐ NUEVO
            onChange={handleChange}      // ⭐ NUEVO
            error={errors.price}         // ⭐ NUEVO
            placeholder="Ej: 5.00, 125.99"  // ⭐ NUEVO
          />

          {/**
           * ✅ TUS BOTONES ORIGINALES - CON MEJORAS MÍNIMAS
           * 
           * Cambios:
           * - Agregado div con flex para ponerlos en línea
           * - Texto dinámico en botón Guardar ("Guardando..." mientras procesa)
           * - disabled={isSubmitting} para deshabilitar mientras guarda
           */}
          <div className='flex gap-2 mt-4'>
            <Button
              buttonType="submit"
              type="success"  // ✏️ Cambié a "success" (verde) para mejor UX
              text={isSubmitting ? "Guardando..." : "Guardar"}  // ⭐ Texto dinámico
              disabled={isSubmitting}  // ⭐ Deshabilitar mientras guarda
            />
            <Button
              text="Cancelar"
              type="danger"
              onClick={onCancel}
              disabled={isSubmitting}  // ⭐ Deshabilitar mientras guarda
              buttonType="button"
            />
          </div>
        </div>
      </form>
    </div>
  )
}

/**
 * ============================================================================
 * RESUMEN DE CAMBIOS EN TU CÓDIGO:
 * ============================================================================
 * 
 * ✅ MANTUVIMOS:
 * - Tu estructura de componente
 * - Tus props (onSubmit, onCancel)
 * - Tus componentes Button e InputComponent
 * - Tu estructura JSX del form
 * 
 * ⭐ AGREGAMOS:
 * - Estados para controlar el formulario
 * - Validación con REGEX
 * - Llamada al API (POST)
 * - Manejo de errores
 * - Feedback visual (loader, errores)
 */