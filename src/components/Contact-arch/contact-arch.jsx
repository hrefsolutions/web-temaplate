import React from "react";
import { Formik, Form, Field } from "formik";
import httpRequest from "../../shared/httpRequest";

const ContactArch = () => {
  const messageRef = React.useRef(null);
  const [loading, setLoading] = React.useState(false);

  function validateEmail(value) {
    let error;
    if (!value) {
      error = "Requerido";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
      error = "Email invalido";
    }
    return error;
  }

  const handleSubmit = async (values, resetForm) => {
    setLoading(true);
    try {
      await httpRequest.post("/notification", {
        name: values.name,
        email: values.email,
        message: values.message,
        phone: values.phone,
      });
      messageRef.current.innerText =
        "Su mensaje ha sido enviado con exito, un asesor se pondra en contacto lo mas pronto posible";
      setTimeout(() => {
        messageRef.current.innerText = "";
      }, 4000);
    } catch (error) {
      messageRef.current.innerText =
        "Su mensaje no ha podido enviarse, intente de nuevo o intente mas tarde";
      console.error(error);
    } finally {
      setLoading(false);
      resetForm();
    }
  };
  return (
    <section
      id="contact-arch"
      className="contact-sec style2 section-padding position-re bg-img"
      style={{ backgroundImage: "url(/img/fondo-contacto.jpg)", height: "80%" }}
    >
      <div className="container">
        <div className="row justify-content-end">
          <div className="col-lg-6 col-md-8">
            <div className="sec-head text-left">
              <h3
                className="wow fadeIn"
                data-wow-delay=".3s"
                style={{ fontSize: "40px" }}
              >
                Contactanos
              </h3>
            </div>
          </div>
        </div>
        <div className="row justify-content-end">
          <div className="col-lg-6 col-md-8">
            <div className="form wow fadeInUp" data-wow-delay=".5s">
              <Formik
                initialValues={{
                  name: "",
                  email: "",
                  phone: "",
                  message: "",
                }}
                onSubmit={(values, { resetForm }) =>
                  handleSubmit(values, resetForm)
                }
              >
                {({ errors, touched }) => (
                  <Form id="contact-form">
                    <div className="messages" ref={messageRef}></div>
                    <br />

                    <div className="controls">
                      <div className="row">
                        <div className="col-lg-6">
                          <div
                            className="form-group"
                            style={{ fontWeight: "bold" }}
                          >
                            Nombre:
                            <Field
                              id="form_name"
                              type="text"
                              name="name"
                              required="Requerido"
                              className="form-control custom-input"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            Teléfono:
                            <Field
                              id="form_phone"
                              type="text"
                              name="phone"
                              required="Requerido"
                              className="form-control custom-input"
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="form-group">
                            Correo Electrónico:
                            <Field
                              validate={validateEmail}
                              id="form_email"
                              type="email"
                              name="email"
                              required="Requerido"
                              className="form-control custom-input"
                            />
                            {errors.email && touched.email && (
                              <div className="text-danger">{errors.email}</div>
                            )}
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="form-group">
                            Mensaje:
                            <Field
                              as="textarea"
                              id="form_message"
                              name="message"
                              style={{ resize: "none", height: "150px" }}
                              rows="5"
                              required="Requerido"
                              className="form-control custom-input"
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="text-center">
                            <button
                              type="submit"
                              disabled={loading}
                              className="nb butn transparent mt-30 fw-800"
                              style={{ border: "2px solid black" }}
                            >
                              <span className="ls3 text-u">Enviar</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactArch;
