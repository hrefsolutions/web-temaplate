import React from "react";
import { Table, Tbody, Tr, Td, Thead, Th } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { useDispatch, useSelector } from "react-redux";
import {
  compareDate,
  formatDate,
  toArray,
  toast,
} from "../../shared/functions";
import Swal from "sweetalert2";
import { LogInBack } from "../../../redux/reducers/user";
import httpRequest from "../../shared/httpRequest";
import Link from "next/link";

const TableOrders = () => {
  const [viewHistory, setViewHistory] = React.useState(false);
  const { userData } = useSelector((state) => state.user);
  const { properties } = useSelector((state) => state.properties);
  const dispatch = useDispatch();

  const validateDate = (endDate) => {
    const today = new Date();
    const endDateOrder = new Date(endDate);
    if (endDateOrder > today) {
      return true;
    }
    return false;
  };

  const handleCancelOrder = async (order) => {
    try {
      const userResponse = await Swal.fire({
        title: "¿Esta seguro?",
        text: "Una vez cancelada la reserva no se reembolsara el dinero, ¿desea continuar?",
        cancelButtonText: "Cancelar",
        showCancelButton: true,
        confirmButtonText: "Si, cancelar",
      });

      if (userResponse.isConfirmed) {
        await httpRequest.put(
          `/orders/finish-order/${order._id}?userid=${userData._id}`,
          undefined
        );
        toast.fire({ title: "Orden cancelada con exito", icon: "success" });
        dispatch(LogInBack({ email: userData.email, showToaster: false }));
      }
    } catch (error) {
      toast.fire({
        title: "Error",
        text: "Hubo un error al cancelar la orden, intente nuevamente mas tarde",
        icon: "error",
      });
    }
  };

  const propertyMap = (order, showButtonCancel) => {
    const property = toArray(properties).find(
      (p) => p._id === order.propertyId
    );
    if (!property) return null;
    const dateCompare = compareDate(order.startDate);
    return (
      <Tr key={order._id}>
        <Td>
          <Link href={`/propiedades/${property._id}`} passHref>
            <img
              src={property.coverImg}
              alt="property-image"
              style={{ cursor: "pointer", width: "150px", borderRadius: "10px" }}
              title="Ver propiedad"
            ></img>
          </Link>
        </Td>
        <Td>{property.name}</Td>
        <Td>{formatDate(order.startDate, false, "/")}</Td>
        <Td>{formatDate(order.endDate, false, "/")}</Td>
        {showButtonCancel && (
          <Td className="text-center">
            <button
              disabled={dateCompare}
              title={
                dateCompare
                  ? "No se puede cancelar la reserva, vencio el periodo disponible para la cancelacion"
                  : "Cancelar reserva"
              }
              style={{ cursor: dateCompare && "not-allowed" }}
              className="btn btn-danger fa fa-calendar-times"
              onClick={() => handleCancelOrder(order)}
            />
          </Td>
        )}
      </Tr>
    );
  };

  return (
    <>
      <h3 className="mb-30">Reservas activas</h3>
      <Table className="table">
        <Thead>
          <Tr>
            <Th>Imagen</Th>
            <Th>Nombre</Th>
            <Th>Ingreso</Th>
            <Th>Egreso</Th>
            <Th>Acciones</Th>
          </Tr>
        </Thead>
        <Tbody>
          {userData?.orders
            ?.filter((o) => validateDate(o.endDate) && o.isActive && o.payment.paymentId != "transferencia")
            .map((order) => propertyMap(order, true))}
        </Tbody>
      </Table>
      <button
        className="btn btn-dark mb-20 w-100"
        onClick={() => setViewHistory(!viewHistory)}
      >
        Ver Historial de reservas
      </button>
      {viewHistory && (
        <>
          <div style={{ maxHeight: "40vh", overflowY: "auto" }}>
            <Table className="table">
              <Thead>
                <Tr>
                  <Th>Imagen</Th>
                  <Th>Nombre</Th>
                  <Th>Ingreso</Th>
                  <Th>Egreso</Th>
                </Tr>
              </Thead>
              <Tbody>
                {userData?.orders.filter(o => o.payment.paymentId != "transferencia").map((order) => propertyMap(order, false))}
              </Tbody>
            </Table>
          </div>
        </>
      )}
    </>
  );
};

export default TableOrders;
