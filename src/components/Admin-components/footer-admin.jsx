import React from "react";

const FooterAdmin = () => {
  return (
    <footer className="app-footer" data-overlay-dark="0">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="item-clumn links">
              <h5 className="title mb-30">Soporte tecnico</h5>
              <div className="info">
                <span>Email</span>
                <h6>
                  <a>href.solutions@gmail.com</a>
                </h6>
                <br />
                <span>Telefono</span>
                <h6>
                  <a>+54 9 3434 04-8731</a>
                </h6>
                <h6>
                  <a>+54 9 11 2659-5851</a>
                </h6>
                <h6>
                  <a>+54 9 3425 09-1381</a>
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sub-footer">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <p
                  style={{
                    color: "#fff",
                  }}
                >
                  © 2024, Página oficial de Template Hospedajes. Hecho con 💛 por &nbsp;
                  <a href="https://www.href.com.ar/" className="color-font">
                    HREF DIGITAL SOLUTION
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="circle-blur"></div>
      <div className="circle-blur two"></div>
    </footer>
  );
};

export default FooterAdmin;
