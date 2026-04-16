import React from "react";
import ShopStore from "../Shop-store/shop-store";

const Shop = () => {
  return (
    <section className="shop " id="shop">
      <div className="container">
        <ShopStore />
        <hr />
      </div>
    </section>
  );
};

export default Shop;
