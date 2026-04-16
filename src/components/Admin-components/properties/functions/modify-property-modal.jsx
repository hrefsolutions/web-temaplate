import { Field, Form, Formik } from "formik";
import React from "react";
import Map from "../../../Map/Map";
import * as Yup from "yup";
import { toast, uploadImage } from "../../../../shared/functions";
import httpPrivate from "../../../../shared/httpPrivate";
import { fetchProperties } from "../../../../../redux/reducers/properties";
import { useDispatch } from "react-redux";
import { useRouter } from "next/dist/client/router";
import Swal from "sweetalert2";
import ImageReorder from "./drag-drop";

const ModifyProperty = ({ property }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const modifySchema = Yup.object().shape({
    price: Yup.number()
      .positive("El precio debe ser un número positivo")
      .required("El precio es requerido"),
    extras: Yup.object().shape({
      bathroom: Yup.number()
        .positive("El número de baños debe ser positivo")
        .required("El número de baños es requerido"),
      bedrooms: Yup.number()
        .positive("El número de dormitorios debe ser positivo")
        .required("El número de dormitorios es requerido"),
      total_m2: Yup.number()
        .positive("El total de m2 debe ser positivo")
        .required("El total de m2 es requerido"),
      cover_m2: Yup.number()
        .positive("El total de m2 cubiertos debe ser positivo")
        .required("El total de m2 cubiertos es requerido"),
      capacity: Yup.number()
        .positive("La capacidad debe ser un número positivo")
        .required("La capacidad es requerida"),
    }),
  });

  const handleUploadImages = async (values, submitValues) => {
    if (values.coverImg) {
      const coverImgURL = await uploadImage(values.coverImg);
      if (coverImgURL)
        submitValues = { ...submitValues, coverImg: coverImgURL };
    }
    if (values.newImg.length > 0) {
      const newArr = [];
      for (let i = 0; i < values.newImg.length; i++) {
        newArr.push(await uploadImage(values.newImg[i]));
      }
      submitValues = { ...submitValues, img: newArr };
    }
    return submitValues;
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      let submitValues = {
        name: values.name,
        price: values.price,
        address: values?.address,
        description: values?.description,
        extras: {
          bathroom: values?.extras.bathroom,
          bedrooms: values?.extras.bedrooms,
          total_m2: values?.extras.total_m2,
          cover_m2: values?.extras.cover_m2,
          garage: values?.extras.garage,
          services: {
            wifi: values.extras.services.wifi,
            elevator: values.extras.services.elevator,
            smartTV: values.extras.services.smartTV,
            airConditioning: values?.extras.services.airConditioning,
            bedLinen: values.extras.services.bedLinen,
            hairDryer: values.extras.services.hairDryer,
            security: values.extras.services.security,
            laundry: values.extras.services.laundry,
            pileta: values.extras.services.pileta
          },
          capacity: values.extras.capacity,
        },
        img: values.img,
        currency: values.currency,
        coordinates: values.coordinates,
      };

      Swal.fire({
        title: "Modificando propiedad",
        text: "Por favor espere mientras se carga",
        showCancelButton: false,
        showConfirmButton: false,
        allowOutsideClick: false,
        willOpen: () => {
          Swal.showLoading();
        },
      });

      submitValues = await handleUploadImages(values, submitValues);

      await httpPrivate.put(`/property/${property._id}`, submitValues);
      toast.fire({
        title: "¡Propiedad modificada con exito!",
        icon: "success",
      });
      dispatch(fetchProperties());
      Swal.close();
      router.push("/admin");
    } catch (error) {
      toast.fire({
        title: "Error",
        text: "Hubo un error intenando modificar la propiedad...",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * @constant LOCATION
   * @description Coordenadas exactas de la propiedad
   */
  const LOCATION = [
    { lat: property?.coordinates[0], lng: property?.coordinates[1] },
  ];
  return (
    <section className="section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <Formik
              initialValues={{
                name: property?.name || "",
                price: property?.price || "",
                address: property?.address || "",
                description: property?.description || "",
                extras: {
                  bathroom: property?.extras.bathroom || 0,
                  bedrooms: property?.extras.bedrooms || 0,
                  total_m2: property?.extras.total_m2 || 0,
                  cover_m2: property?.extras.cover_m2 || 0,
                  garage: property?.extras.garage || false,
                  services: {
                    wifi: property?.extras.services.wifi || false,
                    elevator: property?.extras.services.elevator || false,
                    smartTV: property?.extras.services.smartTV || false,
                    airConditioning:
                      property?.extras.services.airConditioning || false,
                    bedLinen: property?.extras.services.bedLinen || false,
                    hairDryer: property?.extras.services.hairDryer || false,
                    security: property?.extras.services.security || false,
                    laundry: property?.extras.services.laundry || false,
                    pileta: property?.extras.services.pileta || false,
                  },
                  capacity: property?.extras.capacity || 0,
                },
                currency: property?.currency || "",
                coordinates: property?.coordinates || [0, 0],
                coverImg: "",
                img: property?.img || [],
                newImg: [],
              }}
              validationSchema={modifySchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, values, setFieldValue }) => {
                return (
                  <Form>
                    <h5>Datos principales</h5>
                    <label className="mt-10">Nombre de la propiedad: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="name"
                    />
                    <label className="mt-10">Precio por noche: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="price"
                      type="number"
                    />
                    {errors.price && touched.price && (
                      <div className="text-danger">{errors.price}</div>
                    )}
                    <label className="mt-10">Tipo de moneda: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="currency"
                      as="select"
                    >
                      <option value="USD">Dolar estadounidense (USD)</option>
                      <option value="ARS">Peso argentinos (ARS)</option>
                    </Field>
                    <hr />
                    <h5>Caracteristicas: </h5>
                    <label className="mt-10">Dormitorios</label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.bedrooms"
                      type="number"
                    />
                    {errors.extras?.bedrooms && touched.extras?.bedrooms && (
                      <div className="text-danger">
                        {errors.extras?.bedrooms}
                      </div>
                    )}
                    <label className="mt-10">Baños</label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.bathroom"
                      type="number"
                    />
                    {errors.extras?.bathroom && touched.extras?.bathroom && (
                      <div className="text-danger">
                        {errors.extras?.bathroom}
                      </div>
                    )}
                    <label className="mt-10">
                      Capacidad (cuantas personas)
                    </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.capacity"
                      type="number"
                    />
                    {errors.extras?.capacity && touched.extras?.capacity && (
                      <div className="text-danger">
                        {errors.extras?.capacity}
                      </div>
                    )}
                    <label className="mt-10">
                      Metros cuadrados (Cubiertos)
                    </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.cover_m2"
                      type="number"
                    />
                    {errors.extras?.cover_m2 && touched.extras?.cover_m2 && (
                      <div className="text-danger">
                        {errors.extras?.cover_m2}
                      </div>
                    )}
                    <label className="mt-10">Metros cuadrados (Totales)</label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.total_m2"
                      type="number"
                    />
                    {errors.extras?.total_m2 && touched.extras?.total_m2 && (
                      <div className="text-danger">
                        {errors.extras?.total_m2}
                      </div>
                    )}
                    <label className="mt-10">¿Posee garage?</label>
                    <select
                      className="form-control"
                      onChange={(e) => {
                        setFieldValue(
                          "extras.garage",
                          e.target.value === "true"
                        );
                      }}
                      style={{ border: "1px solid #dee2e6" }}
                      value={values.extras.garage}
                    >
                      <option value="true">Si</option>
                      <option value="false">No</option>
                    </select>
                    <label className="mt-10">Descripción: </label>
                    <Field
                      className="form-control"
                      name="description"
                      as="textarea"
                      style={{
                        height: "200px",
                        resize: "none",
                        border: "1px solid #dee2e6",
                      }}
                    />
                    <hr />
                    <h5 className="mt-10 mb-10">Servicios: </h5>
                    <input
                      type="checkbox"
                      checked={values.extras.services.wifi}
                      onChange={(e) => {
                        setFieldValue("extras.services.wifi", e.target.checked);
                      }}
                    />{" "}
                    <span>Wifi</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.elevator}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.elevator",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Ascensor</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.smartTV}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.smartTV",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>SmartTV</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.airConditioning}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.airConditioning",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Aire acondicionado</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.bedLinen}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.bedLinen",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Ropa de cama, toallas, frazadas...</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.hairDryer}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.hairDryer",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Secador de pelo</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.security}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.security",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Seguridad</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.laundry}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.laundry",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Lavarropas</span>
                    <br />
                    <input
                      type="checkbox"
                      checked={values.extras.services.pileta}
                      onChange={(e) => {
                        setFieldValue(
                          "extras.services.pileta",
                          e.target.checked
                        );
                      }}
                    />{" "}
                    <span>Pileta</span>
                    <hr />
                    <h5>Ubicación</h5>
                    <label className="mt-10">Dirección escrita: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control mb-10"
                      name="address"
                    />
                    {property && (
                      <Map
                        markers={LOCATION}
                        defaultCenter={property.coordinates}
                        zoom={15}
                        hideScrollWheelZoom
                        className={{
                          container: "leaflet-container-property-detail",
                        }}
                        onClick={(res) => {
                          if (
                            typeof res.lat === "undefined" &&
                            typeof res.lng === "undefined"
                          )
                            return;
                          setFieldValue("coordinates", [res.lat, res.lng]);
                        }}
                      />
                    )}
                    <hr />
                    <h5>Imagenes:</h5>
                    <label className="mt-10 ">Imagen principal: </label>
                    <input
                      type="file"
                      className="form-control"
                      name="coverImg"
                      onChange={(e) =>
                        setFieldValue("coverImg", e.currentTarget.files[0])
                      }
                    />
                    <label className="mt-10">Galeria de imagenes: </label>
                    <input
                      type="file"
                      className="form-control"
                      name="newImg"
                      onChange={(e) =>
                        setFieldValue("newImg", e.currentTarget.files)
                      }
                      multiple
                    />
                    <label className="mt-10">Disposicion de imagenes: </label>
                    <ImageReorder images={values.img} />
                    <hr />
                    <button
                      className="btn w-100 mt-10 btn-warning"
                      type="submit"
                      disabled={loading}
                    >
                      Modificar propiedad
                    </button>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModifyProperty;
