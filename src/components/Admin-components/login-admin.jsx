import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { logInAdmin } from "../../../redux/reducers/admin";

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Correo electrónico inválido")
    .required("El correo electrónico es obligatorio"),
  password: Yup.string().required("La contraseña es obligatoria"),
});

const LoginAdmin = () => {
  const { loading } = useSelector((state) => state.admin);
  const [showPassword, setShowPassword] = React.useState(false);
  const dispatch = useDispatch();

  const submitHandler = (values) => {
    dispatch(
      logInAdmin({
        email: values.email,
        password: values.password,
        showToaster: true,
      })
    );
  };

  return (
    <section
      className="section-padding"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="container ">
        <div
          className="mb-4 text-center"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          <a>
            <img
              src="/img/logo-dark.png"
              alt="logo"
              style={{ width: "150px" }}
            />
          </a>
        </div>
        <div style={{ maxWidth: "400px", width: "100%" }}>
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
                <div className="form-group">
                  <Field
                    className="form-control"
                    type="email"
                    placeholder="Correo Electrónico"
                    name="email"
                  />
                  {errors.email && touched.email && (
                    <div className="error">{errors.email}</div>
                  )}
                </div>
                <div className="form-group password-field">
                  <Field
                    className="form-control"
                    type={showPassword ? "text" : "password"}
                    placeholder="Contraseña"
                    name="password"
                  />
                  <span
                    className={`password-toggle-icon ${
                      showPassword ? "show" : ""
                    }`}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <i className="fas fa-eye-slash"></i>
                    ) : (
                      <i className="fas fa-eye"></i>
                    )}
                  </span>
                </div>
                {errors.password && touched.password && (
                  <div className="error">{errors.password}</div>
                )}
                <br />
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Cargando..." : "Iniciar Sesión"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default LoginAdmin;
