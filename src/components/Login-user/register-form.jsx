import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { auth } from "../../fb";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { registerUser } from "../../../redux/reducers/user";
import { toast } from "../../shared/functions";

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required("El nombre es obligatorio"),
  last_name: Yup.string().required("El apellido es obligatorio"),
  email: Yup.string()
    .email("Correo electrónico inválido")
    .required("El correo electrónico es obligatorio"),
  password: Yup.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
  password2: Yup.string()
    .oneOf([Yup.ref("password"), null], "Las contraseñas deben coincidir")
    .required("Debe repetir la contraseña"),
  dni: Yup.number()
    .positive("Tiene que ser un numero positivo")
    .required("El DNI es obligatorio"),
  phone: Yup.number()
    .positive("Tiene que ser un numero positivo")
    .required("El telefono es obligatorio"),
});

const RegisterForm = ({ onHide }) => {
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (values) => {
    const submitValues = {
      ...values,
      fullName: `${values.name} ${values.last_name}`,
    };
    try {
      setLoading(true);
      dispatch(registerUser(submitValues));
      const response = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      await sendEmailVerification(response.user);
      auth.signOut();
      onHide();
      Swal.fire({
        icon: "success",
        title: "Email enviado con exito",
        text: "Por favor revise su bandeja de correos para verificar su email",
        confirmButtonText: "Aceptar",
      });
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error al registrarse",
        text: "Por favor intente de nuevo mas tarde",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-lg-12">
      <Formik
        initialValues={{
          name: "",
          last_name: "",
          email: "",
          password: "",
          password2: "",
          dni: "",
          phone: "",
        }}
        validationSchema={RegisterSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form>
            <label>Nombre:</label>
            <Field className="form-control" placeholder="Nombre" name="name" />
            {errors.name && touched.name && (
              <div className="text-danger">{errors.name}</div>
            )}
            <label className="mt-10">Apellido:</label>
            <Field
              className="form-control"
              placeholder="Apellido"
              name="last_name"
            />
            {errors.last_name && touched.last_name && (
              <div className="text-danger">{errors.last_name}</div>
            )}

            <label className="mt-10">DNI:</label>
            <Field
              className="form-control"
              placeholder="DNI"
              type="number"
              name="dni"
            />
            {errors.dni && touched.dni && (
              <div className="text-danger">{errors.dni}</div>
            )}
            <label className="mt-10">Telefono:</label>
            <Field
              className="form-control"
              placeholder="Telefono"
              type="number"
              name="phone"
            />
            {errors.phone && touched.phone && (
              <div className="text-danger">{errors.phone}</div>
            )}

            <label className="mt-10">Email:</label>
            <Field className="form-control" placeholder="email" name="email" />
            {errors.email && touched.email && (
              <div className="text-danger">{errors.email}</div>
            )}
            <label className="mt-10">Contraseña:</label>
            <Field
              className="form-control"
              placeholder="contraseña"
              type="password"
              name="password"
            />
            {errors.password && touched.password && (
              <div className="text-danger">{errors.password}</div>
            )}
            <label className="mt-10">Repetir contraseña:</label>
            <Field
              className="form-control"
              placeholder="repetir contraseña"
              type="password"
              name="password2"
            />
            {errors.password2 && touched.password2 && (
              <div className="text-danger">{errors.password2}</div>
            )}

            <div className="col-lg-12 text-center mt-30">
              <button
                className="butn dark"
                style={{ borderRadius: "50px" }}
                type="submit"
                disabled={loading || Object.keys(errors).length > 0}
              >
                Registrarse
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterForm;
