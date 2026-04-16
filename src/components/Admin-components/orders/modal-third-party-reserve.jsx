import { Field, Form, Formik } from "formik";
import React from "react";
import { Modal } from "react-bootstrap";
import { useSelector } from "react-redux";
import { toArray } from "../../../shared/functions";

const ModalThirdPartyReserve = ({
  show,
  onHide,
  allPlataforms,
  handleSubmit,
  submitLoading,
}) => {
  const { properties } = useSelector((state) => state.properties);
  /**
   * @constant TODAY
   * @description Fecha de hoy.
   */

  const TODAY = new Date();
  TODAY.setDate(TODAY.getDate() + 1);
  const MAX_DATE = new Date(TODAY);
  MAX_DATE.setMonth(MAX_DATE.getMonth() + 12);

  return (
    <Modal show={show} size="lg">
      <Modal.Header style={{ background: "#000000" }}>
        <h6 className="text-white">Crear una nueva reserva</h6>
        <span onClick={onHide} style={{ cursor: "pointer", color: "white" }}>
          X
        </span>
      </Modal.Header>
      <Modal.Body>
        <Formik
          onSubmit={handleSubmit}
          initialValues={{
            userId: "",
            propertyId: "",
            startDate: "",
            endDate: "",
            payment: {
              paymentId: "",
              paymentStatus: true,
            },
          }}
        >
          {({ values, setFieldValue, errors, touched }) => {
            return (
              <Form>
                <label style={{ fontWeight: "bold" }}>
                  Plataforma de la reserva
                </label>
                <Field
                  as="select"
                  className="form-control"
                  name="userId"
                  style={{ border: "1px solid #dee2e6" }}
                >
                  <option value={""}>Seleccione la plataforma</option>
                  {toArray(allPlataforms).map((p) => (
                    <option key={p._id} value={p.value}>
                      {" "}
                      {p.name}
                    </option>
                  ))}
                </Field>
                <label className="mt-10" style={{ fontWeight: "bold" }}>
                  Seleccione la propiedad a reservar
                </label>
                <Field
                  as="select"
                  className="form-control"
                  name="propertyId"
                  style={{ border: "1px solid #dee2e6" }}
                >
                  <option value={""}>Seleccione la propiedad</option>
                  {properties?.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} - {p.address}
                    </option>
                  ))}
                </Field>
                <label
                  htmlFor="checkin"
                  className="form-label mt-10"
                  style={{ fontWeight: "bold" }}
                >
                  Check-in
                </label>
                <Field
                  type="date"
                  name="startDate"
                  disabled={!values.propertyId}
                  title={
                    !values.propertyId
                      ? "Debe seleccionar una propiedad primero"
                      : "Ingrese fecha de inicio de la reserva"
                  }
                  className="form-control mb-2"
                  max={MAX_DATE.toISOString().split("T")[0]}
                />
                {errors.startDate && touched.startDate && (
                  <div className="text-danger">{errors.startDate}</div>
                )}

                <label
                  htmlFor="checkout"
                  className="form-label"
                  style={{ fontWeight: "bold" }}
                >
                  Check-out
                </label>
                <Field
                  type="date"
                  className="form-control"
                  name="endDate"
                  onChange={(e) => {
                    setFieldValue("endDate", e.target.value);
                  }}
                  disabled={!values.startDate}
                  title={
                    !values.startDate
                      ? "Debe seleccionar una fecha de ingreso primero"
                      : "Ingrese fecha de egreso primero"
                  }
                  min={
                    values.startDate &&
                    new Date(
                      new Date(values.startDate).setDate(
                      new Date(values.startDate).getDate() + 2
                      )
                    )
                      .toISOString()
                      .split("T")[0]
                  }
                  max={MAX_DATE.toISOString().split("T")[0]}
                />
                {errors.endDate && touched.endDate && (
                  <div className="text-danger">{errors.endDate}</div>
                )}

                {values?.userId && (
                  <>
                    <label className="mt-10" style={{ fontWeight: "bold" }}>
                      Id de referencia
                    </label>
                    <br />
                    {allPlataforms.map((p) => {
                      if (p.value === values.userId) {
                        return (
                          <input
                            key={p.value}
                            disabled
                            value={p.name}
                            style={{
                              cursor: "not-allowed",
                              width: "100px",
                              textAlign: "center",
                              border: "1px solid #dee2e6",
                            }}
                          />
                        );
                      }
                      <input disabled />;
                    })}{" "}
                    -{" "}
                    <Field
                      name="payment.paymentId"
                      placeholder={
                        "Id de referencia de la plataforma seleccionada"
                      }
                      style={{ width: "85%", border: "1px solid #dee2e6" }}
                    />
                  </>
                )}
                <button
                  className="btn butn dark w-100 mt-20"
                  type="submit"
                  style={{ borderRadius: "50px" }}
                  disabled={submitLoading}
                >
                  Cargar reserva
                </button>
              </Form>
            );
          }}
        </Formik>
      </Modal.Body>
    </Modal>
  );
};

export default ModalThirdPartyReserve;
