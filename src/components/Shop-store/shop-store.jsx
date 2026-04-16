import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";
import LoaderSpinner from "../Loading-spinner/loading-spinner";

const ShopStore = () => {
  const [visibleProducts, setVisibleProducts] = React.useState(6);
  const { filterProperties, loading, activeView } = useSelector(
    (state) => state.properties
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prevVisibleProducts) => prevVisibleProducts + 6);
  };

  return (
    <div className="store">
      <div className="row">
        {!loading ? (
          filterProperties?.slice(0, visibleProducts)?.map((p) => (
            <div className="col-lg-4 col-md-6" key={p._id}>
              <div className="add">
                <Link href={`/propiedades/${p._id}`}>
                  <a>
                    <div className="item">
                      <div className="img">
                        <img src={p.coverImg} alt="property-image" />
                      </div>
                      <div className="info text-left">
                        <h6 style={{ fontSize: "16px" }}>{p.name}</h6>
                        <p>{p.address}</p>
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <LoaderSpinner />
        )}
        {filterProperties?.length === 0 && (
          <div
            className=" text-center justify-content-center pt-100 pb-100 w-100"
            style={{ minHeight: "70vh", alignContent: "center" }}
          >
            <h6>
              No se encontraron propiedades
            </h6>
          </div>
        )}
      </div>

      {visibleProducts < filterProperties?.length && activeView === "cards" && (
        <div className="text-center mt-30 mb-100 pt-80">
          <div>
            <span style={{ fontWeight: "bold" }}>
              Seguí explorando alojamientos en template hospedajes
            </span>
          </div>
          <div className="mt-3">
            <button
              className="nb butn dark"
              style={{ fontSize: "20px", padding: "10px 25px", borderRadius: "50px" }}
              onClick={loadMoreProducts}
            >
              Mostrar más
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopStore;
