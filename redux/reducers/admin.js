import { createSlice } from "@reduxjs/toolkit";
import { toast } from "../../src/shared/functions";
import httpRequest from "../../src/shared/httpRequest";
import httpPrivate from "../../src/shared/httpPrivate";

const initialState = {
  admin: false,
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    logInStart(state) {
      state.loading = true;
    },
    login(state) {
      state.admin = true;
      state.loading = false;
    },
    loginError(state, action) {
      state.admin = false;
      state.loading = false;
      state.error = action.payload;
    },
    logOut(state, action) {
      state.admin = false;
      state.loading = false;
      if (action.payload) {
        state.error = action.payload;
      }
    },
  },
});

export const { logInStart, login, loginError, logOut } = adminSlice.actions;

export default adminSlice.reducer;

/**
 * @constant CONTROLLER
 * @description este es el controlador correspondiente al endpoint del backend
 */
const CONTROLLER = "/auth";

/**
 * @function LogInBack
 * @description Esta funcion inicia sesion en el administrador, primero comprueba si hay un token existente, en caso de haberlo inicia sesion automatico y si no hay o no es valido simplemente desloguea el usuario y elimina el token en desuso. Por otro lado puede recibir otros parametros como email y contraseña y asi genera un nuevo token.
 * @param {Object} data - Datos necesarios para el inicio de sesión.
 * @param {string} data.email - El correo electrónico del usuario.
 * @param {string} data.password - El correo electrónico del usuario.
 * @param {boolean} [data.showToaster=false] - Indica si se debe mostrar un toaster de éxito.
 * @returns {Function} Dispatch - Función de Redux Thunk para el manejo asíncrono de acciones.
 * @throws {Error} Si no se encuentra el usuario o ocurre algún error en la solicitud.
 */
export const logInAdmin = (data) => async (dispatch) => {
  try {
    dispatch(logInStart());

    const tokenExist = window.localStorage.getItem("token");
    if (tokenExist) {
      const response = await httpPrivate.get(`${CONTROLLER}/verify-token`);
      if (response.message === "Token aún válido.") {
        return dispatch(login());
      }
      throw new Error("Token ya vencio o no es valido");
    }

    const response = await httpRequest.post(`${CONTROLLER}/login`, {
      email: data.email,
      password: data.password,
    });

    if (response.data === null) {
      throw new Error("Administrador no encontrado");
    }
    
    window.localStorage.setItem("token", response.access_token);
    dispatch(login());

    if (data.showToaster) {
      toast.fire({
        icon: "success",
        title: "Inicio de sesión exitoso",
      });
    }
  } catch (error) {
    window.localStorage.removeItem("token");
    toast.fire({
      title: "Hubo un error al iniciar sesion",
      text: error.response?.data?.message,
      icon: "error",
    });
    dispatch(loginError(error.response?.data?.message));
  }
};
