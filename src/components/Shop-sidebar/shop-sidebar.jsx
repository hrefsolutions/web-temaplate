import { Field, Form, Formik } from "formik";
import React from "react";
import { toast } from "../../shared/functions";
import { fetchPropertiesByDate } from "../../../redux/reducers/properties";
import { useDispatch } from "react-redux";

const ShopSidebar = () => {
  const dispatch = useDispatch();
  const handleSubmit = (values) => {
    if (!values.checkIn || !values.checkOut) {
      return toast.fire({
        title: "Debe ingresar fecha de ingreso y egreso",
        icon: "warning",
      });
    }
    dispatch(fetchPropertiesByDate(values));
    const shopElement = document.getElementById("shop");
    if (shopElement) {
      shopElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /**
   * @constant TODAY
   * @description Fecha de hoy.
   */

  const TODAY = new Date();
  TODAY.setDate(TODAY.getDate() + 1);

  /**
   * @constant MAX_DATE
   * @description Fecha maxima bloqueda para que el usuario no elija meses superiores a [x] meses a partir de hoy.
   */

  const MAX_DATE = new Date(TODAY);
  MAX_DATE.setMonth(MAX_DATE.getMonth() + 6);
  return (
    <Formik
      initialValues={{
        checkIn: "",
        checkOut: "",
        numPeople: "",
        garage: false,
      }}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue }) => {
        return (
          <Form>
            <div className="sidebar-horizontal-container">
              <div className="sidebar-horizontal">
                <div className="filter-group">
                  <h5 className="filter-title">Check In</h5>
                  <Field
                    type="date"
                    className="form-control"
                    name="checkIn"
                    min={TODAY.toISOString().split("T")[0]}
                    max={MAX_DATE.toISOString().split("T")[0]}
                  />
                </div>

                <div className="filter-group">
                  <h5 className="filter-title">Check Out</h5>
                  <Field
                    type="date"
                    className="form-control"
                    name="checkOut"
                    disabled={!values.checkIn}
                    min={
                      values.checkIn &&
                      new Date(
                        new Date(values.checkIn).setDate(
                        new Date(values.checkIn).getDate() + 2
                        )
                      )
                        .toISOString()
                        .split("T")[0]
                    }
                    max={MAX_DATE.toISOString().split("T")[0]}
                  />
                </div>

                <div className="filter-group hide-on-mobile">
                  <h5 className="filter-title">¿Cuántas personas?</h5>
                  <Field
                    className="form-control text-center"
                    type="number"
                    name="numPeople"
                    placeholder="Cantidad de personas"
                  />
                </div>

                <div className="filter-group hide-on-mobile">
                  <h5 className="filter-title">¿Cuántas Habitaciones?</h5>
                  <Field
                    className="form-control text-center"
                    type="number"
                    name="bedrooms"
                    placeholder="Cantidad habitaciones"
                  />
                </div>

                <div className="filter-group hide-on-mobile">
                  <h5 className="filter-title">¿Garage?</h5>
                  <select
                    className="select form-control"
                    onChange={(e) => {
                      setFieldValue("garage", e.target.value === "true");
                    }}
                    value={values.garage}
                  >
                    <option value="true">Si</option>
                    <option value="false">No</option>
                  </select>
                </div>
                <div className="ml-2 mr-2">
                  <button
                    className="btn btn-warning w-100"
                    type="submit"
                    style={{ borderRadius: "50px" }}
                  >
                    <i className="icon pe-7s-search fw-800"></i>
                  </button>
                </div>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default ShopSidebar;
