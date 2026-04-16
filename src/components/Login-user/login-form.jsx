import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { auth } from "../../fb";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { toast } from "../../shared/functions";
import Swal from "sweetalert2";
import { LogInBack } from "../../../redux/reducers/user";
import { useDispatch } from "react-redux";
import { useRouter } from "next/dist/client/router";
import httpRequest from "../../shared/httpRequest";

const LoginForm = ({ onHide, setResetPassword }) => {
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const googleAuth = new GoogleAuthProvider();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = React.useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email("Correo electrónico inválido")
      .required("El correo electrónico es obligatorio"),
    password: Yup.string().required("La contraseña es obligatoria"),
  });

  const signInGoogle = async () => {
    setLoading(true);
    try {
      const googleUser = await signInWithPopup(auth, googleAuth);
      const dbFetchUsers = await httpRequest.get(`/usuarios`);
      const userInDb = dbFetchUsers.find(
        (u) => u.email === googleUser.user.email
      );

      if (userInDb) {
        dispatch(
          LogInBack({ email: googleUser.user.email, showToaster: true })
        );
        onHide();
        return;
      }

      await httpRequest.post(`/usuarios`, {
        fullName: googleUser.user.displayName,
        email: googleUser.user.email,
        avatar: googleUser.user.photoURL,
        name: "completar",
        last_name: "completar",
        dni: 0,
        phone: 0,
      });

      dispatch(LogInBack({ email: googleUser.user.email, showToaster: true }));
      const res = await Swal.fire({
        customClass: { container: "sweet2-container" },
        title: "Completar datos",
        text: "Al registrarse con google debe completar sus datos de contacto, ¿desea completarlo ahora?",
        showDenyButton: true,
        confirmButtonText: "Si, completar",
        denyButtonText: "Recordarme mas tarde...",
      });

      if (res.isConfirmed) {
        await router.push("/usuario");
      }
      onHide();
    } catch (error) {
      console.error(error);
      toast.fire({
        icon: "error",
        title: "Error al iniciar sesión",
        text: "Por favor revise sus datos",
      });
    } finally {
      setLoading(false);
    }
  };

  const submitHandler = async (values) => {
    try {
      setLoading(true);
      const firebaseUser = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      if (!firebaseUser.user.emailVerified) {
        auth.signOut();
        return Swal.fire({
          title: "Debe confirmar su email para continuar",
          confirmButtonText: "Aceptar",
          icon: "info"
        });
      }
      dispatch(
        LogInBack({ email: firebaseUser.user.email, showToaster: true })
      );
      toast.fire({
        icon: "success",
        title: "Inicio de sesión exitoso",
      });
      onHide();
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error al iniciar sesión",
        text: "Por favor revise sus datos",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-lg-12">
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={LoginSchema}
        onSubmit={submitHandler}
      >
        {({ errors, touched }) => (
          <Form>
            <Field
              className="form-control"
              type="email"
              style={{ border: "1px solid gray", borderRadius: "15px" }}
              placeholder="Correo Electrónico"
              name="email"
            />
            {errors.email && touched.email && (
              <div className="text-danger">{errors.email}</div>
            )}
            <div className="password-field">
              <Field
                className="form-control mt-10"
                type={showPassword ? "text" : "password"}
                style={{ border: "1px solid gray", borderRadius: "15px" }}
                placeholder="Contraseña"
                name="password"
              />
              {errors.password && touched.password && (
                <div className="text-danger">{errors.password}</div>
              )}
              <span
                className={`password-toggle-icon mt-30 ${showPassword ? "show" : ""}`}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <i className="fas fa-eye-slash"></i>
                ) : (
                  <i className="fas fa-eye"></i>
                )}
              </span>
              <p className="btn" onClick={() => setResetPassword(true)}>
                {" "}
                ¿Olvidaste tu contraseña?
              </p>
            </div>

            <br />
            <button
              className="butn light w-100"
              type="submit"
              disabled={loading}
            >
              Iniciar Sesión
            </button>
            <button
              className="butn google w-100 mt-20"
              disabled={loading}
              onClick={signInGoogle}
            >
              <span className="fab fa-google mr-2" />
              Continuar con google
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginForm;
