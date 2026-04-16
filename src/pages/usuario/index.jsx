import React from "react";
import LightTheme from "../../layouts/Light";
import Footer2 from "../../components/Footer2/footer2";
import UserPanel from "../../components/User-Panel/user-panel";
import { useDispatch, useSelector } from "react-redux";
import { LogInBack } from "../../../redux/reducers/user";
import NavbarArch from "../../components/Navbar-arch/navbar-arch";

const PanelUsuario = () => {
  const dispatch = useDispatch();
  const navbarRef = React.useRef(null);
  const { userData } = useSelector((state) => state.user);

  React.useEffect(() => {
    if (userData) {
      dispatch(LogInBack({ email: userData.email, showToaster: false }));
    }
  }, []);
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
      <NavbarArch navbarRef={navbarRef} theme="themeL" />
      <UserPanel />
      <Footer2 />
    </LightTheme>
  );
};

export default PanelUsuario;
