import React from "react";
import LightTheme from "../../layouts/Light";
import NavBarAdmin from "../../components/Admin-components/nav-bar-admin";
import FooterAdmin from "../../components/Admin-components/footer-admin";
import LoginAdmin from "../../components/Admin-components/login-admin";
import Properties from "../../components/Admin-components/properties/properties";
import LoaderSpinner from "../../components/Loading-spinner/loading-spinner";
import { useDispatch, useSelector } from "react-redux";
import { logInAdmin } from "../../../redux/reducers/admin";
import TableUserAdmin from "../../components/Admin-components/users/table-users";
import TableOrders from "../../components/Admin-components/orders/table-orders";
import Notification from "../../components/Admin-components/notification/notification";
import AppearanceAdmin from "../../components/Admin-components/appearance/appearance";

const PanelAdmin = () => {
  const { admin, loading } = useSelector((state) => state.admin);
  const dispatch = useDispatch();
  const [view, setView] = React.useState("properties");

  React.useEffect(() => {
    const token = window.localStorage.getItem("token");
    if (!admin && token) {
      dispatch(logInAdmin());
    }
  }, []);

  const renderAdmin = () => {
    if (admin) {
      return (
        <>
          <NavBarAdmin theme="themeL" setView={setView} />
          {view === "properties" && <Properties />}
          {view === "orders" && <TableOrders />}
          {view === "users" && <TableUserAdmin />}
          {view === "notification" && <Notification />}
          {view === "appearance" && <AppearanceAdmin />}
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
