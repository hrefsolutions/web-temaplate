import React from "react";
import {
  DEFAULT_SITE_CONFIG,
  fetchSiteConfig,
  normalizeSiteConfig,
} from "../../shared/site-config";

const Footer2 = () => {
  const [siteConfig, setSiteConfig] = React.useState(DEFAULT_SITE_CONFIG);

  React.useEffect(() => {
    const cachedConfig = window.localStorage.getItem("site_config");
    if (cachedConfig) {
      setSiteConfig(normalizeSiteConfig(JSON.parse(cachedConfig)));
    }
    fetchSiteConfig().then(setSiteConfig);
  }, []);

  return (
    <footer className="app-footer" data-overlay-dark="0">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 ">
            <div className="item-clumn our md-mb50">
              <img
                className="logo-brand mb-20"
                src={siteConfig.lightLogo}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className="sub-footer">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <span style={{ color: "#fff" }}>
                  Hecho con 💛 por{" "}
                  <a
                    style={{ color: "#fff9bfff" }}
                    rel="noopener noreferrer"
                    target="_blank"
                    href="https://www.href.com.ar"
                  >
                    © HREF DIGITAL SOLUTIONS
                  </a>{" "}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
