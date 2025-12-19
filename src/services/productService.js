// src/services/productService.js

/**
 * ============================================================================
 * TU SERVICIO ORIGINAL - SOLO SE AGREGA EL MÉTODO create()
 * ============================================================================
 */

const API_BASE_URL = 'http://ec2-3-236-168-225.compute-1.amazonaws.com/api'

export const productService = {

    /**
     * ========================================================================
     * ✅ TU MÉTODO ORIGINAL - NO SE TOCA
     * ========================================================================
     * 
     * Obtiene todos los productos desde el API
     */
    async getAll(){
        try{
            const response = await fetch(`${API_BASE_URL}/product`)
            console.log(response)
            if(!response.ok){
                throw new Error('Error fetching products')
            }
            return await response.json()
        } catch(error){
            console.error(`Error: ${error}`)
            throw error
        }
    },

    /**
     * ========================================================================
     * ⭐ MÉTODO NUEVO - PARA CREAR PRODUCTOS
     * ========================================================================
     * 
     * CÓMO FUNCIONA LA CREACIÓN DE UN PRODUCTO:
     * 
     * 1. RECIBE UN OBJETO:
     *    product = { name: "Cereal", price: 5.00 }
     * 
     * 2. HACE UNA PETICIÓN POST AL API:
     *    - POST: Método HTTP para crear recursos nuevos
     *    - Headers: Informa al servidor que enviamos JSON
     *    - Body: Los datos del producto en formato JSON
     * 
     * 3. EL API RESPONDE:
     *    - Si todo está bien (status 200): Devuelve el producto creado con su ID
     *    - Si hay error (status 400/500): Lanza un error
     * 
     * 4. RETORNAMOS EL PRODUCTO CREADO:
     *    Para que el formulario pueda confirmar la creación
     * 
     * 
     * EQUIVALENCIA CON EL CURL DEL REQUISITO:
     * ----------------------------------------
     * 
     * CURL:
     * curl --location 'http://{{base_url}}/api/product' \
     * --header 'Content-Type: application/json' \
     * --data '{"id": 0, "name": "Cereal", "price": 5.0}'
     * 
     * JAVASCRIPT (este método):
     * fetch(url, {
     *   method: 'POST',                    // = curl --location (POST implícito)
     *   headers: {
     *     'Content-Type': 'application/json'  // = --header
     *   },
     *   body: JSON.stringify({...})       // = --data
     * })
     * 
     * @param {Object} product - Objeto con name y price
     * @returns {Promise<Object>} Producto creado con su ID
     */
    async create(product) {
        try {
            /**
             * PASO 1: HACER LA PETICIÓN POST
             * 
             * fetch(url, opciones):
             * - url: Dirección del API
             * - opciones: Objeto con configuración de la petición
             */
            const response = await fetch(`${API_BASE_URL}/product`, {
                
                /**
                 * METHOD: Tipo de petición HTTP
                 * 
                 * GET: Para leer/obtener datos (lo usa getAll)
                 * POST: Para crear datos nuevos (lo usamos aquí)
                 * PUT: Para actualizar datos existentes
                 * DELETE: Para eliminar datos
                 */
                method: 'POST',
                
                /**
                 * HEADERS: Información adicional de la petición
                 * 
                 * Content-Type: application/json
                 * - Le dice al servidor que estamos enviando datos en formato JSON
                 * - Sin este header, el servidor no sabría cómo interpretar los datos
                 */
                headers: {
                    'Content-Type': 'application/json',
                },
                
                /**
                 * BODY: Los datos que enviamos al servidor
                 * 
                 * JSON.stringify():
                 * - Convierte un objeto JavaScript a texto JSON
                 * - Ejemplo: {name: "Cereal"} -> '{"name":"Cereal"}'
                 * 
                 * El objeto que enviamos:
                 * {
                 *   id: 0,              // El API lo reemplaza con el ID real
                 *   name: "Cereal",     // Viene de product.name
                 *   price: 5.00         // Viene de product.price (convertido a número)
                 * }
                 * 
                 * parseFloat():
                 * - Convierte un string a número decimal
                 * - "5.00" -> 5.00
                 * - Asegura que el API reciba un número, no un string
                 */
                body: JSON.stringify({
                    id: 0,
                    name: product.name,
                    price: parseFloat(product.price)
                })
            });

            console.log('POST Response:', response);

            /**
             * PASO 2: VERIFICAR SI LA PETICIÓN FUE EXITOSA
             * 
             * response.ok:
             * - true: Si el status es 200-299 (éxito)
             * - false: Si el status es 400-599 (error)
             * 
             * Si hay error:
             * 1. Intentamos obtener el mensaje de error del servidor
             * 2. Si no hay mensaje, usamos uno genérico
             * 3. Lanzamos un error para que lo capture el catch
             */
            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(errorData?.message || 'Error creating product');
            }

            /**
             * PASO 3: RETORNAR EL PRODUCTO CREADO
             * 
             * response.json():
             * - Convierte la respuesta del servidor de JSON a objeto JavaScript
             * - El API normalmente retorna el producto con su ID:
             *   {id: 123, name: "Cereal", price: 5.00}
             */
            return await response.json();
            
        } catch (error) {
            /**
             * MANEJO DE ERRORES
             * 
             * Si algo sale mal:
             * 1. Log del error en consola (para debugging)
             * 2. Lanzar el error para que lo maneje quien llamó esta función
             */
            console.error(`Error creating product: ${error}`);
            throw error;
        }
    }
}

/**
 * ============================================================================
 * FLUJO COMPLETO DE CREACIÓN:
 * ============================================================================
 * 
 * 1. Usuario llena formulario:
 *    - Nombre: "Cereal"
 *    - Precio: "5.00"
 * 
 * 2. ProductForm llama:
 *    await productService.create({name: "Cereal", price: 5.00})
 * 
 * 3. Este método envía al API:
 *    POST http://api.com/product
 *    Body: {"id": 0, "name": "Cereal", "price": 5.0}
 * 
 * 4. El API procesa y responde:
 *    {"id": 123, "name": "Cereal", "price": 5.0}
 * 
 * 5. El método retorna al formulario:
 *    {id: 123, name: "Cereal", price: 5.0}
 * 
 * 6. El formulario muestra éxito y recarga la lista
 */