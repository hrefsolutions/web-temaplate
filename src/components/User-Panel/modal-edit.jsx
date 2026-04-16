import { Field, Form, Formik } from "formik";
import React from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { toast } from "../../shared/functions";
import { LogInBack } from "../../../redux/reducers/user";
import httpRequest from "../../shared/httpRequest";
import axios from "axios";

const ModalEdit = () => {
  const { userData } = useSelector((state) => state.user);
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const dispatch = useDispatch();
  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      const submitValues = { ...values, dniFrontImage: "", dniBackImage: "" };
      if (values.dniFrontImage && values.dniBackImage) {
        const imageFormDataFront = new FormData();
        imageFormDataFront.append("file", values.dniFrontImage);
        imageFormDataFront.append(
          "upload_preset",
          process.env.NEXT_APP_PRESET_KEY
        );
        const imageFormDataBack = new FormData();
        imageFormDataBack.append("file", values.dniBackImage);
        imageFormDataBack.append(
          "upload_preset",
          process.env.NEXT_APP_PRESET_KEY
        );

        const responseDniFront = await axios.post(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_APP_CLOUD_NAME}/image/upload`,
          imageFormDataFront
        );

        const responseDniBack = await axios.post(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_APP_CLOUD_NAME}/image/upload`,
          imageFormDataBack
        );

        submitValues.dniFrontImage = responseDniFront.data.url;
        submitValues.dniBackImage = responseDniBack.data.url;
      }

      await httpRequest.put(`/usuarios/update/${userData._id}`, { ...submitValues });
      toast.fire({
        title: "Datos actualizados correctamente",
        icon: "success",
      });
      dispatch(LogInBack({ email: userData.email, showToaster: false }));
      setShow(false);
    } catch (error) {
      console.error(error);
      toast.fire({
        icon: "error",
        title: "Error al modificar datos",
        text: "Por favor intente de nuevo mas tarde",
      });
    } finally {
      setLoading(false);
    }
  };
  const RegisterSchema = Yup.object().shape({
    phone: Yup.number().positive("El numero no puede ser negativo"),
    dni: Yup.number().positive("El numero no puede ser negativo"),
    dniFrontImage: Yup.string().required(
      "La imagen del frente del dni es requerida"
    ),
    dniBackImage: Yup.string().required(
      "La imagen del dorso del dni es requerida"
    ),
  });

  const COMPLETE_DATA =
    (userData.name || userData.last_name) === "completar" || userData.dni === 0;

  return (
    <>
      <li className="mt-10" onClick={() => setShow(true)}>
        <button className="btn btn-warning w-100">
          {COMPLETE_DATA ? "Completar datos" : "Editar datos"}
        </button>
      </li>
      <Modal show={show} centered>
        <Modal.Header>
          <h2>Editar datos</h2>
          <button className="btn btn-dark" onClick={() => setShow(false)}>
            x
          </button>
        </Modal.Header>
        <Modal.Body>
          <Formik
            validationSchema={RegisterSchema}
            initialValues={{
              name: userData?.name === "completar" ? "" : userData?.name,
              last_name:
                userData?.last_name === "completar" ? "" : userData?.last_name,
              dni: userData?.dni === 0 ? "" : userData?.dni,
              phone: userData?.phone === 0 ? "" : userData?.phone,
              dniFrontImage:
                userData?.dniFrontImage === undefined
                  ? ""
                  : userData?.dniFrontImage,
              dniBackImage:
                userData?.dniBackImage === undefined
                  ? ""
                  : userData?.dniBackImage,
            }}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, setFieldValue }) => (
              <Form>
                <label>Nombre:</label>
                <Field
                  className="form-control"
                  placeholder="Nombre"
                  name="name"
                />
                <label className="mt-10">Apellido:</label>
                <Field
                  className="form-control"
                  placeholder="Apellido"
                  name="last_name"
                />
                <label className="mt-10">DNI:</label>
                <Field
                  className="form-control"
                  placeholder="DNI"
                  name="dni"
                  type="number"
                />
                {errors.dni && touched.dni && (
                  <div className="error">{errors.dni}</div>
                )}
                <label className="mt-10">Telefono:</label>
                <Field
                  className="form-control"
                  placeholder="Telefono"
                  type="number"
                  name="phone"
                />
                {errors.phone && touched.phone && (
                  <div className="error">{errors.phone}</div>
                )}
                <hr />
                <h6 className="mt-10">Fotos del DNI</h6>
                <br />
                <label>Foto del frente: </label>
                <input
                  className="form-control"
                  name="dniFrontImage"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(event) => {
                    setFieldValue("dniFrontImage", event.target.files[0]);
                  }}
                />
                {errors.dniFrontImage && touched.dniFrontImage && (
                  <div className="error">{errors.dniFrontImage}</div>
                )}
                <label className="mt-10">Foto del dorso: </label>
                <input
                  className="form-control"
                  name="dniBackImage"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(event) => {
                    setFieldValue("dniBackImage", event.target.files[0]);
                  }}
                />
                {errors.dniBackImage && touched.dniBackImage && (
                  <div className="error">{errors.dniBackImage}</div>
                )}
                <button
                  className="btn btn-dark w-100 mt-20"
                  type="submit"
                  disabled={loading}
                >
                  Editar
                </button>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ModalEdit;
