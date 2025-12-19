// src/components/Loader.jsx

/**
 * ============================================================================
 * COMPONENTE: Loader
 * ============================================================================
 * 
 * Este componente muestra una pantalla de carga mientras se procesan datos.
 * 
 * CÓMO FUNCIONA EL LOADER:
 * 
 * 1. OVERLAY OSCURO:
 *    - Cubre toda la pantalla con un fondo semi-transparente
 *    - Evita que el usuario haga click en otros elementos
 *    - Usa "fixed" para que cubra toda la ventana
 * 
 * 2. SPINNER ANIMADO:
 *    - Es un círculo con borde que gira infinitamente
 *    - Usa la clase "animate-spin" de Tailwind para la animación
 *    - El borde inferior es azul para dar efecto de carga
 * 
 * 3. MENSAJE:
 *    - Muestra un texto configurable (ej: "Cargando productos...")
 *    - Recibe el mensaje como prop (propiedad del componente)
 * 
 * USO:
 * <Loader message="Cargando productos..." />
 * 
 * @param {string} message - Mensaje a mostrar (default: "Cargando...")
 */
export default function Loader({ message = "Cargando..." }) {
  return (
    /**
     * CAPA 1: OVERLAY (Fondo oscuro semi-transparente)
     * 
     * - fixed: Posición fija que cubre toda la ventana
     * - inset-0: Equivale a top-0, right-0, bottom-0, left-0
     * - bg-black: Fondo negro
     * - bg-opacity-50: 50% de transparencia (se ve el fondo)
     * - flex: Usa flexbox para centrar contenido
     * - items-center: Centra verticalmente
     * - justify-center: Centra horizontalmente
     * - z-50: Coloca el loader encima de todo lo demás
     */
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      
      {/**
       * CAPA 2: TARJETA BLANCA (Contenedor del spinner y mensaje)
       * 
       * - bg-white: Fondo blanco
       * - rounded-lg: Bordes redondeados grandes
       * - p-8: Padding (espacio interno) de 2rem
       * - flex flex-col: Flexbox en columna (elementos uno debajo del otro)
       * - items-center: Centra los elementos horizontalmente
       * - shadow-xl: Sombra grande para dar profundidad
       */}
      <div className="bg-white rounded-lg p-8 flex flex-col items-center shadow-xl">
        
        {/**
         * CAPA 3: SPINNER (Círculo giratorio)
         * 
         * CÓMO FUNCIONA LA ANIMACIÓN:
         * - animate-spin: Clase de Tailwind que aplica rotación infinita
         *                 Esta animación está definida en el CSS de Tailwind:
         *                 @keyframes spin {
         *                   from { transform: rotate(0deg); }
         *                   to { transform: rotate(360deg); }
         *                 }
         * 
         * - rounded-full: Hace que el div sea un círculo perfecto
         * - h-16 w-16: Tamaño de 4rem x 4rem (64px x 64px)
         * - border-b-4: Borde inferior de 4px de grosor
         * - border-blue-600: Color azul del borde
         * - mb-4: Margen inferior de 1rem (espacio antes del mensaje)
         * 
         * RESULTADO VISUAL:
         * Un círculo transparente con borde azul en la parte inferior
         * que gira constantemente dando la sensación de carga
         */}
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
        
        {/**
         * CAPA 4: MENSAJE (Texto informativo)
         * 
         * - text-gray-700: Color gris oscuro
         * - font-medium: Grosor de fuente medio (ni muy delgada ni muy gruesa)
         * 
         * {message}: Muestra el texto que se pase como prop
         *            Si no se pasa nada, usa "Cargando..." por defecto
         */}
        <p className="text-gray-700 font-medium">{message}</p>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * EJEMPLO DE USO EN LA APLICACIÓN:
 * ============================================================================
 * 
 * En App.jsx:
 * 
 * const [isLoading, setIsLoading] = useState(false);
 * 
 * // Al cargar productos:
 * setIsLoading(true);  // Muestra el loader
 * const products = await productService.getAll();
 * setIsLoading(false); // Oculta el loader
 * 
 * // En el render:
 * {isLoading && <Loader message="Cargando productos..." />}
 * 
 * EXPLICACIÓN:
 * - isLoading es un estado (true o false)
 * - Cuando isLoading es true, el loader aparece
 * - Cuando isLoading es false, el loader desaparece
 * - El operador && significa "Y" (si la condición es true, renderiza el componente)
 */