import { Field, Form, Formik } from "formik";
import React from "react";
import Map from "../../../Map/Map";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "../../../../shared/functions";
import httpPrivate from "../../../../shared/httpPrivate";
import { fetchProperties } from "../../../../../redux/reducers/properties";
import { useDispatch } from "react-redux";
import { useRouter } from "next/dist/client/router";
import Swal from "sweetalert2";

const CreateProperty = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const modifySchema = Yup.object().shape({
    name: Yup.string().required("El nombre es requerido"),
    propertyType: Yup.string().required("El tipo de propiedad es requerido"),
    price: Yup.number()
      .positive("El precio debe ser un número positivo")
      .required("El precio es requerido"),
    address: Yup.string().required("La dirección es requerida"),
    description: Yup.string().required("La descripción es requerida"),
    coverImg: Yup.mixed().required("La imagen principal es requerida"),
    coordinates: Yup.array().min(1, "Por favor seleccione un punto en el mapa"),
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

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      let submitValues = {
        name: values.name,
        propertyType: values.propertyType,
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
        currency: values.currency,
        coordinates: values.coordinates,
        ubication: {
          country: "Argentina",
          state: "Buenos Aires",
        },
      };

      Swal.fire({
        title: "Creando propiedad",
        text: "Por favor espere mientras se carga",
        showCancelButton: false,
        showConfirmButton: false,
        allowOutsideClick: false,
        willOpen: () => {
          Swal.showLoading();
        },
      });

      if (values.coverImg) {
        const imageFormData = new FormData();
        imageFormData.append("file", values.coverImg);
        imageFormData.append("upload_preset", process.env.NEXT_APP_PRESET_KEY);

        await axios
          .post(
            `https://api.cloudinary.com/v1_1/${process.env.NEXT_APP_CLOUD_NAME}/image/upload`,
            imageFormData
          )
          .then((res) => {
            submitValues = { ...submitValues, coverImg: res.data.url };
          })
          .catch((err) => console.error(err));
      }

      if (values.img) {
        const newArr = [];
        for (let i = 0; i < values.img.length; i++) {
          const imageFormData = new FormData();
          imageFormData.append("file", values.img[i]);
          imageFormData.append(
            "upload_preset",
            process.env.NEXT_APP_PRESET_KEY
          );

          await axios
            .post(
              `https://api.cloudinary.com/v1_1/${process.env.NEXT_APP_CLOUD_NAME}/image/upload`,
              imageFormData
            )
            .then((res) => {
              newArr.push(res.data.url);
            })
            .catch((err) => console.error(err));
        }
        submitValues = { ...submitValues, img: newArr };
      }

      await httpPrivate.post(`/property`, submitValues);
      toast.fire({
        title: "¡Propiedad creada con éxito!",
        icon: "success",
      });
      dispatch(fetchProperties());
      Swal.close();
      router.push("/admin");
    } catch (error) {
      toast.fire({
        title: "Error",
        text: "Hubo un error intentando crear la propiedad...",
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
  const LOCATION = [{ lat: 0, lng: 0 }];
  return (
    <section className="section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <Formik
              initialValues={{
                name: "",
                propertyType: "",
                price: "",
                address: "",
                description: "",
                extras: {
                  bathroom: 0,
                  bedrooms: 0,
                  total_m2: 0,
                  cover_m2: 0,
                  garage: false,
                  services: {
                    wifi: false,
                    elevator: false,
                    smartTV: false,
                    airConditioning: false,
                    bedLinen: false,
                    hairDryer: false,
                    security: false,
                    laundry: false,
                  },
                  capacity: 0,
                },
                currency: "",
                coordinates: [],
                coverImg: "",
                img: [],
              }}
              validationSchema={modifySchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, setFieldValue }) => {
                return (
                  <Form>
                    <h5>Datos principales</h5>
                    <label className="mt-10">Nombre de la propiedad: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="name"
                    />
                    {errors.name && touched.name && (
                      <div className="text-danger">{errors.name}</div>
                    )}
                    <label className="mt-10">Tipo de propiedad</label>
                    <Field
                      as="select"
                      name="propertyType"
                      className="form-control"
                      style={{ border: "1px solid #dee2e6" }}
                    >
                      <option value="">Seleccione un tipo de propiedad</option>
                      <option value="casa">Casa</option>
                      <option value="quinta">Quinta</option>
                      <option value="departamento">Departamento</option>
                      <option value="interno">Interno</option>
                    </Field>
                    {errors.propertyType && touched.propertyType && (
                      <div className="text-danger">{errors.propertyType}</div>
                    )}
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
                    <label className="mt-10">m2 cubiertos</label>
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
                    <label className="mt-10">m2 totales</label>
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
                    <label className="mt-10">Capacidad</label>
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
                    <label className="mt-10">Garage</label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="extras.garage"
                      as="select"
                    >
                      <option value={true}>Sí</option>
                      <option value={false}>No</option>
                    </Field>
                    <label className="mt-10">Descripción: </label>
                    <Field
                      className="form-control"
                      name="description"
                      as="textarea"
                      style={{
                        height: "150px",
                        resize: "none",
                        border: "1px solid #dee2e6",
                      }}
                    />
                    {errors.description && touched.description && (
                      <div className="text-danger mb-10">{errors.description}</div>
                    )}
                    <hr />
                    <h5>Servicios</h5>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.wifi"
                        id="wifi"
                      />
                      <label className="form-check-label" htmlFor="wifi">
                        Wifi
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.elevator"
                        id="elevator"
                      />
                      <label className="form-check-label" htmlFor="elevator">
                        Ascensor
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.smartTV"
                        id="smartTV"
                      />
                      <label className="form-check-label" htmlFor="smartTV">
                        Smart TV
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.airConditioning"
                        id="airConditioning"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="airConditioning"
                      >
                        Aire acondicionado
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.bedLinen"
                        id="bedLinen"
                      />
                      <label className="form-check-label" htmlFor="bedLinen">
                        Ropa de cama
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.hairDryer"
                        id="hairDryer"
                      />
                      <label className="form-check-label" htmlFor="hairDryer">
                        Secador de pelo
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.security"
                        id="security"
                      />
                      <label className="form-check-label" htmlFor="security">
                        Seguridad
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <Field
                        className="form-check-input"
                        type="checkbox"
                        name="extras.services.laundry"
                        id="laundry"
                      />
                      <label className="form-check-label" htmlFor="laundry">
                        Lavandería
                      </label>
                    </div>

                    <hr />
                    <h5>Mapa</h5>
                    <label className="mt-10">Dirección escrita: </label>
                    <Field
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control mb-10"
                      name="address"
                    />
                    {errors.address && touched.address && (
                      <div className="text-danger mb-10">{errors.address}</div>
                    )}
                    <Map
                      LOCATION={LOCATION}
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
                    {errors.coordinates && touched.coordinates && (
                      <div className="text-danger text-center mt-10">
                        {errors.coordinates}
                      </div>
                    )}
                    <hr />
                    <h5>Imágenes</h5>
                    <label className="mt-10">Imagen de portada</label>
                    <input
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="coverImg"
                      type="file"
                      onChange={(event) => {
                        setFieldValue("coverImg", event.target.files[0]);
                      }}
                    />
                    {errors.coverImg && touched.coverImg && (
                      <div className="text-danger">{errors.coverImg}</div>
                    )}
                    <label className="mt-10">Galería de imágenes</label>
                    <input
                      style={{ border: "1px solid #dee2e6" }}
                      className="form-control"
                      name="img"
                      type="file"
                      multiple
                      onChange={(event) => {
                        setFieldValue("img", event.target.files);
                      }}
                    />
                    <hr />
                    <button
                      type="submit"
                      style={{ borderRadius: "50px" }}
                      className="btn butn dark w-100"
                      disabled={loading}
                    >
                      {loading ? "Cargando..." : "Cargar propiedad"}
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

export default CreateProperty;
