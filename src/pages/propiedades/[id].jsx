import React from "react";
import LightTheme from "../../layouts/Light";
import Footer2 from "../../components/Footer2/footer2";
import PropertyDetail from "../../components/Property-detail/property-detail";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../../../redux/reducers/properties";
import { useRouter } from "next/dist/client/router";
import NavbarArch from "../../components/Navbar-arch/navbar-arch";
import Faq from "../../components/Faq/faq";
import Testimonials from "../../components/Testimonials/testimonials";
import UbicacionDetail from "../../components/Ubication-detail/ubication-detail";

const PropertyId = () => {
  const { properties } = useSelector((state) => state.properties);
  const router = useRouter();
  const dispatch = useDispatch();
  const [property, setProperty] = React.useState(null);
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

  React.useEffect(() => {
    if (!properties) {
      dispatch(fetchProperties());
    }
    const propertyFind = properties?.find((p) => p._id === router.query.id);
    if (propertyFind) {
      setProperty(propertyFind);
    }
  }, [router.query, properties]);
  return (
    <LightTheme mobileappstyle>
      <NavbarArch navbarRef={navbarRef} theme="themeL" />
      {property && (
        <>
          <PropertyDetail property={property} />
          <UbicacionDetail property={property} />
        </>
      )}

      <Testimonials />
      <Faq />
      <Footer2 />
    </LightTheme>
  );
};

export default PropertyId;
