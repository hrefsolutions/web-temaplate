/* eslint-disable @next/next/no-img-element */
import React from "react";
import { handleMobileDropdown } from "../../common/navbar";
import Link from "next/link";
import { useRouter } from "next/dist/client/router";
import { useDispatch } from "react-redux";
import { logOut } from "../../../redux/reducers/admin";

const NavBarAdmin = ({ lr, nr, theme }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  
  const handleLogOut = () => {
    window.localStorage.removeItem("token");
    dispatch(logOut());
    router.push("/admin");
  };
  return (
    <nav
      ref={nr}
      style={{ background: "#004AAD" }}
      className={`navbar navbar-expand-lg change ${
        theme === "themeL" ? "light" : ""
      }`}
    >
      <div className="container">
        <a className="logo">
          <img ref={lr} src="/img/logo-href.png" alt="logo" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          onClick={handleMobileDropdown}
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="icon-bar">
            <i className="fas fa-bars"></i>
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto ">
            <li className="nav-item">
              <Link href={"/admin"}>
                <a className="nav-link text-white">Volver a administrador</a>
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" onClick={handleLogOut}>
                Cerrar sesion
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBarAdmin;
