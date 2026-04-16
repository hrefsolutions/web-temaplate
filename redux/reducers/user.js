import { createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";
import { toast } from "../../src/shared/functions";
import httpRequest from "../../src/shared/httpRequest";
import { auth } from "../../src/fb";

const initialState = {
  userData: null,
  error: null,
  modal: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Abre el modal de login de forma determinista (sin toggle).
    OpenModal(state) {
      state.modal = true;
    },
    // Cierra el modal de login de forma determinista (sin toggle).
    HideModal(state) {
      state.modal = false;
    },
    // Mantener compatibilidad con el código existente (toggle).
    // Idealmente reemplazar su uso por OpenModal/HideModal.
    ShowModal(state) {
      state.modal = !state.modal;
    },
    login(state, action) {
      state.userData = action.payload;
      state.error = null;
    },
    logOut(state, action) {
      state.userData = null;
      if (action.payload) {
        state.error = action.payload;
      }
    },
  },
});

export const { login, logOut, OpenModal, HideModal, ShowModal } =
  userSlice.actions;

export default userSlice.reducer;

/**
 * @constant CONTROLLER
 * @description este es el controlador correspondiente al endpoint del backend
 */
const CONTROLLER = "/usuarios";

/**
 * @function LogInBack
 * @description Esta función realiza el inicio de sesión del usuario. Envía una solicitud POST al endpoint de inicio de sesión con el correo electrónico del usuario.
 * Si el usuario es encontrado, se despacha la acción de inicio de sesión y se muestra un mensaje de éxito. Si no, se lanza un error.
 * @param {Object} data - Datos necesarios para el inicio de sesión.
 * @param {string} data.email - El correo electrónico del usuario.
 * @param {boolean} [data.showToaster=false] - Indica si se debe mostrar un toaster de éxito.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si no se encuentra el usuario o ocurre algún error en la solicitud.
 */
export const LogInBack = (data) => async (dispatch) => {
  try {
    const body = {
      email: data.email,
    };
    const response = await httpRequest.post(`${CONTROLLER}/email`, body);
    if (response.data === null) {
      throw new Error("Usuario no encontrado");
    }
    if (!response.user.enabled) {
      auth.signOut();
      return Swal.fire({
        icon: "info",
        title: "Su usuario ah sido dado de baja",
        text: "Si cree que esto es un error por favor comuniquese con nosotros.",
        confirmButtonText: "Aceptar",
      });
    }
    dispatch(login(response.user));

    if (data.showToaster) {
      toast.fire({
        icon: "success",
        title: "Inicio de sesión exitoso",
      });
    }
  } catch (error) {
    dispatch(logOut(error));
  }
};

/**
 * @function registerUser
 * @description Esta función registra un nuevo usuario. Envía una solicitud POST al endpoint de registro con la información del usuario.
 * Si el registro es exitoso, se realiza automáticamente el inicio de sesión y se muestra un mensaje de éxito. Si no, se lanza un error y se muestra un mensaje de error.
 * @param {Object} body - Datos necesarios para el registro del usuario.
 * @param {string} body.email - El correo electrónico del usuario.
 * @param {string} body.password - La contraseña del usuario.
 * @param {string} [body.name] - El nombre del usuario.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si ocurre algún error en la solicitud.
 */
export const registerUser = (body) => async (dispatch) => {
  try {
    await httpRequest.post(CONTROLLER, body);
    dispatch(LogInBack(body.email));
    toast.fire({
      icon: "success",
      title: "Registro exitoso",
    });
  } catch (error) {
    dispatch(logOut(error));
  }
};
