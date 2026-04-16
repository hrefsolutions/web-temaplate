import axios from "axios";

const BASE_URL = process.env.NEXT_APP_URL_BACK || "http://localhost:4001";

/**
 * Un conjunto de funciones para realizar peticiones HTTP utilizando un token de autenticación almacenado localmente.
 * @namespace
 */
const httpPrivate = {
  /**
   * Realiza una solicitud GET a la URL proporcionada.
   * @param {string} url - La URL a la que se realizará la solicitud GET.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  get: (url) => {
    const token = localStorage.getItem('token');
    return axios.get(`${BASE_URL}${url}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => response.data);
  },
  /**
   * Realiza una solicitud POST a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud POST.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud POST.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  post: (url, body) => {
    const token = localStorage.getItem('token');
    return axios.post(`${BASE_URL}${url}`, body, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => response.data);
  },
  /**
   * Realiza una solicitud PUT a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud PUT.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud PUT.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  put: (url, body) => {
    const token = localStorage.getItem('token');
    return axios.put(`${BASE_URL}${url}`, body, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => response.data);
  },
  /**
   * Realiza una solicitud PATCH a la URL proporcionada con los datos del cuerpo especificados.
   * @param {string} url - La URL a la que se realizará la solicitud PATCH.
   * @param {*} body - Los datos que se enviarán en el cuerpo de la solicitud PATCH.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  patch: (url, body) => {
    const token = localStorage.getItem('token');
    return axios.patch(`${BASE_URL}${url}`, body, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },
  /**
   * Realiza una solicitud DELETE a la URL proporcionada.
   * @param {string} url - La URL a la que se realizará la solicitud DELETE.
   * @returns {Promise} - Una promesa que se resuelve con la respuesta de la solicitud.
   */
  delete: (url) => {
    const token = localStorage.getItem('token');
    return axios.delete(`${BASE_URL}${url}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => response.data);
  }
};

export default httpPrivate;