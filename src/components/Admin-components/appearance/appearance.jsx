import React from "react";
import httpPrivate from "../../../shared/httpPrivate";
import { toast, uploadImage } from "../../../shared/functions";
import {
  applySiteConfig,
  DEFAULT_SITE_CONFIG,
  fetchSiteConfig,
  normalizeSiteConfig,
} from "../../../shared/site-config";

const AppearanceAdmin = () => {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [uploadingField, setUploadingField] = React.useState("");
  const [config, setConfig] = React.useState(DEFAULT_SITE_CONFIG);

  React.useEffect(() => {
    const loadConfig = async () => {
      setLoading(true);
      const loadedConfig = await fetchSiteConfig();
      setConfig(loadedConfig);
      setLoading(false);
    };
    loadConfig();
  }, []);

  const handleChange = (field, value) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreview = () => {
    applySiteConfig(config);
    toast.fire({
      icon: "success",
      title: "Vista previa aplicada en este navegador",
    });
  };

  const handleReset = () => {
    const normalized = normalizeSiteConfig(DEFAULT_SITE_CONFIG);
    setConfig(normalized);
    applySiteConfig(normalized);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const updatedConfig = await httpPrivate.put("/site-config", config);
      setConfig(normalizeSiteConfig(updatedConfig));
      applySiteConfig(updatedConfig);
      toast.fire({
        icon: "success",
        title: "Configuración visual actualizada",
      });
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "No se pudo guardar la configuración visual",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (field, file) => {
    if (!file) {
      return;
    }
    try {
      setUploadingField(field);
      const imageUrl = await uploadImage(file);
      if (!imageUrl) {
        throw new Error("No se obtuvo URL de imagen");
      }
      setConfig((prev) => ({ ...prev, [field]: imageUrl }));
      toast.fire({
        icon: "success",
        title: "Imagen cargada correctamente",
      });
    } catch (error) {
      toast.fire({
        icon: "error",
        title: "No se pudo cargar la imagen",
      });
    } finally {
      setUploadingField("");
    }
  };

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container">
          <h5>Cargando configuración visual...</h5>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 mb-20">
            <h4>Apariencia del sitio</h4>
            <p>
              Configurá logo, favicon y banner principal. Los cambios se
              guardan para la app pública (no impacta el panel administrador).
            </p>
          </div>

          <div className="col-lg-6 mb-20">
            <label>Nombre del sitio</label>
            <input
              className="form-control"
              value={config.siteName}
              onChange={(e) => handleChange("siteName", e.target.value)}
            />
          </div>

          <div className="col-lg-6 mb-20">
            <label>Favicon</label>
            <div className="mb-2">
              <img src={config.favicon} alt="favicon" style={{ width: "40px", height: "40px" }} />
            </div>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => handleImageUpload("favicon", e.target.files?.[0])}
            />
            {uploadingField === "favicon" && <small>Subiendo favicon...</small>}
          </div>

          <div className="col-lg-6 mb-20">
            <label>Logo claro</label>
            <div className="mb-2">
              <img src={config.lightLogo} alt="logo-claro" style={{ maxWidth: "200px", maxHeight: "60px" }} />
            </div>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => handleImageUpload("lightLogo", e.target.files?.[0])}
            />
            {uploadingField === "lightLogo" && <small>Subiendo logo claro...</small>}
          </div>

          <div className="col-lg-6 mb-20">
            <label>Logo oscuro</label>
            <div className="mb-2">
              <img src={config.darkLogo} alt="logo-oscuro" style={{ maxWidth: "200px", maxHeight: "60px" }} />
            </div>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => handleImageUpload("darkLogo", e.target.files?.[0])}
            />
            {uploadingField === "darkLogo" && <small>Subiendo logo oscuro...</small>}
          </div>

          <div className="col-lg-12 mb-20">
            <label>Banner Home</label>
            <div className="mb-3">
              <img
                src={config.homeBanner}
                alt="banner-home"
                style={{
                  width: "100%",
                  maxHeight: "220px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  display: "block",
                }}
              />
            </div>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => handleImageUpload("homeBanner", e.target.files?.[0])}
            />
            {uploadingField === "homeBanner" && <small>Subiendo banner...</small>}
          </div>

          <div className="col-lg-12">
            <button className="btn btn-secondary mr-2" onClick={handlePreview}>
              Vista previa
            </button>
            <button className="btn btn-warning mr-2" onClick={handleReset}>
              Restaurar valores por defecto
            </button>
            <button className="btn btn-dark" disabled={saving} onClick={handleSave}>
              {saving ? "Guardando..." : "Guardar configuración"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppearanceAdmin;
