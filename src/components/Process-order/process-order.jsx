import { useRouter } from "next/dist/client/router";
import React from "react";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";
import LoaderSpinner from "../Loading-spinner/loading-spinner";
import httpRequest from "../../shared/httpRequest";

const ProcessOrder = () => {
  const [loading, setLoading] = React.useState(false);
  const { userData } = useSelector((state) => state.user);
  const router = useRouter();

  const createOrder = async () => {
    try {
      const propertyId = window.localStorage.getItem("propertyId");
      const startDate = window.localStorage.getItem("startDate");
      const endDate = window.localStorage.getItem("endDate");
      if (
        userData &&
        router.query.status &&
        router.query.payment_id &&
        propertyId &&
        startDate &&
        endDate
      ) {
        if (router.query.status === "approved") {
          const body = {
            paymentStatus: true,
            createOrderDto:{
              payment: {
                paymentId: router.query.payment_id,
                paymentStatus: true
              },
              propertyId,
              startDate,
              endDate,
            }
          }
          await httpRequest.post(
            `/payments/payment-order/create/${userData._id}`,
            body
          );
          window.localStorage.removeItem("propertyId");
          window.localStorage.removeItem("startDate");
          window.localStorage.removeItem("endDate");
          return Swal.fire({
            icon: "success",
            title: "Reserva exitosa",
            text: "podra visualizarla en su panel de usuario",
            confirmButtonText: "Aceptar",
          }).then((res) => {
            if (res.isConfirmed) {
              setLoading(false);
              router.push("/usuario");
            }
          });
        }
        setLoading(false);
        Swal.fire({
          title: "Hubo un error con su reserva",
          text: "Por favor intente de nuevo",
          showCancelButton: true,
          cancelButtonText: "Cancelar reserva",
          confirmButtonText: "Intentar de nuevo",
        }).then((res) => {
          window.localStorage.removeItem("startDate");
          window.localStorage.removeItem("endDate");
          if (res.isConfirmed) {
            router.push(`/propiedades/${propertyId}`);
            return;
          }
          window.localStorage.removeItem("propertyId");
          router.push("/");
        });
      }
    } catch (error) {
      window.localStorage.removeItem("startDate");
      window.localStorage.removeItem("endDate");
      window.localStorage.
      Swal.fire({
        title: "Hubo un error con su reserva",
        text: "Por favor intente de nuevo",
        showCancelButton: true,
        cancelButtonText: "Cancelar reserva",
        confirmButtonText: "Intentar de nuevo",
      }).then((res) => {
        if (res.isConfirmed) {
          router.push(`/propiedades/${propertyId}`);
          return;
        }
        router.push("/");
      });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    setLoading(true);
    createOrder();
  }, [router, userData]);

  return (
    <section className="section-padding" style={{ minHeight: "70vh" }}>
      <div className="container">
        <div className="row justify-content-center text-center">
          {loading ? (
            <>
              <LoaderSpinner noMinH />
              <h3>
                Por favor no refresque ni cierre la pagina, estamos procesando
                su reserva
              </h3>
            </>
          ) : (
            <></>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProcessOrder;
