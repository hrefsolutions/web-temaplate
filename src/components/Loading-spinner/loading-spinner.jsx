import React from "react";
import { RotatingSquare } from "react-loader-spinner";

const LoaderSpinner = ({ noMinH }) => {
  return (
    <div
      className="text-center row justify-content-center pt-100 pb-100 w-100"
      style={{ minHeight: noMinH ? "" : "70vh", alignContent: "center" }}
    >
      <RotatingSquare
        visible={true}
        height="100"
        width="100"
        color="#ffc107"
        ariaLabel="rotating-square-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
};

export default LoaderSpinner;
