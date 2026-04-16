import React from "react";
import httpPrivate from "../../../shared/httpPrivate";
import { toast } from "../../../shared/functions";

const Notification = () => {
  const [notification, setNotificaction] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleUpdateNotification = async () => {
    try {
      setLoading(true);
      httpPrivate.post("/notification/alert", { message: notification });
      toast.fire({
        icon: "success",
        title: "Mensaje guardado correctamente"
      });
    } catch (error) {
      console.error(error);
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo buscar los usuarios en la base de datos",
      });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchMessage();    
  }, []);

  const fetchMessage = async () => {
    try {
      setLoading(true)
      const body = await httpPrivate.get("/notification/message");
      if (body.message) {
        setNotificaction(body.message);
      }
    } catch (error) {
      console.error(error);
      toast.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo traer el mensaje",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <label className="mt-10">Notificación</label>
            </div>
            <div className="col-lg-12">
              <textarea
                onChange={(e) => {
                  setNotificaction(e.target.value);
                }}
                value={notification}
                className="form-control"
                style={{
                  border: "1px solid #dee2e6",
                  resize: "none",
                  height: "250px",
                }}
                disabled={loading}
              ></textarea>
            </div>
            <div className="col-lg-12 mt-10">
              <button className="butn light" onClick={handleUpdateNotification} disabled={loading}>
                Actualizar Mensaje
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Notification;
