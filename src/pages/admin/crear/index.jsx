import React from "react";
import LightTheme from "../../../layouts/Light";
import NavBarAdmin from "../../../components/Admin-components/nav-bar-admin-modify-property";
import FooterAdmin from "../../../components/Admin-components/footer-admin";
import LoginAdmin from "../../../components/Admin-components/login-admin";
import LoaderSpinner from "../../../components/Loading-spinner/loading-spinner";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../../../../redux/reducers/properties";
import { logInAdmin } from "../../../../redux/reducers/admin";
import CreateProperty from "../../../components/Admin-components/properties/functions/create-property";

const PanelAdmin = () => {
  const { admin, loading } = useSelector((state) => state.admin);
  const { properties } = useSelector((state) => state.properties);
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
    }
  }, [properties]);

  const renderAdmin = () => {
    if (admin) {
      return (
        <>
          <NavBarAdmin theme="themeL" />
          <CreateProperty />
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
