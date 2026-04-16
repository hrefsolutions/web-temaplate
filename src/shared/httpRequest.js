import axios from "axios";

const BASE_URL = process.env.NEXT_APP_URL_BACK || "http://localhost:4001";

/**
 * Un conjunto de funciones para realizar peticiones HTTP con opciones de encabezados personalizados.
 * @namespace
 */
const httpRequest = {
  /**
   * Realiza una solicitud GET a la URL proporcionada.
   * @param {string} url - La URL a la que se realizará la solicitud GET.
   * @param {Object} [headers] - Los encabezados opcionales para incluir en la solicitud.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  get: (url, headers) => {
    if (headers === undefined) {
      return axios.get(`${BASE_URL}${url}`).then(response => response.data);
    }
    return axios.get(`${BASE_URL}${url}`, { headers }).then(response => response.data);
  },
  /**
   * Realiza una solicitud POST a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud POST.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud POST.
   * @param {Object} [headers] - Los encabezados que se enviarán con la solicitud POST.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  post: (url, body, headers) => {
    if (headers === undefined) {
      return axios.post(`${BASE_URL}${url}`, body).then(response => response.data);
    }
    return axios.post(`${BASE_URL}${url}`, body, { headers }).then(response => response.data);
  },
  /**
   * Realiza una solicitud PUT a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud PUT.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud PUT.
   * @param {Object} [headers] - Los encabezados que se enviarán con la solicitud PUT.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  put: (url, body, headers) => {
    if (headers === undefined) {
      return axios.put(`${BASE_URL}${url}`, body).then(response => response.data);
    }
    return axios.put(`${BASE_URL}${url}`, body, { headers }).then(response => response.data);
  },
  /**
   * Realiza una solicitud PATCH a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud PATCH.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud PATCH.
   * @param {Object} [headers] - Los encabezados que se enviarán con la solicitud PATCH.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  patch: (url, body, headers) => {
    if (headers === undefined) {
      return axios.patch(`${BASE_URL}${url}`, body).then(response => response.data);
    }
    return axios.patch(`${BASE_URL}${url}`, body, { headers }).then(response => response.data);
  },
  /**
   * Realiza una solicitud DELETE a la URL proporcionada.
   * @param {string} url - La URL a la que se realizará la solicitud DELETE.
   * @param {Object} [headers] - Los encabezados opcionales para incluir en la solicitud.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  delete: (url, headers) => {
    if (headers === undefined) {
      return axios.delete(`${BASE_URL}${url}`).then(response => response.data);
    }
    return axios.delete(`${BASE_URL}${url}`, { headers }).then(response => response.data);
  }
};

export default httpRequest;