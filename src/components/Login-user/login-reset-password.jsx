import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { auth } from "../../fb";
import { toast } from "../../shared/functions";
import { sendPasswordResetEmail } from "firebase/auth";

const ResetForm = ({ onHide, setResetPassword }) => {
  const [loading, setLoading] = React.useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email("Correo electrónico inválido")
      .required("El correo electrónico es obligatorio"),
  });

  const submitHandler = async (values) => {
    try {
      await sendPasswordResetEmail(auth, values.email);
      toast.fire({
        title: "Email enviado con exito",
        text: "Por favor fijese en su bandeja y continue con los pasos",
      });
      onHide();
      setResetPassword(false);
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error al enviar email",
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
          email: "",
        }}
        validationSchema={LoginSchema}
        onSubmit={submitHandler}
      >
        {({ errors, touched }) => (
          <Form>
            <Field
              className="form-control"
              type="email"
              style={{border: "1px solid gray", borderRadius: "15px"}}
              placeholder="Correo Electrónico"
              name="email"
            />
            {errors.email && touched.email && (
              <div className="text-danger">{errors.email}</div>
            )}
            <button
              className="btn butn light w-100 mt-20"
              type="submit"
              disabled={loading}
            >
              Enviar email de recuperacion
            </button>
            <button className="btn butn dark mt-10 w-100" style={{borderRadius: "50px"}} onClick={() => setResetPassword(false)}>
            Volver a iniciar sesion
      
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ResetForm;
