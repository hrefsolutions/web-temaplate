import React from "react";
import LightTheme from "../../layouts/Light";
import ProcessOrder from "../../components/Process-order/process-order";
import NavbarArch from "../../components/Navbar-arch/navbar-arch";

const PanelUsuario = () => {
  const navbarRef = React.useRef(null);
  React.useEffect(() => {
    var navbar = navbarRef.current;
    if (window.pageYOffset > 300) {
      navbar.classList.add("nav-scroll");
    } else {
      navbar.classList.remove("nav-scroll");
    }
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        navbar.classList.add("nav-scroll");
      } else {
        navbar.classList.remove("nav-scroll");
      }
    });
  }, [navbarRef]);
  return (
    <LightTheme mobileappstyle>
      <NavbarArch navbarRef={navbarRef} theme="themeL" reserve />
      <ProcessOrder />
    </LightTheme>
  );
};

export default PanelUsuario;
