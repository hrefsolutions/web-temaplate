import React from "react";
import httpRequest from "../../../shared/httpRequest";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { toast } from "../../../shared/functions";
import Swal from "sweetalert2";
import LoaderSpinner from "../../Loading-spinner/loading-spinner";

const TableUserAdmin = () => {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [visibleDni, setVisibleDni] = React.useState({});

  const fetchAllUsers = async () => {
    setLoading(true);
    try {
      const allUsers = await httpRequest.get("/usuarios");
      setUsers(allUsers);
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo encontrar los usuarios en la base de datos",
      });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (users.length === 0) {
      fetchAllUsers();
    }
  }, []);

  const handleToggleDni = (userId) => {
    setVisibleDni((prevState) => ({
      ...prevState,
      [userId]: !prevState[userId],
    }));
  };

  const handleDownUser = async (user) => {
    try {
      const responseSwal = await Swal.fire({
        title: "¿Está Seguro?",
        icon: "question",
        text: `Está seguro de dar de baja al usuario ${user.fullName}`,
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonText: "Aceptar",
      });
      if (!responseSwal.isConfirmed) {
        return;
      }
      await httpRequest.put(`/usuarios/update/${user._id}`, { enabled: false });
      await fetchAllUsers();
      toast.fire({ title: "Usuario dado de baja con éxito", icon: "success" });
    } catch (error) {
      toast.fire({
        title: "Error",
        icon: "error",
        text: "Hubo un error al intentar dar de baja al usuario",
      });
    }
  };

  const handleEnabledUser = async (user) => {
    try {
      const responseSwal = await Swal.fire({
        title: "¿Está Seguro?",
        icon: "question",
        text: `Está seguro de dar de alta al usuario ${user.fullName}`,
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonText: "Aceptar",
      });
      if (!responseSwal.isConfirmed) {
        return;
      }
      await httpRequest.put(`/usuarios/update/${user._id}`, { enabled: true });
      await fetchAllUsers();
      toast.fire({ title: "Usuario dado de alta con éxito", icon: "success" });
    } catch (error) {
      toast.fire({
        title: "Error",
        icon: "error",
        text: "Hubo un error al intentar dar de alta al usuario",
      });
    }
  };

  return (
    <section className="section-padding">
      <div className="container">
        <div className="row">
          {loading ? (
            <LoaderSpinner />
          ) : users.length === 0 ? (
            <div className="col-12 text-center py-5">
              <h5>No hay usuarios para mostrar.</h5>
            </div>
          ) : (
            <Table className="table">
              <Thead>
                <Tr>
                  <Th>Nombre completo</Th>
                  <Th>Email</Th>
                  <Th>DNI</Th>
                  <Th>Teléfono</Th>
                  <Th>Acciones</Th>
                </Tr>
              </Thead>
              <Tbody>
                {users
                  ?.filter((u) => u.dni > 0)
                  .map((user) => (
                    <React.Fragment key={user._id}>
                      <Tr>
                        <Td>{user.fullName}</Td>
                        <Td>{user.email}</Td>
                        <Td>{user.dni}</Td>
                        <Td>{user.phone}</Td>
                        <Td>
                          <button
                            className="btn btn-info fa fa-eye mr-2"
                            title="Ver DNI"
                            onClick={() => handleToggleDni(user._id)}
                          ></button>
                          {user.enabled ? (
                            <button
                              className="btn btn-danger fa fa-arrow-circle-down"
                              title="Dar de baja"
                              onClick={() => handleDownUser(user)}
                            ></button>
                          ) : (
                            <button
                              className="btn btn-warning fa fa-arrow-circle-up"
                              title="Dar de alta"
                              onClick={() => handleEnabledUser(user)}
                            ></button>
                          )}
                        </Td>
                      </Tr>
                      {visibleDni[user._id] && (
                        <Tr>
                          <Td colSpan="5">
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-around",
                              }}
                            >
                              <img
                                src={user.dniFrontImage || "/img/no-dni.png"}
                                alt="DNI Front"
                                title={
                                  user.dniFrontImage
                                    ? "Frente del dni del usuario"
                                    : "Este usuario no ah cargado el dni todavia"
                                }
                                style={{ width: "45%", height: "auto" }}
                              />
                              <img
                                src={user.dniBackImage || "/img/no-dni2.png"}
                                alt="DNI Back"
                                title={
                                  user.dniBackImage
                                    ? "Dorso del dni del usuario"
                                    : "Este usuario no ah cargado el dni todavia"
                                }
                                style={{ width: "45%", height: "auto" }}
                              />
                            </div>
                          </Td>
                        </Tr>
                      )}
                    </React.Fragment>
                  ))}
              </Tbody>
            </Table>
          )}
        </div>
      </div>
    </section>
  );
};

export default TableUserAdmin;
