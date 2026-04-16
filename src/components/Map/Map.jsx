import dynamic from 'next/dynamic';

/**
 * Representa un marcador en el mapa.
 * @typedef {Object} Markers
 * @property {number} lat - La latitud del marcador.
 * @property {number} lng - La longitud del marcador.
 * @property {string} [description] - La descripción del marcador, se muestra cuando se hace clic en él.
 */

/**
 * Las propiedades del componente MapNotImport.
 * @typedef {Object} MapProps
 * @property {Markers[]} markers - La lista de marcadores que se mostrarán en el mapa.
 * @property {number} [zoom=16] - El nivel de zoom del mapa. Valor por defecto: 16.
 * @property {number[]} [defaultCenter] - La posición central del mapa si no se especifica un centro. Si se proporciona, este reemplaza a `lat` y `lng`.
 * @property {Object} [className] - Las clases CSS para el contenedor del mapa.
 * @property {string} [className.root] - La clase CSS para el contenedor principal del mapa.
 * @property {string} [className.container] - La clase CSS para el contenedor del mapa.
 * @property {function} [onClick] - funcion onclikc del mapa que retorn lat: number y lng: number
 * @property {boolean} [hideScrollWheelZoom] - desactiva el zoom scroll
 */

/**
 * Muestra un mapa con un marcador en la ubicación especificada.
 * 
 * @param {MapProps} props - Las propiedades del componente.
 * @returns {JSX.Element} El componente del mapa renderizado.
 */

const Map = dynamic(() => import('./components/Map-NotImport'), {
  ssr: false, // Desactiva el renderizado del lado del servidor
});

export default Map;
