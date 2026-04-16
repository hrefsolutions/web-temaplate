import React from "react";
import LightTheme from "../../../layouts/Light";
import NavBarAdmin from "../../../components/Admin-components/nav-bar-admin-modify-property";
import FooterAdmin from "../../../components/Admin-components/footer-admin";
import LoginAdmin from "../../../components/Admin-components/login-admin";
import ModifyProperty from "../../../components/Admin-components/properties/functions/modify-property-modal";
import LoaderSpinner from "../../../components/Loading-spinner/loading-spinner";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../../../../redux/reducers/properties";
import { useRouter } from "next/dist/client/router";
import { logInAdmin } from "../../../../redux/reducers/admin";

const PanelAdmin = () => {
  const [property, setProperty] = React.useState(null);
  const { admin, loading } = useSelector((state) => state.admin);
  const { properties } = useSelector((state) => state.properties);
  const router = useRouter();
  const dispatch = useDispatch();

  React.useEffect(() => {
    const token = window.localStorage.getItem("token");
    if (!admin && token) {
      dispatch(logInAdmin());
    }
  }, []);

  React.useEffect(() => {
    if (!properties) {
      dispatch(fetchProperties());
    } else {
      setProperty(properties.find((p) => p._id === router.query.id));
    }
  }, [properties, router]);

  const renderAdmin = () => {
    if (admin) {
      return (
        <>
          <NavBarAdmin theme="themeL" />
          {property ? (
            <ModifyProperty property={property} />
          ) : (
            <LoaderSpinner />
          )}
          <FooterAdmin />
        </>
      );
    }
    return <LoginAdmin />;
  };

  return (
    <LightTheme mobileappstyle>
      {loading ? <LoaderSpinner /> : renderAdmin()}
    </LightTheme>
  );
};

export default PanelAdmin;
