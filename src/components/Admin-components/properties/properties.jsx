import React from "react";
import PropertiesSideBar from "./properties-sidebar";
import PropertiesStore from "./properties-store";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../../../../redux/reducers/properties";
import Link from "next/link";

const Properties = () => {
  const { properties } = useSelector((state) => state.properties);
  const dispatch = useDispatch();
  const hasProperties = Array.isArray(properties) && properties.length > 0;
  React.useEffect(() => {
    if (!properties) {
      dispatch(fetchProperties());
    }
  }, []);
  return (
    <section className="shop section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 mb-30">
            <Link href={"/admin/crear"} passHref>
              <button
                className="btn butn dark w-100"
                style={{ borderRadius: "50px" }}
              >
                Cargar nueva propiedad
              </button>
            </Link>
          </div>
          {hasProperties ? (
            <>
              <div className="col-lg-3">
                <PropertiesSideBar />
              </div>
              <div className="col-lg-9">
                <PropertiesStore />
              </div>
            </>
          ) : (
            <div className="col-lg-12 text-center py-5">
              <h5>No hay propiedades cargadas todavía.</h5>
              <p>Creá una nueva propiedad para habilitar filtros y listado.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Properties;
