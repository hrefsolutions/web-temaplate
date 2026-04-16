import { createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../src/shared/httpRequest";
import Swal from "sweetalert2";
import { toast } from "../../src/shared/functions";
import httpPrivate from "../../src/shared/httpPrivate";

const compararPorPrecio = (a, b) => {
  return a.price - b.price;
};
const compararPorPrecioDescendente = (a, b) => {
  return b.price - a.price;
};

const propertiesSlice = createSlice({
  name: "properties",
  initialState: {
    properties: null,
    filterProperties: null,
    activeFilters: { category: "", bedrooms: 0, bathrooms: 0 },
    activeView: "cards",
    loading: false,
    error: null,
  },
  reducers: {
    // General GET //
    fetchPropertyStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchPropertySuccesfull(state, action) {
      state.loading = false;
      state.properties = action.payload;
      state.filterProperties = action.payload;
    },
    fetchPropertyByDates(state, action) {
      state.filterProperties = state.properties.filter((p) =>
        action.payload.properties.includes(p._id)
      );
      if (action.payload.numPeople) {
        state.filterProperties = state.filterProperties.filter(
          (p) => p.extras.capacity >= action.payload.numPeople
        );
      }
      if(action.payload.bedrooms) {
        state.filterProperties = state.filterProperties.filter(
          (p) => p.extras.bedrooms === action.payload.bedrooms
        );
      }
      if (action.payload.garage) {
        state.filterProperties = state.filterProperties.filter(
          (p) => p.extras.garage
        );
      }
      state.loading = false;
    },
    fetchPropertyFailiure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    // General GET //

    // Create Property //
    createPropertyStart(state) {
      state.loading = true;
      state.error = null;
    },
    createPropertySuccesfull(state) {
      state.loading = false;
    },
    createPropertyFailiure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Create Property //
    // Modify Property //
    modifyPropertyStart(state) {
      state.loading = true;
      state.error = null;
    },
    modifyPropertySuccesfull(state) {
      state.loading = false;
    },
    modifyPropertyFailiure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    // Modify Property //

    // Modify Property //
    deletePropertyStart(state) {
      state.loading = true;
      state.error = null;
    },
    deletePropertySuccesfull(state) {
      state.loading = false;
    },
    deletePropertyFailiure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    // Modify Property //

    // Sorts //
    sortByPriceDESC(state) {
      state.loading = true;
      state.filterProperties = state.filterProperties.sort(
        compararPorPrecioDescendente
      );
      state.loading = false;
    },

    sortByPriceASC(state) {
      state.loading = true;
      state.filterProperties = state.filterProperties.sort(compararPorPrecio);
      state.loading = false;
    },
    // Sorts //

    // Active filters //

    setActiveFilter(state, action) {
      const { type, value } = action.payload;
      state.activeFilters = { ...state.activeFilters, [type]: value };
    },

    setActiveView(state, action) {
      state.activeView = action.payload;
    },
    // Active filters //

    // Filters //

    filterByPrice(state, action) {
      state.loading = true;
      state.filterProperties = state.filterProperties.filter(
        (p) => p.price >= action.payload.min && p.price <= action.payload.max
      );
      state.loading = false;
    },

    filterByBedrooms(state, action) {
      state.loading = true;
      if (action.payload === 4) {
        state.filterProperties = state.filterProperties.filter(
          (p) => p.extras.bedrooms >= 4
        );
        state.loading = false;
        return;
      }
      state.filterProperties = state.filterProperties.filter(
        (p) => p.extras.bedrooms === action.payload
      );
      state.loading = false;
    },

    filterByBathrooms(state, action) {
      state.loading = true;
      if (action.payload === 3) {
        state.filterProperties = state.filterProperties.filter(
          (p) => p.extras.bathroom >= 3
        );
        state.loading = false;
        return;
      }
      state.filterProperties = state.filterProperties.filter(
        (p) => p.extras.bathroom === action.payload
      );
      state.loading = false;
    },

    filterBySearchBar(state, action) {
      state.loading = true;
      state.filterProperties = state.properties.filter((p) =>
        p.name.toLowerCase().includes(action.payload.toLowerCase())
      );
      state.loading = false;
    },

    clearFilters(state) {
      state.loading = true;
      state.filterProperties = state.properties;
      state.activeFilters = { category: "", bedrooms: 0, bathrooms: 0 };
      state.loading = false;
    },

    // Filters //
  },
});

export const {
  fetchPropertyStart,
  fetchPropertySuccesfull,
  fetchPropertyByDates,
  fetchPropertyFailiure,
  createPropertyStart,
  createPropertySuccesfull,
  createPropertyFailiure,
  modifyPropertyStart,
  modifyPropertySuccesfull,
  modifyPropertyFailiure,
  deletePropertyStart,
  deletePropertySuccesfull,
  deletePropertyFailiure,
  sortByPriceDESC,
  sortByPriceASC,
  filterByPrice,
  filterByBedrooms,
  filterByBathrooms,
  filterBySearchBar,
  clearFilters,
  setActiveFilter,
  setActiveView,
} = propertiesSlice.actions;
export default propertiesSlice.reducer;

/**
 * @constant CONTROLLER
 * @description este es el controlador correspondiente al endpoint del backend
 */
const CONTROLLER = "/property";

/**
 * @function fetchProperties
 * @description Esta función obtiene todas las propiedades enviando una solicitud GET al endpoint correspondiente. Despacha acciones para manejar el inicio, éxito o fallo de la solicitud.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */
export const fetchProperties = () => async (dispatch) => {
  try {
    dispatch(fetchPropertyStart());
    const allProperties = await httpRequest.get(CONTROLLER);
    dispatch(fetchPropertySuccesfull(allProperties));
  } catch (error) {
    toast.fire({
      icon: "error",
      title: `No se pudo conectar con el servidor`,
      confirmButtonText: "Aceptar",
    });
    dispatch(fetchPropertyFailiure(error.message));
  }
};

/**
 * @function fetchPropertiesByDate
 * @description Esta funcion devuelve todas las propiedades que estan disponibles en las fechas ingresadas por el usuario.
 * @param {Object} body - Datos necesarios para crear la propiedad.
 * @param {string} body.checkIn - Fecha de ingreso del usuario.
 * @param {string} body.checkOut - Fecha de egreso del usuario.
 * @param {number} body.numPeople - Cuantas personas necesita albergar la propiedad.
 * @param {number} body.bedrooms - Cantidad de dormitorios.
 * @param {boolean} body.garage - Si quiere o no garage.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */

export const fetchPropertiesByDate = (body) => async (dispatch) => {
  try {
    dispatch(modifyPropertyStart());
    const response = await httpRequest.get(
      `${CONTROLLER}/availability-properties?startDate=${body.checkIn}&endDate=${body.checkOut}`
    );
    dispatch(
      fetchPropertyByDates({
        properties: response,
        garage: body.garage,
        bedrooms: body.bedrooms,
        numPeople: body.numPeople,
      })
    );
  } catch (error) {
    toast.fire({
      icon: "error",
      title: `Hubo un error al intenar filtrar las propiedades`,
      confirmButtonText: "Aceptar",
    });
    dispatch(modifyPropertyFailiure());
  }
};
/**
 * @function createProperty
 * @description Esta función crea una nueva propiedad enviando una solicitud POST al endpoint correspondiente. Despacha acciones para manejar el inicio, éxito o fallo de la solicitud.
 * Después de crear la propiedad, obtiene todas las propiedades actualizadas.
 * @param {Object} body - Datos necesarios para crear la propiedad.
 * @param {string} body.name - El nombre de la propiedad.
 * @param {number} body.price - El precio de la propiedad.
 * @param {string} body.address - La dirección de la propiedad.
 * @param {string} body.description - La descripción de la propiedad.
 * @param {string} body.propertyType - El tipo de propiedad.
 * @param {Object} body.extras - Información adicional de la propiedad.
 * @param {number} body.extras.bathroom - Número de baños.
 * @param {number} body.extras.bedrooms - Número de dormitorios.
 * @param {number} body.extras.total_m2 - Metros cuadrados totales.
 * @param {number} body.extras.cover_m2 - Metros cuadrados cubiertos.
 * @param {boolean} body.extras.garage - Si tiene garage.
 * @param {Object} body.extras.services - Servicios disponibles en la propiedad.
 * @param {boolean} body.extras.services.gas_natural - Si tiene gas natural.
 * @param {boolean} body.extras.services.internet - Si tiene internet.
 * @param {boolean} body.extras.services.elevator - Si tiene ascensor.
 * @param {string} body.currency - La moneda del precio.
 * @param {string} body.coverImg - URL de la imagen de portada.
 * @param {string[]} body.img - URLs de las imágenes adicionales.
 * @param {number[]} body.coordinates - Coordenadas de la propiedad.
 * @param {Object} body.ubication - Ubicación de la propiedad.
 * @param {string} [body.ubication.country] - País de la propiedad.
 * @param {string} [body.ubication.state] - Estado/Provincia de la propiedad.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */
export const createProperty = (body) => async (dispatch) => {
  try {
    dispatch(createPropertyStart());
    await httpRequest.post(CONTROLLER, body);
    dispatch(fetchProperties());
    dispatch(createPropertySuccesfull());
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: `${error.response.data.message}`,
      confirmButtonText: "Aceptar",
    });
    dispatch(createPropertyFailiure());
  }
};

/**
 * @function modifyProperty
 * @description Esta función modifica una propiedad existente enviando una solicitud PUT al endpoint correspondiente. Despacha acciones para manejar el inicio, éxito o fallo de la solicitud.
 * Después de modificar la propiedad, obtiene todas las propiedades actualizadas.
 * @param {Object} body - Datos necesarios para modificar la propiedad.
 * @param {string} body._id - El ID de la propiedad a modificar.
 * @param {string} [body.name] - El nombre de la propiedad.
 * @param {number} [body.price] - El precio de la propiedad.
 * @param {string} [body.address] - La dirección de la propiedad.
 * @param {string} [body.description] - La descripción de la propiedad.
 * @param {string} [body.propertyType] - El tipo de propiedad.
 * @param {Object} [body.extras] - Información adicional de la propiedad.
 * @param {number} [body.extras.bathroom] - Número de baños.
 * @param {number} [body.extras.bedrooms] - Número de dormitorios.
 * @param {number} [body.extras.total_m2] - Metros cuadrados totales.
 * @param {number} [body.extras.cover_m2] - Metros cuadrados cubiertos.
 * @param {boolean} [body.extras.garage] - Si tiene garage.
 * @param {Object} [body.extras.services] - Servicios disponibles en la propiedad.
 * @param {boolean} [body.extras.services.gas_natural] - Si tiene gas natural.
 * @param {boolean} [body.extras.services.internet] - Si tiene internet.
 * @param {boolean} [body.extras.services.elevator] - Si tiene ascensor.
 * @param {string} [body.currency] - La moneda del precio.
 * @param {string} [body.coverImg] - URL de la imagen de portada.
 * @param {string[]} [body.img] - URLs de las imágenes adicionales.
 * @param {number[]} [body.coordinates] - Coordenadas de la propiedad.
 * @param {Object} body.ubication - Ubicación de la propiedad.
 * @param {string} [body.ubication.country] - País de la propiedad.
 * @param {string} [body.ubication.state] - Estado/Provincia de la propiedad.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */
export const modifyProperty = (body) => async (dispatch) => {
  try {
    dispatch(modifyPropertyStart());
    await httpPrivate.put(`${CONTROLLER}/${body._id}`, body);
    toast.fire({
      title: "Propiedad modificada correctamente",
      icon: "success",
    });
    dispatch(fetchProperties());
    dispatch(modifyPropertySuccesfull());
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: `${error.response.data.message}`,
      confirmButtonText: "Aceptar",
    });
    dispatch(createPropertyFailiure());
  }
};

/**
 * @function deleteProperty
 * @description Esta función elimina una propiedad existente enviando una solicitud DELETE al endpoint correspondiente con el ID de la propiedad.
 * Despacha acciones para manejar el inicio, éxito o fallo de la solicitud.
 * Después de eliminar la propiedad, obtiene todas las propiedades actualizadas.
 * @param {string} id - El ID de la propiedad a eliminar.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */
export const deleteProperty = (id) => async (dispatch) => {
  if (!id) {
    Swal.fire({
      icon: "error",
      title: "La propiedad a eliminar debe tener un identificador válido",
      confirmButtonText: "Aceptar",
    });
    return;
  }
  try {
    dispatch(deletePropertyStart());
    await httpPrivate.delete(`${CONTROLLER}/${id}`);
    toast.fire({ title: "Propiedad eliminada correctamente", icon: "success" });
    dispatch(fetchProperties());
    dispatch(deletePropertySuccesfull());
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: `${error.response.data.message}`,
      confirmButtonText: "Aceptar",
    });
    dispatch(deletePropertyFailiure());
  }
};
