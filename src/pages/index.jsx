import React from "react";
import LightTheme from "../layouts/Light";
import Footer2 from "../components/Footer2/footer2";
import PagesHeader from "../components/Pages-header";
import Services from "../components/Services/services";
import NavbarArch from "../components/Navbar-arch/navbar-arch";
import Shop from "../components/Shop/shop";
import Ubicacion from "../components/Ubicacion/ubicacion";
import Testimonials from "../components/Testimonials/testimonials";
import Faq from "../components/Faq/faq";
import ContactArch from "../components/Contact-arch/contact-arch";

const Home = () => {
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
      <NavbarArch navbarRef={navbarRef} theme="themeL" />
      <PagesHeader />
      <Shop />
      <Services />
      <Ubicacion />
      <Testimonials />
      <Faq />
      <ContactArch />
      <Footer2 />
    </LightTheme>
  );
};

export default Home;
