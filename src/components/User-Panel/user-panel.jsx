import React from "react";
import { auth } from "../../fb";
import { useAuthState } from "react-firebase-hooks/auth";
import NoUser from "./no-user-login";
import LoaderSpinner from "../Loading-spinner/loading-spinner";
import TableOrders from "./table-orders";
import UserData from "./user-data";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { logOut } from "../../../redux/reducers/user";
import { useRouter } from "next/dist/client/router";

const UserPanel = () => {
  const [user, loading] = useAuthState(auth);
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogOut = () => {
    auth.signOut();
    dispatch(logOut());
    router.push("/");
  };

  return (
    <section className="section-padding">
      <div className="container">
        <div className="row">
          {!user && !loading && (
            <div className="col-lg-12">
              <NoUser />
            </div>
          )}
          {!loading ? (
            user &&
            userData && (
              <>
                <div className="col-lg-4 text-center">
                  <UserData user={userData} handleLogOut={handleLogOut} />
                </div>
                <div className="col-lg-8">
                  {userData?.orders.length > 0 ? (
                    <TableOrders />
                  ) : (
                    <>
                      <h4 className="text-center">¡Aun no tiene reservas!</h4>
                      <Link href="/">
                        <a className="btn btn-dark w-100 mt-30">
                          Ver propiedades
                        </a>
                      </Link>
                    </>
                  )}
                </div>
              </>
            )
          ) : (
            <LoaderSpinner />
          )}
        </div>
      </div>
    </section>
  );
};

export default UserPanel;
