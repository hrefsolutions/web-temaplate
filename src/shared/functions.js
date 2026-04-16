import Swal from "sweetalert2";
import axios from "axios";
import { CLOUDINARY_URL_UPLOAD } from "./interfaces"

/**
 * Crea un vector (Array) del tipo de dato especificado.
 * @param {Array} array - Vector (Array).
 * @returns {Array} - Vector (Array) del tipo especificado.
 */
export function toArray(array) {
  if (!Array.isArray(array)) {
    return [];
  }
  return array;
}

/**
 * Convierte un valor en un número, con la opción de proporcionar un valor predeterminado en caso de error.
 * @param {*} value - El valor que se intentará convertir en un número.
 * @param {number} [def=0] - El valor predeterminado que se utilizará si la conversión falla o no se proporciona.
 * @returns {number} - El valor convertido a número o el valor predeterminado en caso de error.
 */
export function parseNumber(value, def = 0) {
  const parsedValue = Number(value);
  if (isNaN(parsedValue)) {
    return def !== undefined ? def : 0;
  }
  return parsedValue;
}

/**
 * Convierte un valor en una cadena de texto o devuelve un valor predeterminado si no es una cadena o es un objeto vacío.
 *
 * @param {*} value - El valor que se desea convertir a una cadena de texto.
 * @param {string | undefined} defaultValue - (Opcional) El valor predeterminado que se retornará si value no es una cadena o es un objeto vacío.
 * @returns {string} - Una cadena de texto si value es una cadena, o el valor predeterminado si se proporciona, de lo contrario, una cadena vacía.
 */
export function toString(value, defaultValue) {
  if (value) {
    if (typeof value === "object" && Object.keys(value).length === 0) {
      if (defaultValue !== undefined && typeof defaultValue === "string") {
        return defaultValue;
      }
      return "";
    }
    return value.toString();
  }

  if (defaultValue !== undefined && typeof defaultValue === "string") {
    return defaultValue;
  }

  return "";
}

/**
 * Si el valor (value) es de tipo booleano, lo devuelve, sino devuelve un default (def) o false en su defecto.
 *
 * @param {*} value - El valor que se desea convertir a un booleano.
 * @param {boolean | undefined} def - (Opcional) El valor predeterminado que se retornará si value no es un booleano.
 * @returns {boolean} - Un valor booleano igual a value si value es un booleano, o el valor predeterminado si se proporciona; de lo contrario, false.
 */
export function toBoolean(value, def) {
  if (typeof value === "boolean") return value;
  return def || false;
}

/**
 * Dada una fecha en formato ISO 8601 {@link https://en.wikipedia.org/wiki/ISO_8601}:
 * Transforma la fecha de formato ISO 8601 a "DD-MM-YYYY HH:MM:sss".
 * El formato de salida dependerá de los parámetros que reciba la función.
 * @param {string} isoDate Cadena de fecha con formato ISO 8601.
 * @param {boolean} includeTime True si el formato de salida incluye tiempo "HH:MM", False si no incluye "HH:MM".
 * @param {string} format Caracter divisor de fecha, puede ser "DD-MM-YYYY HH:MM" ó "DD/MM/YYYY HH:MM".
 * @param {number} days Cantidad de días que serán sumados o restados a los días de la fecha.
 * @param {boolean} includeSeconds True si el formato de salida incluye tiempo ":sss", False si no incluye ":sss".
 * @returns {string} Cadena de fecha con formato "DD-MM-YYYY HH:MM:sss" en su forma extendida, "DD-MM-YYYY" en su forma reducida.
 */
export const formatDate = (
  isoDate = "",
  includeTime = true,
  format = "/",
  days = 0,
  includeSeconds = false
) => {
  if (isoDate && isoDate.length === 10) isoDate = isoDate + " 00:00:00";
  const fecha = isoDate ? new Date(dateToStr(isoDate)) : new Date();
  return formatContructorDate(fecha, includeTime, format, days, includeSeconds);
};

/**
 * Dada una cadena de fecha con formato ISO 8601 {@link https://en.wikipedia.org/wiki/ISO_8601}:
 * Elimina de dicha cadena las apariciones de "T" y "Z".
 * @param {string} date Cadena con formato de fecha.
 * @returns {string} Cadena con formato fecha YYYY-MM-DD HH:mm:ss.
 */
const dateToStr = (date) => {
  return date && date.replace
    ? date.replace("T", " ").replace("Z", "").substr(0, 19)
    : date;
};

/**
 * Dada una fecha en formato ISO 8601 {@link https://en.wikipedia.org/wiki/ISO_8601}:
 * Transforma la fecha de formato ISO 8601 a "DD-MM-YYYY HH:MM:sss".
 * El formato de salida dependerá de los parámetros que reciba la función.
 * @param {Date | null | undefined} fecha Fecha de tipo {@link Date} con formato ISO 8601.
 * @param {boolean} includeTime True si el formato de salida incluye tiempo "HH:MM", False si no incluye "HH:MM".
 * @param {"-" | "/"} format Caracter divisor de fecha, puede ser "DD-MM-YYYY HH:MM" ó "DD/MM/YYYY HH:MM".
 * @param {number} days Cantidad de días que serán sumados o restados a los días de la fecha.
 * @param {boolean} includeSeconds True si el formato de salida incluye tiempo ":sss", False si no incluye ":sss".
 * @returns {string} Cadena de fecha con formato "DD-MM-YYYY HH:MM:sss" en su forma extendida, "DD-MM-YYYY" en su forma reducida.
 */
const formatContructorDate = (
  fecha,
  includeTime = true,
  format = "/",
  days = 0,
  includeSeconds = false
) => {
  let res = "";
  try {
    if (fecha && fecha.getDate) {
      if (days && days !== 0) fecha.setDate(fecha.getDate() + days);
      const d = fecha.getDate();
      const m = fecha.getMonth() + 1;
      const y = fecha.getFullYear();
      const h = fecha.getHours();
      const M = fecha.getMinutes();
      if (format === "/") {
        if (d < 10) res = "0";
        res += d.toString() + "/";
        if (m < 10) res += "0";
        res += m.toString() + "/";
        res += y.toString();
      } else {
        if (d < 10) res = "0";
        res += d.toString() + "-";
        if (m < 10) res += "0";
        res += m.toString() + "-";
        res += y.toString();
      }

      if (includeTime === true || includeSeconds === true) {
        res += " ";
        if (h < 10) res += "0";
        res += h.toString() + ":";
        if (M < 10) res += "0";
        res += M.toString();

        if (includeSeconds === true) {
          res += ":";
          if (fecha.getSeconds() < 10) res += "0";
          res += fecha.getSeconds().toString();
        }
      }
    }
  } catch (error) {
    res = "";
  }

  return res;
};

/**
 * @constant toast
 * @description Esta constante configura una instancia de SweetAlert2 para mostrar notificaciones tipo toast.
 * La configuración incluye la posición, duración y comportamiento del toast.
 * Utiliza la posición "top-start" y se cierra automáticamente después de 2500ms,
 * pero puede detener y reanudar el temporizador al pasar el ratón sobre el toast.
 * @property {boolean} toast - Indica que el tipo de alerta es un toast.
 * @property {string} position - La posición del toast en la pantalla.
 * @property {Object} customClass - Clase personalizada para el contenedor del toast.
 * @property {boolean} showConfirmButton - Oculta el botón de confirmación.
 * @property {number} timer - Tiempo en milisegundos antes de que el toast se cierre automáticamente.
 * @property {boolean} showCloseButton - Muestra el botón de cerrar en el toast.
 * @property {Function} didOpen - Función que se ejecuta cuando el toast se abre.
 * Detiene el temporizador cuando el ratón está sobre el toast y lo reanuda cuando se retira.
 * @returns {Swal} Instancia de SweetAlert2 configurada para mostrar notificaciones tipo toast.
 */
export const toast = Swal.mixin({
  toast: true,
  position: "top-start",
  customClass: { container: "sweet2-container" },
  showConfirmButton: false,
  timer: 2500,
  showCloseButton: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

/**
 * @function compareDate
 * @description Compara la fecha de hoy con la fecha ingresada.
 * @param {string} date - La fecha en formato AAAA-MM-DD.
 * @returns {boolean} true si la fecha ingresada es menor o igual a la fecha de hoy, false si es mayor.
 */

export const compareDate = (date) => {
  const TODAY = new Date();
  const todayStringDate = new Date(
    TODAY.getFullYear(),
    TODAY.getMonth(),
    TODAY.getDate()
  );
  const paramsDate = new Date(date);

  return paramsDate <= todayStringDate;
};

/**
 * Sube una imagen a Cloudinary.
 *
 * @param {File} image - El archivo de imagen que se subirá.
 * @returns {Promise<string|null>} - Una promesa que resuelve con la URL de la imagen subida si tiene éxito, o `null` si ocurre un error.
 * 
 * @throws {Error} Si la solicitud de carga falla, el error será registrado en la consola.
 */
export const uploadImage = async (image) => {
  const imageFormData = new FormData();
  imageFormData.append("file", image);
  imageFormData.append("upload_preset", process.env.NEXT_APP_PRESET_KEY);

  try {
    const res = await axios.post(CLOUDINARY_URL_UPLOAD, imageFormData);
    return res.data.url;
  } catch (err) {
    console.error(err);
    return null;
  }
};