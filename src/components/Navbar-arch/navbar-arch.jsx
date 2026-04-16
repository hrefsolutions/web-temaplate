/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import appData from "../../data/app.json";
import Link from "next/link";
import { handleMobileDropdown } from "../../common/navbar";
import { useDispatch, useSelector } from "react-redux";
import { Dropdown } from "react-bootstrap";
import { LogInBack, OpenModal, logOut } from "../../../redux/reducers/user";
import { useAuthState } from "react-firebase-hooks/auth";
import Login from "../Login-user/login-user";
import { auth } from "../../fb";
import { fetchProperties } from "../../../redux/reducers/properties";
import { RotatingSquare } from "react-loader-spinner";
import { useRouter } from "next/dist/client/router";
import {
  DEFAULT_SITE_CONFIG,
  fetchSiteConfig,
  normalizeSiteConfig,
} from "../../shared/site-config";

const NavbarArch = ({ navbarRef, theme, reserve }) => {
  const dispatch = useDispatch();
  const [user, loading] = useAuthState(auth);
  const { properties } = useSelector((state) => state.properties);
  const { userData } = useSelector((state) => state.user);
  const router = useRouter();
  const [siteConfig, setSiteConfig] = React.useState(DEFAULT_SITE_CONFIG);

  React.useEffect(() => {
    if (!properties) {
      dispatch(fetchProperties());
    }
  }, []);

  React.useEffect(() => {
    if (user && !userData) {
      dispatch(LogInBack({ email: user.email, showToaster: false }));
    }
  }, [user]);

  React.useEffect(() => {
    const cachedConfig = window.localStorage.getItem("site_config");
    if (cachedConfig) {
      setSiteConfig(normalizeSiteConfig(JSON.parse(cachedConfig)));
    }
    fetchSiteConfig().then(setSiteConfig);
  }, []);

  const handleLogin = () => {
    dispatch(OpenModal());
  };

  const handleLogOut = () => {
    auth.signOut();
    dispatch(logOut());
    router.push("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      ref={navbarRef}
      style={{ display: reserve && "none" }}
    >
      <div className="container">
        <a className="logo" href="/">
          {theme ? (
            theme === "themeL" ? (
              <img src={siteConfig.lightLogo || appData.lightLogo} alt="logo" />
            ) : (
              <img src={siteConfig.darkLogo || appData.darkLogo} alt="logo" />
            )
          ) : (
            <img src={siteConfig.darkLogo || appData.darkLogo} alt="logo" />
          )}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          onClick={handleMobileDropdown}
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="icon-bar">
            <i className="fas fa-bars"></i>
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item text-white">
              {loading ? (
                <RotatingSquare
                  color="#ffc107"
                  ariaLabel="rotating-square-loading"
                />
              ) : user && userData ? (
                <Dropdown align="end">
                  <Dropdown.Toggle
                    variant="link"
                    id="dropdown-user"
                    style={{ color: "#fff", textDecoration: "none" }}
                  >
                    <icon className="fa fa-user-circle fz-20 mr-2"></icon>
                    {userData?.fullName || userData?.email || "Mi cuenta"}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => router.push("/usuario")}>
                      Panel de usuario
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogOut}>
                      Cerrar sesion
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              ) : (
                <>
                  <icon className="fa fa-user-circle fz-20 mr-2"></icon>
                  <a onClick={handleLogin} style={{ cursor: "pointer" }}>
                    Iniciar Sesion
                  </a>
                </>
              )}
              <Login />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarArch;
