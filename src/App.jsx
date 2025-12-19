// src/App.jsx

/**
 * ============================================================================
 * TU COMPONENTE APP ORIGINAL - CON LOADER
 * ============================================================================
 * 
 * CAMBIOS REALIZADOS (manteniendo tu código):
 * ✅ Se agregó el import de Loader
 * ✅ Se agregó estado isLoading
 * ✅ Se agregó lógica de loader en loadProducts
 * ✅ Se agregó función handleProductCreated
 * ✅ Se mantuvieron TODOS tus imports y estructura
 */

import { useState , useEffect } from 'react'  // ✅ TU CÓDIGO ORIGINAL
import ProductList from './components/ProductList'  // ✅ TU CÓDIGO
import {productService} from './services/productService'  // ✅ TU CÓDIGO
import Button from './components/Button'  // ✅ TU CÓDIGO
import ProductForm  from './components/ProductForm'  // ✅ TU CÓDIGO
import Loader from './components/Loader'  // ⭐ NUEVO - Importar el loader

function App() {

  // ✅ TU CÓDIGO ORIGINAL
  const [products, setProducts]= useState([])
  const [showForm, setShowForm]= useState(false)
  
  /**
   * ⭐ NUEVO ESTADO: isLoading
   * 
   * CÓMO FUNCIONA EL LOADER:
   * 
   * isLoading es un estado que controla si se muestra el loader
   * - true: Loader visible (está cargando)
   * - false: Loader oculto (no está cargando)
   * 
   * FLUJO:
   * 1. Usuario entra a la app
   * 2. useEffect llama a loadProducts()
   * 3. loadProducts pone isLoading = true
   * 4. Se muestra el loader (círculo girando)
   * 5. Se hace la petición al API
   * 6. Llegan los datos
   * 7. loadProducts pone isLoading = false
   * 8. El loader desaparece
   * 9. Se muestra la lista de productos
   */
  const [isLoading, setIsLoading]= useState(false)

  // ✅ TU CÓDIGO ORIGINAL
  useEffect(()=>{
    loadProducts()
  }, [])

  /**
   * ==========================================================================
   * ✏️ TU FUNCIÓN ORIGINAL - CON LÓGICA DE LOADER
   * ==========================================================================
   * 
   * CAMBIOS MÍNIMOS:
   * - Agregado setIsLoading(true) al inicio
   * - Agregado setIsLoading(false) en finally
   * - Agregado mensaje de alerta si hay error
   */
  const loadProducts = async()=>{
    /**
     * ⭐ NUEVO - PASO 1: ACTIVAR LOADER
     * 
     * Esto hace que aparezca el spinner de carga
     */
    setIsLoading(true)
    
    try{
      // ✅ TU CÓDIGO ORIGINAL - Obtener productos del API
      const productsResponse = await productService.getAll()
      setProducts(productsResponse)
      printProducts(productsResponse)
      
    } catch(error){
      // ✅ TU CÓDIGO ORIGINAL - Log del error
      console.log(`Error from main: ${error}`)
      
      /**
       * ⭐ NUEVO - Informar al usuario
       * 
       * Es buena práctica mostrar un mensaje cuando falla
       */
      alert('Error al cargar los productos. Por favor recarga la página.')
      
    } finally {
      /**
       * ⭐ NUEVO - PASO 2: DESACTIVAR LOADER
       * 
       * finally se ejecuta SIEMPRE (haya error o no)
       * Esto asegura que el loader desaparezca
       * 
       * IMPORTANTE: ¿Por qué usar finally?
       * - Si usamos setIsLoading(false) en try, no se ejecuta si hay error
       * - Si lo ponemos en catch, no se ejecuta si todo va bien
       * - finally SIEMPRE se ejecuta, sin importar qué pase
       * 
       * EJEMPLO:
       * 
       * CON FINALLY (✓ correcto):
       * try {
       *   await cargarDatos()  // Si falla, va a catch
       * } catch {
       *   console.log("error")
       * } finally {
       *   setIsLoading(false)  // ✓ Se ejecuta SIEMPRE
       * }
       * 
       * SIN FINALLY (✗ incorrecto):
       * try {
       *   await cargarDatos()
       *   setIsLoading(false)  // ✗ No se ejecuta si hay error
       * } catch {
       *   console.log("error")
       *   // ✗ Olvidamos poner setIsLoading(false)
       *   // El loader quedaría girando por siempre
       * }
       */
      setIsLoading(false)
    }
  }

  // ✅ TU FUNCIÓN ORIGINAL - SIN CAMBIOS
  async function printProducts(products){
    products.forEach(product => {
      console.log(`${product.name} cuesta: $${product.price}`)
    })
  }

  /**
   * ==========================================================================
   * ⭐ NUEVA FUNCIÓN: handleProductCreated
   * ==========================================================================
   * 
   * Se ejecuta cuando ProductForm crea un producto exitosamente
   * 
   * CÓMO FUNCIONA:
   * 
   * 1. Usuario crea un producto en ProductForm
   * 2. ProductForm llama a onSubmit(newProduct)
   * 3. onSubmit es esta función (handleProductCreated)
   * 4. Esta función:
   *    a) Cierra el formulario (setShowForm(false))
   *    b) Recarga la lista para mostrar el nuevo producto
   * 
   * FLUJO VISUAL:
   * 
   * [Formulario abierto] -> Usuario crea "Cereal"
   *                      -> handleProductCreated se ejecuta
   *                      -> [Formulario se cierra]
   *                      -> [Loader aparece]
   *                      -> [Lista se actualiza con "Cereal"]
   *                      -> [Loader desaparece]
   * 
   * @param {Object} newProduct - El producto que se acaba de crear
   */
  const handleProductCreated = (newProduct) => {
    // Cerrar el formulario
    setShowForm(false)
    
    // Recargar la lista de productos
    // Esto hace otra petición GET al API para obtener todos los productos
    // (incluyendo el nuevo que acabamos de crear)
    loadProducts()
  }

  /**
   * ==========================================================================
   * ✅ TU ESTRUCTURA JSX ORIGINAL - CON LOADER AGREGADO
   * ==========================================================================
   */
  return <>
    {/**
     * ⭐ NUEVO - LOADER CONDICIONAL
     * 
     * RENDERIZADO CONDICIONAL EN REACT:
     * 
     * {condición && <ComponenteJSX/>}
     * 
     * Cómo funciona:
     * - Si condición es true -> renderiza el componente
     * - Si condición es false -> no renderiza nada
     * 
     * EJEMPLO:
     * 
     * isLoading = true:
     *   {true && <Loader/>}  -> Se renderiza Loader
     * 
     * isLoading = false:
     *   {false && <Loader/>} -> No se renderiza nada
     * 
     * RESULTADO VISUAL:
     * - Cuando isLoading = true: Aparece el spinner girando
     * - Cuando isLoading = false: El spinner desaparece
     * 
     * El Loader es un overlay que cubre toda la pantalla,
     * por eso se puede poner en cualquier parte del código
     */}
    {isLoading && <Loader message="Cargando productos..." />}

    {/**
     * ✅ TU CÓDIGO ORIGINAL - SIN CAMBIOS
     * 
     * Muestra el botón "Nuevo Producto" solo cuando el formulario está cerrado
     */}
    {
      !showForm && (
        <Button
          type="primary"
          text="Nuevo Producto"
          onClick={()=> setShowForm(true)}
          disabled={false}
        />
      )
    }
    
    {/**
     * ✏️ TU CÓDIGO ORIGINAL - CON CAMBIO MÍNIMO
     * 
     * CAMBIO:
     * onSubmit={()=> setShowForm(false)}  // ✗ Tu código original
     * onSubmit={handleProductCreated}     // ✓ Nuevo
     * 
     * ¿Por qué?
     * - Tu código original solo cerraba el formulario
     * - Ahora necesitamos también recargar la lista
     * - handleProductCreated hace ambas cosas
     */}
    {
      showForm && (
        <ProductForm
          onSubmit={handleProductCreated}  // ✏️ Cambio aquí
          onCancel={()=> setShowForm(false)}
        />
      )
    }
  
    {/* ✅ TU CÓDIGO ORIGINAL - SIN CAMBIOS */}
    <ProductList products={products}/>
  </>
}

export default App

/**
 * ============================================================================
 * RESUMEN VISUAL DEL FLUJO COMPLETO:
 * ============================================================================
 * 
 * 1. CARGA INICIAL:
 *    [Usuario entra] -> isLoading=true -> [Loader aparece]
 *                    -> API GET /products
 *                    -> isLoading=false -> [Loader desaparece]
 *                    -> [Lista aparece]
 * 
 * 2. CREAR PRODUCTO:
 *    [Click "Nuevo Producto"] -> [Formulario aparece]
 *    -> Usuario llena "Cereal" y "5.00"
 *    -> [Click "Guardar"]
 *    -> Validación REGEX ✓
 *    -> API POST /product
 *    -> [Formulario se cierra]
 *    -> isLoading=true -> [Loader aparece]
 *    -> API GET /products (recarga)
 *    -> isLoading=false -> [Loader desaparece]
 *    -> [Lista actualizada con "Cereal"]
 * 
 * 
 * ============================================================================
 * CAMBIOS EN TU CÓDIGO ORIGINAL:
 * ============================================================================
 * 
 * ✅ MANTUVIMOS:
 * - Todos tus imports
 * - Todos tus estados originales
 * - Tu estructura completa
 * - Tus componentes
 * - Tu lógica original
 * 
 * ⭐ AGREGAMOS:
 * - Import de Loader (1 línea)
 * - Estado isLoading (1 línea)
 * - setIsLoading(true) y finally en loadProducts (3 líneas)
 * - Función handleProductCreated (4 líneas)
 * - Render condicional de Loader (1 línea)
 * - Cambio de onSubmit (1 palabra)
 * 
 * TOTAL: ~11 líneas agregadas a tu código original
 */