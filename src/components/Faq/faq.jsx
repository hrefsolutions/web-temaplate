import React, { useState } from "react";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="app-faq" id="faq">
      <div className="container">
        <div className="row justify-content-center pt-20">
          <div className="col-lg-12 text-center">
            <h3 className="h3-ubicacion mb-30">Preguntas Frecuentes</h3>
          </div>
          <div className="col-lg-6">
            <div className="content">
              <div className="accordion shadwo">
                <div
                  className={`item mb-30 ${activeIndex === 0 ? "active" : ""}`}
                  onClick={() => handleAccordion(0)}
                >
                  <div className="title">
                    <h6>
                      ¿Cómo se reserva?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 0 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 0 ? "block" : "none" }}
                  >
                    <p>
                      Es muy sencillo: se hace por medio de esta página
                      seleccionando los días y el departamento disponible para
                      las fechas que más te guste. La reserva se confirma cuando
                      se realiza el pago de la seña.
                    </p>
                  </div>
                </div>

                <div
                  className={`item mb-30 ${activeIndex === 1 ? "active" : ""}`}
                  onClick={() => handleAccordion(1)}
                >
                  <div className="title">
                    <h6>
                      ¿Cúales son los medios de pago?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 1 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 1 ? "block" : "none" }}
                  >
                    <p>
                      Se puede pagar en efectivo o por transferencia bancaria
                    </p>
                  </div>
                </div>

                <div
                  className={`item mb-30 ${activeIndex === 2 ? "active" : ""}`}
                  onClick={() => handleAccordion(2)}
                >
                  <div className="title">
                    <h6>
                      ¿Qué pasa si no puedo viajar? ¿Pierdo la reserva?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 2 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 2 ? "block" : "none" }}
                  >
                    <p>
                      La reserva no se pierde, te queda a cuenta para un futuro
                      viaje. Es importante que te contactes antes del día de tu
                      llegada para informarlo , de lo contrario, si se pierde la
                      reserva.
                    </p>
                  </div>
                </div>

                <div
                  className={`item mb-30 ${activeIndex === 3 ? "active" : ""}`}
                  onClick={() => handleAccordion(3)}
                >
                  <div className="title">
                    <h6>
                      ¿Hay que llevar toallas y sábanas?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 3 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 3 ? "block" : "none" }}
                  >
                    <p>
                      No tienes que traer nada. Todos los apartamentos cuentan
                      con ropa de cama y toallas necesarias. También cuentan con
                      secador de pelo.
                    </p>
                  </div>
                </div>

                <div
                  className={`item mb-30 ${activeIndex === 4 ? "active" : ""}`}
                  onClick={() => handleAccordion(4)}
                >
                  <div className="title">
                    <h6>
                      ¿Puedo llegar antes de la hora del check in?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 4 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 4 ? "block" : "none" }}
                  >
                    <p>
                      El check in es a partir de las 14 hs en adelante. Nos
                      contactamos un día antes para coordinar todo. Si el
                      apartamento se encuentra listo antes del horario del check
                      in, nos comunicaremos para informártelo. De lo contrario,
                      puedes ingresar durante la limpieza a dejar tu equipaje y
                      llevarte una llave.
                    </p>
                  </div>
                </div>

                <div
                  className={`item mb-30 ${activeIndex === 5 ? "active" : ""}`}
                  onClick={() => handleAccordion(5)}
                >
                  <div className="title">
                    <h6>
                      ¿Me puedo retirar más tarde de la hora del check out?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 5 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 5 ? "block" : "none" }}
                  >
                    <p>
                      El horario de check out es a las 10 am. Si podemos
                      extender tu check out desde luego que lo haremos!
                      Intentamos ser lo más flexible posible siempre y cuando no
                      interfiera con otra reserva.
                    </p>
                  </div>
                </div>
                <div
                  className={`item mb-30 ${activeIndex === 6 ? "active" : ""}`}
                  onClick={() => handleAccordion(6)}
                >
                  <div className="title">
                    <h6>
                      Si vengo en auto ¿hay cocheras cerca ?
                      <span
                        className={`icon pe-7s-angle-${activeIndex === 5 ? "down" : "right"}`}
                      ></span>
                    </h6>
                  </div>
                  <div
                    className="accordion-info"
                    style={{ display: activeIndex === 6 ? "block" : "none" }}
                  >
                    <p>
                      Todos los deptos tienen estacionamientos cercanos debido a
                      su excelente ubicación. Si el depto no cuenta con cochera
                      te indicaremos el estacionamiento más cercano.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
      </div>
    </section>
  );
};

export default Faq;
