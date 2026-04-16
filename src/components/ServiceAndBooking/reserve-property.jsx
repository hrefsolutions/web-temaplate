import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { OpenModal } from "../../../redux/reducers/user";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../fb";
import Swal from "sweetalert2";
import * as Yup from "yup";
import { useRouter } from "next/dist/client/router";
import { Field, Form, Formik } from "formik";
import httpRequest from "../../shared/httpRequest";
import { toast } from "../../shared/functions";
import ModalTransferencia from "./modal-transferencia";
import httpPrivate from "../../shared/httpPrivate";


const ReserveProperty = ({ property }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const [user] = useAuthState(auth);
  const { userData } = useSelector((state) => state.user);
  const router = useRouter();
  const [availability, setAvailability] = React.useState(false);
  const [errorAvailability, setErrorAvailability] = React.useState(false);
  const [totalPrice, setTotalPrice] = React.useState(0);
  const [showModalTransfer, setShowModalTransfer] = React.useState(false);
  const [date, setDate] = React.useState({ startDate: "", endDate: "" });
  const [notification, setNotificaction] = React.useState('')

  React.useEffect(() => {
    fetchNotification()
  }, [])
  
  const fetchNotification = async () => {
    try {
      setLoading(true)
      const body = await httpPrivate.get("/notification/message");
      if (body.message) {
        setNotificaction(body.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const showModal = () => {
    setShowModalTransfer(true);
  };

  const hideModal = () => {
    setShowModalTransfer(false);
  };

  const validationSchema = Yup.object().shape({
    startDate: Yup.date().required("La fecha de ingreso es requerida"),
    endDate: Yup.date()
      .min(
        Yup.ref("startDate"),
        "La fecha de egreso debe ser posterior a la fecha de ingreso"
      )
      .required("La fecha de egreso es requerida"),
  });

  const handleLoginUser = () => {
    dispatch(OpenModal());
  };

  /**
   * @constant URL_FRONT
   * @description Url del frontend del proyecto.
   */

  const URL_FRONT = process.env.NEXT_APP_URL_FRONT;

  const handleSubmit = async (values, resetForm) => {
    if (!user) {
      return handleLoginUser();
    }
    const COMPLETAR = "completar";
    if (
      (userData.name || userData.last_name) === COMPLETAR ||
      (userData.dni || userData.phone) === 0
    ) {
      return Swal.fire({
        title: "Completar datos",
        icon: "info",
        text: "Debe completar sus datos en el panel de usuario para continuar con la reserva",
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonText: "Aceptar",
      }).then((res) => {
        if (res.isConfirmed) {
          router.push("/usuario");
        }
      });
    }
    if ((userData.dniFrontImage.length || userData.dniBackImage.length) <= 0) {
      return Swal.fire({
        title: "Completar datos",
        icon: "info",
        text: "Para reservar por favor suba una foto del DNI del frente y dorso desde su panel de usuario",
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonText: "Aceptar",
      }).then((res) => {
        if (res.isConfirmed) {
          router.push("/usuario");
        }
      });
    }
    try {
      setLoading(true);
      const response = await httpRequest.get(
        `/property/${property._id}/${values.startDate}/${values.endDate}`
      );
      if (response.message.includes("Disponibilidad confirmada")) {
        const response = await httpRequest.post(`/payments/link`, {
          property: { property, price: 25000 },
          successUrl: `${URL_FRONT}/reserva`,
          failureUrl: `${URL_FRONT}/reserva`,
          autoReturn: "all",
        });
        const link = response.link;
        return Swal.fire({
          title: "Atención",
          icon: "warning",
          showCancelButton: true,
          cancelButtonText: "Cancelar",
          confirmButtonColor: "#000000",
          confirmButtonText: "Continuar",
          text: "Por favor, una vez acreditado su pago no salga ni refresque la pagina",
        }).then((res) => {
          if (res.isConfirmed) {
            window.localStorage.setItem("propertyId", property._id);
            window.localStorage.setItem("startDate", values.startDate);
            window.localStorage.setItem("endDate", values.endDate);
            router.push(link);
          }
        });
      }
      Swal.fire({
        title: "Lo sentimos...",
        text: "El departamento ya esta alquilado para esas fechas, por favor intente con otras fechas",
        icon: "info",
        confirmButtonText: "Aceptar",
      });
      handleClose(false);
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Hubo un error al reservar la propiedad",
        text: "Por favor intente de nuevo mas tarde",
      });
    } finally {
      setLoading(false);
      resetForm();
    }
  };

  const handleCheckStatus = async (startDate, endDate, showLabelText) => {
    if (!startDate || !endDate) {
      return;
    }
    setLoading(true);
    try {
      const response = await httpRequest.get(
        `/property/${property._id}/${startDate}/${endDate}`
      );

      if (
        showLabelText &&
        response.message.includes(
          "Disponibilidad confirmada para las fechas seleccionadas."
        )
      ) {
        setAvailability(true);
        setTotalPrice(calculateTotalPrice(startDate, endDate));
      } else {
        setErrorAvailability(true);
      }
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Hubo un error al revisar disponibilidad",
        text: "Por favor intente de nuevo mas tarde",
      });
    } finally {
      setLoading(false);
      setTimeout(() => {
        setErrorAvailability(false);
        setAvailability(false);
      }, 4500);
    }
  };

  const handleTransferencia = async () => {
    if (!user) {
      return handleLoginUser();
    }
    try {
      setLoading(true);
      const responseUser = await Swal.fire({
        title: "Atención",
        icon: "warning",
        confirmButtonColor: "#000000",
        text: "Una vez que confirmemos la disponibilidad se confirmara la reserva y podra transferir",
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonText: "Sí, continuar",
      });
      if (responseUser.isConfirmed) {
        const orderValues = {
          user_id: userData._id,
          startDate: date.startDate,
          endDate: date.endDate,
          propertyId: property._id,
          payment: { paymentId: "transferencia" },
          state: "pendiente",
        };
        const body = {
          createOrderDto: orderValues,
          paymentStatus: true,
        };
        await httpRequest.post(
          `/payments/payment-order/create/${userData._id}?bankTransfer=true`,
          body
        );
        toast.fire({
          icon: "success",
          title: "Orden cargada exitosamente",
        });
      }
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Hubo un error al cargar la orden",
        text: "Por favor intente mas tarde",
      });
    } finally {
      hideModal();
      setTimeout(() => {
        router.reload();
      }, 2500);
    }
  };

  /**
   * @constant TODAY
   * @description Fecha de hoy.
   */

  const TODAY = new Date();
  TODAY.setDate(TODAY.getDate() + 1);
  /**
   * @constant MAX_DATE
   * @description Fecha maxima bloqueada para que el usuario no elija meses superiores a 3 meses a partir de hoy.
   */

  const MAX_DATE = new Date(TODAY);
  MAX_DATE.setMonth(MAX_DATE.getMonth() + 6);

  const calculateTotalPrice = (startDate, endDate) => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const timeDiff = end - start;
      const nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
      return nights * property.price;
    }
    return 0;
  };

  const renderTotalPrice = () => {
    if (loading) return;
    if (totalPrice) {
      return `${property.currency} ${totalPrice.toLocaleString("Es-es")}`;
    }

    return "Debe calcular el precio / disponibilidad";
  };

  return (
    <div className="col-md-6 d-flex align-items-stretch mt-10">
      <div
        className="card p-3 w-100"
        style={{
          borderRadius: "15px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          border: "none",
        }}
      >
        <h4 className="mb-4 mt-20" style={{ fontWeight: "bold" }}>
          {property.currency} {property.price.toLocaleString("ES-es")} / noche
        </h4>
        <Formik
          initialValues={{ startDate: "", endDate: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, setFieldValue }) => {
            return (
              <Form>
                <div
                  className="card p-3 mb-4"
                  style={{ borderRadius: "10px", border: "1px solid #eee" }}
                >
                  <div className="mb-3">
                    <label
                      htmlFor="checkin"
                      className="form-label"
                      style={{ fontWeight: "bold" }}
                    >
                      Check-in
                    </label>
                    <Field
                      type="date"
                      name="startDate"
                      onChange={(e) => {
                        setFieldValue("startDate", e.target.value);
                        setDate({ ...date, startDate: e.target.value });
                      }}
                      className="form-control mb-2"
                      min={TODAY.toISOString().split("T")[0]}
                      max={MAX_DATE.toISOString().split("T")[0]}
                    />
                    {errors.startDate && touched.startDate && (
                      <div className="text-danger">{errors.startDate}</div>
                    )}

                    <hr
                      className="my-2"
                      style={{ borderTop: "1px solid #eee" }}
                    />
                  </div>
                  <div className="mb-3">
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
                        setDate({ ...date, endDate: e.target.value });
                        handleCheckStatus(
                          values.startDate,
                          e.target.value,
                          true
                        );
                      }}
                      disabled={!values.startDate}
                      title={
                        !values.startDate
                          ? "Debe seleccionar una fecha de ingreso primero"
                          : ""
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
                  </div>
                  <hr
                    className="my-2"
                    style={{ borderTop: "1px solid #eee" }}
                  />
                  <div className="d-flex align-items-center">
                    <p className="m-0" style={{ fontSize: "12px" }}>
                      <i className="fa fa-clock me-2" aria-hidden="true"></i> El
                      horario de check-in es a partir de las 14:00 PM y
                      check-out 10:00 AM.
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  {availability && (
                    <label className="text-success mt-10">
                      ¡El departamento esta disponible para estas fechas!
                    </label>
                  )}
                  {errorAvailability && (
                    <label className="text-danger mt-10">
                      Lo sentimos, el departamento no se encuentra disponible
                      para las fechas seleccionadas, intente con otras.
                    </label>
                  )}
                  <button
                    className="nb butn light w-100 mt-20"
                    type="button"
                    onClick={showModal}
                    disabled={loading || !values?.startDate || !values?.endDate}
                    style={{
                      fontWeight: "bold",
                      fontSize: "14px",
                    }}
                  >
                    REALIZA TU PRE-RESERVA AQUÍ
                  </button>
                </div>
              </Form>
            );
          }}
        </Formik>
        <p className="text-center mt-20">
          El mínimo de días que se pueden reservar es dos
        </p>
        <p className="text-center mt-10 text-danger fw-700" >
          {notification}
        </p>
        <hr />
        <div className="d-flex justify-content-between align-items-center">
          <strong style={{ fontSize: "16px" }}>Total a abonar</strong>

          <span
            style={{ fontSize: "16px" }}
            className={totalPrice && "text-success"}
          >
            {loading && "cargando..."}
            {renderTotalPrice()}
          </span>
        </div>
        <p className="m-0 fz-12">
          <i className="fa fa-info-circle" aria-hidden="true"></i> El valor
          expresado en dólares se toma con la cotización{" "}
          <a
            href="https://dolarhoy.com/"
            target="_blank"
            rel="noreferrer"
            className="text-underlined text-info"
          >
            dólar blue
          </a>
        </p>
      </div>
      <ModalTransferencia
        show={showModalTransfer}
        loading={loading}
        onHide={hideModal}
        handleTransferencia={handleTransferencia}
        property={{name: property.name, startDate: date.startDate, endDate: date.endDate}}
      />
    </div>
  );
};

export default ReserveProperty;
