import React from "react";
import { Modal } from "react-bootstrap";

const ModalTransferencia = ({
  show,
  onHide,
  loading,
  handleTransferencia
}) => {

  return (
    <Modal show={show} size="lg">
      <Modal.Header>
        <h5>Reserva</h5>
      </Modal.Header>
      <Modal.Body>
        <div className="row text-center">
          <div className="col-lg-12">
            <p>
              Su reserva sera cargada y procesada despues de confirmar la
              disponibilidad y pago de la misma
            </p>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="col-lg-12 w-100 text-center">
          <button
            className="btn butn light mr-2"
            onClick={onHide}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            className="btn butn dark"
            style={{ borderRadius: "50px" }}
            onClick={handleTransferencia}
            disabled={loading}
          >
            Confirmar
          </button>
          <br />
         
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalTransferencia;
