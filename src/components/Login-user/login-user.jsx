import React from "react";
import { Modal, Stack } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { HideModal } from "../../../redux/reducers/user";
import RegisterForm from "./register-form";
import LoginForm from "./login-form";
import ResetForm from "./login-reset-password";

const Login = () => {
  const [register, setRegister] = React.useState(false);
  const [reset, setResetPassword] = React.useState(false);
  const { modal } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const onHide = () => {
    dispatch(HideModal());
  };

  React.useEffect(() => {
    resetStates()    
  }, [modal])

  const resetStates = () => {
    setRegister(false)
    setResetPassword(false)
  }
  return (
    <Modal show={modal} onHide={onHide} centered className="pt-100">
      <Modal.Header
        style={{ backgroundColor: "#000000", borderBottom: "none" }}
      >
        <img
          src="/img/logo-light.png"
          alt="Login Logo"
          style={{ width: "100px", height: "auto" }}
        />

        <label onClick={onHide} className="text-white" style={{cursor: "pointer"}}>X</label>
      </Modal.Header>
      <Modal.Body className="d-flex align-items-center justify-content-center">
        <Stack gap={3} className="text-justify w-100">
          {register && <RegisterForm onHide={onHide} />}
          {!register && !reset && (
            <LoginForm onHide={onHide} setResetPassword={setResetPassword} />
          )}
          {reset && (
            <ResetForm onHide={onHide} setResetPassword={setResetPassword} />
          )}
        </Stack>
      </Modal.Body>
      <Modal.Footer style={{ backgroundColor: "#000000", borderTop: "none" }}>
        <Stack gap={3} className="text-center w-100">
          <p className="text-white">
            {register ? "Volver a inicio de sesion" : "¿Aún no tienes cuenta?"}
          </p>
          <a
            className="butn light"
            onClick={() => setRegister(!register)}
            style={{
              border: "none",
            }}
          >
            {register ? "Iniciar sesion" : "Registrarse"}
          </a>
        </Stack>
      </Modal.Footer>
    </Modal>
  );
};

export default Login;
