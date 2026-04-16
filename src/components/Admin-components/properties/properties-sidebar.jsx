import React from "react";
import {
  clearFilters,
  filterByBathrooms,
  filterByBedrooms,
  filterByPrice,
  filterBySearchBar,
  setActiveFilter,
} from "../../../../redux/reducers/properties";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "../../../shared/functions";

const PropertiesSideBar = () => {
  const { activeFilters } = useSelector((state) => state.properties);
  const [price, setPrice] = React.useState({ min: "", max: "" });
  const [searchInput, setSearchInput] = React.useState("");
  const dispatch = useDispatch();

  const handleFilterByBedrooms = (numberOfBedrooms) => {
    dispatch(filterByBedrooms(Number(numberOfBedrooms)));
    dispatch(
      setActiveFilter({ type: "bedrooms", value: Number(numberOfBedrooms) })
    );
  };

  const handleFilterByBathrooms = (numberOfBathrooms) => {
    dispatch(filterByBathrooms(Number(numberOfBathrooms)));
    dispatch(
      setActiveFilter({ type: "bathrooms", value: Number(numberOfBathrooms) })
    );
  };

  const handleCleanFilters = () => {
    dispatch(clearFilters());
    setPrice({ min: "", max: "" });
  };

  const handleMinPrice = (minPrice) => {
    setPrice({ ...price, min: Number(minPrice) });
  };
  const handleMaxPrice = (maxPrice) => {
    setPrice({ ...price, max: Number(maxPrice) });
  };

  const handleFilterByPrice = () => {
    if (price.min > price.max) {
      return toast.fire({
        title: "Error",
        icon: "error",
        position: "bottom-start",
        text: "El precio minimo no puede ser mas grande que el maximo",
      });
    }

    if ((price.min || price.max) < 0) {
      return toast.fire({
        title: "Error",
        icon: "error",
        position: "bottom-start",
        text: "Los numeros deben ser positivos",
      });
    }
    dispatch(filterByPrice(price));
  };

  const handleSearchByInput = () => {
    dispatch(filterBySearchBar(searchInput));
  };
  return (
    <div className="sidebar md-mb50">
      <div className="row">
        <div className="col-lg-12 col-md-6">
          <div className="search mb-30">
            <div className="form-group">
              <input
                type="text"
                name="shop-search"
                placeholder="Buscar por nombre"
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button
                onClick={handleSearchByInput}
                style={{ cursor: "pointer" }}
              >
                <span className="icon pe-7s-search text-black fw-700"></span>
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-12 col-md-6">
          <div className="box gat mb-30">
            <h6 className="title mb-30">N° de habitaciones</h6>
            <ul>
              <li
                className={activeFilters?.bedrooms === 1 ? "text-warning" : ""}
                onClick={() => handleFilterByBedrooms(1)}
              >
                <a style={{ cursor: "pointer" }}>1 dormitorio</a>
              </li>
              <li
                className={activeFilters?.bedrooms === 2 ? "text-warning" : ""}
              >
                <a
                  onClick={() => handleFilterByBedrooms(2)}
                  style={{ cursor: "pointer" }}
                >
                  2 dormitorios
                </a>
              </li>
              <li
                className={activeFilters?.bedrooms === 3 ? "text-warning" : ""}
              >
                <a
                  onClick={() => handleFilterByBedrooms(3)}
                  style={{ cursor: "pointer" }}
                >
                  3 dormitorios
                </a>
              </li>
              <li
                className={activeFilters?.bedrooms === 4 ? "text-warning" : ""}
              >
                <a
                  onClick={() => handleFilterByBedrooms(4)}
                  style={{ cursor: "pointer" }}
                >
                  4 o más
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-lg-12 col-md-6">
          <div className="box gat mb-30">
            <h6 className="title mb-30">N° de Baños</h6>
            <ul>
              <li
                className={activeFilters?.bathrooms === 1 ? "text-warning" : ""}
                onClick={() => handleFilterByBathrooms(1)}
              >
                <a style={{ cursor: "pointer" }}>1 baño</a>
              </li>
              <li
                className={activeFilters?.bathrooms === 2 ? "text-warning" : ""}
              >
                <a
                  onClick={() => handleFilterByBathrooms(2)}
                  style={{ cursor: "pointer" }}
                >
                  2 baños
                </a>
              </li>
              <li
                className={activeFilters?.bathrooms === 3 ? "text-warning" : ""}
              >
                <a
                  onClick={() => handleFilterByBathrooms(3)}
                  style={{ cursor: "pointer" }}
                >
                  3 o más
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-12 col-md-6">
          <div className="box filter-price mb-30 text-center">
            <h6 className="title mb-30">Filtrar por Precio</h6>

            <input
              type="number"
              placeholder="Desde"
              className="form-control"
              value={price.min}
              onChange={(e) => handleMinPrice(e.target.value)}
            />
            <input
              type="number"
              placeholder="Hasta"
              className="form-control"
              value={price.max}
              onChange={(e) => handleMaxPrice(e.target.value)}
            />

            <button className="btn mt-20" onClick={handleFilterByPrice}>
              Aplicar filtro
            </button>
          </div>
        </div>

        <div className="col-lg-12 col-md-6">
          <div className="box tags text-center">
            <button className="btn" onClick={() => handleCleanFilters()}>
              Reiniciar filtros
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesSideBar;
