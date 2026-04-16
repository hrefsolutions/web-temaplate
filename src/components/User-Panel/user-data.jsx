import React from "react";
import ModalEdit from "./modal-edit";
import Swal from "sweetalert2";
import { deleteUser } from "firebase/auth";
import { auth } from "../../fb";
import { toast } from "../../shared/functions";
import { useRouter } from "next/dist/client/router";
import httpRequest from "../../shared/httpRequest";

const UserData = ({ user, handleLogOut }) => {
  const CONFIRM_DELETE = `eliminar cuenta ${user.dni}`;
  const router = useRouter();
  const handleDeleteUser = () => {
    Swal.fire({
      customClass: { container: "sweet2-container" },
      title: "¿Esta seguro?",
      text: "Una vez eliminada la cuenta no podra recuperar sus ordenes de compra, ¿desea continuar?",
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      confirmButtonText: "Si, continuar",
    }).then((res) => {
      if (res.isConfirmed) {
        Swal.fire({
          customClass: {
            container: "sweet2-container",
            inputLabel: "sweet2-label",
          },
          title: "Confirmación",
          input: "text",
          text: "Por favor escriba lo siguiente",
          inputLabel: CONFIRM_DELETE,
          inputPlaceholder: "Respuesta",
        }).then((res) => {
          if (res.value === CONFIRM_DELETE) {
            const userFirebase = auth.currentUser;
            Promise.all([
              httpRequest.delete(`/usuarios/${user._id}`),
              deleteUser(userFirebase),
            ])
              .then(() => {
                toast.fire({
                  title: "Su cuenta se ah borrado exitosamente",
                  icon: "info",
                });
                router.push("/");
              })
              .catch((err) => console.error(err));
          }
        });
      }
    });
  };
  const COMPLETAR = "completar";
  return (
    <>
      <img
        src={user.avatar}
        alt="user-avatar"
        className="mb-20"
        style={{ width: "150px", borderRadius: "150px" }}
      />
      <ul>
        <li>
          Nombre completo: <p>{user.fullName}</p>
        </li>
        <li>
          Email: <p>{user.email}</p>
        </li>
        <li>
          Nombre:
          <p className={user.name === COMPLETAR ? "text-danger" : ""}>
            {user.name}
          </p>
        </li>
        <li>
          Apellido:
          <p className={user.last_name === COMPLETAR ? "text-danger" : ""}>
            {user.last_name}
          </p>
        </li>
        <li>
          DNI:{" "}
          <p className={user.dni === 0 ? "text-danger" : ""}>
            {user.dni === 0 ? "Completar" : user.dni}
          </p>
        </li>
        <li>
          Telefono:{" "}
          <p className={user.phone === 0 ? "text-danger" : ""}>
            {user.phone === 0 ? "Completar" : user.phone}
          </p>
        </li>
        <li className="mt-20">
          <button className="btn btn-dark w-100" onClick={handleLogOut}>
            Cerrar sesion
          </button>
        </li>
        <ModalEdit />
        <li className="mt-10" onClick={handleDeleteUser}>
          <button className="btn btn-danger w-100">Eliminar cuenta</button>
        </li>
      </ul>
    </>
  );
};

export default UserData;
