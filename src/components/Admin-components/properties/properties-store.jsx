import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteProperty,
  sortByPriceASC,
  sortByPriceDESC,
} from "../../../../redux/reducers/properties";
import LoaderSpinner from "../../Loading-spinner/loading-spinner";
import Map from "../../Map/Map";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import Swal from "sweetalert2";
import Link from "next/link";

const PropertiesStore = () => {
  const dispatch = useDispatch();
  const [activeView, setActiveView] = React.useState("table");
  const { filterProperties, loading } = useSelector(
    (state) => state.properties
  );

  const handleSortByPrice = (type) => {
    if (type === "DESC") {
      dispatch(sortByPriceDESC());
    }
    if (type === "ASC") {
      dispatch(sortByPriceASC());
    }
  };

  const LOCATION = filterProperties?.map((elem) => {
    return {
      img: elem.coverImg,
      link: `/propiedades/${elem._id}`,
      lat: elem.coordinates[0],
      lng: elem.coordinates[1],
      description: (
        <>
          {elem.name}
          <br />
          {elem.address}
        </>
      ),
    };
  });

  const handleChangeView = (type) => {
    setActiveView(type);
  };

  const handleDeleteProperty = (property) => {
    Swal.fire({
      title: "¿Esta seguro?",
      icon: "warning",
      text: `Esta seguro de eliminar la propiedad ${property.name}`,
      cancelButtonText: "Cancelar",
      showCancelButton: true,
      confirmButtonText: "Si, eliminar",
    }).then((res) => {
      if (res.isConfirmed) {
        dispatch(deleteProperty(property._id));
      }
    });
  };

  return (
    <div className="store">
      <div className="top-area">
        <div className="row">
          <div className={`col-lg-12 justify-content-center text-right`}>
            <span
              className={`fa fa-table mr-3 fa-2x ${activeView === "table" && "text-warning"}`}
              style={{ cursor: "pointer" }}
              title="Cambiar a vista por tabla"
              onClick={() => handleChangeView("table")}
            ></span>
            <span
              className={`fa fa-map-marker-alt fa-2x ${activeView === "map" && "text-warning"}`}
              style={{ cursor: "pointer" }}
              title="Cambiar a vista por mapa"
              onClick={() => handleChangeView("map")}
            ></span>
          </div>
        </div>
      </div>
      {activeView === "cards" && (
        <div className="top-area mt-10">
          <div className="row text-right">
            <div className="col-lg-4 valign">
              <div className="result-text">
                <span>Mostrando 1 - 12 de {filterProperties?.length}</span>
              </div>
            </div>
            <div className="col-lg-8 justify-content-end">
              <div className="filter-select">
                <select
                  className="form-select"
                  aria-label="Default select example"
                  onChange={(e) => handleSortByPrice(e.target.value)}
                >
                  <option defaultValue>Ordenar</option>
                  <option value="DESC">Ordenar por mayor a menor precio</option>
                  <option value="ASC">Ordenar por menor a mayor precio</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="row">
        {!loading ? (
          activeView === "table" ? (
            <Table className="table">
              <Thead>
                <Tr>
                  <Th>Imagen principal</Th>
                  <Th>Nombre</Th>
                  <Th>Precio</Th>
                  <Th>Direccion</Th>
                  <Th>Acciones</Th>
                </Tr>
              </Thead>
              <Tbody>
                {filterProperties
                  ?.map((p) => (
                    <Tr key={p._id}>
                      <Td>
                        <img
                          src={p.coverImg}
                          alt="property-image"
                          style={{ width: "100px" }}
                        />
                      </Td>
                      <Td>{p.name}</Td>
                      <Td>$ {p.price}</Td>
                      <Td>{p.address}</Td>
                      <Td>
                        <div className="row">
                          <Link href={`/admin/modificar/${p._id}`}>
                            <a className="btn btn-dark fa fa-pen mr-2" />
                          </Link>
                          <button
                            className="btn btn-danger fa fa-trash"
                            onClick={() => handleDeleteProperty(p)}
                          />
                        </div>
                      </Td>
                    </Tr>
                  ))
                  .reverse()}
              </Tbody>
            </Table>
          ) : (
            <div className="mt-30 w-100">
              <Map markers={LOCATION} />
            </div>
          )
        ) : (
          <LoaderSpinner />
        )}
        {filterProperties?.length === 0 && (
          <div
            className=" text-center row justify-content-center pt-100 pb-100 w-100"
            style={{ minHeight: "70vh", alignContent: "center" }}
          >
            <h4 className="color-font">
              No se encontraron propiedades, por favor intente con otra
              busqueda...
            </h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesStore;
