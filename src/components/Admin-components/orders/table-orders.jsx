import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Thead, Tr, Td, Th, Tbody } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { fetchProperties } from "../../../../redux/reducers/properties";
import httpRequest from "../../../shared/httpRequest";
import httpPrivate from "../../../shared/httpPrivate";
import { formatDate, toast } from "../../../shared/functions";
import "moment/locale/es";
import LoaderSpinner from "../../Loading-spinner/loading-spinner";
import ModalThirdPartyReserve from "./modal-third-party-reserve";
import Swal from "sweetalert2";

const TableOrders = () => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersFilter, setOrdersFilter] = useState([])
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const { properties } = useSelector((state) => state.properties);
  const dispatch = useDispatch();
  const [modalReserve, setModalReserve] = React.useState(false);
  const [submitLoading, setSubmitLoading] = React.useState(false);
  const [allPlataforms, setAllPlataforms] = React.useState([]);
  const hasProperties = Array.isArray(properties) && properties.length > 0;
  const hasOrders = Array.isArray(ordersFilter) && ordersFilter.length > 0;

  const handleShowModalReserve = () => {
    setModalReserve(true);
  };

  const handleHideModalReserve = () => {
    setModalReserve(false);
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        if (!properties.length) {
          await dispatch(fetchProperties());
        }
        await Promise.allSettled([
          fetchAllUsers(),
          fetchAllOrders(),
          fetchAllPLataform(),
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [dispatch, properties.length]);

  const fetchAllUsers = async () => {
    try {
      const allUsers = await httpRequest.get("/usuarios");
      setUsers(allUsers);
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo buscar los usuarios en la base de datos",
      });
    }
  };

  const fetchAllOrders = async () => {
    try {
      const allOrders = await httpPrivate.get("/orders");
      setOrders(allOrders.data.filter((o) => o.payment.paymentStatus));
      setOrdersFilter(allOrders.data.filter((o) => o.payment.paymentStatus))
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo buscar las ordenes en la base de datos",
      });
    }
  };

  const fetchAllPLataform = async () => {
    try {
      const response = await httpPrivate.get("/thirdparty-reservation");
      setAllPlataforms(response);
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo buscar las plataformas en la base de datos",
      });
    }
  };
  const toggleExpandOrder = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const getPropertyDetails = (propertyId) => {
    const property = properties.find((property) => property._id === propertyId);
    return property ? property : {};
  };

  const getUserDetails = (userId) => {
    if (allPlataforms.some((p) => p._id === userId)) {
      const plataform = allPlataforms.find((p) => p._id === userId);
      return plataform;
    }
    const user = users.find((user) => user._id === userId);
    return user || {};
  };
  
  const disabledTimeOut = () => {
    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
    }, 2500);
  };

  const handleSubmitNewOrder = async (values) => {
    try {
      const PLATFORM_NAME = allPlataforms.find(
        (p) => p.value === values.userId
      ).value;
      const submitValues = {
        ...values,
        payment: {
          paymentId: `${PLATFORM_NAME}-${values.payment.paymentId}`,
          paymentStatus: true,
        },
        isActive: true,
        isExternal: true,
      };

      const response = await httpRequest.get(
        `/property/${values.propertyId}/${values.startDate}/${values.endDate}`
      );
      if (response.message.includes("Disponibilidad confirmada")) {
        await httpPrivate.post("/thirdparty-reservation", submitValues);
        toast.fire({ title: "Orden cargada exitosamente", icon: "success" });
        fetchAllUsers();
        fetchAllOrders();
        handleHideModalReserve();
      } else {
        throw new Error(
          "La propiedad ya se encuentra reservada para esas fechas"
        );
      }
    } catch (error) {
      disabledTimeOut();
      toast.fire({
        icon: "error",
        title: "Hubo un error al crear la orden",
        text: error.message,
      });
    }
  };

  const handleConfirmTransfer = async (order, property, userDetails) => {
    await Swal.fire({
      title: "Confirmar reserva del usuario",
      html: `
      <p>¿Confirmar reserva del usuario? <strong>${userDetails.fullName}</strong> para la propiedad <strong>${property.name}</strong>?</p>
      <p>Desde el día <strong>${formatDate(order.startDate, false, "/")}</strong> al día <strong>${formatDate(order.endDate, false, "/")}</strong>.</p>
    `,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Confirmar",
      cancelButtonText: "Cancelar",
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: async () => {
        const payment = {
          paymentStatus: true,
          paymentId: crypto.randomUUID(),
        };

        const indexOrderUser = userDetails.orders.findIndex(
          (o) => o._id === order._id
        );

        const aux = { ...userDetails.orders[indexOrderUser] };
        userDetails.orders[indexOrderUser] = aux;

        try {
          await Promise.all([
            httpPrivate.put(
              `/orders/confirm/${order._id}/${userDetails._id}`,
              payment
            ),
            httpPrivate.put(`/usuarios/update/${userDetails._id}`, {
              orders: userDetails.orders,
            }),
          ]);

          toast.fire({ icon: "success", title: "Orden confirmada con éxito" });
        } catch (error) {
          toast.fire({
            icon: "error",
            title: error.message || "Error al confirmar la orden",
          });
        } finally {
          await fetchAllUsers();
          await fetchAllOrders();
        }
      },
    });
  };

  const handleDeleteOrder = async (orderid) => {
    await Swal.fire({
      title: "Eliminar orden",
      text: `¿Está seguro de que desea eliminar esta reserva? Esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: async () => {
        try {
          await httpPrivate.delete(`/orders/${orderid}`);
          await fetchAllOrders();
          toast.fire({ title: "Orden eliminada con éxito", icon: "success" });
        } catch (error) {
          toast.fire({
            icon: "error",
            title: error.message || "Error al eliminar la orden"
          });
        }
      }
    });
  }

  const handleChangeProperty = (e) => {
    if(e.target.value) {
      setOrdersFilter(orders.filter(o => o.propertyId == e.target.value))
    } else {
      setOrdersFilter(orders)
    }
  }

  return (
    <section className="section-padding">
      <div className="container">
        <div className="row mb-3">
          <div className="col-lg-12 mb-20">
            {hasProperties && (
              <button
                className="btn butn dark w-100"
                style={{ borderRadius: "50px" }}
                onClick={handleShowModalReserve}
              >
                Crear una nueva reserva
              </button>
            )}
          </div>
          {hasProperties && (
            <div className="col-lg-12 mb-20">
              <label className="text-bold mt-10">Buscar por propiedad</label>
              <select className="form-control"  style={{ border: "1px solid #dee2e6" }} onChange={handleChangeProperty}>
                <option value={""} defaultChecked >Seleccione una propiedad...</option>
                {properties?.map(p => (<option key={p._id} value={p._id}>{p.name} - {p.address}</option>))}
              </select>
            </div>
          )}
          <div className="col-lg-12">
            {loading ? (
              <LoaderSpinner />
            ) : !hasProperties ? (
              <div className="text-center py-5">
                <h5>No hay propiedades cargadas todavía.</h5>
                <p>Cuando exista al menos una propiedad, vas a poder ver y filtrar reservas.</p>
              </div>
            ) : !hasOrders ? (
              <div className="text-center py-5">
                <h5>No hay reservas para mostrar.</h5>
              </div>
            ) : (
                <Table className="table">
                  <Thead>
                    <Tr>
                      <Th>ID</Th>
                      <Th>Nombre propiedad</Th>
                      <Th>Dirección</Th>
                      <Th>Check-in</Th>
                      <Th>Check-out</Th>
                      <Th>Estado</Th>
                      <Th>Acciones</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {ordersFilter.map((order) => {
                      const propertyDetails = getPropertyDetails(
                          order.propertyId
                      );
                      const userDetails = getUserDetails(order.userId);
                      return (
                          <React.Fragment key={order._id}>
                            <Tr>
                              <Td>{order.payment.paymentId?order.payment.paymentId:order._id}</Td>
                              <Td>{propertyDetails.name}</Td>
                              <Td>{propertyDetails.address}</Td>
                              <Td>{formatDate(order.startDate, false, "/")}</Td>
                              <Td>{formatDate(order.endDate, false, "/")}</Td>
                              <Td
                                  className={
                                    order.isActive
                                        ? "text-success"
                                        : "text-danger"
                                  }
                              >
                                {order.isActive ? "Activa" : "Cancelada"}
                              </Td>
                              <Td>
                                <>
                                  {order.isExternal ? (
                                      <i>
                                        <strong>
                                          {
                                            allPlataforms.find(
                                                (p) => p._id === order.userId
                                            )?.name
                                          }
                                        </strong>
                                      </i>
                                  ) : (
                                      <button
                                          className="btn btn-dark fa fa-user mr-2"
                                          title="Ver usuario"
                                          onClick={() =>
                                              toggleExpandOrder(order._id)
                                          }
                                      />
                                  )}{" "}
                                  {order.payment.paymentId ===
                                      "transferencia" && (
                                          <button
                                              className="btn btn-info fa fa-check mr-2"
                                              title="Confirmar transferencia"
                                              onClick={() => {
                                                handleConfirmTransfer(
                                                    order,
                                                    propertyDetails,
                                                    userDetails
                                                );
                                              }}
                                          />
                                      )}
                                </>
                                <button  className={`btn btn-danger fa fa-trash`} onClick={() => handleDeleteOrder(order._id)} />
                              </Td>
                            </Tr>
                            {expandedOrderId === order._id && (
                                <Tr>
                                  <Td colSpan="12">
                                    <Table className="text-center">
                                      <Thead>
                                        <Tr>
                                          <Th>Nombre</Th>
                                          <Th>Email</Th>
                                          <Th>DNI</Th>
                                          <Th>Teléfono</Th>
                                        </Tr>
                                      </Thead>
                                      <Tbody>
                                        <Tr>
                                          <Td>{userDetails.fullName}</Td>
                                          <Td>{userDetails.email}</Td>
                                          <Td>{userDetails.dni}</Td>
                                          <Td>{userDetails.phone}</Td>
                                        </Tr>
                                      </Tbody>
                                    </Table>
                                  </Td>
                                </Tr>
                            )}
                          </React.Fragment>
                      );
                    }).reverse()}
                  </Tbody>
                </Table>
            )}
          </div>
        </div>
      </div>
      {modalReserve && (
        <ModalThirdPartyReserve
          allPlataforms={allPlataforms}
          submitLoading={submitLoading}
          show={modalReserve}
          handleSubmit={handleSubmitNewOrder}
          onHide={handleHideModalReserve}
        />
      )}
    </section>
  );
};

export default TableOrders;
