import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./reducers/user";
import productsReducer from "./reducers/properties";
import adminReducer from "./reducers/admin";

export default configureStore({
  reducer: {
    user: userReducer,
    properties: productsReducer,
    admin: adminReducer,
  },
});
